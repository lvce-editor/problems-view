import type { ProblemsState } from '../ProblemsState/ProblemsState.ts'
import * as ProblemsStates from '../ProblemsStates/ProblemsStates.ts'

const isProblemsState = (state: unknown): state is ProblemsState => {
  return Boolean(state) && typeof state === 'object' && !Array.isArray(state)
}

const applyComponentState = (currentState: ProblemsState, state: unknown): ProblemsState => {
  if (!isProblemsState(state)) {
    throw new TypeError('Problems state must be an object')
  }
  const { uid } = state
  const { uid: currentUid } = currentState
  if (uid !== currentUid) {
    throw new Error(`Problems state uid must remain ${currentUid}`)
  }
  return state
}

export const setComponentState = ProblemsStates.wrapCommand(applyComponentState)
