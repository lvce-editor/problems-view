import { test, expect } from '@jest/globals'
import * as ProblemStrings from '../src/parts/ProblemStrings/ProblemStrings.ts'

test('noProblemsDetected returns correct string', () => {
  const result = ProblemStrings.noProblemsDetected()
  expect(result).toBe('No problems have been detected in the workspace.')
})

test.each([
  [0, 'No problems have been detected in the workspace.'],
  [5, 'Some problems have been detected in the workspace.'],
  [1, 'Some problems have been detected in the workspace.'],
  [-1, 'Some problems have been detected in the workspace.'],
  [1_000_000, 'Some problems have been detected in the workspace.'],
] as const)('getMessage formats the provided values', (count, expected) => {
  expect(ProblemStrings.getMessage(count)).toBe(expected)
})

test.each([
  [10, 5, '[Ln 10, Col 5]'],
  [1, 1, '[Ln 1, Col 1]'],
  [0, 0, '[Ln 0, Col 0]'],
  [-5, -3, '[Ln -5, Col -3]'],
  [999_999, 888_888, '[Ln 999999, Col 888888]'],
] as const)('atLineColumn formats the provided values', (line, column, expected) => {
  expect(ProblemStrings.atLineColumn(line, column)).toBe(expected)
})

test('copy returns copy string', () => {
  const result = ProblemStrings.copy()
  expect(result).toBe('Copy')
})

test('clearFilter returns clear filters string', () => {
  const result = ProblemStrings.clearFilter()
  expect(result).toBe('Clear Filters')
})

test('code returns code string', () => {
  const result = ProblemStrings.code()
  expect(result).toBe('Code')
})

test('message returns message string', () => {
  const result = ProblemStrings.message()
  expect(result).toBe('Message')
})

test('file returns file string', () => {
  const result = ProblemStrings.file()
  expect(result).toBe('File')
})

test('filter returns filter string', () => {
  const result = ProblemStrings.filter()
  expect(result).toBe('Filter')
})

test.each([
  [5, 10, 'Showing 5 of 10 '],
  [10, 10, 'Showing 10 of 10 '],
  [0, 10, 'Showing 0 of 10 '],
  [0, 0, 'Showing 0 of 0 '],
  [1, 5, 'Showing 1 of 5 '],
  [15, 10, 'Showing 15 of 10 '],
  [-5, -10, 'Showing -5 of -10 '],
] as const)('showingOf formats the provided values', (visible, total, expected) => {
  expect(ProblemStrings.showingOf(visible, total)).toBe(expected)
})

test('source returns source string', () => {
  const result = ProblemStrings.source()
  expect(result).toBe('Source')
})

test('copyMessage returns copy message string', () => {
  const result = ProblemStrings.copyMessage()
  expect(result).toBe('Copy Message')
})

test('noResultsFoundWithProvidedFilterCriteria returns correct string', () => {
  const result = ProblemStrings.noResultsFoundWithProvidedFilterCriteria()
  expect(result).toBe('No results found with provided filter criteria.')
})

test('collapseAll returns collapse all string', () => {
  const result = ProblemStrings.collapseAll()
  expect(result).toBe('Collapse All')
})

test('viewAsList returns view as list string', () => {
  const result = ProblemStrings.viewAsList()
  expect(result).toBe('View as List')
})

test('viewAsTable returns view as table string', () => {
  const result = ProblemStrings.viewAsTable()
  expect(result).toBe('View as Table')
})

test('error returns error string', () => {
  const result = ProblemStrings.error()
  expect(result).toBe('Error')
})

test('showErrors returns show errors string', () => {
  const result = ProblemStrings.showErrors()
  expect(result).toBe('Show Errors')
})

test('showWarnings returns show warnings string', () => {
  const result = ProblemStrings.showWarnings()
  expect(result).toBe('Show Warnings')
})

test('showInfos returns show infos string', () => {
  const result = ProblemStrings.showInfos()
  expect(result).toBe('Show Infos')
})
