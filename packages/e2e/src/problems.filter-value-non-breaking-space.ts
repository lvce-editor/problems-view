import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.filter-value-non-breaking-space'

export const test: Test = async ({ expect, Locator, Panel, Problems }) => {
  await Panel.open('Problems')
  const nonBreakingSpace = '\u{A0}'
  const value = `error${nonBreakingSpace}message`

  await Problems.handleFilterInput(value)

  const input = Locator('.Panel .InputBox')
  const problemsView = Locator('.Viewlet.Problems')
  await expect(input).toBeVisible()
  await expect(input).toHaveValue(value)
  await expect(problemsView).toBeVisible()
}
