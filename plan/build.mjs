// plan (english + kotlin + fullstack) + template → এক HTML ফাইল।  usage: node build.mjs <out.html> [আরও out…]
// রুটিন তারিখে বাঁধা নয়: ১ম দিন, ২য় দিন… প্রতিদিন ৫ ঘণ্টা, প্রতিটি কাজ ১ ঘণ্টা।
// ১ম ঘণ্টা English (একেক দিনে একেকটা পাঠ), বাকি ঘণ্টাগুলো Kotlin/Full-Stack-এর কাজ যে ক্রমে লেখা সে ক্রমে।
// লেখার ফাইলগুলোর তারিখ-চাবি শুধু ক্রম ঠিক রাখার জন্য; পাতায় কোনো তারিখ দেখানো হয় না।
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ENGLISH } from './english.mjs'; // words.mjs ও grammar.mjs এর ভেতরে
import { KOTLIN } from './kotlin.mjs';
import { FULLSTACK } from './fullstack.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const START = '2026-12-18', END = '2027-01-19';
const HOURS = 5, MIN = 60;
const iso = (d) => d.toISOString().slice(0, 10);
const SLOT = { z: 'zuhr', a: 'asr', m: 'maghrib', i: 'isha' };   // আগের সংস্করণের নাম: পুরনো টিক নতুন কাজে আনতে
const errs = [];
for (const [n, o] of Object.entries({ ENGLISH, KOTLIN, FULLSTACK })) for (const k of Object.keys(o)) if (k < START || k > END) errs.push(`${n}: ${k} পরিকল্পনার বাইরে`);
for (const [k, F] of Object.entries(FULLSTACK)) for (const s of 'zami') if (F[s] && KOTLIN[k]?.[s]) errs.push(`${k} ${s}: Kotlin আর Full-Stack দুটোই আছে`);

// ২ ঘণ্টার কাজ দুই ভাগ: ৬০ মিনিটে কাটা, মাঝখানে পড়া ধাপের বাকিটা ২য় ভাগে
function split(t, id, o) {
  const a = [], b = [], am = [], bm = [];
  let used = 0;
  t.s.forEach((st, j) => {
    const [n, m, bl] = st;
    if (used >= MIN) { b.push(st); bm.push(j); }
    else if (used + m <= MIN) { a.push(st); am.push(j); }
    else {
      const x = MIN - used;
      a.push([n, x, bl]); am.push(j);
      b.push([n + ' (বাকিটা)', m - x, ['আগের ভাগে যেখানে থেমেছিলেন, সেখান থেকে শেষ করুন।', ...bl]]); bm.push(j);
    }
    used += m;
  });
  return [
    { ...t, t: t.t + ' (১ম ভাগ)', s: a, sm: am, id: id + '1', o },
    { ...t, t: t.t + ' (২য় ভাগ)', s: b, sm: bm, id: id + '2', o },
  ];
}

const units = [], eng = [];
for (let d = new Date(START + 'T00:00:00Z'); iso(d) <= END; d.setUTCDate(d.getUTCDate() + 1)) {
  const k = iso(d), K = KOTLIN[k] ?? {}, F = FULLSTACK[k] ?? {};
  if (!ENGLISH[k]) errs.push(`${k}: English নেই`);
  else eng.push({ p: 'English', k: 'en', ...ENGLISH[k], e: eng.length + 1, id: 'e' + (eng.length + 1), o: k + ':fajr' });
  for (const s of 'zam') {
    const id = k + s, o = k + ':' + SLOT[s];
    if (F[s]) { units.push({ p: 'Full-Stack', k: 'fs', ...F[s], id, o }); continue; }
    if (!K[s]) { errs.push(`${k} ${s}: কাজ নেই`); continue; }
    const pj = s === 'm' && !F.i && K.z;                       // ক্লাসহীন দিনের তৃতীয় কাজ: অ্যাপের প্রজেক্ট
    units.push({ p: pj ? 'Android Project' : 'Kotlin', k: pj ? 'pj' : 'kt', ...K[s], id, o });
  }
  if (F.i) continue;                                            // Creative IT-র লাইভ ক্লাস রুটিনের ৫ ঘণ্টার বাইরে
  if (!K.i) { errs.push(`${k} i: কাজ নেই`); continue; }
  const video = /^ক্লাস \d/.test(K.i.t) && !/আবার/.test(K.i.t);
  units.push(...split({ p: video ? 'Kotlin ভিডিও' : 'Kotlin', k: 'kt', ...K.i }, k + 'i', k + ':isha'));
}

// দিন সাজানো: ১ম ঘণ্টা English, তারপর ক্রমমতো কাজ; English শেষ হলে পুরো ৫ ঘণ্টাই কাজ
const DAYS = [];
for (let u = 0, i = 0; u < units.length || i < eng.length; i++) {
  const day = i < eng.length ? [eng[i]] : [];
  while (day.length < HOURS && u < units.length) day.push(units[u++]);
  DAYS.push(day);
}
const ids = new Set();
DAYS.forEach((day, i) => {
  if (day.length !== HOURS) errs.push(`${i + 1} নম্বর দিনে ${day.length}টা কাজ, হওয়া উচিত ${HOURS}`);
  for (const t of day) {
    if (ids.has(t.id)) errs.push(`একই কাজ দুবার: ${t.id}`);
    ids.add(t.id);
    const sum = (t.s ?? []).reduce((a, x) => a + x[1], 0);
    if (sum !== MIN) errs.push(`${i + 1} নম্বর দিন: ${sum} মিনিট, হওয়া উচিত ${MIN} — ${t.t}`);
    for (const st of t.s ?? []) if (!Array.isArray(st[2]) || !st[2].length) errs.push(`${i + 1} নম্বর দিন: খালি ধাপ ${st[0]}`);
  }
});
// পাতায় কোনো তারিখ থাকবে না
const shown = JSON.stringify(DAYS, (k, v) => (k === 'id' || k === 'o' ? undefined : v));
for (const m of shown.match(/[০-৯]+ (?:ডিসে|জানু|ফেব্রু)[^\s"',]*/g) ?? []) errs.push(`লেখায় তারিখ: ${m}`);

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
const json = JSON.stringify({ days: DAYS }).replace(/</g, '\\u003c');
const html = fs.readFileSync(path.join(here, 'template.html'), 'utf8').replace('/*PLAN*/null', () => json);
for (const out of process.argv.slice(2).filter((a) => !a.startsWith('--'))) fs.writeFileSync(out, html);
console.log('দিন', DAYS.length, '· কাজ', DAYS.flat().length, '· শব্দ', seenW.size, '· ধাপ', DAYS.flat().reduce((a, t) => a + t.s.length, 0), '·', Math.round(html.length / 1024), 'KB');
