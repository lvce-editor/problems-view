import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.action-table-error'

export const test: Test = async ({ expect, Extension, FileSystem, Locator, Main, Panel, Problems, Workspace }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.actions'))
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/throws.xyz`, 'content 1')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/throws.xyz`)
  await Panel.openProblems()
  await Problems.viewAsTable()
  const action = Locator('.ProblemsTableBody .ProblemAction')
  await expect(action).toHaveText('Fix Problem')

  // act
  // eslint-disable-next-line e2e/no-direct-click -- Diagnostic actions are buttons inside problem rows.
  await action.click()

  // assert
  const dialog = Locator('.DialogContent')
  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText('failed to fix problem')
}
