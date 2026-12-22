import type { ProblemsState } from '../ProblemsState/ProblemsState.ts'
import { focusIndex } from '../FocusIndex/FocusIndex.ts'
import { getProblemCount } from '../GetProblemCount/GetProblemCount.ts'

export const focusFirst = (state: ProblemsState): ProblemsState => {
  if (getProblemCount(state) === 0) {
    return state
  }
  return focusIndex(state, 0)
}
