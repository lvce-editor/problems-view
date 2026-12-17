import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.error'

// Requires a fixture host that reports diagnostic provider exceptions to the Problems panel.
export const skip = 1

export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, Main, Panel }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/file1.xyz`, 'content 1')
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', tmpDir)
  await Extension.addWebExtension(import.meta.resolve(`../fixtures/${name}`))
  await Main.openUri(`${tmpDir}/file1.xyz`)

  // act
  await Panel.openProblems()

  // assert
  const problemsView = Locator('.Problems')
  await expect(problemsView).toBeVisible()
  await expect(problemsView).toHaveText(`Error: Failed to execute diagnostic provider: TypeError: x is not a function`)
}
