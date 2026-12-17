import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.action-table-invalid'

export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, Main, Panel, Problems }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/null-label.xyz`, 'content 1')
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', tmpDir)
  await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.actions'))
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
