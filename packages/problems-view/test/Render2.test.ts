import { beforeEach, expect, jest, test } from '@jest/globals'
import { createMockRpc } from '@lvce-editor/rpc'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as DiffType from '../src/parts/DiffType/DiffType.ts'
import * as ProblemsStates from '../src/parts/ProblemsStates/ProblemsStates.ts'
import * as Render2 from '../src/parts/Render2/Render2.ts'
import * as RendererProcess from '../src/parts/RendererProcess/RendererProcess.ts'

beforeEach(() => {
  ProblemsStates.clear()
})

test('render2 returns renderer commands when no direct renderer is connected', () => {
  const uid = 1
  const oldState = { ...createDefaultState(), uid }
  const newState = { ...oldState, filterValue: 'error' }
  ProblemsStates.set(uid, oldState, newState)

  const commands = Render2.render2(uid, [DiffType.RenderFilterValue]) as readonly (readonly unknown[])[]

  // The filter value also changes the filtered list, so diff2 adds dom and css renders
  expect(commands.map((command) => command[0])).toStrictEqual(['Viewlet.setValueByName', 'Viewlet.setDom2', 'Viewlet.setCss'])
  expect(commands[0]).toStrictEqual(['Viewlet.setValueByName', uid, 'ProblemsInput', 'error'])
})

test('render2 queues renderer commands and returns a lightweight commit marker', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[]) => 17)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 2
  const oldState = { ...createDefaultState(), uid }
  const newState = { ...oldState, filterValue: 'error' }
  ProblemsStates.set(uid, oldState, newState)

  const result = await Render2.render2(uid, [DiffType.RenderFilterValue])

  expect(queueCommands).toHaveBeenCalledTimes(1)
  const [queuedUid, queuedCommands] = queueCommands.mock.calls[0]
  expect(queuedUid).toBe(uid)
  expect(queuedCommands[0]).toStrictEqual(['Viewlet.setValueByName', uid, 'ProblemsInput', 'error'])
  expect(result).toStrictEqual([['Viewlet.commitPending', uid, 17]])
})
