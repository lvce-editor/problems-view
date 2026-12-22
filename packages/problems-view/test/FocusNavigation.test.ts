import { expect, test } from '@jest/globals'
import type { Problem } from '../src/parts/Problem/Problem.ts'
import type { ProblemsState } from '../src/parts/ProblemsState/ProblemsState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { focusFirst } from '../src/parts/FocusFirst/FocusFirst.ts'
import { focusLast } from '../src/parts/FocusLast/FocusLast.ts'
import { focusNext } from '../src/parts/FocusNext/FocusNext.ts'
import { focusPrevious } from '../src/parts/FocusPrevious/FocusPrevious.ts'
import * as ProblemListItemType from '../src/parts/ProblemListItemType/ProblemListItemType.ts'

const createProblem = (message: string, listItemType: number): Problem => {
  return {
    code: '',
    columnIndex: 0,
    count: 1,
    fileName: 'a.ts',
    level: 1,
    listItemType,
    message,
    posInSet: 1,
    rowIndex: 0,
    setSize: 1,
    source: '',
    type: 1,
    uri: 'file:///a.ts',
  }
}

const createState = (focusedIndex: number): ProblemsState => {
  return {
    ...createDefaultState(),
    focusedIndex,
    problems: [
      createProblem('', ProblemListItemType.Expanded),
      createProblem('first', ProblemListItemType.Item),
      createProblem('second', ProblemListItemType.Item),
    ],
  }
}

test('focusFirst focuses the first problem', () => {
  expect(focusFirst(createState(2)).focusedIndex).toBe(0)
})

test('focusLast focuses the last visible problem', () => {
  expect(focusLast(createState(0)).focusedIndex).toBe(2)
})

test('focusNext moves down and stops at the last problem', () => {
  expect(focusNext(createState(0)).focusedIndex).toBe(1)
  expect(focusNext(createState(2)).focusedIndex).toBe(2)
})

test('focusNext focuses the first problem when nothing is focused', () => {
  expect(focusNext(createState(-1)).focusedIndex).toBe(0)
  expect(focusNext(createState(-2)).focusedIndex).toBe(0)
})

test('focusPrevious moves up and stops at the first problem', () => {
  expect(focusPrevious(createState(2)).focusedIndex).toBe(1)
  expect(focusPrevious(createState(0)).focusedIndex).toBe(0)
})

test('focus commands keep the state when there are no problems', () => {
  const state: ProblemsState = { ...createDefaultState(), focusedIndex: -1, problems: [] }
  expect(focusFirst(state)).toBe(state)
  expect(focusLast(state)).toBe(state)
  expect(focusNext(state)).toBe(state)
  expect(focusPrevious(state)).toBe(state)
})
