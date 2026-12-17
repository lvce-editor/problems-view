import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.action-multiple'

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
  const firstAction = actions.nth(0)
  await expect(firstAction).toHaveText('First Fix')
  const secondAction = actions.nth(1)
  await expect(secondAction).toHaveText('Second Fix')

  // act
  // eslint-disable-next-line e2e/no-direct-click -- Diagnostic actions are buttons inside problem rows.
  await firstAction.click()

  // assert
  const fixedTab = Locator(`.MainTab[title="${tmpDir}/fixed.xyz"]`)
  await expect(fixedTab).toBeVisible()
}
