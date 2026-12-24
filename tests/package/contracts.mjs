import { readFileSync, readdirSync } from 'node:fs'

// Use the independent HTTP examples to exercise the named types in the installed package.
// Token calls and downloads expose the decoded value instead of the wire response.
export function contractConsumer() {
  const rows = (path) =>
    readFileSync(path, 'utf8')
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line))
  const routes = new Map(rows('tests/fixtures/routes.jsonl').map((row) => [row.id, row]))
  const statements = ["import type * as SDK from 'wecom.js'"]
  for (const file of readdirSync('spec').filter((name) => /^B\d+\.jsonl$/.test(name))) {
    for (const op of rows('spec/' + file)) {
      const { input, reply } = routes.get(op.id)
      const name = op.id
        .split(/[_.]/)
        .filter(Boolean)
        .map((s) => s[0].toUpperCase() + s.slice(1))
        .join('')
      if (Object.keys(op.query).length || Object.keys(op.body).length || op.upload) {
        const params = op.upload
          ? `{ ...${JSON.stringify(input)}, media: { filename: 'test.png', data: Buffer.alloc(6) } }`
          : JSON.stringify(input)
        statements.push(`(${params} satisfies SDK.${name}Params)`)
      }
      const value = op.token
        ? "'token'"
        : reply === null
          ? 'Buffer.alloc(6)'
          : JSON.stringify(reply)
      statements.push(`(${value} satisfies SDK.${name}Response)`)
    }
  }
  return statements.join(';\n')
}
