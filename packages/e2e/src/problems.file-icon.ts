import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.file-icon'

export const test: Test = async ({ Command, expect, Extension, FileSystem, IconTheme, Locator, Main, Panel }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/file1.xyz`, 'content 1')
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', tmpDir)
  await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.one-problem'))
  await Extension.addWebExtension(import.meta.resolve('../fixtures/sample.icon-theme'))
  await IconTheme.setIconTheme('test-icon-theme')

  await Main.openUri(`${tmpDir}/file1.xyz`)
  await Panel.openProblems()

  const fileIcon = Locator('.Problem').nth(0).locator('.FileIcon[src$="/icons/default_file.svg"]')
  await expect(fileIcon).toBeVisible()
}
