import { build } from 'esbuild'
import { join } from 'node:path'
import { root } from './root.ts'

const buildE2eExtension = async (extensionName: string): Promise<void> => {
  const extensionPath = join(root, 'packages', 'e2e', 'fixtures', extensionName)
  await build({
    bundle: true,
    entryPoints: [join(extensionPath, 'main.js')],
    external: ['electron', 'node:*'],
    format: 'esm',
    outfile: join(extensionPath, 'dist', 'main.js'),
    platform: 'browser',
    target: 'esnext',
  })
}

export const buildE2eExtensions = async (): Promise<void> => {
  await buildE2eExtension('problems.click-focuses-editor')
  await buildE2eExtension('problems.click-highlight-switch')
  await buildE2eExtension('problems.enable-diagnostics')
  await buildE2eExtension('problems.duplicate-syntax-code')
  await buildE2eExtension('problems.numeric-types')
  await buildE2eExtension('problems.one-problem')
  await buildE2eExtension('problems.two-problems')
  await buildE2eExtension('problems.related-location')
  await buildE2eExtension('problems.settings-diagnostics')
  await buildE2eExtension('problems.actions')
}
