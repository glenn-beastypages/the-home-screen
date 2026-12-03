import { writeFile } from 'node:fs/promises'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import QRCode from 'qrcode'

const [listingUrl, collection, output, proof, ...extra] = process.argv.slice(2)
const itemPath = /^https:\/\/beastypages\.com\/goods\/items\/[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}\/?$/i
if (!itemPath.test(listingUrl ?? '') || !collection?.trim() || !output || extra.length || (proof && proof !== '--proof')) {
  throw new Error('Usage: node tools/concierge-hang-tag.mjs <BSTY Goods item URL> <collection name> <output.pdf> [--proof]')
}

const document = await PDFDocument.create()
const regular = await document.embedFont(StandardFonts.Helvetica)
const bold = await document.embedFont(StandardFonts.HelveticaBold)
const page = document.addPage([612, 792])
const purple = rgb(.33, .16, .52)
const ink = rgb(.13, .11, .16)
const white = rgb(1, 1, 1)
const x = 234
const y = 270
const width = 144
const height = 252

page.drawRectangle({ x, y, width, height, color: white, borderColor: purple, borderWidth: .6 })
page.drawRectangle({ x, y: y + 177, width, height: 75, color: purple })
page.drawCircle({ x: x + width / 2, y: y + 236, size: 5, borderWidth: .8, borderColor: rgb(.88, .72, .41) })

function centered(text, lineY, size, font, color) {
  const measured = font.widthOfTextAtSize(text, size)
  if (measured > width - 20) throw new Error('Use a shorter collection title for the hang tag.')
  page.drawText(text, { x: x + (width - measured) / 2, y: y + lineY, size, font, color })
}

centered('PURPLE RIBBON', 210, 11.5, bold, white)
centered('CONCIERGE', 195, 11.5, bold, white)
centered('Closets for a Cause', 162, 9, regular, purple)
const titleSize = Math.min(12, 12 * (width - 20) / bold.widthOfTextAtSize(collection.trim(), 12))
if (titleSize < 7) throw new Error('Use a shorter collection title for the hang tag.')
centered(collection.trim(), 144, titleSize, bold, ink)

const code = QRCode.create(listingUrl, { errorCorrectionLevel: 'M' }).modules
const square = 98
const quiet = 4
const moduleSize = square / (code.size + quiet * 2)
const firstX = x + (width - square) / 2 + moduleSize * quiet
const firstY = y + 30 + moduleSize * quiet
for (let row = 0; row < code.size; row++) {
  for (let column = 0; column < code.size; column++) {
    if (!code.get(row, column)) continue
    page.drawRectangle({
      x: firstX + column * moduleSize,
      y: firstY + (code.size - 1 - row) * moduleSize,
      width: moduleSize + .015,
      height: moduleSize + .015,
      color: ink,
    })
  }
}
centered(proof ? 'LAYOUT PROOF' : 'SCAN TO VIEW THIS ITEM', 22, 7.5, bold, purple)
centered('BSTY GOODS', 9, 8.5, bold, ink)
document.setTitle(proof ? 'Purple Ribbon Concierge - hang tag proof' : 'Purple Ribbon Concierge - item hang tag')
await writeFile(output, await document.save())
