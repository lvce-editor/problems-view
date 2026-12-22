import { expect, test } from '@jest/globals'
import { text, VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { VisibleProblem } from '../src/parts/VisibleProblem/VisibleProblem.ts'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { getProblemsTableRowVirtualDom } from '../src/parts/GetProblemsTableRowVirtualDom/GetProblemsTableRowVirtualDom.ts'
import * as ProblemType from '../src/parts/ProblemType/ProblemType.ts'

const problem: VisibleProblem = {
  code: 'TS7016',
  columnIndex: 1,
  count: 1,
  fileName: '',
  filterValueLength: 0,
  icon: '',
  isActive: false,
  isCollapsed: false,
  isEven: true,
  level: 2,
  listItemType: 1,
  message: 'Could not find a declaration file',
  messageMatchIndex: -1,
  posInSet: 1,
  rowIndex: 1,
  setSize: 1,
  source: 'ts',
  sourceMatchIndex: -1,
  type: ProblemType.Error,
  uri: '/test/file.ts',
  uriMatchIndex: -1,
}

test('renders diagnostic actions in the message cell', () => {
  const dom = getProblemsTableRowVirtualDom({
    ...problem,
    actions: [{ args: [], command: 'ts.installDependencies', label: 'Install Dependencies' }],
  })
  const messageIndex = dom.findIndex((node) => node.text === problem.message)
  expect(dom[messageIndex - 1]).toStrictEqual({ childCount: 2, className: ClassNames.ProblemsTableRowItem, type: VirtualDomElements.Div })
  expect(dom.slice(messageIndex + 1, messageIndex + 4)).toStrictEqual([
    { childCount: 1, className: ClassNames.ProblemActions, type: VirtualDomElements.Span },
    {
      childCount: 1,
      className: ClassNames.ProblemAction,
      'data-action': '0',
      name: 'Install Dependencies',
      onClick: DomEventListenerFunctions.HandleProblemActionClick,
      tabIndex: -1,
      type: VirtualDomElements.Button,
    },
    text('Install Dependencies'),
  ])
})

test('renders the message cell without actions', () => {
  const dom = getProblemsTableRowVirtualDom(problem)
  const messageIndex = dom.findIndex((node) => node.text === problem.message)
  expect(dom[messageIndex - 1]).toStrictEqual({ childCount: 1, className: ClassNames.ProblemsTableRowItem, type: VirtualDomElements.Div })
  expect(dom.some((node) => node.className === ClassNames.ProblemActions)).toBe(false)
})
