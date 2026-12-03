import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'problems.filter-no-results'

// Requires an empty diagnostic workspace and the Problems filter input in the test host.
export const skip = 1

export const test: Test = async ({ expect, Locator, Panel, Problems }) => {
  // arrange
  await Panel.openProblems()
  const problemsView = Locator('.Viewlet.Problems')
  await expect(problemsView).toBeVisible()
  await expect(problemsView).toHaveText(`No problems have been detected in the workspace.`)
  const input = Locator('.Panel .InputBox')
  await expect(input).toBeVisible()

  // act
  await Problems.handleFilterInput('abc')

  // assert
  await expect(problemsView).toHaveText(`No results found with provided filter criteria.Clear Filters.`)
}
