import type { ProblemAction } from '../ProblemAction/ProblemAction.ts'

const isNonEmptyString = (value: unknown): value is string => {
  return typeof value === 'string' && value.trim() !== ''
}

const toProblemAction = (value: unknown): ProblemAction | undefined => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return undefined
  }
  const { args, command, label } = value as Record<string, unknown>
  if (!isNonEmptyString(label) || !isNonEmptyString(command)) {
    return undefined
  }
  if (args !== undefined && !Array.isArray(args)) {
    return undefined
  }
  return {
    args: args ?? [],
    command,
    label,
  }
}

// Diagnostics come from extensions, so invalid actions are ignored instead of breaking the problems view.
export const getDiagnosticActions = (actions: unknown): readonly ProblemAction[] => {
  if (!Array.isArray(actions)) {
    return []
  }
  const problemActions: ProblemAction[] = []
  for (const action of actions) {
    const problemAction = toProblemAction(action)
    if (problemAction) {
      problemActions.push(problemAction)
    }
  }
  return problemActions
}
