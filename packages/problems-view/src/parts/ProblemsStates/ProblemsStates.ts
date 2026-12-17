import * as ViewletRegistry from '@lvce-editor//viewlet-registry'
import type { ProblemsState } from '../ProblemsState/ProblemsState.ts'

export const { clear, dispose, get, getCommandIds, registerCommands, set, wrapCommand, wrapGetter } = ViewletRegistry.create<ProblemsState>()
