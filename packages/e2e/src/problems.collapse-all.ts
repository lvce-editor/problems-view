import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.collapse-all'

// The extension fixture for this collapse-all scenario is missing.
export const skip = 1

export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, Main, Panel }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/file1.xyz`, 'content 1')

  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', tmpDir)
  await Extension.addWebExtension(import.meta.resolve(`../fixtures/${name}`))

  await Main.openUri(`${tmpDir}/file1.xyz`)
  await Panel.openProblems()

  // assert
  const problemsView = Locator('.Problems')
  await expect(problemsView).toBeVisible()

  const problems = Locator('.Problem')
  await expect(problems).toHaveCount(2)

  const firstProblem = problems.nth(0)
  await expect(firstProblem).toHaveText('file1.xyz1')

  const secondProblem = problems.nth(1)
  await expect(secondProblem).toHaveText('error 1xyz [Ln 1, Col 1]')
}
