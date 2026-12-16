// Usage (project root): node tools/strip-audio.mjs "content-source/<folder>/clip.MOV" public/videos/name.mp4
// Lossless MP4/MOV remux: keeps only the video track, drops audio and user metadata,
// and puts the index (moov) before the data so browsers can start playing sooner.
import fs from 'fs';
const [src, dst] = process.argv.slice(2);
const buf = fs.readFileSync(src);
function atoms(start, end) {
  const list = []; let p = start;
  while (p + 8 <= end) {
    let size = buf.readUInt32BE(p), hdr = 8; const type = buf.toString('latin1', p + 4, p + 8);
    if (size === 1) { size = Number(buf.readBigUInt64BE(p + 8)); hdr = 16; } else if (size === 0) size = end - p;
    list.push({ type, start: p, body: p + hdr, end: p + size }); p += size;
  }
  return list;
}
const find = (list, t) => list.find((a) => a.type === t);
const top = atoms(0, buf.length);
const ftyp = find(top, 'ftyp'), moov = find(top, 'moov');
const moovKids = atoms(moov.body, moov.end);
const traks = moovKids.filter((a) => a.type === 'trak');
const handler = (trak) => { const mdia = find(atoms(trak.body, trak.end), 'mdia'); const h = find(atoms(mdia.body, mdia.end), 'hdlr'); return buf.toString('latin1', h.body + 8, h.body + 12); };
const vids = traks.filter((t) => handler(t) === 'vide');
if (vids.length !== 1) throw new Error('expected one video track, found ' + vids.length);
const vtrak = vids[0];
// Path to stbl
const path = (a, names) => names.reduce((cur, n) => find(atoms(cur.body, cur.end), n), a);
const stbl = path(vtrak, ['mdia', 'minf', 'stbl']);
const sk = atoms(stbl.body, stbl.end);
const stsz = find(sk, 'stsz'), stsc = find(sk, 'stsc'), co = find(sk, 'stco') || find(sk, 'co64');
const is64 = co.type === 'co64';
const fixed = buf.readUInt32BE(stsz.body + 4), nSamples = buf.readUInt32BE(stsz.body + 8);
const sizes = Array.from({ length: nSamples }, (_, i) => fixed || buf.readUInt32BE(stsz.body + 12 + 4 * i));
const nChunks = buf.readUInt32BE(co.body + 4);
const offsets = Array.from({ length: nChunks }, (_, i) => is64 ? Number(buf.readBigUInt64BE(co.body + 8 + 8 * i)) : buf.readUInt32BE(co.body + 8 + 4 * i));
const nsc = buf.readUInt32BE(stsc.body + 4);
const sc = Array.from({ length: nsc }, (_, i) => ({ first: buf.readUInt32BE(stsc.body + 8 + 12 * i), per: buf.readUInt32BE(stsc.body + 12 + 12 * i) }));
const chunkLen = []; let si = 0;
for (let c = 1; c <= nChunks; c++) {
  let per = 0; for (const e of sc) if (e.first <= c) per = e.per;
  let len = 0; for (let k = 0; k < per; k++) len += sizes[si++];
  chunkLen.push(len);
}
if (si !== nSamples) throw new Error(`sample count mismatch ${si} vs ${nSamples}`);
// New moov: same atoms minus audio tracks, udta and meta. The chunk-offset table keeps its size.
const keep = moovKids.filter((a) => !(a.type === 'trak' && a !== vtrak) && a.type !== 'udta' && a.type !== 'meta');
const moovBody = Buffer.concat(keep.map((a) => Buffer.from(buf.subarray(a.start, a.end))));
const newMoov = Buffer.concat([Buffer.alloc(8), moovBody]);
newMoov.writeUInt32BE(newMoov.length, 0); newMoov.write('moov', 4, 'latin1');
// Locate the chunk-offset table inside the new moov copy
const vStartInNew = 8 + keep.slice(0, keep.indexOf(vtrak)).reduce((s, a) => s + (a.end - a.start), 0);
const coInNew = vStartInNew + (co.body - vtrak.start) + 8; // first entry
const ftypBuf = buf.subarray(ftyp.start, ftyp.end);
const total = chunkLen.reduce((a, b) => a + b, 0);
const big = total + 16 > 0xffffffff;
const mdatHdr = Buffer.alloc(big ? 16 : 8);
if (big) { mdatHdr.writeUInt32BE(1, 0); mdatHdr.write('mdat', 4, 'latin1'); mdatHdr.writeBigUInt64BE(BigInt(total + 16), 8); }
else { mdatHdr.writeUInt32BE(total + 8, 0); mdatHdr.write('mdat', 4, 'latin1'); }
let pos = ftypBuf.length + newMoov.length + mdatHdr.length;
const parts = [];
for (let c = 0; c < nChunks; c++) {
  if (is64) newMoov.writeBigUInt64BE(BigInt(pos), coInNew + 8 * c); else newMoov.writeUInt32BE(pos, coInNew + 4 * c);
  parts.push(buf.subarray(offsets[c], offsets[c] + chunkLen[c])); pos += chunkLen[c];
}
fs.writeFileSync(dst, Buffer.concat([ftypBuf, newMoov, mdatHdr, ...parts]));
console.log(`tracks kept 1 of ${traks.length}; ${nSamples} frames; ${(fs.statSync(dst).size / 1e6).toFixed(1)} MB`);
