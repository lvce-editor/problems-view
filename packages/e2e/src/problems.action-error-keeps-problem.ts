import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.action-error-keeps-problem'

export const test: Test = async ({ expect, Extension, FileSystem, Locator, Main, Panel, Workspace }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.actions'))
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/throws.xyz`, 'content 1')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/throws.xyz`)
  await Panel.openProblems()
  const action = Locator('.Problem .ProblemAction')
  await expect(action).toHaveText('Fix Problem')

  // act
  // eslint-disable-next-line e2e/no-direct-click -- Diagnostic actions are buttons inside problem rows.
  await action.click()

  // assert
  const dialog = Locator('.DialogContent')
  await expect(dialog).toBeVisible()
  const problems = Locator('.Problem')
  await expect(problems).toHaveCount(2)
  await expect(action).toHaveText('Fix Problem')
  const highlightedRow = Locator('.EditorProblemsHighlightedRow')
  await expect(highlightedRow).toHaveCount(0)
}
