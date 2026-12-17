import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.action-multiple-second-error'

export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, Main, Panel }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    { content: 'content 1', uri: `${tmpDir}/multiple.xyz` },
    { content: 'fixed content', uri: `${tmpDir}/fixed.xyz` },
  ])
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', tmpDir)
  await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.actions'))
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
