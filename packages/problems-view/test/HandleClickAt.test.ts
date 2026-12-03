import { test, expect } from '@jest/globals'
import type { ProblemsState } from '../src/parts/ProblemsState/ProblemsState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { handleClickAt } from '../src/parts/HandleClickAt/HandleClickAt.ts'
import { createTestProblem } from '../test-fixtures/CreateTestProblem.ts'

test('handleClickAt with empty problems returns focusedIndex -1', () => {
  const state: ProblemsState = createDefaultState()
  const result = handleClickAt(state, 100, 100)

  expect(result.focusedIndex).toBe(-1)
})

test.each([
  { expected: 0, name: 'handleClickAt with problems and click at first item', value: 11 },
  { expected: 1, name: 'handleClickAt with problems and click at second item', value: 33 },
  { expected: 1, name: 'handleClickAt with problems and click at last item', value: 43 },
] as const)('$name', ({ expected, value }) => {
  const state: ProblemsState = {
    ...createDefaultState(),
    itemHeight: 22,
    problems: [
      createTestProblem({ columnIndex: 1, message: 'Error 1', rowIndex: 1, uri: 'file1.ts' }),
      createTestProblem({ columnIndex: 2, message: 'Error 2', rowIndex: 2, uri: 'file2.ts' }),
    ],
    x: 0,
    y: 0,
  }
  const result = handleClickAt(state, 50, value)

  expect(result.focusedIndex).toBe(expected)
})

test('handleClickAt with problems and click beyond problems length returns focusedIndex -1', () => {
  const state: ProblemsState = {
    ...createDefaultState(),
    itemHeight: 22,
    problems: [createTestProblem({ columnIndex: 1, message: 'Error 1', rowIndex: 1, source: '', uri: 'file1.ts' })],
    x: 0,
    y: 0,
  }
  const result = handleClickAt(state, 50, 50)

  expect(result.focusedIndex).toBe(-1)
})

test('handleClickAt with problems and click exactly at problems length boundary returns focusedIndex -1', () => {
  const state: ProblemsState = {
    ...createDefaultState(),
    itemHeight: 22,
    problems: [createTestProblem({ columnIndex: 1, message: 'Error 1', rowIndex: 1, uri: 'file1.ts' })],
    x: 0,
    y: 0,
  }
  const result = handleClickAt(state, 50, 44)

  expect(result.focusedIndex).toBe(-1)
})

test('handleClickAt with offset y position', () => {
  const state: ProblemsState = {
    ...createDefaultState(),
    itemHeight: 22,
    problems: [
      createTestProblem({ columnIndex: 1, message: 'Error 1', rowIndex: 1, uri: 'file1.ts' }),
      createTestProblem({ columnIndex: 2, message: 'Error 2', rowIndex: 2, uri: 'file2.ts' }),
    ],
    x: 10,
    y: 20,
  }
  const result = handleClickAt(state, 50, 31)

  expect(result.focusedIndex).toBe(0)
})

test('handleClickAt preserves other state properties', () => {
  const state: ProblemsState = {
    ...createDefaultState(),
    filterValue: 'error',
    focusedIndex: 5,
    itemHeight: 22,
    problems: [createTestProblem({ columnIndex: 1, message: 'Error 1', rowIndex: 1, source: '', uri: 'file1.ts' })],
    x: 0,
    y: 0,
  }
  const result = handleClickAt(state, 50, 11)

  expect(result.focusedIndex).toBe(0)
  expect(result.filterValue).toBe('error')
  expect(result.problems).toBe(state.problems)
})

test('handleClickAt includes the virtual scroll offset', () => {
  const state: ProblemsState = {
    ...createDefaultState(),
    deltaY: 44,
    itemHeight: 22,
    problems: [
      createTestProblem({ message: 'Error 1', uri: 'file1.ts' }),
      createTestProblem({ message: 'Error 2', uri: 'file2.ts' }),
      createTestProblem({ message: 'Error 3', uri: 'file3.ts' }),
    ],
    x: 0,
    y: 0,
  }

  const result = handleClickAt(state, 50, 11)

  expect(result.focusedIndex).toBe(2)
})

test('handleClickAt with multiple problems and click at middle item', () => {
  const state: ProblemsState = {
    ...createDefaultState(),
    itemHeight: 22,
    problems: [
      createTestProblem({ columnIndex: 1, message: 'Error 1', rowIndex: 1, uri: 'file1.ts' }),
      createTestProblem({ columnIndex: 2, message: 'Error 2', rowIndex: 2, uri: 'file2.ts' }),
      createTestProblem({ columnIndex: 3, message: 'Error 3', rowIndex: 3, uri: 'file3.ts' }),
      createTestProblem({ columnIndex: 4, message: 'Error 4', rowIndex: 4, uri: 'file4.ts' }),
    ],
    x: 0,
    y: 0,
  }
  const result = handleClickAt(state, 50, 55)

  expect(result.focusedIndex).toBe(2)
})
