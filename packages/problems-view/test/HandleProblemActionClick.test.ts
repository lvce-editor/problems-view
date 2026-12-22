import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { Problem } from '../src/parts/Problem/Problem.ts'
import type { ProblemsState } from '../src/parts/ProblemsState/ProblemsState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { handleProblemActionClick } from '../src/parts/HandleProblemActionClick/HandleProblemActionClick.ts'
import * as ProblemListItemType from '../src/parts/ProblemListItemType/ProblemListItemType.ts'
import * as ProblemsViewMode from '../src/parts/ProblemsViewMode/ProblemsViewMode.ts'
import * as ProblemType from '../src/parts/ProblemType/ProblemType.ts'

const problem: Problem = {
  actions: [
    { args: ['file:///workspace'], command: 'xyz.install', label: 'Install Dependencies' },
    { args: [], command: 'xyz.ignore', label: 'Ignore' },
  ],
  code: 7016,
  columnIndex: 0,
  count: 0,
  fileName: 'test.ts',
  level: 2,
  listItemType: ProblemListItemType.Item,
  message: 'problem',
  posInSet: 1,
  rowIndex: 0,
  setSize: 1,
  source: 'ts',
  type: ProblemType.Error,
  uri: 'file:///workspace/test.ts',
}

const createState = (overrides: Partial<ProblemsState> = {}): ProblemsState => {
  return {
    ...createDefaultState(),
    itemHeight: 22,
    problems: [problem],
    viewMode: ProblemsViewMode.List,
    width: 800,
    ...overrides,
  }
}

test('executes the clicked action with its arguments', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({
    'ExtensionHost.executeCommand': async () => {},
  })

  const result = await handleProblemActionClick(createState(), '0', 50, 11)

  expect(result.focusedIndex).toBe(0)
  expect(rendererRpc.invocations).toStrictEqual([['ExtensionHost.executeCommand', 'xyz.install', 'file:///workspace']])
})

test('executes the second action', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({
    'ExtensionHost.executeCommand': async () => {},
  })

  await handleProblemActionClick(createState(), '1', 50, 11)

  expect(rendererRpc.invocations).toStrictEqual([['ExtensionHost.executeCommand', 'xyz.ignore']])
})

test('executes the action in the problems view application', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({
    'Application.execute': async () => {},
  })

  await handleProblemActionClick(createState({ applicationId: 'app-1' }), '0', 50, 11)

  expect(rendererRpc.invocations).toStrictEqual([
    ['Application.execute', 'app-1', 'ExtensionHost.executeCommand', 'xyz.install', 'file:///workspace'],
  ])
})

test('shows an error dialog when the action fails', async () => {
  const error = new Error('install failed')
  using rendererRpc = RendererWorker.registerMockRpc({
    'ErrorHandling.showErrorDialog': async () => {},
    'ExtensionHost.executeCommand': async () => {
      throw error
    },
  })

  const result = await handleProblemActionClick(createState(), '0', 50, 11)

  expect(result.focusedIndex).toBe(0)
  expect(rendererRpc.invocations).toStrictEqual([
    ['ExtensionHost.executeCommand', 'xyz.install', 'file:///workspace'],
    ['ErrorHandling.showErrorDialog', error],
  ])
})

test.each([undefined, null, '', '-1', '2', '1.5', 'abc', 0])('ignores invalid action index %p', async (actionIndex) => {
  using rendererRpc = RendererWorker.registerMockRpc({})

  await handleProblemActionClick(createState(), actionIndex, 50, 11)

  expect(rendererRpc.invocations).toStrictEqual([])
})

test('ignores clicks outside of problems', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({})

  const result = await handleProblemActionClick(createState(), '0', 50, 500)

  expect(result.focusedIndex).toBe(-1)
  expect(rendererRpc.invocations).toStrictEqual([])
})

test('ignores problems without actions', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({})
  const { actions, ...problemWithoutActions } = problem

  await handleProblemActionClick(createState({ problems: [problemWithoutActions] }), '0', 50, 11)

  expect(actions).toHaveLength(2)
  expect(rendererRpc.invocations).toStrictEqual([])
})
