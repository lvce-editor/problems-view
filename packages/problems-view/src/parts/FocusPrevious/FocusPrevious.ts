import type { ProblemsState } from '../ProblemsState/ProblemsState.ts'
import { focusIndex } from '../FocusIndex/FocusIndex.ts'
import { getProblemCount } from '../GetProblemCount/GetProblemCount.ts'

export const focusPrevious = (state: ProblemsState): ProblemsState => {
  const { focusedIndex } = state
  const count = getProblemCount(state)
  if (count === 0) {
    return state
  }
  return focusIndex(state, Math.max(Math.min(focusedIndex - 1, count - 1), 0))
}
