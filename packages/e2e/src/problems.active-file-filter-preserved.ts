import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.active-file-filter-preserved'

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
  await Panel.open('Problems')
  await Problems.handleFilterInput('second.txt')

  await Problems.handleActiveEditorChange(firstUri)

  const filterInput = Locator('.Panel .InputBox')
  const problemsView = Locator('.Viewlet.Problems')
  await expect(problemsView).toBeVisible()
  await expect(filterInput).toHaveValue('second.txt')
}
