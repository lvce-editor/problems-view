import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.click-keeps-focus'

export const test: Test = async ({ Command, Editor, expect, Extension, FileSystem, Locator, Main, Panel }) => {
  const tmpDir = await FileSystem.getTmpDir()
  const fileUri = `${tmpDir}/file1.xyz`
  const otherUri = `${tmpDir}/other.txt`
  await FileSystem.setFiles([
    { content: 'first line\nsecond line', uri: fileUri },
    { content: 'other editor', uri: otherUri },
  ])
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', tmpDir)
  await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.click-focuses-editor'))
  await Main.openUri(otherUri)
  await Main.openUri(fileUri)
  await Panel.openProblems()

  const problems = Locator('.Problem')
  const problem = problems.nth(1)
  const highlighted = Locator('.EditorProblemsHighlightedRow')
  await expect(problems).toHaveCount(2)
  // eslint-disable-next-line e2e/no-direct-click -- Exercise native row focus and the rendered pointer handler.
  await problem.click()
  await expect(problem).toBeFocused()
  await expect(problem).toHaveAttribute('aria-selected', 'true')
  await Editor.shouldHaveText('first line\nsecond line')
  await expect(highlighted).toHaveText('second line')
  await expect(highlighted).toBeVisible()
  // eslint-disable-next-line e2e/no-direct-click -- Repeated clicks must preserve row focus too.
  await problem.click()
  await expect(problem).toBeFocused()
  await expect(highlighted).toHaveCount(1)
  await Command.execute('Main.focus')
  await expect(highlighted).toHaveCount(0)
}
