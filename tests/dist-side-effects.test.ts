/// <reference types="node" />
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterAll, describe, expect, it } from 'vitest'

// The ES build keeps the template engine (Nunjucks and the guards around it) in
// its own chunk, and package.json declares that chunk free of side effects. A
// bundler that only imports `@c4h/quyuan` to register the viewer elements can
// then leave the whole engine out, instead of keeping Nunjucks without the
// functions that guard it.

const BUILD_TIMEOUT_MS = 180_000
const PACKAGE_ROOT = dirname(import.meta.dirname)
const DIST = join(PACKAGE_ROOT, 'dist')
const ENGINE_MARKER = 'which is undefined or falsey'
const GUARD_MARKER = 'not allowed in templates'

const pkg = JSON.parse(readFileSync(join(PACKAGE_ROOT, 'package.json'), 'utf-8')) as { sideEffects: string[] }

// The patterns used here are "./dist/<name with *>.js" and "./src/...". Only the
// dist ones matter for the files checked below.
function hasSideEffects(file: string): boolean {
  return pkg.sideEffects.some((pattern) => {
    if (!pattern.startsWith('./dist/')) return false
    const re = new RegExp(
      '^' + pattern.slice('./dist/'.length).replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*') + '$'
    )
    return re.test(file)
  })
}

const distJs = readdirSync(DIST).filter((file) => file.endsWith('.js'))
const read = (file: string) => readFileSync(join(DIST, file), 'utf-8')

describe('side effects of the ES build', () => {
  it('declares every dist file but the template code as having side effects', () => {
    // A chunk missing from the list would be dropped by consumers, and the
    // elements it registers would silently go away
    const templateOnly = (file: string) => file === 'template.js' || /^template-engine-.*\.js$/.test(file)
    expect(distJs.filter((file) => !templateOnly(file) && !hasSideEffects(file))).toEqual([])
    const registering = distJs.filter((file) => read(file).includes('customElements.define'))
    expect(registering.length).toBeGreaterThan(0)
    expect(registering.filter(templateOnly)).toEqual([])
  })

  it('keeps the template engine in a chunk without side effects', () => {
    const engineChunks = distJs.filter((file) => /^template-engine-.*\.js$/.test(file))
    expect(engineChunks).toHaveLength(1)
    const [chunk] = engineChunks
    const text = read(chunk)
    expect(text).toContain(ENGINE_MARKER)
    expect(text).toContain(GUARD_MARKER)
    expect(text).not.toContain('customElements.define')
    expect(hasSideEffects(chunk)).toBe(false)
    expect(hasSideEffects('template.js')).toBe(false)
    // Only the engine chunk and the separate template entry hold Nunjucks
    expect(distJs.filter((file) => file !== 'quyuan.umd.js' && read(file).includes(ENGINE_MARKER)).sort()).toEqual(
      [chunk, 'template.js'].sort()
    )
  })
})

describe('a consumer bundle', () => {
  const work = mkdtempSync(join(tmpdir(), 'quyuan-consumer-'))
  mkdirSync(join(work, 'node_modules', '@c4h'), { recursive: true })
  symlinkSync(PACKAGE_ROOT, join(work, 'node_modules', '@c4h', 'quyuan'), 'dir')

  afterAll(() => {
    rmSync(work, { recursive: true, force: true })
  })

  // Vite (esbuild) does not run inside the jsdom test environment, so the
  // consumer is bundled by a separate Node process.
  const BUNDLER = `import { build } from 'vite'
const [entry, root] = process.argv.slice(2)
const result = await build({
  root,
  configFile: false,
  logLevel: 'silent',
  build: {
    write: false,
    minify: false,
    // Library mode, as the viewer packages that load Quyuan build themselves. An app
    // build wraps dynamic imports in a preload helper and keeps every export
    lib: { entry, formats: ['es'], fileName: 'consumer' }
  }
})
const outputs = Array.isArray(result) ? result : [result]
process.stdout.write(outputs.flatMap((o) => o.output).map((c) => (c.type === 'chunk' ? c.code : '')).join('\\n'))
`
  symlinkSync(join(PACKAGE_ROOT, 'node_modules', 'vite'), join(work, 'node_modules', 'vite'), 'dir')
  writeFileSync(join(work, 'bundle.mjs'), BUNDLER)

  function bundle(name: string, source: string): string {
    const entry = join(work, `${name}.js`)
    writeFileSync(entry, source)
    return execFileSync(process.execPath, [join(work, 'bundle.mjs'), entry, work], {
      cwd: work,
      encoding: 'utf-8',
      maxBuffer: 256 * 1024 * 1024
    })
  }

  it(
    'leaves the template engine out when only the elements are loaded',
    () => {
      const code = bundle('elements-only', 'import("@c4h/quyuan").then(() => {})\n')
      expect(code).toContain('qy-swiper')
      expect(code).not.toContain(ENGINE_MARKER)
    },
    BUILD_TIMEOUT_MS
  )

  it(
    'keeps the engine together with its guards when templates are used',
    () => {
      const code = bundle(
        'templates',
        'import Quyuan from "@c4h/quyuan"\nglobalThis.extract = Quyuan.templateExtractor\n'
      )
      expect(code).toContain(ENGINE_MARKER)
      expect(code).toContain(GUARD_MARKER)
    },
    BUILD_TIMEOUT_MS
  )
})
