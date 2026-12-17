import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.action-collapse'

export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, Main, Panel }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/valid.xyz`, 'content 1')
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', tmpDir)
  await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.actions'))
  await Main.openUri(`${tmpDir}/valid.xyz`)
  await Panel.openProblems()
  const action = Locator('.Problem .ProblemAction')
  await expect(action).toHaveText('Fix Problem')

  // act
  await Command.execute('Problems.collapseAll')

  // assert
  await expect(action).toHaveCount(0)
}
