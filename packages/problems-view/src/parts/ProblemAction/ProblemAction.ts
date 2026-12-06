export interface ProblemAction {
  readonly args: readonly unknown[]
  readonly command: string
  readonly label: string
}
