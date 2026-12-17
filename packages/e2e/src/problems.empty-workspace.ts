import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.empty-workspace'

export const test: Test = async ({ Command, expect, FileSystem, Locator, Panel }) => {
  const tmpDir = await FileSystem.getTmpDir()
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', tmpDir)

  await Panel.openProblems()

  const problemsView = Locator('.Viewlet.Problems')
  await expect(problemsView).toHaveText('No problems have been detected in the workspace.')
}
