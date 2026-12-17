import * as ProblemsRequest from '../ProblemsRequest/ProblemsRequest.ts'
import * as ProblemsStates from '../ProblemsStates/ProblemsStates.ts'

export const dispose = (uid: number): void => {
  ProblemsStates.dispose(uid)
  ProblemsRequest.disposeProblemsRequest(uid)
}
