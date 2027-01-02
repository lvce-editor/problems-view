import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.action-table-invalid'

export const test: Test = async ({ expect, Extension, FileSystem, Locator, Main, Panel, Problems, Workspace }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.actions'))
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/null-label.xyz`, 'content 1')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/null-label.xyz`)
  await Panel.openProblems()
  await Problems.viewAsTable()
  const table = Locator('.ProblemsTable')
  await expect(table).toBeVisible()

  // assert
  const cellMessage = Locator('.ProblemsTableBody .ProblemsTableRowItem').nth(2)
  await expect(cellMessage).toHaveText('error 1')
  const actions = Locator('.ProblemAction')
  await expect(actions).toHaveCount(0)
}
