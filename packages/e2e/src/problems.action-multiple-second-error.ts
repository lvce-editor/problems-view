import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.action-multiple-second-error'

export const test: Test = async ({ expect, Extension, FileSystem, Locator, Main, Panel, Workspace }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.actions'))
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    { content: 'content 1', uri: `${tmpDir}/multiple.xyz` },
    { content: 'fixed content', uri: `${tmpDir}/fixed.xyz` },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/multiple.xyz`)
  await Panel.openProblems()
  const actions = Locator('.Problem .ProblemAction')
  await expect(actions).toHaveCount(2)

  // act
  // eslint-disable-next-line e2e/no-direct-click -- Diagnostic actions are buttons inside problem rows.
  await actions.nth(1).click()

  // assert
  const dialog = Locator('.DialogContent')
  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText('failed to fix problem')
  const fixedTab = Locator(`.MainTab[title="${tmpDir}/fixed.xyz"]`)
  await expect(fixedTab).toHaveCount(0)
}
