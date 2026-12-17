import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.active-file-close-selects-neighbor'

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main, Panel, Problems }) => {
  const tmpDir = await FileSystem.getTmpDir()
  const firstUri = `${tmpDir}/first.txt`
  const secondUri = `${tmpDir}/second.txt`
  await FileSystem.setFiles([
    { content: 'first', uri: firstUri },
    { content: 'second', uri: secondUri },
  ])
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', tmpDir)
  await Main.openUri(firstUri)
  await Main.openUri(secondUri)
  await Panel.openProblems()

  await Main.closeActiveEditor()
  await Problems.handleActiveEditorChange(firstUri)

  const problemsView = Locator('.Viewlet.Problems')
  await expect(problemsView).toHaveText('No problems have been detected in the workspace.')
}
