import type { ProblemsState } from '../ProblemsState/ProblemsState.ts'
import * as GetVisibleProblemCount from '../GetVisibleProblemCount/GetVisibleProblemCount.ts'

export const getProblemCount = (state: ProblemsState): number => {
  const { collapsedUris, filterValue, problems, showErrors, showInfos, showWarnings, viewMode } = state
  return GetVisibleProblemCount.getVisibleProblemCount(problems, collapsedUris, filterValue, viewMode, showErrors, showWarnings, showInfos)
}
