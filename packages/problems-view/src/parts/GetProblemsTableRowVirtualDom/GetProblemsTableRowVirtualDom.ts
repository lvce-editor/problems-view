import type { VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import { mergeClassNames, text, VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { VisibleProblem } from '../VisibleProblem/VisibleProblem.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as GetDiagnosticActionsVirtualDom from '../GetDiagnosticActionsVirtualDom/GetDiagnosticActionsVirtualDom.ts'
import * as GetProblemsIconVirtualDom from '../GetProblemsIconVirtualDom/GetProblemsIconVirtualDom.ts'
import * as GetProblemSourceDetail from '../GetProblemSourceDetail/GetProblemSourceDetail.ts'

const rowItemNode: VirtualDomNode = {
  childCount: 1,
  className: ClassNames.ProblemsTableRowItem,
  type: VirtualDomElements.Div,
}

const getClassName = (isEven: boolean): string => {
  if (isEven) {
    return ClassNames.ProblemsTableRow
  }
  return ClassNames.ProblemsTableOddRow
}

export const getProblemsTableRowVirtualDom = (problem: VisibleProblem): readonly VirtualDomNode[] => {
  const { actions, code, isActive, isEven, message, source, type, uri } = problem
  // TODO problems are grouped by uri, depending
  // on which renderer is used the data needs to look different
  if (!message) {
    return []
  }
  const actionsDom = GetDiagnosticActionsVirtualDom.getDiagnosticActionsVirtualDom(actions)
  const dom = [
    {
      childCount: 5,
      className: mergeClassNames(getClassName(isEven), isActive ? ClassNames.ProblemSelected : ''),
      tabIndex: isActive ? 0 : -1,
      type: VirtualDomElements.Div,
    },
    rowItemNode,
    GetProblemsIconVirtualDom.getProblemsIconVirtualDom(type),
    rowItemNode,
    text(GetProblemSourceDetail.getProblemSourceDetail(source, code)),
    {
      ...rowItemNode,
      childCount: actionsDom.length > 0 ? 2 : 1,
    },
    text(message),
    ...actionsDom,
    rowItemNode,
    text(uri),
    rowItemNode,
    text(source),
  ]
  return dom
}
