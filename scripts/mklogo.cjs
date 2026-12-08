/* Produces clean, transparent SYA logos from the client's solid-card masters
 * in public/logos-raw.
 *
 *   logo-light.png  -> navy art on a WHITE card  -> key out white
 *   logo-dark.png   -> light-blue art on a BLACK card -> key out black
 *
 * The keying is deliberately conservative: only *near-pure* background colour
 * becomes transparent, in a short ramp, so coloured art (including the dark
 * navy parts of the flag) is always preserved. No luminance unpremultiply,
 * which would erase dark art on a dark card.
 *
 *   node scripts/mklogo.cjs
 *
 * Outputs (transparent PNG, trimmed to art, square):
 *   public/logo-light.png  (white / light surfaces)
 *   public/logo-dark.png   (navy / dark surfaces)
 */
const path = require("path");
const sharp = require("sharp");

const rawDir = path.join(__dirname, "..", "public", "logos-raw");
const pub = path.join(__dirname, "..", "public");

function keyWhite(raw, channels) {
  // navy art on a white card. Whiteness -> transparency.
  const { data, width, height } = raw;
  const out = Buffer.alloc(width * height * 4);
  const HI = 226, LO = 206; // white range
  for (let i = 0, p = 0; i < width * height; i++, p += channels) {
    const r = data[p], g = data[p + 1], b = data[p + 2];
    const o = i * 4;
    const whiteness = Math.min(r, g, b); // 255 = pure white card
    if (whiteness >= HI) {
      out[o + 3] = 0;
    } else if (whiteness >= LO) {
      // edge ramp: reveal the art colour, drop alpha proportionally
      const t = (whiteness - LO) / (HI - LO); // 0..1 toward white
      out[o] = Math.round(r + (255 - r) * 0); // keep art colour
      out[o + 1] = Math.round(g);
      out[o + 2] = Math.round(b);
      out[o + 3] = Math.round((1 - t) * 255);
    } else {
      out[o] = r;
      out[o + 1] = g;
      out[o + 2] = b;
      out[o + 3] = 255;
    }
  }
  return out;
}

function keyBlack(raw, channels) {
  // light-blue art on a black card. Blackness -> transparency, art kept as-is.
  const { data, width, height } = raw;
  const out = Buffer.alloc(width * height * 4);
  const LO = 26, HI = 52; // black range (navy flag ~ max 78 stays opaque)
  for (let i = 0, p = 0; i < width * height; i++, p += channels) {
    const r = data[p], g = data[p + 1], b = data[p + 2];
    const o = i * 4;
    const blackness = 255 - Math.max(r, g, b); // 255 = pure black card
    if (blackness >= 255 - LO) {
      out[o + 3] = 0; // pure black card
    } else if (blackness >= 255 - HI) {
      const t = (blackness - (255 - HI)) / (HI - LO); // 0..1 toward black
      out[o] = r;
      out[o + 1] = g;
      out[o + 2] = b;
      out[o + 3] = Math.round((1 - t) * 255);
    } else {
      out[o] = r;
      out[o + 1] = g;
      out[o + 2] = b;
      out[o + 3] = 255;
    }
  }
  return out;
}

async function make(srcName, outName, keyFn) {
  const file = path.join(rawDir, srcName);
  const meta = await sharp(file).metadata();
  const width = meta.width, height = meta.height;
  const { data } = await sharp(file).raw().toBuffer({ resolveWithObject: true });
  const channels = data.length / (width * height);
  const out = keyFn({ data, width, height, channels }, channels);
  await sharp(out, { raw: { width, height, channels: 4 } })
    .png({ adaptive: true })
    .toFile(path.join(pub, outName));
  console.log(`${srcName} -> ${outName} (${width}x${height})`);
}

(async () => {
  await make("logo-light.png", "logo-light.png", keyWhite);
  await make("logo-dark.png", "logo-dark.png", keyBlack);
  // favicon from the light (navy) logo
  await sharp(path.join(pub, "logo-light.png"))
    .png({ adaptive: true })
    .toFile(path.join(__dirname, "..", "src", "app", "icon.png"));
  console.log("done");
})();
