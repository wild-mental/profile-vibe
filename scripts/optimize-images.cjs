// Generates the WebP files used on the site from the originals in /assets and
// /pages/assets. Photos get several widths (see app/src/data/photos.ts),
// screenshots with text are lossless, KDT screenshots also get a thumbnail.
//
//   npm i --prefix /tmp/img sharp@0.33.5
//   NODE_PATH=/tmp/img/node_modules node scripts/optimize-images.cjs
//
// After adding a photo here, add the same entry to app/src/data/photos.ts.
const sharp = require("sharp");
const { statSync } = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const ASSETS = path.join(ROOT, "assets");
const KDT = path.join(ROOT, "pages/assets/2024-2025년-kdt-장기과정-2기수-연속-100-수료");

const PHOTOS = {
  "luxrobo-us-partnership-01.jpg": [480, 800, 1200],
  "luxrobo-us-partnership-02.jpg": [480, 800, 1200],
  "luxrobo-middle-east-edu-01.png": [480, 892],
  "luxrobo-middle-east-edu-02.png": [480, 800, 1200],
  "luxrobo-middle-east-edu-03.png": [480, 800, 1200],
  "luxrobo-arduino-techexchange-01.png": [480, 701],
  "luxrobo-arduino-techexchange-02.png": [480, 800, 1200, 1702],
  "ai-skills-for-everyone-banner.jpg": [480, 960, 1440],
  "band-photo-kpc-sw-global.jpg": [800, 1200, 1600, 2200, 2880],
  "band-photo-hana-linux-training.jpeg": [800, 1200, 1600],
  "band-photo-koica-srilanka-workshop.jpeg": [800, 1200, 1440],
  "band-art-railway-wide.png": [1440, 2172],
  "band-art-mail-wide.png": [1200, 1774],
  "band-art-research-wide.png": [1440, 2172],
  "band-art-maker-wide.png": [1440, 2172],
  "band-art-mail-phone.png": [600, 887],
  "band-art-research-phone.png": [800, 1254],
};
const SCREENSHOTS = [
  path.join(ASSETS, "linkedin-recommendation-kakao-kidsnote.png"),
  path.join(ASSETS, "kidsnote-ad-service-commits.png"),
  path.join(ASSETS, "kidsnote-ad-service-commits_en.png"),
];
const KDT_SCREENSHOTS = [
  "kdt-2024-satisfaction-survey.png",
  "kdt-2024-student-reviews.png",
  "kdt-2025-satisfaction-survey.png",
  "kdt-2025-student-reviews.png",
].map((f) => path.join(KDT, f));

const report = (file) =>
  console.log(path.basename(file), Math.round(statSync(file).size / 1024) + "KB");

async function main() {
  for (const [file, widths] of Object.entries(PHOTOS)) {
    const src = path.join(ASSETS, file);
    for (const width of widths) {
      const out = src.replace(/\.\w+$/, `-${width}.webp`);
      await sharp(src)
        .rotate()
        .resize({ width, withoutEnlargement: true, kernel: "lanczos3" })
        .webp({ quality: width >= 2200 ? 78 : 84, smartSubsample: true, effort: 6 })
        .toFile(out);
      report(out);
    }
  }
  for (const src of [...SCREENSHOTS, ...KDT_SCREENSHOTS]) {
    const out = src.replace(".png", ".webp");
    await sharp(src).webp({ lossless: true, effort: 6 }).toFile(out);
    report(out);
  }
  for (const src of KDT_SCREENSHOTS) {
    // The 148x88 thumbnail is cropped to fill, so wide captures need more pixels.
    const { width, height } = await sharp(src).metadata();
    const out = src.replace(".png", "-thumb.webp");
    await sharp(src)
      .resize({ width: Math.max(444, Math.round((264 * width) / height)) })
      .webp({ quality: 86 })
      .toFile(out);
    report(out);
  }
}

main();
