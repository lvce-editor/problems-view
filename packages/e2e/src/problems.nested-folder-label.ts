import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.nested-folder-label'

export const test: Test = async ({ expect, Extension, FileSystem, Locator, Main, Panel, Workspace }) => {
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.one-problem'))
  const tmpDir = await FileSystem.getTmpDir()
  const uri = `${tmpDir}/src/nested/file1.xyz`
  await FileSystem.setFiles([{ content: 'content 1', uri }])
  await Workspace.setUri(tmpDir)
  await Main.openUri(uri)
  await Panel.openProblems()

  const problems = Locator('.Problem')
  await expect(problems).toHaveCount(2)
  const header = problems.nth(0)
  const problem = problems.nth(1)
  const label2 = header.locator('.Label')
  await expect(label2).toHaveText('file1.xyz')
  const labelDetail = header.locator('.LabelDetail')
  await expect(labelDetail).toHaveText('src/nested')
  await expect(problem).toHaveText('error 1xyz [Ln 1, Col 1]')
}
