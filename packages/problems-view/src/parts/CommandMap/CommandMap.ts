import * as ViewletRegistry from '@lvce-editor/viewlet-registry'
import { clearFilter } from '../ClearFilter/ClearFilter.ts'
import { collapseAll } from '../CollapseAll/CollapseAll.ts'
import * as CopyMessage from '../CopyMessage/CopyMessage.ts'
import * as Create from '../Create/Create.ts'
import * as Diff2 from '../Diff2/Diff2.ts'
import * as Dispose from '../Dispose/Dispose.ts'
import { focusFirst } from '../FocusFirst/FocusFirst.ts'
import * as FocusIndex from '../FocusIndex/FocusIndex.ts'
import { focusLast } from '../FocusLast/FocusLast.ts'
import { focusNext } from '../FocusNext/FocusNext.ts'
import { focusPrevious } from '../FocusPrevious/FocusPrevious.ts'
import { getComponentDom } from '../GetComponentDom/GetComponentDom.ts'
import { getComponentState } from '../GetComponentState/GetComponentState.ts'
import * as GetKeyBindings from '../GetKeyBindings/GetKeyBindings.ts'
import { getMenuEntries2 } from '../GetMenuEntries2/GetMenuEntries2.ts'
import { getMenuIds } from '../GetMenuIds/GetMenuIds.ts'
import { getProblemsSummary } from '../GetProblemsSummary/GetProblemsSummary.ts'
import { handleActiveEditorChange, handleDiagnosticsChange } from '../HandleActiveEditorChange/HandleActiveEditorChange.ts'
import * as HandleArrowLeft from '../HandleArrowLeft/HandleArrowLeft.ts'
import * as HandleArrowRight from '../HandleArrowRight/HandleArrowRight.ts'
import * as HandleBlur from '../HandleBlur/HandleBlur.ts'
import { handleClickMoreFilters } from '../HandleClickMoreFilters/HandleClickMoreFilters.ts'
import { handleColumnResizeStart, handleColumnResizeMove, handleColumnResizeEnd } from '../HandleColumnResize/HandleColumnResize.ts'
import { handleContextMenu } from '../HandleContextMenu/HandleContextMenu.ts'
import * as HandleFilterInput from '../HandleFilterInput/HandleFilterInput.ts'
import { handleIconThemeChange } from '../HandleIconThemeChange/HandleIconThemeChange.ts'
import * as HandleMessagePort from '../HandleMessagePort/HandleMessagePort.ts'
import { handleProblemActionClick } from '../HandleProblemActionClick/HandleProblemActionClick.ts'
import { handleProblemClick } from '../HandleProblemClick/HandleProblemClick.ts'
import { handleScrollBarCaptureLost } from '../HandleScrollBarCaptureLost/HandleScrollBarCaptureLost.ts'
import { handleScrollBarClick } from '../HandleScrollBarClick/HandleScrollBarClick.ts'
import { handleScrollBarMove } from '../HandleScrollBarMove/HandleScrollBarMove.ts'
import { handleWheel } from '../HandleWheel/HandleWheel.ts'
import { handleWorkspaceChange, resetWorkspace } from '../HandleWorkspaceChange/HandleWorkspaceChange.ts'
import { loadContent } from '../LoadContent/LoadContent.ts'
import * as WrapCommand from '../ProblemsStates/ProblemsStates.ts'
import { getCommandIds } from '../ProblemsStates/ProblemsStates.ts'
import * as Render2 from '../Render2/Render2.ts'
import { renderActions } from '../RenderActions/RenderActions.ts'
import { renderEventListeners } from '../RenderEventListeners/RenderEventListeners.ts'
import * as Resize from '../Resize/Resize.ts'
import * as SaveState from '../SaveState/SaveState.ts'
import { setComponentState } from '../SetComponentState/SetComponentState.ts'
import { toggleFileGroup } from '../ToggleFileGroup/ToggleFileGroup.ts'
import { toggleShowErrors } from '../ToggleShowErrors/ToggleShowErrors.ts'
import { toggleShowInfos } from '../ToggleShowInfos/ToggleShowInfos.ts'
import { toggleShowWarnings } from '../ToggleShowWarnings/ToggleShowWarnings.ts'
import { viewAsList } from '../ViewAsList/ViewAsList.ts'
import { viewAsTable } from '../ViewAsTable/ViewAsTable.ts'

const handleDirectMessagePort = (port: MessagePort, setAsRendererProcess = true): Promise<void> =>
  HandleMessagePort.handleMessagePort(port, commandMap, setAsRendererProcess)

const getComponentDomForUid = (uid: number): ReturnType<typeof getComponentDom> => getComponentDom(WrapCommand.get(uid).newState)

export const commandMap = {
  'Problems.clearFilter': WrapCommand.wrapCommand(clearFilter),
  'Problems.collapseAll': WrapCommand.wrapCommand(collapseAll),
  'Problems.copyMessage': WrapCommand.wrapCommand(CopyMessage.copyMessage),
  'Problems.create': Create.create,
  'Problems.diff2': Diff2.diff2,
  'Problems.dispose': Dispose.dispose,
  'Problems.focusFirst': WrapCommand.wrapCommand(focusFirst),
  'Problems.focusIndex': WrapCommand.wrapCommand(FocusIndex.focusIndex),
  'Problems.focusLast': WrapCommand.wrapCommand(focusLast),
  'Problems.focusNext': WrapCommand.wrapCommand(focusNext),
  'Problems.focusPrevious': WrapCommand.wrapCommand(focusPrevious),
  'Problems.getCommandIds': getCommandIds,
  'Problems.getComponentDom': getComponentDomForUid,
  'Problems.getComponentState': getComponentState,
  'Problems.getKeyBindings': GetKeyBindings.getKeyBindings,
  'Problems.getMenuEntries2': WrapCommand.wrapGetter(getMenuEntries2),
  'Problems.getMenuIds': getMenuIds,
  'Problems.getProblemsSummary': getProblemsSummary,
  'Problems.handleActiveEditorChange': WrapCommand.wrapCommand(handleActiveEditorChange),
  'Problems.handleArrowLeft': WrapCommand.wrapCommand(HandleArrowLeft.handleArrowLeft),
  'Problems.handleArrowRight': WrapCommand.wrapCommand(HandleArrowRight.handleArrowRight),
  'Problems.handleBlur': WrapCommand.wrapCommand(HandleBlur.handleBlur),
  'Problems.handleClickAt': WrapCommand.wrapCommand(handleProblemClick),
  'Problems.handleClickMoreFilters': WrapCommand.wrapCommand(handleClickMoreFilters),
  'Problems.handleColumnResizeEnd': WrapCommand.wrapCommand(handleColumnResizeEnd),
  'Problems.handleColumnResizeMove': WrapCommand.wrapCommand(handleColumnResizeMove),
  'Problems.handleColumnResizeStart': WrapCommand.wrapCommand(handleColumnResizeStart),
  'Problems.handleContextMenu': WrapCommand.wrapCommand(handleContextMenu),
  'Problems.handleDiagnosticsChange': WrapCommand.wrapCommand(handleDiagnosticsChange),
  'Problems.handleFilterInput': WrapCommand.wrapCommand(HandleFilterInput.handleFilterInput),
  'Problems.handleIconThemeChange': WrapCommand.wrapCommand(handleIconThemeChange),
  'Problems.handleMessagePort': handleDirectMessagePort,
  'Problems.handleProblemActionClick': WrapCommand.wrapCommand(handleProblemActionClick),
  'Problems.handleScrollBarCaptureLost': WrapCommand.wrapCommand(handleScrollBarCaptureLost),
  'Problems.handleScrollBarClick': WrapCommand.wrapCommand(handleScrollBarClick),
  'Problems.handleScrollBarMove': WrapCommand.wrapCommand(handleScrollBarMove),
  'Problems.handleWheel': WrapCommand.wrapCommand(handleWheel),
  'Problems.handleWorkspaceChange': WrapCommand.wrapCommand(handleWorkspaceChange),
  'Problems.loadContent': WrapCommand.wrapCommand(loadContent),
  'Problems.render2': Render2.render2,
  'Problems.renderActions': renderActions,
  'Problems.renderEventListeners': renderEventListeners,
  'Problems.resetWorkspace': WrapCommand.wrapCommand(resetWorkspace),
  'Problems.resize': Resize.resize,
  'Problems.saveState': WrapCommand.wrapGetter(SaveState.saveState),
  'Problems.setComponentState': setComponentState,
  'Problems.terminate': ViewletRegistry.terminate,
  'Problems.toggleFileGroup': WrapCommand.wrapCommand(toggleFileGroup),
  'Problems.toggleShowErrors': WrapCommand.wrapCommand(toggleShowErrors),
  'Problems.toggleShowInfos': WrapCommand.wrapCommand(toggleShowInfos),
  'Problems.toggleShowWarnings': WrapCommand.wrapCommand(toggleShowWarnings),
  'Problems.viewAsList': WrapCommand.wrapCommand(viewAsList),
  'Problems.viewAsTable': WrapCommand.wrapCommand(viewAsTable),
}
