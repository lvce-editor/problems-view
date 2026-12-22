import { test, expect } from '@jest/globals'
import { VirtualDomElements, AriaRoles } from '@lvce-editor/virtual-dom-worker'
import type { VisibleProblem } from '../src/parts/VisibleProblem/VisibleProblem.ts'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { getProblemVirtualDom } from '../src/parts/GetProblemsListItemVirtualDom/GetProblemsListItemVirtualDom.ts'
import * as ProblemListItemType from '../src/parts/ProblemListItemType/ProblemListItemType.ts'
import * as ProblemType from '../src/parts/ProblemType/ProblemType.ts'

const baseProblem: Omit<VisibleProblem, 'listItemType' | 'isCollapsed' | 'isActive' | 'icon' | 'filterValueLength'> = {
  code: 'TS100',
  columnIndex: 5,
  count: 2,
  fileName: '',
  isEven: false,
  level: 1,
  message: 'Syntax error',
  messageMatchIndex: -1,
  posInSet: 1,
  rowIndex: 10,
  setSize: 1,
  source: 'TypeScript',
  sourceMatchIndex: -1,
  type: ProblemType.Error,
  uri: '/path/to/file.ts',
  uriMatchIndex: -1,
}

test('getProblemVirtualDom returns correct dom for Expanded', () => {
  const problem: VisibleProblem = {
    ...baseProblem,
    filterValueLength: 0,
    icon: 'icon-ts',
    isActive: true,
    isCollapsed: false,
    isEven: false,
    listItemType: ProblemListItemType.Expanded,
  }
  const dom = getProblemVirtualDom(problem)
  const expectedDom = [
    {
      ariaExpanded: true,
      ariaLevel: 1,
      ariaPosInSet: 1,
      ariaSelected: true,
      ariaSetSize: 1,
      childCount: 5,
      className: `${ClassNames.Problem} Indent-1rem ${ClassNames.ProblemSelected}`,
      role: AriaRoles.TreeItem,
      tabIndex: 0,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      className: `${ClassNames.Chevron} MaskIconChevronDown `,
      type: VirtualDomElements.Div,
    },
    {
      alt: '',
      childCount: 0,
      className: ClassNames.FileIcon,
      role: AriaRoles.None,
      src: 'icon-ts',
      type: VirtualDomElements.Img,
    },
    {
      childCount: 1,
      className: ClassNames.Label,
      'data-uri': '/path/to/file.ts',
      type: VirtualDomElements.Span,
    },
    {
      childCount: 0,
      text: '',
      type: 12,
    },
    {
      childCount: 1,
      className: ClassNames.LabelDetail,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      text: 'path/to',
      type: 12,
    },
    {
      childCount: 1,
      className: `Badge ${ClassNames.ProblemBadge}`,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      text: '2',
      type: 12,
    },
  ]
  expect(dom).toStrictEqual(expectedDom)
})

test('getProblemVirtualDom returns correct dom for Collapsed', () => {
  const problem: VisibleProblem = {
    ...baseProblem,
    filterValueLength: 0,
    icon: 'icon-ts',
    isActive: false,
    isCollapsed: true,
    isEven: true,
    listItemType: ProblemListItemType.Collapsed,
  }
  const dom = getProblemVirtualDom(problem)
  const expectedDom = [
    {
      ariaExpanded: false,
      ariaLevel: 1,
      ariaPosInSet: 1,
      ariaSelected: false,
      ariaSetSize: 1,
      childCount: 5,
      className: `${ClassNames.Problem} Indent-1rem`,
      role: AriaRoles.TreeItem,
      tabIndex: -1,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      className: `${ClassNames.Chevron} MaskIconChevronRight `,
      type: VirtualDomElements.Div,
    },
    {
      alt: '',
      childCount: 0,
      className: ClassNames.FileIcon,
      role: AriaRoles.None,
      src: 'icon-ts',
      type: VirtualDomElements.Img,
    },
    {
      childCount: 1,
      className: ClassNames.Label,
      'data-uri': '/path/to/file.ts',
      type: VirtualDomElements.Span,
    },
    {
      childCount: 0,
      text: '',
      type: 12,
    },
    {
      childCount: 1,
      className: ClassNames.LabelDetail,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      text: 'path/to',
      type: 12,
    },
    {
      childCount: 1,
      className: `Badge ${ClassNames.ProblemBadge}`,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      text: '2',
      type: 12,
    },
  ]
  expect(dom).toStrictEqual(expectedDom)
})

test('getProblemVirtualDom does not render an empty file icon', () => {
  const problem: VisibleProblem = {
    ...baseProblem,
    filterValueLength: 0,
    icon: '',
    isActive: false,
    isCollapsed: true,
    isEven: true,
    listItemType: ProblemListItemType.Collapsed,
  }

  const dom = getProblemVirtualDom(problem)

  expect(dom[0].childCount).toBe(4)
  expect(dom.some((node) => node.className === ClassNames.FileIcon)).toBe(false)
})

test('getProblemVirtualDom returns correct dom for Item without filter highlight', () => {
  const problem: VisibleProblem = {
    ...baseProblem,
    fileName: 'file.ts',
    filterValueLength: 0,
    icon: 'icon-ts',
    isActive: false,
    isCollapsed: false,
    isEven: false,
    listItemType: ProblemListItemType.Item,
  }
  const dom = getProblemVirtualDom(problem)
  const expectedDom = [
    {
      ariaLevel: 1,
      ariaPosInSet: 1,
      ariaSelected: false,
      ariaSetSize: 1,
      childCount: 3,
      className: `${ClassNames.Problem} Indent-2rem`,
      role: AriaRoles.TreeItem,
      tabIndex: -1,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      className: `${ClassNames.ProblemsIcon} ${ClassNames.ProblemsErrorIcon}`,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: ClassNames.ProblemLabel,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      text: 'Syntax error',
      type: 12,
    },
    {
      childCount: 2,
      className: ClassNames.ProblemAt,
      type: VirtualDomElements.Span,
    },
    {
      childCount: 0,
      text: 'TypeScript(TS100) ',
      type: 12,
    },
    {
      childCount: 0,
      text: '[Ln 11, Col 6]',
      type: 12,
    },
  ]
  expect(dom).toStrictEqual(expectedDom)
})

test('getProblemVirtualDom displays zero-based diagnostic indexes as one-based coordinates', () => {
  const problem: VisibleProblem = {
    ...baseProblem,
    columnIndex: 0,
    filterValueLength: 0,
    icon: 'icon-ts',
    isActive: false,
    isCollapsed: false,
    isEven: false,
    listItemType: ProblemListItemType.Item,
    rowIndex: 0,
  }
  const dom = getProblemVirtualDom(problem)
  expect(dom.at(-1)).toStrictEqual({
    childCount: 0,
    text: '[Ln 1, Col 1]',
    type: VirtualDomElements.Text,
  })
})

test('getProblemVirtualDom returns correct dom for Item with filter highlight', () => {
  const problem: VisibleProblem = {
    ...baseProblem,
    filterValueLength: 6,
    icon: 'icon-ts',
    isActive: false,
    isCollapsed: false,
    isEven: false,
    listItemType: ProblemListItemType.Item,
    message: 'Syntax error',
    messageMatchIndex: 0,
  }
  const dom = getProblemVirtualDom(problem)
  const expectedDom = [
    {
      ariaLevel: 1,
      ariaPosInSet: 1,
      ariaSelected: false,
      ariaSetSize: 1,
      childCount: 3,
      className: `${ClassNames.Problem} Indent-2rem`,
      role: AriaRoles.TreeItem,
      tabIndex: -1,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      className: `${ClassNames.ProblemsIcon} ${ClassNames.ProblemsErrorIcon}`,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 3,
      className: ClassNames.ProblemLabel,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      text: '',
      type: 12,
    },
    {
      childCount: 1,
      className: ClassNames.Highlight,
      type: VirtualDomElements.Span,
    },
    {
      childCount: 0,
      text: 'Syntax',
      type: 12,
    },
    {
      childCount: 0,
      text: ' error',
      type: 12,
    },
    {
      childCount: 2,
      className: ClassNames.ProblemAt,
      type: VirtualDomElements.Span,
    },
    {
      childCount: 0,
      text: 'TypeScript(TS100) ',
      type: 12,
    },
    {
      childCount: 0,
      text: '[Ln 11, Col 6]',
      type: 12,
    },
  ]
  expect(dom).toStrictEqual(expectedDom)
})

test('getProblemVirtualDom leaves message unchanged when filter matches source', () => {
  const problem: VisibleProblem = {
    ...baseProblem,
    filterValueLength: 10,
    icon: 'icon-ts',
    isActive: false,
    isCollapsed: false,
    isEven: false,
    listItemType: ProblemListItemType.Item,
    messageMatchIndex: -1,
    sourceMatchIndex: 0,
  }
  const dom = getProblemVirtualDom(problem)
  const labelIndex = dom.findIndex((node) => node.className === ClassNames.ProblemLabel)
  expect(dom.slice(labelIndex, labelIndex + 2)).toStrictEqual([
    {
      childCount: 1,
      className: ClassNames.ProblemLabel,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      text: 'Syntax error',
      type: VirtualDomElements.Text,
    },
  ])
})

test('getProblemVirtualDom renders diagnostic actions as buttons', () => {
  const problem: VisibleProblem = {
    ...baseProblem,
    actions: [
      { args: [], command: 'xyz.install', label: 'Install Dependencies' },
      { args: [], command: 'xyz.ignore', label: 'Ignore' },
    ],
    filterValueLength: 0,
    icon: '',
    isActive: false,
    isCollapsed: false,
    level: 2,
    listItemType: ProblemListItemType.Item,
  }
  const dom = getProblemVirtualDom(problem)
  expect(dom[0].childCount).toBe(4)
  expect(dom.slice(-5)).toStrictEqual([
    { childCount: 2, className: ClassNames.ProblemActions, type: VirtualDomElements.Span },
    {
      childCount: 1,
      className: ClassNames.ProblemAction,
      'data-action': '0',
      name: 'Install Dependencies',
      onClick: DomEventListenerFunctions.HandleProblemActionClick,
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    { childCount: 0, text: 'Install Dependencies', type: VirtualDomElements.Text },
    {
      childCount: 1,
      className: ClassNames.ProblemAction,
      'data-action': '1',
      name: 'Ignore',
      onClick: DomEventListenerFunctions.HandleProblemActionClick,
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    { childCount: 0, text: 'Ignore', type: VirtualDomElements.Text },
  ])
})

test('getProblemVirtualDom omits the actions container without actions', () => {
  const problem: VisibleProblem = {
    ...baseProblem,
    actions: [],
    filterValueLength: 0,
    icon: '',
    isActive: false,
    isCollapsed: false,
    level: 2,
    listItemType: ProblemListItemType.Item,
  }
  const dom = getProblemVirtualDom(problem)
  expect(dom[0].childCount).toBe(3)
  expect(dom.some((node) => node.className === ClassNames.ProblemActions)).toBe(false)
})
