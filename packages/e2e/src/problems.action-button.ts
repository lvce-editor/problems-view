import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.action-button'

export const test: Test = async ({ expect, Extension, FileSystem, Locator, Main, Panel, Workspace }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.actions'))
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/valid.xyz`, 'content 1')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/valid.xyz`)
  await Panel.openProblems()

  // assert
  const problems = Locator('.Problem')
  await expect(problems).toHaveCount(2)
  const problem = problems.nth(1)
  const action = problem.locator('.ProblemAction')
  await expect(action).toHaveCount(1)
  await expect(action).toHaveText('Fix Problem')
  await expect(action).toHaveAttribute('name', 'Fix Problem')
  const fileGroup = problems.nth(0)
  const fileGroupActions = fileGroup.locator('.ProblemAction')
  await expect(fileGroupActions).toHaveCount(0)
}
