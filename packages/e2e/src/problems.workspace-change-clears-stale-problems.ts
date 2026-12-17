import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.workspace-change-clears-stale-problems'

export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, Main, Panel }) => {
  const tmpDir = await FileSystem.getTmpDir()
  const oldWorkspace = `${tmpDir}/old-workspace`
  const newWorkspace = `${tmpDir}/new-workspace`
  const oldFile = `${oldWorkspace}/file.xyz`
  await FileSystem.setFiles([
    { content: 'old workspace', uri: oldFile },
    { content: 'new workspace', uri: `${newWorkspace}/file.txt` },
  ])
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', oldWorkspace)
  await Extension.addWebExtension(import.meta.resolve(`../fixtures/problems.one-problem`))
  await Main.openUri(oldFile)
  await Panel.openProblems()

  const problems = Locator('.Problem')
  const problemsView = Locator('.Viewlet.Problems')
  await expect(problems).toHaveCount(2)

  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', newWorkspace)

  await expect(problemsView).toHaveText('No problems have been detected in the workspace.')
  await expect(problems).toHaveCount(0)
}
