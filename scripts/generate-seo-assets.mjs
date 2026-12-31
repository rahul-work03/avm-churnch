import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, '..')
const PUBLIC_DIR = path.join(ROOT_DIR, 'public')

const SOURCE_CREST = path.join(
  PUBLIC_DIR,
  'figma-assets',
  'a12f7a8578aca49746f879f50d3567e9cc929dad.png',
)
const FALLBACK_CREST = path.join(PUBLIC_DIR, 'avm_church_logo.webp')

/**
 * Packs multiple square PNG buffers into a valid multi-resolution .ico file.
 * @param {Array<{ size: number, buffer: Buffer }>} entries
 */
function buildIcoBuffer(entries) {
  const count = entries.length
  const headerSize = 6
  const dirEntrySize = 16
  let dataOffset = headerSize + dirEntrySize * count

  const header = Buffer.alloc(headerSize)
  header.writeUInt16LE(0, 0) // Reserved
  header.writeUInt16LE(1, 2) // Type 1 = ICO
  header.writeUInt16LE(count, 4) // Image count

  const dirBuffers = []
  const imgBuffers = []

  for (const { size, buffer } of entries) {
    const entry = Buffer.alloc(dirEntrySize)
    entry.writeUInt8(size >= 256 ? 0 : size, 0) // Width
    entry.writeUInt8(size >= 256 ? 0 : size, 1) // Height
    entry.writeUInt8(0, 2) // Color palette count
    entry.writeUInt8(0, 3) // Reserved
    entry.writeUInt16LE(1, 4) // Color planes
    entry.writeUInt16LE(32, 6) // Bits per pixel
    entry.writeUInt32LE(buffer.length, 8) // Image byte size
    entry.writeUInt32LE(dataOffset, 12) // Offset from beginning of file

    dirBuffers.push(entry)
    imgBuffers.push(buffer)
    dataOffset += buffer.length
  }

  return Buffer.concat([header, ...dirBuffers, ...imgBuffers])
}

/**
 * Renders a square transparent PNG with the trimmed crest occupying ~92% of the canvas.
 */
async function renderTransparentIcon(trimmedBuffer, size, innerRatio = 0.94) {
  const innerSize = Math.max(1, Math.round(size * innerRatio))
  const resized = await sharp(trimmedBuffer)
    .resize(innerSize, innerSize, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
      kernel: sharp.kernel.lanczos3,
    })
    .png()
    .toBuffer()

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: resized, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toBuffer()
}

/**
 * Renders a solid royal-sapphire plated icon (ideal for Apple Touch Icon & PWA maskable surfaces).
 */
async function renderPlatedIcon(trimmedBuffer, size, innerRatio = 0.84) {
  const innerSize = Math.max(1, Math.round(size * innerRatio))
  const resized = await sharp(trimmedBuffer)
    .resize(innerSize, innerSize, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
      kernel: sharp.kernel.lanczos3,
    })
    .png()
    .toBuffer()

  const plateSvg = Buffer.from(`
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg" cx="50%" cy="42%" r="65%">
          <stop offset="0%" stop-color="#142b4d"/>
          <stop offset="100%" stop-color="#0b0c1c"/>
        </radialGradient>
      </defs>
      <rect width="${size}" height="${size}" fill="url(#bg)"/>
      <rect x="${Math.max(2, Math.round(size * 0.03))}" y="${Math.max(2, Math.round(size * 0.03))}" width="${size - Math.max(4, Math.round(size * 0.06))}" height="${size - Math.max(4, Math.round(size * 0.06))}" rx="${Math.round(size * 0.16)}" fill="none" stroke="#efbf04" stroke-opacity="0.45" stroke-width="${Math.max(1.5, size * 0.015)}"/>
    </svg>
  `)

  return sharp(plateSvg)
    .composite([{ input: resized, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toBuffer()
}

/**
 * Generates a branded 1200x630 OpenGraph preview banner.
 */
async function renderOpenGraphBanner(trimmedBuffer) {
  const width = 1200
  const height = 630

  const crestSize = 440
  const crestPng = await sharp(trimmedBuffer)
    .resize(crestSize, crestSize, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
      kernel: sharp.kernel.lanczos3,
    })
    .png()
    .toBuffer()

  const bgSvg = Buffer.from(`
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="navyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#070b17"/>
          <stop offset="50%" stop-color="#0d1e38"/>
          <stop offset="100%" stop-color="#090d1c"/>
        </linearGradient>
        <radialGradient id="goldGlow" cx="24%" cy="50%" r="38%">
          <stop offset="0%" stop-color="#efbf04" stop-opacity="0.26"/>
          <stop offset="65%" stop-color="#d4af37" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="#0b0c1c" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="goldBar" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#b8860b"/>
          <stop offset="50%" stop-color="#fbd249"/>
          <stop offset="100%" stop-color="#b8860b"/>
        </linearGradient>
      </defs>

      <!-- Base Royal Sapphire Canvas -->
      <rect width="${width}" height="${height}" fill="url(#navyGrad)"/>
      <rect width="${width}" height="${height}" fill="url(#goldGlow)"/>

      <!-- Top & Bottom Gold Accent Bars -->
      <rect x="0" y="0" width="${width}" height="8" fill="url(#goldBar)"/>
      <rect x="0" y="${height - 8}" width="${width}" height="8" fill="url(#goldBar)"/>

      <!-- Subtle Sacred Inner Frame -->
      <rect x="28" y="28" width="${width - 56}" height="${height - 56}" rx="20" fill="none" stroke="#efbf04" stroke-opacity="0.28" stroke-width="1.5"/>

      <!-- Right Column Typography -->
      <text x="530" y="196" fill="#efbf04" font-family="Georgia, 'Times New Roman', serif" font-size="16" font-weight="700" letter-spacing="4">
        WELCOME TO THE OFFICIAL PORTAL OF
      </text>

      <text x="530" y="262" fill="#ffffff" font-family="Georgia, 'Times New Roman', serif" font-size="50" font-weight="700" letter-spacing="1.2">
        ANKUR NARULA
      </text>
      <text x="530" y="324" fill="#ffffff" font-family="Georgia, 'Times New Roman', serif" font-size="50" font-weight="700" letter-spacing="1.2">
        MINISTRIES
      </text>

      <!-- Gold Divider -->
      <rect x="530" y="352" width="160" height="4" rx="2" fill="url(#goldBar)"/>

      <text x="530" y="398" fill="#fbd249" font-family="Georgia, 'Times New Roman', serif" font-size="24" font-weight="700" letter-spacing="1.5">
        THE CHURCH OF SIGNS AND WONDERS
      </text>

      <text x="530" y="446" fill="#e2e8f0" font-family="Georgia, 'Times New Roman', serif" font-size="19" font-style="italic">
        Apostle Dr. Ankur Yoseph Narula &amp; Pastor Sonia Yoseph Narula
      </text>

      <rect x="530" y="484" width="248" height="44" rx="22" fill="#efbf04" fill-opacity="0.14" stroke="#efbf04" stroke-opacity="0.55" stroke-width="1.2"/>
      <text x="654" y="512" text-anchor="middle" fill="#fde047" font-family="Georgia, 'Times New Roman', serif" font-size="18" font-weight="700" letter-spacing="1.4">
        ankurnarula.org
      </text>
    </svg>
  `)

  return sharp(bgSvg)
    .composite([
      {
        input: crestPng,
        left: 62,
        top: Math.round((height - crestSize) / 2),
      },
    ])
    .png({ compressionLevel: 9 })
    .toBuffer()
}

async function main() {
  let sourcePath = SOURCE_CREST
  try {
    await fs.access(sourcePath)
  } catch {
    sourcePath = FALLBACK_CREST
  }

  console.log(`[SEO Assets] Trimming outer padding from crest: ${path.relative(ROOT_DIR, sourcePath)}`)
  const trimmedBuffer = await sharp(sourcePath).trim().png().toBuffer()
  const trimmedMeta = await sharp(trimmedBuffer).metadata()
  console.log(`[SEO Assets] Trimmed crest dimensions: ${trimmedMeta.width}x${trimmedMeta.height}`)

  // 1. Generate transparent favicon PNGs
  const png16 = await renderTransparentIcon(trimmedBuffer, 16, 0.96)
  const png32 = await renderTransparentIcon(trimmedBuffer, 32, 0.95)
  const png48 = await renderTransparentIcon(trimmedBuffer, 48, 0.95)
  const png128ForSvg = await renderTransparentIcon(trimmedBuffer, 128, 0.94)
  const png192 = await renderTransparentIcon(trimmedBuffer, 192, 0.92)
  const png512 = await renderTransparentIcon(trimmedBuffer, 512, 0.92)

  // 2. Generate plated iOS Apple Touch Icon (180x180)
  const apple180 = await renderPlatedIcon(trimmedBuffer, 180, 0.84)

  // 3. Build multi-resolution favicon.ico (16x16, 32x32, 48x48)
  const icoBuffer = buildIcoBuffer([
    { size: 16, buffer: png16 },
    { size: 32, buffer: png32 },
    { size: 48, buffer: png48 },
  ])

  // 4. Build crisp SVG wrapper around high-DPI optimized crest
  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
  <title>Ankur Narula Ministries — The Church of Signs and Wonders</title>
  <image width="128" height="128" href="data:image/png;base64,${png128ForSvg.toString('base64')}" />
</svg>
`

  // 5. Build 1200x630 OpenGraph Social Banner
  const ogBanner = await renderOpenGraphBanner(trimmedBuffer)

  // Write all assets to public/
  await Promise.all([
    fs.writeFile(path.join(PUBLIC_DIR, 'favicon.ico'), icoBuffer),
    fs.writeFile(path.join(PUBLIC_DIR, 'favicon-16x16.png'), png16),
    fs.writeFile(path.join(PUBLIC_DIR, 'favicon-32x32.png'), png32),
    fs.writeFile(path.join(PUBLIC_DIR, 'favicon.svg'), svgContent, 'utf8'),
    fs.writeFile(path.join(PUBLIC_DIR, 'apple-touch-icon.png'), apple180),
    fs.writeFile(path.join(PUBLIC_DIR, 'icon-192.png'), png192),
    fs.writeFile(path.join(PUBLIC_DIR, 'icon-512.png'), png512),
    fs.writeFile(path.join(PUBLIC_DIR, 'og-image.png'), ogBanner),
  ])

  console.log('[SEO Assets] Successfully generated:')
  console.log(`  - public/favicon.ico (${icoBuffer.length} bytes, 16/32/48 multi-size)`)
  console.log(`  - public/favicon-16x16.png (${png16.length} bytes)`)
  console.log(`  - public/favicon-32x32.png (${png32.length} bytes)`)
  console.log(`  - public/favicon.svg (${Buffer.byteLength(svgContent)} bytes)`)
  console.log(`  - public/apple-touch-icon.png (${apple180.length} bytes, 180x180)`)
  console.log(`  - public/icon-192.png (${png192.length} bytes, 192x192)`)
  console.log(`  - public/icon-512.png (${png512.length} bytes, 512x512)`)
  console.log(`  - public/og-image.png (${ogBanner.length} bytes, 1200x630)`)
}

main().catch((err) => {
  console.error('[SEO Assets] Failed:', err)
  process.exit(1)
})
