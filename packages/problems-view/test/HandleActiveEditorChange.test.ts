import { expect, test } from '@jest/globals'
import { EditorWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { handleActiveEditorChange, handleDiagnosticsChange } from '../src/parts/HandleActiveEditorChange/HandleActiveEditorChange.ts'
import { createTestProblem } from '../test-fixtures/CreateTestProblem.ts'

RendererWorker.registerMockRpc({
  'GetActiveEditor.getVisibleEditorUris': () => ['file:///old.ts', 'file:///new.ts', 'file:///active.ts', 'file:///inactive.ts'],
  'IconTheme.getFileIcon': ({ name }: Readonly<{ name: string }>) => `/icons/${name}.svg`,
})

test('loads cross-file diagnostics when the active file changes', async () => {
  EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [
      { message: 'stale', uri: 'file:///old.ts' },
      { message: 'active', uri: 'file:///new.ts' },
    ],
  })
  const result = await handleActiveEditorChange({ ...createDefaultState(), activeUri: 'file:///old.ts' }, 'file:///new.ts')
  expect(result.activeUri).toBe('file:///new.ts')
  expect(result.problems).toHaveLength(4)
  expect(result.fileIconCache).toStrictEqual({
    'file:///new.ts': '/icons/new.ts.svg',
    'file:///old.ts': '/icons/old.ts.svg',
  })
  expect(new Set(result.problems.map((problem) => problem.uri))).toStrictEqual(new Set(['file:///old.ts', 'file:///new.ts']))
  expect(result.message).toBe('Some problems have been detected in the workspace.')
})

test('clears diagnostics when the last editor closes', async () => {
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [{ message: 'stale', uri: 'file:///old.ts' }],
  })
  const oldState = {
    ...createDefaultState(),
    activeUri: 'file:///old.ts',
    problems: [createTestProblem({ uri: 'file:///old.ts' })],
  }
  const result = await handleActiveEditorChange(oldState, '')
  expect(result.activeUri).toBe('')
  expect(result.problems).toStrictEqual([])
  expect(result.filteredProblems).toStrictEqual([])
  expect(result.message).toBe('No problems have been detected in the workspace.')
  expect(mockRpc.invocations).toStrictEqual([])
})

test('does nothing when the active uri is unchanged', async () => {
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [],
  })
  const state = { ...createDefaultState(), activeUri: 'file:///same.ts' }
  await expect(handleActiveEditorChange(state, 'file:///same.ts')).resolves.toBe(state)
  expect(mockRpc.invocations).toStrictEqual([])
})

test('clears stale diagnostics when the new provider fails', async () => {
  EditorWorker.registerMockRpc({
    'Editor.getProblems': () => {
      throw new Error('provider failed')
    },
  })
  const state = {
    ...createDefaultState(),
    activeUri: 'file:///old.ts',
    problems: [createTestProblem({ uri: 'file:///old.ts' })],
  }
  const result = await handleActiveEditorChange(state, 'file:///new.ts')
  expect(result.activeUri).toBe('file:///new.ts')
  expect(result.problems).toStrictEqual([])
  expect(result.message).toBe('Error: provider failed')
})

test('refreshes problems when diagnostics for the active uri change', async () => {
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [{ message: 'updated', uri: 'file:///active.ts' }],
  })
  const state = {
    ...createDefaultState(),
    activeUri: 'file:///active.ts',
    problems: [createTestProblem({ message: 'stale', uri: 'file:///active.ts' })],
  }

  const result = await handleDiagnosticsChange(state, 'file:///active.ts')

  expect(result).not.toBe(state)
  expect(result.problems).toHaveLength(2)
  expect(result.problems.every((problem) => problem.uri === 'file:///active.ts')).toBe(true)
  expect(result.problems[1].message).toBe('updated')
  expect(mockRpc.invocations).toStrictEqual([['Editor.getProblems']])
})

test('refreshes workspace diagnostics without changing the active uri or filter', async () => {
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [{ message: 'updated', uri: 'file:///inactive.ts' }],
  })
  const state = { ...createDefaultState(), activeUri: 'file:///active.ts', filterValue: 'updated' }

  const result = await handleDiagnosticsChange(state, 'file:///inactive.ts')

  expect(result.activeUri).toBe(state.activeUri)
  expect(result.filterValue).toBe(state.filterValue)
  expect(result.problems).toHaveLength(2)
  expect(result.problems[1].message).toBe('updated')
  expect(result.message).toBe('Some problems have been detected in the workspace.')
  expect(mockRpc.invocations).toStrictEqual([['Editor.getProblems']])
})

test('refreshes diagnostics when the active uri is not set yet', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({
    'GetActiveEditor.getActiveEditorId': () => 42,
    'GetActiveEditor.getVisibleEditorUris': () => ['file:///active.ts'],
    'IconTheme.getFileIcon': ({ name }: Readonly<{ name: string }>) => `/icons/${name}.svg`,
  })
  using editorRpc = EditorWorker.registerMockRpc({
    'Editor.getProblems': () => [{ message: 'updated', uri: 'file:///active.ts' }],
    'Editor.getUri': () => 'file:///active.ts',
  })
  const state = createDefaultState()

  const result = await handleDiagnosticsChange(state, 'file:///active.ts')

  expect(result.activeUri).toBe('file:///active.ts')
  expect(result.problems).toHaveLength(2)
  expect(result.problems[1].message).toBe('updated')
  expect(rendererRpc.invocations).toStrictEqual([
    ['GetActiveEditor.getActiveEditorId'],
    ['GetActiveEditor.getVisibleEditorUris'],
    ['IconTheme.getFileIcon', { name: 'active.ts' }],
  ])
  expect(editorRpc.invocations).toStrictEqual([['Editor.getUri', 42], ['Editor.getProblems']])
})
