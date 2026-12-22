import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.empty-workspace'

export const test: Test = async ({ Command, expect, FileSystem, Locator, Panel }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await Command.execute('Workspace.setUri', tmpDir)

  await Panel.openProblems()

  const problemsView = Locator('.Viewlet.Problems')
  await expect(problemsView).toHaveText('No problems have been detected in the workspace.')
}
