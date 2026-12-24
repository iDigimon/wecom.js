import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
  statSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, delimiter, join, resolve } from 'node:path'
import { strict as assert } from 'node:assert'
import { verifyEditor } from '../tests/package/editor.mjs'
import { contractConsumer } from '../tests/package/contracts.mjs'

const dir = mkdtempSync(join(tmpdir(), 'wecom-pack-'))
const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const run = (cmd, args, cwd = dir) => execFileSync(cmd, args, { cwd, stdio: 'inherit' })
try {
  run('pnpm', ['pack', '--pack-destination', dir], process.cwd())
  const file = join(
    dir,
    readdirSync(dir).find((x) => x.endsWith('.tgz')),
  )
  const members = execFileSync('tar', ['-tzf', file], { encoding: 'utf8' }).trim().split('\n')
  for (const path of members)
    assert.match(
      path,
      /^package\/(?:(?:README|CHANGELOG|API)\.md|package\.json|LICENSE|NOTICE|dist\/[\w.-]+\.(js|cjs|ts|cts))$/,
    )
  for (const name of ['README.md', 'API.md', 'NOTICE', 'CHANGELOG.md', 'LICENSE', 'package.json'])
    assert(members.includes('package/' + name), name)
  const manifest = JSON.parse(
    execFileSync('tar', ['-xOzf', file, 'package/package.json'], { encoding: 'utf8' }),
  )
  for (const key of ['name', 'version', 'engines', 'dependencies', 'exports'])
    assert.deepEqual(manifest[key], pkg[key])
  assert.equal(manifest.engines.node, '>=22.0.0')
  for (const name of ['.', './callbacks'])
    for (const mode of ['import', 'require']) {
      for (const target of Object.values(manifest.exports[name][mode]))
        assert(members.includes('package/' + target.slice(2)), target)
    }
  writeFileSync(join(dir, 'package.json'), '{"private":true,"type":"module"}')
  run('npm', [
    'install',
    '--ignore-scripts',
    '--no-audit',
    '--no-fund',
    '--prefer-offline',
    file,
    '@types/node@22',
  ])
  copyFileSync('tests/package/consumer.mjs', join(dir, 'consumer.mjs'))
  copyFileSync('tests/fixtures/callback-vectors.json', join(dir, 'callback-vectors.json'))
  copyFileSync('tests/types/usage.ts', join(dir, 'consumer.mts'))
  writeFileSync(
    join(dir, 'consumer.cts'),
    `import W = require('wecom.js')
import C = require('wecom.js/callbacks')
const client = new W.WeCom({corpId:'corp',corpSecret:'secret'})
const p:Promise<W.UserGetResponse>=client.users.get({userid:'a'})
void C.Callback
void p
`,
  )
  writeFileSync(join(dir, 'contracts.mts'), contractConsumer())
  run(process.execPath, [
    resolve('node_modules/typescript/bin/tsc'),
    '--strict',
    '--exactOptionalPropertyTypes',
    '--noEmit',
    '--target',
    'ES2022',
    '--module',
    'NodeNext',
    '--lib',
    'ES2022',
    'consumer.mts',
    'contracts.mts',
    'consumer.cts',
  ])
  verifyEditor(dir, 'mts')
  verifyEditor(dir, 'cts')
  for (const node of new Set([
    process.execPath,
    ...(process.env.WECOM_TEST_NODES ?? '').split(delimiter).filter(Boolean),
  ])) {
    run(node, ['--import', resolve('tests/guard.mjs'), 'consumer.mjs'])
  }
  console.log(manifest.name, manifest.version, statSync(file).size, 'bytes packed')
  console.log('SHA256', createHash('sha256').update(readFileSync(file)).digest('hex'))
  if (process.env.WECOM_PACK_DIR) {
    mkdirSync(process.env.WECOM_PACK_DIR, { recursive: true })
    copyFileSync(file, join(process.env.WECOM_PACK_DIR, basename(file)))
  }
} finally {
  rmSync(dir, { recursive: true, force: true })
}
