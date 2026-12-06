import { type VirtualDomNode, AriaRoles, text, VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { VisibleProblem } from '../VisibleProblem/VisibleProblem.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as GetBadgeVirtualDom from '../GetBadgeVirtualDom/GetBadgeVirtualDom.ts'
import * as GetChevronVirtualDom from '../GetChevronVirtualDom/GetChevronVirtualDom.ts'
import * as GetDiagnosticActionsVirtualDom from '../GetDiagnosticActionsVirtualDom/GetDiagnosticActionsVirtualDom.ts'
import * as GetFileIconVirtualDom from '../GetFileIconVirtualDom/GetFileIconVirtualDom.ts'
import * as GetProblemClassName from '../GetProblemClassName/GetProblemClassName.ts'
import * as GetProblemsIconVirtualDom from '../GetProblemsIconVirtualDom/GetProblemsIconVirtualDom.ts'
import * as GetProblemSourceDetail from '../GetProblemSourceDetail/GetProblemSourceDetail.ts'
import * as GetRelativeParentUri from '../GetRelativeParentUri/GetRelativeParentUri.ts'
import * as ProblemListItemType from '../ProblemListItemType/ProblemListItemType.ts'
import * as ViewletProblemsStrings from '../ProblemStrings/ProblemStrings.ts'

const labelNode: VirtualDomNode = {
  childCount: 1,
  className: ClassNames.Label,
  type: VirtualDomElements.Span,
}

const labelDetailNode: VirtualDomNode = {
  childCount: 1,
  className: ClassNames.LabelDetail,
  type: VirtualDomElements.Div,
}

const highlightNode: VirtualDomNode = {
  childCount: 1,
  className: ClassNames.Highlight,
  type: VirtualDomElements.Span,
}

const problemAtNode: VirtualDomNode = {
  childCount: 2,
  className: ClassNames.ProblemAt,
  type: VirtualDomElements.Span,
}

export const getProblemVirtualDom = (problem: VisibleProblem, workspaceUri = ''): readonly VirtualDomNode[] => {
  const {
    actions,
    code,
    columnIndex,
    fileName,
    filterValueLength,
    icon,
    isActive,
    isCollapsed,
    level,
    listItemType,
    message,
    messageMatchIndex,
    posInSet,
    rowIndex,
    setSize,
    source,
    type,
    uri,
  } = problem
  const className = GetProblemClassName.getProblemClassName(listItemType, level, isActive)
  if (listItemType === ProblemListItemType.Expanded || listItemType === ProblemListItemType.Collapsed) {
    const fileIconDom = icon ? [GetFileIconVirtualDom.getFileIconVirtualDom(icon)] : []
    return [
      {
        ariaExpanded: !isCollapsed,
        ariaLevel: level,
        ariaPosInSet: posInSet,
        ariaSelected: isActive,
        ariaSetSize: setSize,
        childCount: 4 + fileIconDom.length,
        className,
        role: AriaRoles.TreeItem,
        tabIndex: isActive ? 0 : -1,
        type: VirtualDomElements.Div,
      },
      listItemType === ProblemListItemType.Collapsed
        ? GetChevronVirtualDom.getChevronRightVirtualDom()
        : GetChevronVirtualDom.getChevronDownVirtualDom(),
      ...fileIconDom,
      {
        ...labelNode,
        'data-uri': uri,
      },
      text(fileName),
      labelDetailNode,
      text(GetRelativeParentUri.getRelativeParentUri(uri, workspaceUri)),
      ...GetBadgeVirtualDom.getBadgeVirtualDom(ClassNames.ProblemBadge, problem.count),
    ]
  }
  const lineColumn = ViewletProblemsStrings.atLineColumn(rowIndex + 1, columnIndex + 1)
  const label = {
    childCount: 1,
    className: ClassNames.ProblemLabel,
    type: VirtualDomElements.Div,
  }
  const actionsDom = GetDiagnosticActionsVirtualDom.getDiagnosticActionsVirtualDom(actions)
  const dom: VirtualDomNode[] = [
    {
      ariaLevel: level,
      ariaPosInSet: posInSet,
      ariaSelected: isActive,
      ariaSetSize: setSize,
      childCount: actionsDom.length > 0 ? 4 : 3,
      className,
      role: AriaRoles.TreeItem,
      tabIndex: isActive ? 0 : -1,
      type: VirtualDomElements.Div,
    },
    GetProblemsIconVirtualDom.getProblemsIconVirtualDom(type),
    label,
  ]
  if (filterValueLength && messageMatchIndex >= 0) {
    const before = message.slice(0, messageMatchIndex)
    const middle = message.slice(messageMatchIndex, messageMatchIndex + filterValueLength)
    const after = message.slice(messageMatchIndex + filterValueLength)
    label.childCount += 2
    dom.push(text(before), highlightNode, text(middle), text(after))
  } else {
    dom.push(text(message))
  }
  dom.push(problemAtNode, text(GetProblemSourceDetail.getProblemSourceDetail(source, code)), text(lineColumn), ...actionsDom)
  return dom
}
