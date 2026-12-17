import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.nested-folder-label'

export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, Main, Panel }) => {
  const tmpDir = await FileSystem.getTmpDir()
  const uri = `${tmpDir}/src/nested/file1.xyz`
  await FileSystem.setFiles([{ content: 'content 1', uri }])
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', tmpDir)
  await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.one-problem'))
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
