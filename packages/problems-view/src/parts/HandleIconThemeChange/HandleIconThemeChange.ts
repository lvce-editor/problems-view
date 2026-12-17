import type { ProblemsState } from '../ProblemsState/ProblemsState.ts'
import * as GetFileIcons from '../GetFileIcons/GetFileIcons.ts'

export const handleIconThemeChange = async (state: ProblemsState): Promise<ProblemsState> => {
  const { problems } = state
  const fileIconCache = await GetFileIcons.getFileIcons(problems, {})
  return {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- wrapCommand commands return a full state; this repo has no AsyncCommandContext commands yet.
    ...state,
    fileIconCache,
  }
}
