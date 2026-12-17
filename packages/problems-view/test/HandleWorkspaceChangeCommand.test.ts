import { beforeEach, expect, test } from '@jest/globals'
import { commandMap } from '../src/parts/CommandMap/CommandMap.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as ProblemsStates from '../src/parts/ProblemsStates/ProblemsStates.ts'
import { createTestProblem } from '../test-fixtures/CreateTestProblem.ts'

beforeEach(() => {
  ProblemsStates.clear()
})

test('clears stale problems when the workspace changes', async () => {
  const uid = 1
  const oldState = {
    ...createDefaultState(),
    activeUri: 'file:///old-workspace/settings.json',
    filteredProblems: [createTestProblem({ message: 'stale warning', uri: 'file:///old-workspace/settings.json' })],
    listItems: [{ message: 'stale warning', uri: 'file:///old-workspace/settings.json' }],
    message: 'Some problems have been detected in the workspace.',
    problems: [createTestProblem({ message: 'stale warning', uri: 'file:///old-workspace/settings.json' })],
    uid,
    workspaceUri: 'file:///old-workspace',
  }
  ProblemsStates.set(uid, oldState, oldState)

  const handleWorkspaceChange = commandMap['Problems.handleWorkspaceChange']
  await handleWorkspaceChange(uid, 'file:///new-workspace')

  expect(ProblemsStates.get(uid).newState).toMatchObject({
    activeUri: '',
    filteredProblems: [],
    listItems: [],
    message: 'No problems have been detected in the workspace.',
    problems: [],
    workspaceUri: 'file:///new-workspace',
  })
})

test('preserves problems when the workspace path is unchanged', async () => {
  const uid = 2
  const state = {
    ...createDefaultState(),
    problems: [createTestProblem({ message: 'current warning', uri: 'file:///workspace/settings.json' })],
    uid,
    workspaceUri: 'file:///workspace',
  }
  ProblemsStates.set(uid, state, state)

  const handleWorkspaceChange = commandMap['Problems.handleWorkspaceChange']
  await handleWorkspaceChange(uid, 'file:///workspace')

  expect(ProblemsStates.get(uid).newState).toBe(state)
})

test('clears diagnostics on a runtime reset after the workspace URI has been replaced', async () => {
  const uid = 3
  const state = {
    ...createDefaultState(),
    activeUri: 'file:///old-workspace/file.xyz',
    filteredProblems: [createTestProblem({ message: 'stale', uri: 'file:///old-workspace/file.xyz' })],
    problems: [createTestProblem({ message: 'stale', uri: 'file:///old-workspace/file.xyz' })],
    uid,
    workspaceUri: 'file:///new-workspace',
  }
  ProblemsStates.set(uid, state, state)

  await commandMap['Problems.resetWorkspace'](uid, 'file:///new-workspace')

  expect(ProblemsStates.get(uid).newState).toMatchObject({
    activeUri: '',
    filteredProblems: [],
    message: 'No problems have been detected in the workspace.',
    problems: [],
    workspaceUri: 'file:///new-workspace',
  })
})
