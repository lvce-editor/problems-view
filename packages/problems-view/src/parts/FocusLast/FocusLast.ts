import type { ProblemsState } from '../ProblemsState/ProblemsState.ts'
import { focusIndex } from '../FocusIndex/FocusIndex.ts'
import { getProblemCount } from '../GetProblemCount/GetProblemCount.ts'

export const focusLast = (state: ProblemsState): ProblemsState => {
  const count = getProblemCount(state)
  if (count === 0) {
    return state
  }
  return focusIndex(state, count - 1)
}
