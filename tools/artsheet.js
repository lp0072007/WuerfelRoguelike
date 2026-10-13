// Rendert alle Pixel-Art-Motive aus dem Prototyp in ein PNG (zum Anschauen ohne Browser)
const fs = require('fs'), zlib = require('zlib');
const [, , htmlPath, outPath] = process.argv;
const html = fs.readFileSync(htmlPath, 'utf8');
const art = html.slice(html.indexOf('// ===================== Pixel-Art'), html.indexOf('const artCache'));
const pips = html.match(/const PIPS = [^\n]+/)[0];
const ART = new Function(`${pips}\n${art}\nreturn ART;`)();

const S = 6, PAD = 4, COLS = 8, CELL = 16 * S + PAD * 2;
const keys = Object.keys(ART);
const W = COLS * CELL, H = Math.ceil(keys.length / COLS) * CELL;
const buf = Buffer.alloc(W * H * 3, 0x30);
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
keys.forEach((k, n) => {
  const svg = ART[k]().svg();
  const ox = (n % COLS) * CELL + PAD, oy = Math.floor(n / COLS) * CELL + PAD;
  for (const m of svg.matchAll(/x="(\d+)" y="(\d+)" width="(\d+)" height="1" fill="(#[0-9a-f]{6})"/g)) {
    const [x, y, w] = [+m[1], +m[2], +m[3]], rgb = hex(m[4]);
    for (let i = 0; i < w * S; i++) for (let j = 0; j < S; j++) {
      const p = ((oy + y * S + j) * W + ox + x * S + i) * 3;
      buf[p] = rgb[0]; buf[p + 1] = rgb[1]; buf[p + 2] = rgb[2];
    }
  }
});
// PNG schreiben
const raw = Buffer.alloc((W * 3 + 1) * H);
for (let y = 0; y < H; y++) { raw[y * (W * 3 + 1)] = 0; buf.copy(raw, y * (W * 3 + 1) + 1, y * W * 3, (y + 1) * W * 3); }
const crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = b => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2;
fs.writeFileSync(outPath, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
console.log(keys.map((k, i) => `${i}:${k}`).join('  '));
