import { decodeNote } from './src/lib/encodeNote'
import type { CardStyleId } from './src/types/note'

const VALID_STYLES = new Set<CardStyleId>([
  'grid-garden',
  'duck-pond',
  'sakura-cloud',
  'starfire',
  'cottagecore',
  'y2k-candy',
])

function styleIdFromNoteId(noteId: string): CardStyleId {
  const note = decodeNote(noteId)
  if (note?.styleId && VALID_STYLES.has(note.styleId)) {
    return note.styleId
  }
  return 'grid-garden'
}

function injectNoteOgTags(html: string, pageUrl: string, ogImageUrl: string): string {
  return html
    .replace(/(<meta property="og:image" content=")[^"]+"/, `$1${ogImageUrl}"`)
    .replace(/(<meta name="twitter:image" content=")[^"]+"/, `$1${ogImageUrl}"`)
    .replace(/(<meta property="og:url" content=")[^"]+"/, `$1${pageUrl}"`)
}

export default async function middleware(request: Request): Promise<Response | undefined> {
  const url = new URL(request.url)
  const match = url.pathname.match(/^\/n\/([^/]+)$/)
  if (!match) return

  const noteId = match[1]
  const styleId = styleIdFromNoteId(noteId)
  const ogImageUrl = `${url.origin}/og/${styleId}.png`

  const indexUrl = new URL('/index.html', url)
  const indexResponse = await fetch(indexUrl)
  if (!indexResponse.ok) return

  const html = injectNoteOgTags(await indexResponse.text(), url.href, ogImageUrl)

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  })
}

export const config = {
  matcher: '/n/:id',
}
