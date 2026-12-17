import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.enable-diagnostics-inactive-file'
export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, Main, Panel, Settings }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    { content: 'content 1', uri: `${tmpDir}/file1.js` },
    { content: 'plain text', uri: `${tmpDir}/active.txt` },
  ])
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', tmpDir)
  await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.enable-diagnostics'))
  await Extension.disableWorkspace('test.enable-diagnostics')
  await Settings.update({ 'editor.diagnostics': true })
  await Main.openUri(`${tmpDir}/file1.js`)
  await Main.openUri(`${tmpDir}/active.txt`)
  await Panel.openProblems()

  const problemsView = Locator('.Problems')
  const badge = Locator('[role="tab"][name="Problems"] .Badge')
  const problems = Locator('.Problem')
  const diagnostic = problems.nth(1)
  await expect(problemsView).toHaveText('No problems have been detected in the workspace.')

  await Extension.enableWorkspace('test.enable-diagnostics')

  await expect(problemsView).toHaveText('No problems have been detected in the workspace.')
  await expect(badge).toHaveCount(0)

  await Main.openUri(`${tmpDir}/file1.js`)
  await expect(badge).toHaveText(' 1')
  await expect(problems).toHaveCount(2)
  await expect(diagnostic).toHaveText('error 1test [Ln 1, Col 1]')

  await Main.openUri(`${tmpDir}/active.txt`)
  await expect(problemsView).toHaveText('No problems have been detected in the workspace.')
  await expect(badge).toHaveCount(0)

  await Extension.disableWorkspace('test.enable-diagnostics')

  await expect(problemsView).toHaveText('No problems have been detected in the workspace.')
  await expect(badge).toHaveCount(0)

  await Main.openUri(`${tmpDir}/file1.js`)
  await Extension.enableWorkspace('test.enable-diagnostics')

  await expect(badge).toHaveText(' 1')
  await expect(problems).toHaveCount(2)
  await expect(diagnostic).toHaveText('error 1test [Ln 1, Col 1]')
}
