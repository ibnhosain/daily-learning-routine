// plan (english + kotlin + fullstack) + template → এক HTML ফাইল।  usage: node build.mjs <out.html> [আরও out…]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ENGLISH } from './english.mjs'; // words.mjs ও grammar.mjs এর ভেতরে
import { KOTLIN } from './kotlin.mjs';
import { FULLSTACK } from './fullstack.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const START = '2026-12-18', END = '2027-01-19';
const iso = (d) => d.toISOString().slice(0, 10);
const PLAN = {};
const errs = [];
for (const [n, o] of Object.entries({ ENGLISH, KOTLIN, FULLSTACK })) for (const k of Object.keys(o)) if (k < START || k > END) errs.push(`${n}: ${k} মাসের বাইরে`);
for (const [k, F] of Object.entries(FULLSTACK)) for (const s of 'zami') if (F[s] && KOTLIN[k]?.[s]) errs.push(`${k} ${s}: Kotlin আর Full-Stack দুটোই আছে`);
for (let d = new Date(START + 'T00:00:00Z'); iso(d) <= END; d.setUTCDate(d.getUTCDate() + 1)) {
  const k = iso(d);
  const K = KOTLIN[k] ?? {}, F = FULLSTACK[k] ?? {};
  const put = (p, kk, t, extra = {}) => { if (!t) errs.push(`${k}: ${p} নেই`); return { p, k: kk, ...t, ...extra }; };
  PLAN[k] = {
    fajr: put('English', 'en', ENGLISH[k]),
    zuhr: F.z ? put('Full-Stack', 'fs', F.z) : put('Kotlin', 'kt', K.z),
    asr: F.a ? put('Full-Stack', 'fs', F.a) : put('Kotlin', 'kt', K.a),
    maghrib: F.m ? put('Full-Stack', 'fs', F.m) : F.i ? put('Kotlin', 'kt', K.m) : put(K.z ? 'Android Project' : 'Kotlin', K.z ? 'pj' : 'kt', K.m),
    isha: F.i ? put('Full-Stack লাইভ', 'fs', F.i, { live: true }) : put('Kotlin ভিডিও', 'kt', K.i),
  };
  for (const [s, t] of Object.entries(PLAN[k])) {
    const want = s === 'isha' ? 120 : 60;
    const sum = (t.s ?? []).reduce((a, x) => a + x[1], 0);
    const live = t.live;
    if (!live && sum !== want) errs.push(`${k} ${s}: ${sum} মিনিট, হওয়া উচিত ${want} — ${t.t}`);
    for (const st of t.s ?? []) if (!Array.isArray(st[2]) || !st[2].length) errs.push(`${k} ${s}: খালি ধাপ ${st[0]}`);
  }
}
// শব্দ, গ্রামার আর শোনার গল্প যাচাই
const seenW = new Map();
for (const [k, t] of Object.entries(ENGLISH)) {
  if (!t.w || t.w.length !== 10) errs.push(`${k}: শব্দ ${t.w?.length ?? 0}টা, ১০ হওয়া উচিত`);
  for (const w of t.w ?? []) {
    if (w.length !== 4 || w.some((x) => !x)) errs.push(`${k}: ৪ ভাগ নেই: ${w.join('|')}`);
    if (seenW.has(w[0])) errs.push(`${k}: "${w[0]}" আগেও আছে (${seenW.get(w[0])})`);
    seenW.set(w[0], k);
  }
  const g = t.gr;
  if (!g) { errs.push(`${k}: গ্রামার নেই`); continue; }
  if (g.q.length !== g.a.length) errs.push(`${k}: গ্রামারের প্রশ্ন ${g.q.length}, উত্তর ${g.a.length}`);
  for (const m of g.m) if (m.length !== 2) errs.push(`${k}: ভুল/ঠিক জোড়া নেই`);
  if (t.g === 'শোনা') {
    const says = t.s[1][2].filter((b) => b.say).map((b) => b.say), low = says[0].toLowerCase();
    for (const w of t.w) if (!low.includes(w[0].toLowerCase())) errs.push(`${k}: গল্পে নেই "${w[0]}"`);
    for (const line of says[1].split(/(?<=[.?!])\s+/)) if (!says[0].includes(line)) errs.push(`${k}: dictation গল্পে নেই "${line}"`);
  }
}
if (errs.length) { console.log(errs.join('\n')); if (!process.argv.includes('--force')) process.exit(1); }
const json = JSON.stringify(PLAN).replace(/</g, '\\u003c');
const html = fs.readFileSync(path.join(here, 'template.html'), 'utf8').replace('/*PLAN*/null', () => json);
for (const out of process.argv.slice(2).filter((a) => !a.startsWith('--'))) fs.writeFileSync(out, html);
console.log('দিন', Object.keys(PLAN).length, '· কাজ', Object.keys(PLAN).length * 5, '· শব্দ', seenW.size, '· ধাপ', Object.values(PLAN).flatMap((x) => Object.values(x)).reduce((a, t) => a + t.s.length, 0), '·', Math.round(html.length / 1024), 'KB');
