import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.filename-toggle'

export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, Main, Panel }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/file1.xyz`, 'content 1')

  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Workspace.setUri', tmpDir)
  await Extension.addWebExtension(import.meta.resolve('../fixtures/problems.one-problem'))

  await Main.openUri(`${tmpDir}/file1.xyz`)
  await Panel.openProblems()

  const problems = Locator('.Problem')
  const fileGroup = problems.nth(0)
  // The runner forwards the native event initializer object through RPC.
  const pointerInit = { bubbles: true, clientX: 10, clientY: 594 } as unknown as string
  const fileName = fileGroup.locator('.Label')
  await expect(problems).toHaveCount(2)
  await expect(fileGroup).toHaveAttribute('aria-expanded', 'true')
  await expect(fileName).toHaveAttribute('data-uri', `${tmpDir}/file1.xyz`)

  // The click helper emits mouse events only. Include pointerdown at the first row, as a browser does.
  await fileName.dispatchEvent('pointerdown', pointerInit)
  // eslint-disable-next-line e2e/no-direct-click -- Complete the click sequence to catch duplicate filename toggles.
  await fileName.click()
  await expect(problems).toHaveCount(1)
  await expect(fileGroup).toBeFocused()
  await expect(fileGroup).toHaveAttribute('aria-expanded', 'false')
  const maskIconChevronRight = fileGroup.locator('.MaskIconChevronRight')
  await expect(maskIconChevronRight).toBeVisible()

  // The click helper emits mouse events only. Include pointerdown at the first row, as a browser does.
  await fileName.dispatchEvent('pointerdown', pointerInit)
  // eslint-disable-next-line e2e/no-direct-click -- Complete the click sequence to catch duplicate filename toggles.
  await fileName.click()
  await expect(problems).toHaveCount(2)
  await expect(fileGroup).toBeFocused()
  await expect(fileGroup).toHaveAttribute('aria-expanded', 'true')

  await fileGroup.locator('.Chevron').dispatchEvent('pointerdown', pointerInit)
  // eslint-disable-next-line e2e/no-direct-click -- Complete the click sequence on the chevron.
  await fileGroup.locator('.Chevron').click()
  await expect(problems).toHaveCount(1)
  await expect(fileGroup).toBeFocused()
  await expect(fileGroup).toHaveAttribute('aria-expanded', 'false')

  await fileGroup.locator('.ProblemBadge').dispatchEvent('pointerdown', pointerInit)
  // eslint-disable-next-line e2e/no-direct-click -- Complete the click sequence outside the filename.
  await fileGroup.locator('.ProblemBadge').click()
  await expect(problems).toHaveCount(2)
  await expect(fileGroup).toBeFocused()
  await expect(fileGroup).toHaveAttribute('aria-expanded', 'true')
  const maskIconChevronDown = fileGroup.locator('.MaskIconChevronDown')
  await expect(maskIconChevronDown).toBeVisible()
}
