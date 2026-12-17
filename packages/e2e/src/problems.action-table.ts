import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.action-table'

export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, Main, Panel, Problems }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    { content: 'content 1', uri: `${tmpDir}/valid.xyz` },
    { content: 'fixed content', uri: `${tmpDir}/fixed.xyz` },
  ])
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', tmpDir)
  await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.actions'))
  await Main.openUri(`${tmpDir}/valid.xyz`)
  await Panel.openProblems()
  await Problems.viewAsTable()
  const table = Locator('.ProblemsTable')
  await expect(table).toBeVisible()
  const action = Locator('.ProblemsTableBody .ProblemAction')
  await expect(action).toHaveText('Fix Problem')

  // act
  // eslint-disable-next-line e2e/no-direct-click -- Diagnostic actions are buttons inside problem rows.
  await action.click()

  // assert
  const fixedTab = Locator(`.MainTab[title="${tmpDir}/fixed.xyz"]`)
  await expect(fixedTab).toBeVisible()
}
