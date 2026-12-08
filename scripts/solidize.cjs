/* The light-blue "for dark surfaces" logo was exported at 50% opacity, so it
 * looks faint. This simply boosts its alpha to solid (RGB untouched) and trims
 * to the content bounds on a square canvas. Predictable, no colour changes.
 *
 *   node scripts/solidize.cjs
 */
const fs = require("fs");
const zlib = require("zlib");
const path = require("path");

function decodePng(buf) {
  let off = 8;
  let w, h, idat = [];
  while (off < buf.length) {
    const len = buf.readUInt32BE(off);
    const t = buf.toString("ascii", off + 4, off + 8);
    const d = buf.subarray(off + 8, off + 8 + len);
    if (t === "IHDR") {
      w = d.readUInt32BE(0);
      h = d.readUInt32BE(4);
      if (d[8] !== 8 || d[9] !== 6) throw new Error("need 8-bit RGBA");
    } else if (t === "IDAT") idat.push(d);
    off += 12 + len;
    if (t === "IEND") break;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const s = w * 4;
  const px = Buffer.alloc(h * s);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (s + 1)];
    const rs = (y + 1) * (s + 1) + 1;
    const prev = y > 0 ? px.subarray((y - 1) * s, y * s) : null;
    for (let x = 0; x < s; x++) {
      const v = raw[rs + x];
      const L = x >= 4 ? px[y * s + x - 4] : 0;
      const U = prev ? prev[x] : 0;
      const UL = prev && x >= 4 ? prev[x - 4] : 0;
      let r;
      if (f === 0) r = v;
      else if (f === 1) r = (v + L) & 255;
      else if (f === 2) r = (v + U) & 255;
      else if (f === 3) r = (v + ((L + U) >> 1)) & 255;
      else {
        const p = L + U - UL;
        const pa = Math.abs(p - L), pb = Math.abs(p - U), pc = Math.abs(p - UL);
        const pr = pa <= pb && pa <= pc ? L : pb <= pc ? U : UL;
        r = (v + pr) & 255;
      }
      px[y * s + x] = r;
    }
  }
  return { w, h, px };
}

const crcTable = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function encodePng(w, h, px) {
  function chunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length);
    const t = Buffer.from(type);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(Buffer.concat([t, data])));
    return Buffer.concat([len, t, data, crc]);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const raw = Buffer.alloc((h + 1) * (w * 4 + 1));
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    px.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function solidify(src) {
  const { w, h, px } = src;
  const out = Buffer.from(px);
  for (let i = 0; i < w * h; i++) {
    const a = out[i * 4 + 3];
    if (a > 0 && a < 255) out[i * 4 + 3] = 255; // make faint content solid
  }
  // trim
  let minx = w, miny = h, maxx = 0, maxy = 0, found = false;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (out[(y * w + x) * 4 + 3] > 8) {
        found = true;
        if (x < minx) minx = x;
        if (x > maxx) maxx = x;
        if (y < miny) miny = y;
        if (y > maxy) maxy = y;
      }
  if (!found) return src;
  const cw = maxx - minx + 1, ch = maxy - miny + 1;
  const M = Math.max(cw, ch);
  const sq = Buffer.alloc(M * M * 4);
  const ox = Math.floor((M - cw) / 2) - minx;
  const oy = Math.floor((M - ch) / 2) - miny;
  for (let y = 0; y < ch; y++)
    for (let x = 0; x < cw; x++) {
      const so = ((miny + y) * w + (minx + x)) * 4;
      const doff = ((oy + y) * M + (ox + x)) * 4;
      sq[doff] = out[so];
      sq[doff + 1] = out[so + 1];
      sq[doff + 2] = out[so + 2];
      sq[doff + 3] = out[so + 3];
    }
  return { w: M, h: M, px: sq };
}

const raw = path.join(__dirname, "..", "public", "logos-raw");
for (const name of ["logo-dark.png", "logo-light-en.png", "logo-dark-gurmukhi.png"]) {
  const img = solidify(decodePng(fs.readFileSync(path.join(raw, name))));
  fs.writeFileSync(path.join(__dirname, "..", "public", name), encodePng(img.w, img.h, img.px));
  console.log(`${name} -> solid ${img.w}x${img.h}`);
}
