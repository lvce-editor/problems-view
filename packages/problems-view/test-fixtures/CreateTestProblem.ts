import type { Problem } from '../src/parts/Problem/Problem.ts'
import * as ProblemListItemType from '../src/parts/ProblemListItemType/ProblemListItemType.ts'
import * as ProblemType from '../src/parts/ProblemType/ProblemType.ts'

export const createTestProblem = (overrides: Partial<Problem>): Problem => ({
  code: '',
  columnIndex: 0,
  count: 0,
  fileName: '',
  level: 2,
  listItemType: ProblemListItemType.Item,
  message: '',
  posInSet: 1,
  rowIndex: 0,
  setSize: 1,
  source: '',
  type: ProblemType.Error,
  uri: '',
  ...overrides,
})
