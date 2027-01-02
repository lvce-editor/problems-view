import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.action-error-string'

export const test: Test = async ({ expect, Extension, FileSystem, Locator, Main, Panel, Workspace }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.actions'))
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/rejects-string.xyz`, 'content 1')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/rejects-string.xyz`)
  await Panel.openProblems()
  const action = Locator('.Problem .ProblemAction')
  await expect(action).toHaveText('Fix Problem')

  // act
  // eslint-disable-next-line e2e/no-direct-click -- Diagnostic actions are buttons inside problem rows.
  await action.click()

  // assert
  const dialog = Locator('.DialogContent')
  await expect(dialog).toBeVisible()
  // The extension host RPC currently drops the text of non-Error rejections, but the failure must still be reported.
  await expect(dialog).toContainText('Error')
}
