import type { ProblemAction } from '../ProblemAction/ProblemAction.ts'

export interface Problem {
  readonly actions?: readonly ProblemAction[]
  readonly code: string | number
  readonly columnIndex: number
  readonly count: number
  readonly fileName: string
  readonly level: number
  readonly listItemType: number
  readonly message: string
  readonly posInSet: number
  readonly rowIndex: number
  readonly setSize: number
  readonly source: string
  readonly targetUri?: string
  readonly type: number
  readonly uri: string
}
