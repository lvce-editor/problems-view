import type { ProblemsState } from '../ProblemsState/ProblemsState.ts'
import { focusIndex } from '../FocusIndex/FocusIndex.ts'
import { getProblemCount } from '../GetProblemCount/GetProblemCount.ts'

export const focusNext = (state: ProblemsState): ProblemsState => {
  const { focusedIndex } = state
  const count = getProblemCount(state)
  if (count === 0) {
    return state
  }
  const nextIndex = focusedIndex < 0 ? 0 : Math.min(focusedIndex + 1, count - 1)
  return focusIndex(state, nextIndex)
}
