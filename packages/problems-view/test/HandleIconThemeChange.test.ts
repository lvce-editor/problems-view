import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { handleIconThemeChange } from '../src/parts/HandleIconThemeChange/HandleIconThemeChange.ts'
import { createTestProblem } from '../test-fixtures/CreateTestProblem.ts'

test('rebuilds file icons for the current problems', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'IconTheme.getFileIcon': ({ name }: Readonly<{ name: string }>) => `/new-theme/${name}.svg`,
  })
  const problems = [
    createTestProblem({ fileName: 'file1.ts', uri: 'file:///file1.ts' }),
    createTestProblem({ fileName: 'file1.ts', uri: 'file:///file1.ts' }),
    createTestProblem({ fileName: 'file2.js', uri: 'file:///file2.js' }),
  ]
  const state = {
    ...createDefaultState(),
    fileIconCache: { 'file:///file1.ts': '/old-theme/file1.svg' },
    problems,
  }

  const result = await handleIconThemeChange(state)

  expect(result).not.toBe(state)
  expect(result.problems).toBe(problems)
  expect(result.fileIconCache).toStrictEqual({
    'file:///file1.ts': '/new-theme/file1.ts.svg',
    'file:///file2.js': '/new-theme/file2.js.svg',
  })
  expect(mockRpc.invocations).toStrictEqual([
    ['IconTheme.getFileIcon', { name: 'file1.ts' }],
    ['IconTheme.getFileIcon', { name: 'file2.js' }],
  ])
})

test('clears stale icons when there are no problems', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'IconTheme.getFileIcon': () => '/icons/file.svg',
  })
  const state = {
    ...createDefaultState(),
    fileIconCache: { 'file:///stale.ts': '/old-theme/stale.svg' },
  }

  const result = await handleIconThemeChange(state)

  expect(result.fileIconCache).toStrictEqual({})
  expect(mockRpc.invocations).toStrictEqual([])
})
