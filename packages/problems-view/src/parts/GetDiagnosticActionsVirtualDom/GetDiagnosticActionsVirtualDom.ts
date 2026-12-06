import type { VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import { text, VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { ProblemAction } from '../ProblemAction/ProblemAction.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'

const getActionVirtualDom = (action: ProblemAction, index: number): readonly VirtualDomNode[] => {
  return [
    {
      childCount: 1,
      className: ClassNames.ProblemAction,
      'data-action': String(index),
      name: action.label,
      onClick: DomEventListenerFunctions.HandleProblemActionClick,
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text(action.label),
  ]
}

export const getDiagnosticActionsVirtualDom = (actions: readonly ProblemAction[] | undefined): readonly VirtualDomNode[] => {
  if (!actions || actions.length === 0) {
    return []
  }
  return [
    {
      childCount: actions.length,
      className: ClassNames.ProblemActions,
      type: VirtualDomElements.Span,
    },
    ...actions.flatMap(getActionVirtualDom),
  ]
}
