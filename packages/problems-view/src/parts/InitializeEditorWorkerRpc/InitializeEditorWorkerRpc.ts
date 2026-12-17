import { type Rpc, LazyTransferMessagePortRpcParent } from '@lvce-editor/rpc'
import { EditorWorker } from '@lvce-editor/rpc-registry'
import { VError } from '@lvce-editor/verror'
import * as RendererWorker from '../RendererWorker/RendererWorker.ts'

const send = (port: MessagePort): Promise<void> => {
  return RendererWorker.sendMessagePortToEditorWorker(port, 0)
}

export const initializeEditorWorkerRpc = async (): Promise<Rpc> => {
  const rpc = await LazyTransferMessagePortRpcParent.create({
    commandMap: {},
    send,
  })
  EditorWorker.set(rpc)
  return rpc
}
