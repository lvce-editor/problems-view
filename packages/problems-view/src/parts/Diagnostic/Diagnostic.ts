export interface Diagnostic {
  // Untrusted extension data, validated by getDiagnosticActions.
  readonly actions?: unknown
  readonly code: string | number
  readonly columnIndex: number
  // Uri of the editor that reported the diagnostic. Its uri can point at another file, such as eslint.config.js.
  readonly editorUri?: string
  readonly listItemType: number
  readonly message: string
  readonly relatedInformation?: readonly RelatedDiagnosticInformation[]
  readonly rowIndex: number
  readonly source: string
  readonly type: string
  readonly uri: string
}

export interface RelatedDiagnosticInformation {
  readonly columnIndex: number
  readonly endColumnIndex: number
  readonly endRowIndex: number
  readonly message: string
  readonly rowIndex: number
  readonly uri: string
}
