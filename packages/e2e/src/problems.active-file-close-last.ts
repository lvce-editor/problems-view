import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.active-file-close-last'

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main, Panel, Problems }) => {
  const tmpDir = await FileSystem.getTmpDir()
  const fileUri = `${tmpDir}/file.txt`
  await FileSystem.writeFile(fileUri, 'content')
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', tmpDir)
  await Main.openUri(fileUri)
  await Panel.openProblems()

  await Main.closeActiveEditor()
  await Problems.handleActiveEditorChange('')

  const problemsView = Locator('.Viewlet.Problems')
  await expect(problemsView).toHaveText('No problems have been detected in the workspace.')
}
