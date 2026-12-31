// Converts the originals in /external into web-ready files. Run: npm run assets
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'external';
const OUT = 'src/assets';
const slug = (name) => path.parse(name).name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');

async function stories() {
  const dir = `${SRC}/successstories`;
  await Promise.all(
    fs.readdirSync(dir).map((file) =>
      sharp(`${dir}/${file}`).webp({ quality: 84 }).toFile(`${OUT}/stories/${slug(file)}.webp`),
    ),
  );
}

// Company marks are shown in one colour through CSS masks, so only their shape matters.
async function companies() {
  const dir = `${SRC}/companies`;
  await Promise.all(
    fs.readdirSync(dir).map(async (file) => {
      const { width = 1200 } = await sharp(`${dir}/${file}`).metadata();
      const density = Math.min(2400, Math.max(1, (72 * 1200) / width));
      const image = sharp(`${dir}/${file}`, file.endsWith('.svg') ? { density } : {});
      let trimmed = await image.resize({ width: 1200, height: 600, fit: 'inside' }).png().toBuffer();
      if (file === 'lnt.svg') {
        // This one has a solid background, so its dark shape becomes the mask.
        const alpha = await sharp(trimmed).removeAlpha().greyscale().negate().linear(3, -300).toColourspace('b-w').toBuffer();
        const { width: w, height: h } = await sharp(trimmed).metadata();
        trimmed = await sharp({ create: { width: w, height: h, channels: 3, background: '#000' } }).joinChannel(alpha).png().toBuffer();
      }
      await sharp(trimmed).trim().resize({ width: 260, height: 88, fit: 'inside' }).webp({ quality: 80 }).toFile(`${OUT}/companies/${slug(file)}.webp`);
    }),
  );
}

// The dark-on-light logo is the same artwork with its white lettering set to black,
// matching the original colourway in skillfortpng.jpg.
async function logos() {
  const white = `${SRC}/skillfort-logo-white.png`;
  await sharp(white).webp({ lossless: true }).toFile(`${OUT}/logo-on-dark.webp`);
  const { data, info } = await sharp(white).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const isSymbol = (i / 4) % info.width < 128; // the golden mark keeps its own colour
    if (!isSymbol) data[i] = data[i + 1] = data[i + 2] = 0;
  }
  await sharp(data, { raw: info }).webp({ lossless: true }).toFile(`${OUT}/logo-on-light.webp`);

  const mark = `${SRC}/SkillfortAppLogo.png`;
  await sharp(mark).resize(96).webp({ lossless: true }).toFile(`${OUT}/mark.webp`);
  await sharp(mark).resize(192).png({ palette: true }).toFile('public/favicon.png');
  await sharp(mark).resize(140).flatten({ background: '#0B0D10' }).extend({ top: 20, bottom: 20, left: 20, right: 20, background: '#0B0D10' }).png().toFile('public/apple-touch-icon.png');
}

async function hero() {
  const { data, info } = await sharp(`${SRC}/hero-student-cutout.png`)
    .extract({ left: 0, top: 34, width: 440, height: 500 })
    .raw()
    .toBuffer({ resolveWithObject: true });
  // Drop the faint background haze left near the bottom of the cutout.
  for (let i = 3; i < data.length; i += 4) {
    const floor = Math.floor(i / 4 / info.width) > 400 ? 170 : 40;
    data[i] = Math.max(0, Math.min(255, ((data[i] - floor) * 255) / (255 - floor)));
  }
  const clean = await sharp(data, { raw: info }).png().toBuffer();
  await sharp(clean).resize(880, null, { kernel: 'lanczos3' }).webp({ quality: 86 }).toFile(`${OUT}/student.webp`);
  await sharp(`${SRC}/bannerImage.png`).resize(1200, 630, { fit: 'cover', position: 'left' }).jpeg({ quality: 82 }).toFile('public/og-image.jpg');
}

// Knitted and checked clothes make heavy files, so these photos are compressed a little more.
const BUSY = new Set(['fresher-after', 'career-gap-before']);

// People share one square frame, standing on its bottom edge, so before and after photos line up.
async function journey() {
  const dir = `${SRC}/hero`;
  await Promise.all(
    fs.readdirSync(dir).map((file) =>
      file.endsWith('.webp')
        ? // "Before" photos are slightly muted, so the change at the gate reads at a glance.
          sharp(`${dir}/${file}`).modulate({ saturation: file.includes('-before') ? 0.75 : 1 }).resize({ width: 720, height: 720, fit: 'contain', position: 'bottom', background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: BUSY.has(path.parse(file).name) ? 58 : 76, alphaQuality: 85 }).toFile(`${OUT}/hero/${file}`)
        : sharp(`${dir}/${file}`).resize({ width: 720 }).webp({ quality: 72 }).toFile(`${OUT}/hero/${slug(file)}.webp`),
    ),
  );
}

async function mentor() {
  const photo = sharp(`${SRC}/mentor/mentor.jpg`);
  await photo.clone().resize(1200).webp({ quality: 74 }).toFile(`${OUT}/mentor.webp`);
  await photo.clone().resize(640).webp({ quality: 72 }).toFile(`${OUT}/mentor-small.webp`);
  for (const step of ['resume', 'call', 'calendar', 'rounds', 'offer']) {
    const source = sharp(`${SRC}/mentor/step-${step}.jpg`);
    await source.clone().resize(1100).webp({ quality: 72 }).toFile(`${OUT}/mentor-${step}.webp`);
    await source.clone().resize(640).webp({ quality: 70 }).toFile(`${OUT}/mentor-${step}-small.webp`);
  }
}

async function campus() {
  for (const name of ['campus', 'home']) {
    const photo = sharp(`${SRC}/campus/${name}.jpg`);
    await photo.clone().resize(1200).webp({ quality: 74 }).toFile(`${OUT}/learn-${name}.webp`);
    await photo.clone().resize(640).webp({ quality: 72 }).toFile(`${OUT}/learn-${name}-small.webp`);
  }
}

// Photos for the "Pick your starting point" cards: small squares in AVIF and WebP, and a PNG that every browser can show.
async function paths() {
  const save = async (name, source) => {
    for (const size of [320, 640]) {
      const square = sharp(source).resize({ width: size, height: size, fit: 'contain', position: 'bottom', background: { r: 0, g: 0, b: 0, alpha: 0 } });
      await square.clone().avif({ quality: 52, effort: 6 }).toFile(`${OUT}/paths/${name}-${size}.avif`);
      await square.clone().webp({ quality: 74, alphaQuality: 85 }).toFile(`${OUT}/paths/${name}-${size}.webp`);
      if (size === 320) await square.clone().png({ palette: true, quality: 80 }).toFile(`${OUT}/paths/${name}.png`);
    }
  };
  fs.mkdirSync(`${OUT}/paths`, { recursive: true });
  // Made from the finished photos, so a person looks the same here and in the walk.
  for (const file of fs.readdirSync(`${OUT}/hero`)) {
    if (/-(before|after)\.webp$/.test(file)) await save(path.parse(file).name, `${OUT}/hero/${file}`);
  }
  await save('upskill', `${OUT}/student.webp`);
}

// Course photos, all cropped to 16:9, in AVIF and WebP with a JPEG that every browser can show.
async function courses() {
  fs.mkdirSync(`${OUT}/courses`, { recursive: true });
  await Promise.all(
    fs.readdirSync(`${SRC}/courses`).map(async (file) => {
      for (const width of [400, 800]) {
        const photo = sharp(`${SRC}/courses/${file}`).resize({ width, height: (width * 9) / 16, fit: 'cover' });
        const out = `${OUT}/courses/${slug(file)}`;
        await photo.clone().avif({ quality: 50, effort: 6 }).toFile(`${out}-${width}.avif`);
        await photo.clone().webp({ quality: 72 }).toFile(`${out}-${width}.webp`);
        if (width === 400) await photo.clone().jpeg({ quality: 74, mozjpeg: true }).toFile(`${out}.jpg`);
      }
    }),
  );
}

// "npm run assets paths" or "npm run assets courses" makes only those.
const only = process.argv[2];
if (!only) await Promise.all([campus(), mentor(), stories(), companies(), logos(), hero(), journey()]);
if (!only || only === 'paths') await paths();
if (!only || only === 'courses') await courses();
console.log('Assets written to', OUT);
