import { activate as activateExtensionApi, executeCommand, registerCommand, registerDiagnosticProvider } from '@lvce-editor/api'

const getFileName = (uri) => {
  return uri.slice(uri.lastIndexOf('/') + 1)
}

const getSiblingUri = (uri, fileName) => {
  return uri.slice(0, uri.lastIndexOf('/') + 1) + fileName
}

const openFixedFileAction = (uri, label = 'Fix Problem') => {
  return {
    args: [getSiblingUri(uri, 'fixed.xyz')],
    command: 'xyz.openFixedFile',
    label,
  }
}

// Each test opens a file whose name selects the actions attached to its diagnostic.
const getActions = (uri) => {
  switch (getFileName(uri)) {
    case 'valid.xyz':
      return [openFixedFileAction(uri)]
    case 'multiple.xyz':
      return [openFixedFileAction(uri, 'First Fix'), { command: 'xyz.throwError', label: 'Second Fix' }]
    case 'throws.xyz':
      return [{ command: 'xyz.throwError', label: 'Fix Problem' }]
    case 'rejects-string.xyz':
      return [{ command: 'xyz.rejectWithString', label: 'Fix Problem' }]
    case 'unknown-command.xyz':
      return [{ command: 'xyz.notRegistered', label: 'Fix Problem' }]
    case 'null-label.xyz':
      return [{ command: 'xyz.openFixedFile', label: null }]
    case 'empty-label.xyz':
      return [{ command: 'xyz.openFixedFile', label: '' }]
    case 'number-label.xyz':
      return [{ command: 'xyz.openFixedFile', label: 42 }]
    case 'missing-command.xyz':
      return [{ label: 'Fix Problem' }]
    case 'number-command.xyz':
      return [{ command: 42, label: 'Fix Problem' }]
    case 'invalid-args.xyz':
      return [{ args: 'not-an-array', command: 'xyz.openFixedFile', label: 'Fix Problem' }]
    case 'null-actions.xyz':
      return null
    case 'string-actions.xyz':
      return 'Fix Problem'
    case 'object-actions.xyz':
      return { command: 'xyz.openFixedFile', label: 'Fix Problem' }
    case 'mixed.xyz':
      return [null, 'Fix Problem', { command: 'xyz.openFixedFile' }, openFixedFileAction(uri, 'Valid Fix')]
    default:
      return undefined
  }
}

const diagnosticProvider = {
  id: 'xyz-diagnostics',
  languageId: 'xyz',
  provideDiagnostics(textDocument) {
    if (getFileName(textDocument.uri) === 'fixed.xyz') {
      return []
    }
    return [
      {
        actions: getActions(textDocument.uri),
        code: 'E1',
        columnIndex: 0,
        endColumnIndex: 0,
        endRowIndex: 0,
        message: 'error 1',
        rowIndex: 0,
        source: 'xyz',
        type: 'error',
        uri: textDocument.uri,
      },
    ]
  },
}

await activateExtensionApi()
registerDiagnosticProvider(diagnosticProvider)
registerCommand({
  id: 'xyz.openFixedFile',
  async execute(uri) {
    await executeCommand('Main.openUri', uri)
  },
})
registerCommand({
  id: 'xyz.throwError',
  execute() {
    throw new Error('failed to fix problem')
  },
})
registerCommand({
  id: 'xyz.rejectWithString',
  execute() {
    return Promise.reject('failed with string')
  },
})
