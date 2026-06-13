import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'
import { CARD_STYLES } from '../src/data/cardStyles'
import { buildOgEnvelopeSvg } from '../src/lib/ogEnvelopeSvg'

const publicDir = join(import.meta.dirname, '..', 'public')
const ogDir = join(publicDir, 'og')

mkdirSync(ogDir, { recursive: true })

async function svgToPng(svg: string): Promise<Buffer> {
  return sharp(Buffer.from(svg)).resize(1200, 630).png().toBuffer()
}

for (const style of CARD_STYLES) {
  const svg = buildOgEnvelopeSvg(style.id)
  const png = await svgToPng(svg)
  writeFileSync(join(ogDir, `${style.id}.png`), png)
  writeFileSync(join(ogDir, `${style.id}.svg`), svg)
}

const defaultSvg = buildOgEnvelopeSvg('grid-garden')
const defaultPng = await svgToPng(defaultSvg)
writeFileSync(join(publicDir, 'og-image.png'), defaultPng)
writeFileSync(join(publicDir, 'og-image.svg'), defaultSvg)

console.log(`Generated ${CARD_STYLES.length} style OG images in public/og/`)
