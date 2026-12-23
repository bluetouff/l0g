import sharp from 'sharp';

// Keep the full raster (including negative bearings and isolated marks). Only
// the expensive median-filtered trim runs on a smaller region of that raster.
export async function trimGlyph(input) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const fullTrim = async () => (await sharp(input).trim().raw().toBuffer({ resolveWithObject: true })).info;
  if (channels !== 4 || data.readUInt32LE(0) !== 0) return fullTrim();

  const pixels = new Uint32Array(data.buffer, data.byteOffset, width * height);
  let left = width, right = -1, top = height, bottom = -1;
  for (let y = 0; y < height; y++) {
    const row = y * width;
    let x = 0;
    while (x < width && pixels[row + x] === 0) x++;
    if (x === width) continue;
    left = Math.min(left, x);
    x = width - 1;
    while (pixels[row + x] === 0) x--;
    right = Math.max(right, x);
    top = Math.min(top, y);
    bottom = y;
  }
  // Retain background around every painted pixel for sharp's trim filter.
  const pad = 4;
  if (right < 0 || left < pad || top < pad || right + pad >= width || bottom + pad >= height) return fullTrim();
  const x = left - pad, y = top - pad;
  const region = { width: right - left + 1 + 2 * pad, height: bottom - top + 1 + 2 * pad, channels };
  const crop = Buffer.alloc(region.width * region.height * channels);
  for (let i = 0; i < region.height; i++) {
    const start = ((y + i) * width + x) * channels;
    data.copy(crop, i * region.width * channels, start, start + region.width * channels);
  }
  const { info: trimmed } = await sharp(crop, { raw: region }).trim().raw().toBuffer({ resolveWithObject: true });
  // When nothing survives the filter, sharp returns the original dimensions.
  if (trimmed.width === region.width && trimmed.height === region.height) return fullTrim();
  return { width: trimmed.width, height: trimmed.height,
    trimOffsetLeft: trimmed.trimOffsetLeft - x, trimOffsetTop: trimmed.trimOffsetTop - y };
}
