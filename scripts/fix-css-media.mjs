import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const cssDir = join(process.cwd(), 'dist', 'assets')

let files

try {
  files = readdirSync(cssDir).filter((file) => file.endsWith('.css'))
} catch {
  console.error(`[fix-css-media] No se encontró el directorio ${cssDir}`)
  process.exit(1)
}

if (files.length === 0) {
  console.error('[fix-css-media] No se encontraron archivos CSS para corregir.')
  process.exit(1)
}

const replacements = [
  { regex: /\(\s*width\s*<=\s*([\d.]+(?:px|em|rem))\s*\)/g, to: '(max-width: $1)' },
  { regex: /\(\s*width\s*<\s*([\d.]+(?:px|em|rem))\s*\)/g, to: '(max-width: calc($1 - 0.02px))' },
  { regex: /\(\s*width\s*>=\s*([\d.]+(?:px|em|rem))\s*\)/g, to: '(min-width: $1)' },
  { regex: /\(\s*width\s*>\s*([\d.]+(?:px|em|rem))\s*\)/g, to: '(min-width: calc($1 + 0.02px))' }
]

let changed = 0

for (const file of files) {
  const path = join(cssDir, file)
  const original = readFileSync(path, 'utf8')
  let css = original

  for (const { regex, to } of replacements) {
    css = css.replace(regex, to)
  }

  if (css !== original) {
    writeFileSync(path, css)
    changed += 1
    console.log(`[fix-css-media] Corregido ${file}`)
  }
}

const rangeSyntax = /\(\s*width\s*[<>]=?\s*[\d.]+(?:px|em|rem)\s*\)/

for (const file of files) {
  const css = readFileSync(join(cssDir, file), 'utf8')

  if (rangeSyntax.test(css)) {
    console.error(`[fix-css-media] Quedó sintaxis de rango sin corregir en ${file}`)
    process.exit(1)
  }
}

console.log(`[fix-css-media] Listo. ${changed} archivo(s) corregido(s).`)
