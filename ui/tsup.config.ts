import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'tsup'
const PACKAGE_DIR = fileURLToPath(new URL('.', import.meta.url))
const STYLES_DIR = join(PACKAGE_DIR, 'styles')
const OUT_DIR = join(PACKAGE_DIR, 'dist')
const writeStylesheets = async () => {
  const files = (await readdir(STYLES_DIR, { recursive: true }))
    .filter((file) => file.endsWith('.css'))
    .sort()
  const sheets = await Promise.all(files.map((file) => readFile(join(STYLES_DIR, file), 'utf8')))
  await mkdir(OUT_DIR, { recursive: true })
  await writeFile(join(OUT_DIR, 'styles.css'), sheets.join('\n'))
  await copyFile(join(PACKAGE_DIR, 'theme.css'), join(OUT_DIR, 'theme.css'))
}
export default defineConfig({
  entry: ['*.ts', '*.tsx', '!*.test.tsx', '!*.stories.tsx', '!*.config.ts'],
  format: 'esm',
  outDir: OUT_DIR,
  bundle: false,
  dts: true,
  clean: true,
  onSuccess: writeStylesheets,
})
