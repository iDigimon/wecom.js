import { defineConfig } from 'tsup'
export default defineConfig({
  entry: { index: 'src/index.ts', callbacks: 'src/callbacks/index.ts' },
  platform: 'node',
  target: 'node22',
  format: ['esm', 'cjs'],
  splitting: true,
  // 压缩生成的路由和校验函数，保留类名供错误识别。
  minify: true,
  keepNames: true,
  clean: true,
  dts: true,
})
