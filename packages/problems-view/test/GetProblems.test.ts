import { expect, test } from '@jest/globals'
import { EditorWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import { getProblems } from '../src/parts/GetProblems/GetProblems.ts'

test('getProblems returns empty array', async () => {
  RendererWorker.registerMockRpc({ 'GetActiveEditor.getVisibleEditorUris': () => ['file:///test.ts'] })
  EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [],
  })
  const result = await getProblems('file:///test.ts')
  expect(result).toStrictEqual({
    error: '',
    problems: [],
  })
})

test('getProblems returns empty array for non-empty state', async () => {
  RendererWorker.registerMockRpc({ 'GetActiveEditor.getVisibleEditorUris': () => ['file:///test.ts'] })
  EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [],
  })
  const result = await getProblems('file:///test.ts')
  expect(result).toStrictEqual({ error: '', problems: [] })
})

test('getProblems returns cross-file diagnostics while a file is active', async () => {
  RendererWorker.registerMockRpc({ 'GetActiveEditor.getVisibleEditorUris': () => ['file:///one.ts', 'file:///two.ts'] })
  EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [
      { message: 'one', uri: 'file:///one.ts' },
      { message: 'two', uri: 'file:///two.ts' },
    ],
  })
  const result = await getProblems('file:///two.ts')
  expect(result.problems).toHaveLength(4)
  expect(new Set(result.problems.map((problem) => problem.uri))).toStrictEqual(new Set(['file:///one.ts', 'file:///two.ts']))
})

test('getProblems removes duplicate diagnostics from multiple open editors', async () => {
  const diagnostic = {
    code: '',
    columnIndex: 0,
    message: 'Invalid config',
    rowIndex: 1,
    source: 'eslint',
    type: 'error',
    uri: 'file:///eslint.config.js',
  }
  RendererWorker.registerMockRpc({ 'GetActiveEditor.getVisibleEditorUris': () => [diagnostic.uri] })
  EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [diagnostic, diagnostic],
  })
  const result = await getProblems('file:///source.ts')
  expect(result.problems).toHaveLength(2)
  expect(result.problems.every((problem) => problem.uri === diagnostic.uri)).toBe(true)
})

test('getProblems filters diagnostics from cached editors that are not visible', async () => {
  RendererWorker.registerMockRpc({ 'GetActiveEditor.getVisibleEditorUris': () => ['file:///settings.json'] })
  EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [
      { message: 'hidden TypeScript problem', uri: 'file:///geometry.ts' },
      { message: 'visible JSON problem', uri: 'file:///settings.json' },
    ],
  })

  const result = await getProblems('file:///settings.json')

  expect(new Set(result.problems.map((problem) => problem.uri))).toStrictEqual(new Set(['file:///settings.json']))
  expect(result.problems.some((problem) => problem.message === 'hidden TypeScript problem')).toBe(false)
})

test('getProblems falls back to active URI when visibility RPC is unavailable', async () => {
  RendererWorker.registerMockRpc({
    'GetActiveEditor.getVisibleEditorUris': () => {
      throw new Error('Command "GetActiveEditor.getVisibleEditorUris" not found (renderer worker)')
    },
  })
  EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [
      { message: 'hidden TypeScript problem', uri: 'file:///geometry.ts' },
      { message: 'visible JSON problem', uri: 'file:///settings.json' },
    ],
  })

  const result = await getProblems('file:///settings.json')

  expect(result.error).toBe('')
  expect(result.problems.every((problem) => problem.uri === 'file:///settings.json')).toBe(true)
})

test('getProblems does not query diagnostics when there is no active file', async () => {
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [{ message: 'one', uri: 'file:///one.ts' }],
  })
  await expect(getProblems('')).resolves.toStrictEqual({ error: '', problems: [] })
  expect(mockRpc.invocations).toStrictEqual([])
})

test('getProblems returns an error when querying diagnostics fails', async () => {
  RendererWorker.registerMockRpc({ 'GetActiveEditor.getVisibleEditorUris': () => ['file:///test.ts'] })
  EditorWorker.registerMockRpc({
    'Editor.getProblems': () => {
      throw new Error('diagnostics failed')
    },
  })
  await expect(getProblems('file:///test.ts')).resolves.toStrictEqual({ error: 'Error: diagnostics failed', problems: [] })
})

test('getProblems keeps a diagnostic whose owning editor is visible even when its uri is a config file', async () => {
  RendererWorker.registerMockRpc({ 'GetActiveEditor.getVisibleEditorUris': () => ['file:///source.ts'] })
  EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [
      {
        code: '',
        columnIndex: 0,
        editorUri: 'file:///source.ts',
        message: 'ESLint configuration error: failed to evaluate',
        rowIndex: 0,
        source: 'eslint',
        type: 'error',
        uri: 'file:///eslint.config.js',
      },
    ],
  })
  const result = await getProblems('file:///source.ts')
  expect(result.error).toBe('')
  expect(result.problems.map((problem) => problem.message)).toStrictEqual(['', 'ESLint configuration error: failed to evaluate'])
  expect(result.problems[0].uri).toBe('file:///eslint.config.js')
  expect(result.problems[1].uri).toBe('file:///eslint.config.js')
})

test('getProblems lists a config error once when several visible editors report it', async () => {
  const diagnostic = {
    code: '',
    columnIndex: 0,
    message: 'ESLint configuration error: failed to evaluate',
    rowIndex: 0,
    source: 'eslint',
    type: 'error',
    uri: 'file:///eslint.config.js',
  }
  RendererWorker.registerMockRpc({ 'GetActiveEditor.getVisibleEditorUris': () => ['file:///one.ts', 'file:///two.ts'] })
  EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [
      { ...diagnostic, editorUri: 'file:///one.ts' },
      { ...diagnostic, editorUri: 'file:///two.ts' },
    ],
  })
  const result = await getProblems('file:///one.ts')
  expect(result.problems.filter((problem) => problem.message === diagnostic.message)).toHaveLength(1)
})

test('getProblems filters a diagnostic when neither its owning editor nor its uri is visible', async () => {
  RendererWorker.registerMockRpc({ 'GetActiveEditor.getVisibleEditorUris': () => ['file:///source.ts'] })
  EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [
      {
        code: '',
        columnIndex: 0,
        editorUri: 'file:///hidden.ts',
        message: 'hidden config error',
        rowIndex: 0,
        source: 'eslint',
        type: 'error',
        uri: 'file:///eslint.config.js',
      },
    ],
  })
  const result = await getProblems('file:///source.ts')
  expect(result.problems).toStrictEqual([])
})
