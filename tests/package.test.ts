// @vitest-environment node
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, test } from 'vite-plus/test'

const root = resolve(import.meta.dirname, '..')
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))

test('declares the published contract', () => {
  expect(pkg.name).toBe('@spiritsystems/ss-ui')
  expect(pkg.type).toBe('module')
  expect(pkg.peerDependencies.vue).toBeDefined()
})

test('theme.css pulls in daisyUI and exposes tokens', () => {
  const css = readFileSync(resolve(root, 'src/theme.css'), 'utf8')
  expect(css).toContain("@plugin 'daisyui'")
  expect(css).toContain('--ss-')
})

test('package entry imports in Node without browser globals', async () => {
  expect(typeof window).toBe('undefined')
  await expect(import('../src/index')).resolves.toBeDefined()
})

test.skipIf(!existsSync(resolve(root, 'dist/index.js')))(
  'built output has ESM entry, declarations and theme.css',
  () => {
    for (const file of ['dist/index.js', 'dist/index.d.ts', 'dist/theme.css']) {
      expect(existsSync(resolve(root, file)), file).toBe(true)
    }
    execFileSync('node', ['--input-type=module', '-e', "await import('./dist/index.js')"], {
      cwd: root,
    })
  },
)

test('publishes to GitHub Packages', () => {
  expect(pkg.publishConfig.registry).toBe('https://npm.pkg.github.com')
})

test.skipIf(!existsSync(resolve(root, 'dist/index.js')))(
  'packed tarball contains only built output and metadata',
  () => {
    const { files } = JSON.parse(
      execFileSync('pnpm', ['pack', '--dry-run', '--json'], {
        cwd: root,
        encoding: 'utf8',
      }),
    )
    const paths: string[] = files.map((f: { path: string }) => f.path)
    expect(paths).toEqual(
      expect.arrayContaining([
        'dist/index.js',
        'dist/index.d.ts',
        'dist/theme.css',
        'package.json',
      ]),
    )
    for (const path of paths) {
      expect(path, path).toMatch(/^(dist\/|package\.json$|README|LICENSE|CHANGELOG)/)
    }
  },
)

test.skipIf(!existsSync(resolve(root, 'dist/theme.css')))(
  'consumer Tailwind build resolves theme.css to daisyUI and tokens',
  () => {
    const css = execFileSync(
      resolve(root, 'node_modules/.bin/tailwindcss'),
      ['-i', 'tests/fixtures/consumer.css'],
      { cwd: root, encoding: 'utf8' },
    )
    expect(css).toContain('daisyUI')
    expect(css).toContain('--ss-radius-control')
    expect(css).toContain('text-base-content')
  },
)
