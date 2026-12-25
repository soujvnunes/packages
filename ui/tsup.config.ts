import { copyFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'tsup'
const PACKAGE_DIR = fileURLToPath(new URL('.', import.meta.url))
const OUT_DIR = join(PACKAGE_DIR, 'dist')
const copyTheme = async () => {
  await mkdir(OUT_DIR, { recursive: true })
  await copyFile(join(PACKAGE_DIR, 'theme.css'), join(OUT_DIR, 'theme.css'))
}
export default defineConfig({
  entry: ['*.ts', '*.tsx', '!*.test.tsx', '!*.stories.tsx', '!*.config.ts'],
  format: 'esm',
  outDir: OUT_DIR,
  bundle: false,
  dts: true,
  clean: true,
  onSuccess: copyTheme,
})
