import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.workspace-relative-path'

export const test: Test = async ({ expect, Extension, FileSystem, Locator, Main, Panel, Workspace }) => {
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.one-problem'))
  const tmpDir = await FileSystem.getTmpDir()
  const uri = `${tmpDir}/src/file.xyz`
  await FileSystem.writeFile(uri, 'content')
  await Workspace.setUri(tmpDir)

  await Main.openUri(uri)
  await Panel.openProblems()

  const problems = Locator('.Problem')
  await expect(problems).toHaveCount(2)
  const fileGroup = problems.nth(0)
  const label = fileGroup.locator('.Label')
  await expect(label).toHaveText('file.xyz')
  const labelDetail = fileGroup.locator('.LabelDetail')
  await expect(labelDetail).toHaveText('src')
}
