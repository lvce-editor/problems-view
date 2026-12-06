import type { ProblemsState } from '../ProblemsState/ProblemsState.ts'
import { getFocusedProblem } from '../GetFocusedProblem/GetFocusedProblem.ts'
import { handleClickAt } from '../HandleClickAt/HandleClickAt.ts'
import * as ProblemListItemType from '../ProblemListItemType/ProblemListItemType.ts'
import * as RendererWorker from '../RendererWorker/RendererWorker.ts'
import { toggleFileGroup } from '../ToggleFileGroup/ToggleFileGroup.ts'
import { updateVirtualList } from '../UpdateVirtualList/UpdateVirtualList.ts'

export const handleProblemClick = async (state: ProblemsState, eventX: number, eventY: number): Promise<ProblemsState> => {
  const newState = handleClickAt(state, eventX, eventY)
  const { applicationId } = newState
  const problem = getFocusedProblem(newState)
  if (!problem) {
    return newState
  }
  if (problem.listItemType !== ProblemListItemType.Item) {
    return updateVirtualList(toggleFileGroup(newState, problem.uri))
  }
  const { columnIndex, rowIndex, targetUri, uri } = problem
  await RendererWorker.openUri(
    {
      initialCursorPosition: { columnIndex, highlightProblem: true, rowIndex },
      shouldFocus: false,
      uri: targetUri || uri,
    },
    applicationId,
  )
  return newState
}
