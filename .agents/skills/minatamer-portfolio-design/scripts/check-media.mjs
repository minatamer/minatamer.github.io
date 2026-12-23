/** Read-only portfolio media audit. No network, image writes or npm packages. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fs.realpathSync(fileURLToPath(new URL('../../../../', import.meta.url)));
const argv = process.argv.slice(2);
function usage(status) {
  console.log('node check-media.mjs [--ratios 4:3,3:2,16:10,16:9]');
  process.exit(status);
}
if (argv[0] === '--help') usage(0);
if (argv.length && (argv.length !== 2 || argv[0] !== '--ratios')) usage(2);
const ratios = (argv[1] ?? '4:3,3:2,16:10,16:9').split(',').map(label => {
  if (!/^[1-9]\d{0,4}:[1-9]\d{0,4}$/.test(label)) usage(2);
  const [width, height] = label.split(':').map(Number);
  return {label, ratio: width / height};
});

function local(name) {
  if (typeof name !== 'string' || !name || path.isAbsolute(name) ||
      /[:\\\x00]/.test(name) || name.split('/').includes('..')) {
    throw Error('expected a relative path within the portfolio');
  }
  const file = fs.realpathSync(path.join(root, name));
  const rel = path.relative(root, file);
  if (rel === '..' || rel.startsWith('..' + path.sep) || path.isAbsolute(rel))
    throw Error('path resolves outside the portfolio');
  if (!fs.statSync(file).isFile()) throw Error('expected a file');
  return file;
}

// Read only the header. A successful result is not a full image decode.
function dimensions(name) {
  const fd = fs.openSync(local(name), 'r');
  const buffer = Buffer.alloc(65536);
  let count;
  try { count = fs.readSync(fd, buffer, 0, buffer.length, 0); }
  finally { fs.closeSync(fd); }
  const b = buffer.subarray(0, count);
  if (count < 10) throw Error('incomplete image header');
  const ascii = (a,n) => b.toString('ascii',a,a+n);
  if (count >= 24 && b.subarray(0,8).toString('hex') === '89504e470d0a1a0a' && ascii(12,4) === 'IHDR')
    return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (/^GIF8[79]a$/.test(ascii(0,6))) return [b.readUInt16LE(6), b.readUInt16LE(8)];
  if (count >= 30 && ascii(0,4) === 'RIFF' && ascii(8,4) === 'WEBP') {
    switch (ascii(12,4)) {
      case 'VP8X': return [1+b.readUIntLE(24,3), 1+b.readUIntLE(27,3)];
      case 'VP8 ': return [b.readUInt16LE(26)&16383, b.readUInt16LE(28)&16383];
      case 'VP8L': return [1+(b.readUInt16LE(21)&16383), 1+((b.readUInt32LE(21)>>>14)&16383)];
    }
  }
  if (b.readUInt16BE(0) === 0xffd8) {
    for (let pos=2;pos+8<count;) {
      if (b[pos++]!==0xff) break;
      while (b[pos]===0xff) pos++;
      const marker=b[pos++];
      if (pos+7>count || marker===0xda || marker===0xd9) break;
      if ([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker))
        return [b.readUInt16BE(pos+5), b.readUInt16BE(pos+3)];
      const size=b.readUInt16BE(pos);
      if (size<2) break;
      pos+=size;
    }
  }
  throw Error('unknown or incomplete header, inspect manually (PNG, GIF, WebP or JPEG expected)');
}

function crop(width, height, {label,ratio}) {
  const source = width / height;
  const amount = (1 - Math.min(ratio / source, source / ratio)) * 100;
  return label + ' ' + (amount < 0.05 ? 'whole' :
    amount.toFixed(1) + '% ' + (source > ratio ? 'width' : 'height'));
}

const errors=[], notes=[], slugs=new Set(), covers=new Set();
let figures=0, screens=0, reviews=0;
function inspect(name, who) {
  try {
    const size = dimensions(name);
    if (!size.every(n => n > 0)) throw Error('invalid dimensions');
    return size;
  } catch (e) { errors.push(who + ' (' + name + '): ' + e.message); }
}
function run() {
  const records=JSON.parse(fs.readFileSync(local('content/projects.json'),'utf8').replace(/^\uFEFF/,''));
  if (!Array.isArray(records)) throw Error('Expected an array in content/projects.json');
  console.log('Cover dimensions and potential loss when filling each frame');
  for (const item of records) {
    const slug=item?.slug;
    if (typeof slug!=='string' || !slug || slugs.has(slug)) {
      errors.push('Missing or duplicate project slug: '+String(slug));
      continue;
    }
    slugs.add(slug);
    if (item.editorial?.status==='draft') reviews++;
    const size=inspect(item.thumbnail,slug+' cover');
    if (size) {
      if (covers.has(item.thumbnail)) notes.push(slug+' shares its thumbnail with another project');
      covers.add(item.thumbnail);
      console.log(slug+'  '+size.join('×')+'  '+ratios.map(r=>crop(...size,r)).join(' | '));
    }
    const gallery=item.gallery ?? [];
    if (!Array.isArray(gallery)) { errors.push(slug+' gallery must be a list'); continue; }
    let hasScreen=false;
    for (const [index,figure] of gallery.entries()) {
      const label=slug+' figure '+(index+1);
      if (!inspect(figure?.src,label)) continue;
      figures++;
      if (figure.kind==='screenshot') {screens++; hasScreen=true;}
      if (!figure.kind) notes.push(label+' needs an image type');
      if (!figure.caption?.trim()) notes.push(label+' has no caption');
    }
    if (!hasScreen) notes.push(slug+' has no in-product screenshot');
  }
  console.log(slugs.size+' projects, '+covers.size+' distinct covers, '+figures+
    ' gallery images, '+screens+' screenshots, '+reviews+' drafts.');
  for (const note of notes) console.log('Review: '+note);
  console.log('Header dimensions only. Check image orientation, crop, readability and publication rights visually.');
}
try { run(); } catch(e) { errors.push(e.message); }
for (const e of errors) console.error('Error: '+e);
if (errors.length) process.exitCode=1;
