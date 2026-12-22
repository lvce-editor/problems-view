import { test, expect } from '@jest/globals'
import { MenuEntryId } from '@lvce-editor/constants'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import { show2 } from '../src/parts/ContextMenu/ContextMenu.ts'

test.each([
  { name: 'show2 calls showContextMenu2 with correct parameters', uid: 42, x: 100, y: 200 },
  { name: 'show2 works with different coordinates', uid: 123, x: 0, y: 0 },
  { name: 'show2 works with different uid values', uid: 999, x: 300, y: 400 },
] as const)('$name', async ({ uid, x, y }) => {
  const menuId = MenuEntryId.ProblemsFilter
  const args = { menuId: MenuEntryId.ProblemsFilter } as const

  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2': () => {},
  })

  await show2(uid, menuId, x, y, args)

  expect(mockRpc.invocations).toStrictEqual([['ContextMenu.show2', uid, menuId, x, y, args]])
})

test('show2 passes through all parameters correctly', async () => {
  const uid = 5
  const menuId = MenuEntryId.ProblemsFilter
  const x = 150
  const y = 250
  const args = { menuId: MenuEntryId.ProblemsFilter } as const

  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2': () => {},
  })

  await show2(uid, menuId, x, y, args)

  const invocation = mockRpc.invocations[0]
  expect(invocation[0]).toBe('ContextMenu.show2')
  expect(invocation[1]).toBe(uid)
  expect(invocation[2]).toBe(menuId)
  expect(invocation[3]).toBe(x)
  expect(invocation[4]).toBe(y)
  expect(invocation[5]).toBe(args)
  expect(invocation[5]).toMatchObject({ menuId: MenuEntryId.ProblemsFilter })
})
