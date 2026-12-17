import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.action-invalid-command-number'

export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, Main, Panel }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/number-command.xyz`, 'content 1')
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', tmpDir)
  await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.actions'))
  await Main.openUri(`${tmpDir}/number-command.xyz`)
  await Panel.openProblems()

  // assert: the action command is a number, so the problem is shown without an action button
  const problems = Locator('.Problem')
  await expect(problems).toHaveCount(2)
  const problem = problems.nth(1)
  await expect(problem).toHaveText('error 1xyz(E1) [Ln 1, Col 1]')
  const actions = Locator('.ProblemAction')
  await expect(actions).toHaveCount(0)
}
