import type { ProblemsState } from '../ProblemsState/ProblemsState.ts'
import { getFocusedProblem } from '../GetFocusedProblem/GetFocusedProblem.ts'
import { handleClickAt } from '../HandleClickAt/HandleClickAt.ts'
import * as ProblemListItemType from '../ProblemListItemType/ProblemListItemType.ts'
import * as RendererWorker from '../RendererWorker/RendererWorker.ts'

const actionIndexRegex = /^\d+$/

const getActionIndex = (value: unknown): number => {
  if (typeof value !== 'string' || !actionIndexRegex.test(value)) {
    return -1
  }
  return Math.trunc(Number(value))
}

export const handleProblemActionClick = async (
  state: ProblemsState,
  actionIndex: unknown,
  eventX: number,
  eventY: number,
): Promise<ProblemsState> => {
  const newState = handleClickAt(state, eventX, eventY)
  const problem = getFocusedProblem(newState)
  if (!problem || problem.listItemType !== ProblemListItemType.Item) {
    return newState
  }
  const action = problem.actions?.[getActionIndex(actionIndex)]
  if (!action) {
    return newState
  }
  try {
    await RendererWorker.executeExtensionCommand(action.command, action.args, newState.applicationId)
  } catch (error) {
    await RendererWorker.showErrorDialog(error)
  }
  return newState
}
