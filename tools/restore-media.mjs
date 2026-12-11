// Keep the source checkout small; restore archived clips from a pinned Git commit.
// The public URLs and bytes stay the same. New clips remain ordinary Git files.
import { createReadStream, createWriteStream } from 'node:fs'
import { mkdir, readFile, rename, rm, stat } from 'node:fs/promises'
import { createHash, randomUUID } from 'node:crypto'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Readable, Transform } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { setTimeout as delay } from 'node:timers/promises'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const manifest = JSON.parse(await readFile(resolve(root, 'tools/media-archive.json'), 'utf8'))
if (!/^[a-f0-9]{40}$/.test(manifest.commit)) throw new Error('Invalid archive commit')
const target = resolve(process.env.MEDIA_RESTORE_DIR || resolve(root, 'public/clips'))
const selected = process.env.MEDIA_RESTORE_FILES?.split(',')
const files = manifest.files.filter(file => !selected || selected.includes(file.name))
if (selected && files.length !== selected.length) throw new Error('Unknown archive file')
for (const file of files) {
  if (!/^[\w.-]+\.mp4$/.test(file.name) || !/^[a-f0-9]{64}$/.test(file.sha256) || !Number.isSafeInteger(file.bytes) || file.bytes <= 0) {
    throw new Error('Invalid archive entry')
  }
}
await mkdir(target, { recursive: true })
let checked = 0
let downloaded = 0
const valid = async (path, file) => {
  if ((await stat(path).catch(() => null))?.size !== file.bytes) return false
  const hash = createHash('sha256')
  for await (const chunk of createReadStream(path)) hash.update(chunk)
  return hash.digest('hex') === file.sha256
}
const restore = async file => {
  const path = resolve(target, file.name)
  if (await valid(path, file)) return
  for (let attempt = 0; attempt < 4; attempt++) {
    const temporary = path + '.' + randomUUID() + '.partial'
    try {
      const url = `https://raw.githubusercontent.com/glenn-beastypages/the-home-screen/${manifest.commit}/public/clips/${encodeURIComponent(file.name)}`
      const response = await fetch(url, { signal: AbortSignal.timeout(120000) })
      if (!response.ok || !response.body) throw new Error(`HTTP ${response.status}`)
      const hash = createHash('sha256')
      let bytes = 0
      const verify = new Transform({ transform(chunk, encoding, next) {
        bytes += chunk.length
        hash.update(chunk)
        next(null, chunk)
      } })
      await pipeline(Readable.fromWeb(response.body), verify, createWriteStream(temporary, { flags: 'wx' }))
      if (bytes !== file.bytes || hash.digest('hex') !== file.sha256) throw new Error('Checksum mismatch')
      await rename(temporary, path)
      downloaded++
      return
    } catch (error) {
      await rm(temporary, { force: true })
      if (attempt === 3) throw new Error(`Cannot restore ${file.name}: ${error.message}`)
      await delay(1000 * 2 ** attempt)
    }
  }
}
const queue = [...files]
await Promise.all(Array.from({ length: 12 }, async () => {
  while (queue.length) {
    await restore(queue.shift())
    checked++
    if (checked % 100 === 0) console.log(`Verified media ${checked}/${files.length}`)
  }
}))
console.log(`Verified ${checked} archived clips; restored ${downloaded}`)
