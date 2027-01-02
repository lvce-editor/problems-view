import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.action-invalid-label-null'

export const test: Test = async ({ expect, Extension, FileSystem, Locator, Main, Panel, Workspace }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.actions'))
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/null-label.xyz`, 'content 1')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/null-label.xyz`)
  await Panel.openProblems()

  // assert: the action label is null, so the problem is shown without an action button
  const problems = Locator('.Problem')
  await expect(problems).toHaveCount(2)
  const problem = problems.nth(1)
  await expect(problem).toHaveText('error 1xyz(E1) [Ln 1, Col 1]')
  const actions = Locator('.ProblemAction')
  await expect(actions).toHaveCount(0)
}
