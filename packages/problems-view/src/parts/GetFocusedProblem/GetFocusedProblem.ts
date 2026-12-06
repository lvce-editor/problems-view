import type { ProblemsState } from '../ProblemsState/ProblemsState.ts'
import type { VisibleProblem } from '../VisibleProblem/VisibleProblem.ts'
import * as GetVisibleProblems from '../GetVisibleProblems/GetVisibleProblems.ts'

export const getFocusedProblem = (state: ProblemsState): VisibleProblem | undefined => {
  const { collapsedUris, fileIconCache, filterValue, focusedIndex, problems, showErrors, showInfos, showWarnings, viewMode } = state
  if (focusedIndex < 0) {
    return undefined
  }
  const visibleProblems = GetVisibleProblems.getVisibleProblems(
    problems,
    fileIconCache,
    collapsedUris,
    focusedIndex,
    filterValue,
    focusedIndex,
    focusedIndex + 1,
    viewMode,
    showErrors,
    showWarnings,
    showInfos,
  )
  return visibleProblems[0]
}
