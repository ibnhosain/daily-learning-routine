// Full-Stack — Creative IT "AI-Powered Frontend", মঙ্গল ও বৃহস্পতি রাত ৮–১০টা, প্রথম ক্লাস ১৭ ডিসে. ২০২৬ (বৃহস্পতি), পড়া শুরু ১৮ ডিসে.
// এগুলো আসল তারিখে বাঁধা: দিন বাদ গেলেও সরে না। m থাকলে মাগরিবেও Full-Stack
// z = বাদ যোহর (আগের ক্লাসের revision), a = বাদ আসর (practice ও assignment), i = রাতের লাইভ ক্লাস
const T = (t, g, s, u) => ({ t, g, s, ...(u ? { u } : {}) });
const c = (code) => ({ c: code });
const M = 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/';

const live = (title, topics, ready, watch, ask) => T(`লাইভ ক্লাস: ${title}`, 'রাত ৮–১০টা', [
  ['৭:৫০-এ তৈরি হোন', 10, [{ li: ready }]],
  ['ক্লাসে', 120, ['আজকের বিষয়: ' + topics, 'শোনার সময় এগুলোর উত্তর খাতায় লিখুন:', { li: watch }]],
  ['একটা প্রশ্ন করুন', 5, ['প্রতি ক্লাসে অন্তত একটা প্রশ্ন। আজকের জন্য একটা তৈরি প্রশ্ন, ইংরেজিতে বা বাংলায়:', { q: [ask] }]],
  ['ঘুমানোর আগে ৫ মিনিট', 5, ['ক্লাসের ৩টা মূল কথা না দেখে লিখুন। assignment দিলে তার শেষ তারিখ ফোনের calendar-এ বসান।']],
]);

export const FULLSTACK = {
  '2026-12-19': {
    z: T('টুল বসানো', 'VS Code, Live Server', [
      ['VS Code', 20, ['code.visualstudio.com থেকে নামিয়ে বসান। আগে থেকে থাকলে শুধু update দিন।']],
      ['Live Server', 15, ['VS Code-এর বাম পাশে Extensions-এ যান, "Live Server" খুঁজে Install চাপুন। ফাইল save করলেই ব্রাউজারে নতুন পাতা দেখাবে।']],
      ['ফোল্ডার', 10, ['একটা ফোল্ডার বানান: frontend-course। ভেতরে প্রতি ক্লাসের জন্য আলাদা ফোল্ডার: class-01, class-02 …']],
      ['পরীক্ষা', 15, ['class-01 ফোল্ডারে index.html বানিয়ে লিখুন: আমার প্রথম পাতা। ডান ক্লিক করে Open with Live Server চাপুন।', { o: 'ব্রাউজারে লেখা দেখা যাবে' }]],
    ], [['VS Code নামান', 'https://code.visualstudio.com']]),
    a: T('ওয়েব কীভাবে চলে', 'ChatGPT আর Claude-এর সাথে', [
      ['account খুলুন', 15, ['না থাকলে ফ্রি account খুলুন:', { li: ['chatgpt.com', 'claude.ai', 'github.com (Copilot আর কাজ রাখার জন্য)'] }]],
      ['একই প্রশ্ন দুই জায়গায়', 15, ['ChatGPT আর Claude দুটোকেই লিখুন: "ব্রাউজারে ঠিকানা লিখে Enter চাপলে পাতা আসা পর্যন্ত কী কী হয়? একজন নতুন শিক্ষার্থীকে ৬ লাইনে বোঝাও।" কোনটা বেশি পরিষ্কার?']],
      ['পড়ে মিলান', 15, ['MDN পেজের শুরুটা ইংরেজিতে পড়ুন। client, server, request, response, এই চারটা শব্দ খাতায় তুলুন। AI-এর উত্তরের সাথে মেলে?']],
      ['ছবি আঁকুন', 15, ['আপনি ঠিকানা লিখে Enter চাপলেন, তারপর পাতা এলো। মাঝখানে কী কী হলো, তীর দিয়ে আঁকুন।']],
    ], [['MDN পেজ খুলুন', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works']]),
  },

  '2026-12-22': {
    z: T('১৭ ডিসেম্বরের ক্লাস ঝালাই', 'AI ও Frontend পরিচিতি', [
      ['না দেখে লিখুন', 20, [{ li: ['Frontend ডেভেলপার কী কী করে?', 'HTML, CSS, JavaScript কার কী কাজ?', 'ChatGPT, Claude, Cursor, Copilot, কোনটা কখন?'] }]],
      ['বাড়ির উপমা', 20, ['ওয়েবসাইটকে বাড়ির সাথে মেলান: HTML দেয়াল, CSS রং আর আসবাব, JavaScript বিদ্যুৎ আর কল। নিজের আরেকটা উপমা বানান।']],
      ['নোট গোছান', 20, ['ক্লাসের নোট পরিষ্কার করে লিখুন। যেটা বোঝেননি, সেটার পাশে ? দিন। রাতের ক্লাসে জিজ্ঞাসা করবেন।']],
    ]),
    a: T('ভালো prompt লেখা', 'AI Prompting', [
      ['তুলনা করুন', 20, ['দুটোই Claude-কে দিন আর উত্তর মেলান।', { li: ['খারাপ: "একটা ওয়েবসাইট বানাও"', 'ভালো: "একটা ছোট মাদরাসার পরিচিতি পেজের শুধু HTML লেখো। শিরোনাম, পরিচিতির অনুচ্ছেদ, ৩টা সুবিধার তালিকা আর যোগাযোগের অংশ থাকবে। CSS লাগবে না। প্রতিটি অংশের উপরে comment দাও।"'] }]],
      ['ছাঁচ', 15, ['ভালো prompt-এর চারটা অংশ: কী চাই, কার জন্য, কী কী থাকবে, কী থাকবে না। খাতায় লিখুন।']],
      ['নিজে লিখুন', 25, ['এই ছাঁচে "আমার দিনের রুটিনের পেজ" বানানোর prompt লিখুন। পাওয়া কোড VS Code-এ চালান। প্রতিটি ট্যাগ চিনতে পারেন?']],
    ]),
    m: T('নিজের হাতে index.html', 'রাতের HTML ক্লাসের আগে', [
      ['লিখুন', 25, ['copy করবেন না, প্রতিটি অক্ষর টাইপ করুন:', c('<!DOCTYPE html>\n<html lang="bn">\n<head>\n  <meta charset="UTF-8">\n  <title>আমার পাতা</title>\n</head>\n<body>\n  <h1>আসসালামু আলাইকুম</h1>\n  <p>আমি ওয়েব পেজ বানানো শিখছি।</p>\n</body>\n</html>')]],
      ['AI-কে জিজ্ঞাসা করুন', 20, ['পুরো কোডটা Claude বা ChatGPT-কে দিন, লিখুন: "প্রতিটি লাইন কী করে, সহজ বাংলায় বোঝাও।" উত্তর পড়ে প্রতিটি লাইনের পাশে নিজের ভাষায় নোট লিখুন।']],
      ['ভেঙে দেখুন', 15, ['charset লাইনটা মুছে দেখুন বাংলা ঠিক থাকে কি না। </h1> মুছলে কী হয়? তারপর সব ঠিক করুন।']],
    ]),
    i: live('AI Prompting ও HTML Basics', 'HTML-এর গঠন, tag, element, attribute',
      ['class-02 ফোল্ডার খোলা', 'মাগরিবের পর লেখা index.html আর তার নোট পাশে', 'VS Code আর Live Server চালু'],
      ['tag আর element-এর পার্থক্য', 'attribute কোথায় বসে', '<head>-এ কী থাকে, <body>-তে কী'],
      'What is the difference between a tag and an element?'),
  },

  '2026-12-24': {
    z: T('২২ ডিসেম্বরের ক্লাস ঝালাই', 'HTML Basics', [
      ['কাঠামো মুখস্থ', 25, ['না দেখে পুরো HTML কাঠামো লিখুন: doctype, html, head, meta, title, body। মিলান, আবার লিখুন।']],
      ['অংশ চিনুন', 20, ['এই লাইনে tag, attribute, মান আর content আলাদা করে দাগ দিন।', c('<a href="https://example.com" target="_blank">আমাদের ওয়েবসাইট</a>'), { ans: ['tag: a', 'attribute: href আর target', 'মান: https://example.com আর _blank', 'content: আমাদের ওয়েবসাইট'] }]],
      ['ভুল ধরুন', 15, ['দুটো ভুল আছে।', c('<p>আমার নাম <strong>ইউসুফ</p></strong>\n<img src=photo.jpg>'), { ans: ['strong আগে বন্ধ হবে, তারপর p', 'src-এর মান উদ্ধৃতি চিহ্নে রাখা ভালো, আর alt নেই'] }]],
    ]),
    a: T('মাদরাসার পেজ শুরু', 'মাসের ওয়েব প্রজেক্ট', [
      ['প্রজেক্টটা কী', 10, ['এক মাস ধরে একটা "মাদরাসার পরিচিতি" পেজ বানাবেন, প্রতি ক্লাসে নতুন কিছু যোগ হবে। শেষে GitHub Pages-এ সবাইকে দেখাবেন।']],
      ['লিখুন', 35, ['madrasa ফোল্ডারে index.html: শিরোনাম, পরিচিতির ২টা অনুচ্ছেদ, "আমাদের বৈশিষ্ট্য" শিরোনাম (h2), একটা ছবি (alt সহ)।', c('<h1>আমাদের মাদরাসা</h1>\n<p>আমরা দ্বীনি ও সাধারণ শিক্ষা একসাথে দিই।</p>\n<h2>আমাদের বৈশিষ্ট্য</h2>\n<img src="images/building.jpg" alt="মাদরাসার ভবন" width="600">')]],
      ['যাচাই', 15, ['validator.w3.org-এ কোড paste করে পরীক্ষা করুন। error এলে ঠিক করুন।']],
    ], [['HTML যাচাই', 'https://validator.w3.org/#validate_by_input']]),
    i: live('HTML Complete', 'link, image, list, table, form, semantic HTML, accessibility',
      ['madrasa/index.html খোলা', 'class-03 ফোল্ডার তৈরি'],
      ['ul আর ol-এর পার্থক্য', 'table-এ tr, th, td কী', 'header, nav, main, footer কেন div-এর চেয়ে ভালো', 'label কেন লাগে'],
      'Why should we use semantic tags like header and main?'),
  },

  '2026-12-29': {
    z: T('২৪ ডিসেম্বরের ক্লাস ঝালাই', 'HTML Complete', [
      ['ছক বানান', 25, ['কোন কাজে কোন ট্যাগ?', { li: ['অন্য পাতায় যাওয়া', 'ক্রমিক ছাড়া তালিকা', 'ক্রমিকসহ তালিকা', 'ছক', 'লেখার ঘর', 'পাতার মূল অংশ', 'পাতার নিচের অংশ'] }, { ans: ['a', 'ul + li', 'ol + li', 'table, tr, th, td', 'input', 'main', 'footer'] }]],
      ['form ঝালাই', 20, ['label আর input মেলানোর নিয়ম: label-এর for আর input-এর id এক হতে হয়।', c('<label for="name">শিক্ষার্থীর নাম</label>\n<input id="name" type="text" required>')]],
      ['চোখ বন্ধ করে', 15, ['চোখে দেখেন না এমন কেউ আপনার পেজ শুনলে কী শুনবেন? alt আর label ঠিক থাকলে শোনা সম্ভব। নিজের পেজে কোনটা নেই?']],
    ]),
    a: T('রুটিন আর ভর্তি ফর্ম', 'মাদরাসার পেজ', [
      ['গোছানো কাঠামো', 15, ['পেজকে ভাগ করুন: header (নাম আর মেনু), main (ভেতরে section), footer (ঠিকানা)।']],
      ['রুটিনের ছক', 20, [c('<table>\n  <tr><th>সময়</th><th>বিষয়</th></tr>\n  <tr><td>৯:০০</td><td>কুরআন</td></tr>\n  <tr><td>১০:০০</td><td>আরবি</td></tr>\n</table>')]],
      ['ভর্তি ফর্ম', 25, ['শিক্ষার্থীর নাম, শ্রেণি (select), অভিভাবকের মোবাইল, "আবেদন করুন" বোতাম। সব ঘরে label।', { ans: ['<label for="cls">শ্রেণি</label>\n<select id="cls">\n  <option>প্রথম</option>\n  <option>দ্বিতীয়</option>\n</select>'] }]],
    ]),
    i: live('CSS Fundamentals', 'selector, রং, মাপের একক, লেখার ধরন, box model',
      ['মাদরাসার পেজে কোথায় কোন রং চান, তার তালিকা', 'madrasa ফোল্ডারে style.css তৈরি'],
      ['class আর id selector-এর পার্থক্য', 'px, rem আর % কখন কোনটা', 'margin আর padding-এর পার্থক্য'],
      'When should I use rem instead of px?'),
  },

  '2026-12-31': {
    z: T('২৯ ডিসেম্বরের ক্লাস ঝালাই', 'CSS Fundamentals', [
      ['selector', 20, ['কোনটা কাকে ধরে?', c('p { }\n.card { }\n#top { }\n.card h3 { }\na:hover { }'), { ans: ['সব p', 'class="card" যাদের', 'id="top" যার', '.card-এর ভেতরের h3', 'a-র উপর মাউস রাখলে'] }]],
      ['box model আঁকুন', 25, ['ভেতর থেকে বাইরে চারটা স্তর আঁকুন: content, padding, border, margin। width: 300px, padding: 20px, border: 2px হলে মোট কত চওড়া?', { ans: ['৩০০ + ২০×২ + ২×২ = ৩৪৪px। box-sizing: border-box দিলে মোট ৩০০px-ই থাকে।'] }]],
      ['দেখে নিন', 15, ['F12 চেপে Elements-এ যেকোনো অংশে চাপ দিন, ডানে box model-এর ছবি দেখুন।']],
    ], [['Box model পেজ', M + 'Styling_basics/Box_model']]),
    a: T('মাদরাসার পেজে রং', 'style.css', [
      ['শুরু', 20, [c('* { box-sizing: border-box; }\nbody {\n  font-family: "Noto Sans Bengali", sans-serif;\n  color: #1f2937;\n  line-height: 1.7;\n  margin: 0;\n}\nheader {\n  background: #0f766e;\n  color: white;\n  padding: 24px;\n}'), 'index.html-এর head-এ: <link rel="stylesheet" href="style.css">']],
      ['ছক আর ফর্ম সাজান', 30, ['table-এ border আর ফাঁকা, ফর্মের ঘরগুলো বড় ও পরিষ্কার করুন।', { ans: ['table { border-collapse: collapse; width: 100%; }\nth, td { border: 1px solid #e5e7eb; padding: 10px; }\ninput, select { width: 100%; padding: 10px; margin: 6px 0 14px; }'] }]],
      ['রং ৩টা', 10, ['মূল রং, লেখার রং, পেছনের রং। এর বেশি নয়। খাতায় কোড লিখে রাখুন।']],
    ]),
    i: live('CSS Flexbox', 'display, flexbox, navbar, card, layout',
      ['style.css খোলা', 'খাতায় দুটো বাক্স পাশাপাশি আঁকা'],
      ['justify-content আর align-items-এর পার্থক্য', 'gap কী করে', 'flex-direction: column দিলে কী বদলায়'],
      'What is the difference between justify-content and align-items?'),
  },

  '2027-01-05': {
    z: T('৩১ ডিসেম্বরের ক্লাস ঝালাই', 'CSS Flexbox', [
      ['ছবি এঁকে', 30, ['তিনটা বাক্স নিয়ে এগুলোর ছবি আঁকুন, তারপর চালিয়ে মেলান:', { li: ['justify-content: center', 'justify-content: space-between', 'align-items: center (উচ্চতা ২০০px)', 'flex-direction: column', 'flex-wrap: wrap (ছোট জানালায়)'] }]],
      ['নিজের ভাষায়', 15, ['justify-content মূল দিকে সাজায়, align-items আড়াআড়ি দিকে। direction বদলালে দিক দুটোও বদলে যায়। উদাহরণ দিন।']],
      ['মাঝখানে আনা', 15, ['একটা বাক্সকে পুরো মাঝখানে আনার ৩ লাইন মুখস্থ করুন।', { ans: ['display: flex;\njustify-content: center;\nalign-items: center;'] }]],
    ], [['Flexbox পেজ', M + 'CSS_layout/Flexbox']]),
    a: T('navbar আর ৩টা কার্ড', 'মাদরাসার পেজ', [
      ['navbar', 25, [c('nav {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\nnav ul {\n  display: flex;\n  gap: 20px;\n  list-style: none;\n}')]],
      ['বৈশিষ্ট্যের কার্ড', 30, ['"আমাদের বৈশিষ্ট্য"-এ তিনটা কার্ড পাশাপাশি: অভিজ্ঞ উস্তাদ, নিরাপদ পরিবেশ, নিয়মিত অভিভাবক সভা।', c('.cards { display: flex; gap: 16px; flex-wrap: wrap; }\n.card {\n  flex: 1 1 220px;\n  padding: 20px;\n  border-radius: 12px;\n  background: #f0fdfa;\n}')]],
      ['দেখুন', 5, ['জানালা ছোট করুন। কার্ডগুলো নিজে থেকে নিচে নেমে আসে?']],
    ]),
    i: live('Position', 'position, z-index, ::after, ::before',
      ['কার্ডওয়ালা পেজ খোলা', 'খাতায় একটা কার্ডের কোণায় ব্যাজ আঁকা'],
      ['relative আর absolute একসাথে কেন লাগে', 'sticky আর fixed-এর পার্থক্য', '::before-এ content কেন লাগে'],
      'Why do we put position: relative on the parent?'),
  },

  '2027-01-07': {
    z: T('৫ জানুয়ারির ক্লাস ঝালাই', 'Position', [
      ['পাঁচ রকম position', 25, ['প্রতিটির এক লাইনের কাজ লিখুন: static, relative, absolute, fixed, sticky।', { ans: ['static: স্বাভাবিক, কিছু না দিলে এটাই', 'relative: নিজের জায়গা থেকে একটু সরে, আর ভেতরের absolute-এর ঠিকানা হয়', 'absolute: কাছের relative বাক্সের হিসাবে বসে', 'fixed: পাতা scroll হলেও পর্দায় আটকে থাকে', 'sticky: স্বাভাবিক চলে, উপরে পৌঁছালে আটকে যায়'] }]],
      ['z-index', 15, ['দুটো বাক্স একটার উপর আরেকটা রাখুন। z-index 1 আর 2 দিয়ে কোনটা সামনে আসে দেখুন।']],
      ['কোথায় দেখেছেন', 20, ['৫টা ওয়েবসাইটে খুঁজুন: উপরে আটকে থাকা মেনু, কোণায় চ্যাটের বোতাম, কার্ডে "নতুন" ব্যাজ। কোনটায় কোন position?']],
    ], [['Positioning পেজ', M + 'CSS_layout/Positioning']]),
    a: T('কার্ডে ব্যাজ আর আটকে থাকা মেনু', 'মাদরাসার পেজ', [
      ['ব্যাজ', 25, [c('.card { position: relative; }\n.card.new::before {\n  content: "নতুন";\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  background: #dc2626;\n  color: white;\n  padding: 2px 10px;\n  border-radius: 999px;\n  font-size: 13px;\n}'), 'একটা কার্ডে class="card new" দিন।']],
      ['আটকে থাকা মেনু', 20, [c('header {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n}'), 'পাতা লম্বা করে scroll করে দেখুন।']],
      ['সুন্দর দাগ', 15, ['h2-র নিচে ::after দিয়ে ছোট রঙিন দাগ দিন।', { ans: ['h2::after {\n  content: "";\n  display: block;\n  width: 50px;\n  height: 4px;\n  margin-top: 6px;\n  background: #0f766e;\n}'] }]],
    ]),
    i: live('Responsive Design', 'mobile first, media query, breakpoint, responsive UI',
      ['নিজের পেজ ফোনে খুলে দেখুন, যা খারাপ লাগে লিখুন', 'index.html-এর head-এ viewport লাইনটা আছে কি না'],
      ['mobile first মানে কী', 'কোন মাপে breakpoint দিতে হয়', 'viewport meta ট্যাগ না থাকলে কী হয়'],
      'How do I choose the right breakpoints?'),
  },

  '2027-01-12': {
    z: T('৭ জানুয়ারির ক্লাস ঝালাই', 'Responsive Design', [
      ['না দেখে লিখুন', 25, ['ছোট পর্দায় এক কলাম, ৭০০px-এর বড় পর্দায় তিন কলাম।', { ans: ['.cards { display: grid; gap: 16px; }\n@media (min-width: 700px) {\n  .cards { grid-template-columns: repeat(3, 1fr); }\n}'] }]],
      ['ফোনের চোখে', 20, ['F12 চেপে উপরে ফোনের ছবিতে চাপুন। iPhone, Galaxy, iPad, তিনটায় নিজের পেজ দেখুন। কোথায় কী ভাঙে?']],
      ['তালিকা', 15, ['ভাঙা ৩টা জিনিস লিখুন। আসরের পর এগুলোই ঠিক করবেন।']],
    ], [['Responsive পেজ', M + 'CSS_layout/Responsive_Design']]),
    a: T('পেজ ফোনে সুন্দর করা', 'মাদরাসার পেজ', [
      ['mobile first', 35, ['আগে ফোনের সাজ, তারপর বড় পর্দার জন্য media query।', { li: ['মেনু ফোনে নিচে নিচে, বড় পর্দায় পাশাপাশি', 'কার্ড ফোনে একটা, বড় পর্দায় তিনটা', 'ছবি: max-width: 100%; height: auto;', 'ছকের বাইরে div, তাতে overflow-x: auto;'] }]],
      ['নিজের ফোনে', 15, ['কম্পিউটার আর ফোন একই WiFi-তে থাকলে, Live Server-এর ঠিকানায় 127.0.0.1-এর জায়গায় কম্পিউটারের IP দিয়ে ফোনে খুলুন।']],
      ['commit', 10, ['Git repo না থাকলে আজই বানান। Commit: Make page responsive']],
    ]),
    i: live('CSS Polish ও Project', 'transition, transform, hover, focus, UI সুন্দর করা',
      ['responsive পেজ খোলা', '২টা সুন্দর ওয়েবসাইটের ছবি, যেখান থেকে শিখতে চান'],
      ['transition কোথায় দিতে হয়, স্বাভাবিক অবস্থায় নাকি hover-এ', 'transform: scale কী করে', 'focus কেন মুছতে নেই'],
      'Should the transition go on the normal state or on hover?'),
  },

  '2027-01-14': {
    z: T('১২ জানুয়ারির ক্লাস ঝালাই', 'CSS Polish', [
      ['না দেখে লিখুন', 25, ['মাউস রাখলে কার্ড একটু উপরে উঠবে আর ছায়া বাড়বে, ধীরে ধীরে।', { ans: ['.card {\n  transition: transform .25s, box-shadow .25s;\n}\n.card:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 12px 24px rgba(0,0,0,.12);\n}'] }]],
      ['transition কোথায়', 15, ['transition hover-এর ভেতরে লিখলে কী হয়? ফেরার সময় হঠাৎ লাফ দেয়। দুটোই করে দেখুন।']],
      ['focus', 20, ['Tab চেপে চেপে পুরো পেজে ঘুরুন। কোথায় আছেন বোঝা যায়? না গেলে :focus-visible দিয়ে দাগ দিন।', { ans: ['a:focus-visible, button:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}'] }]],
    ]),
    a: T('পেজ প্রকাশ করা', 'GitHub Pages', [
      ['শেষ ছোঁয়া', 20, ['কার্ড আর বোতামে hover দিন। পেজের সব লেখা একবার পড়ে বানান ঠিক করুন।']],
      ['GitHub-এ তুলুন', 20, ['VS Code-এর বাম পাশে Source Control > Publish to GitHub। Public বাছুন।']],
      ['লিংক পান', 20, ['GitHub-এ repo-র Settings > Pages। Branch: main, Save। কয়েক মিনিট পরে লিংক আসবে। ফোনে খুলুন, পরিবারকে পাঠান!']],
    ]),
    i: live('Tailwind CSS Fundamentals', 'utility class, ফাঁকা, রং, লেখা, flex ও grid',
      ['VS Code-এ "Tailwind CSS IntelliSense" extension', 'নিজের style.css-এর একটা কার্ডের CSS পাশে'],
      ['utility class মানে কী', 'p-4 মানে কত px', 'নিজের CSS-এর বদলে কখন Tailwind ভালো'],
      'When is Tailwind better than writing my own CSS?'),
  },

  '2027-01-19': {
    z: T('১৪ জানুয়ারির ক্লাস ঝালাই', 'Tailwind CSS Fundamentals', [
      ['class চিনুন', 25, ['প্রতিটি class কোন CSS-এর কাজ করে, খাতায় লিখুন।', c('<div class="p-4 mt-6 rounded-xl bg-white text-gray-800 flex gap-4">'), { ans: ['p-4: padding 1rem (১৬px)', 'mt-6: margin-top 1.5rem (২৪px)', 'rounded-xl: কোণা গোল, 0.75rem', 'bg-white, text-gray-800: পেছনের রং আর লেখার রং', 'flex, gap-4: display flex, মাঝে 1rem ফাঁকা'] }]],
      ['মাপের হিসাব', 10, ['১ মানে 0.25rem, অর্থাৎ ৪px। তাহলে p-2, p-6 আর p-10 কত px?', { ans: ['p-2: ৮px', 'p-6: ২৪px', 'p-10: ৪০px'] }]],
      ['নিজের কার্ড', 25, ['মাদরাসার পেজের .card-এর CSS পাশে রেখে একই কার্ড Tailwind class দিয়ে লিখুন। কোনটা ছোট হলো, কোনটা পড়তে সহজ?']],
    ]),
    a: T('Tailwind দিয়ে কার্ডের সারি', 'Tailwind Play', [
      ['খুলুন', 5, ['Tailwind Play ব্রাউজারেই চলে, কিছু বসাতে হয় না। বামে কোড, ডানে ফল।']],
      ['লিখুন', 30, ['ফোনে এক কলাম, বড় পর্দায় তিন কলাম:', c('<div class="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">\n  <div class="rounded-xl bg-white p-5 shadow">\n    <h3 class="text-lg font-bold">অভিজ্ঞ উস্তাদ</h3>\n    <p class="mt-2 text-gray-600">যত্ন নিয়ে পড়ান।</p>\n  </div>\n  <!-- আরও দুটো কার্ড নিজে লিখুন -->\n</div>')]],
      ['md: মানে কী', 10, ['ডানের অংশটা ছোট-বড় করুন। কোন চওড়ায় তিন কলাম হয়?', { ans: ['md: মানে ৭৬৮px বা তার বেশি চওড়া পর্দায়।'] }]],
      ['নিজের রং', 15, ['bg-white আর text-gray-600 বদলে মাদরাসার রং দিন, যেমন bg-teal-700 আর text-white। hover:shadow-lg-ও যোগ করে দেখুন।']],
    ], [['Tailwind Play খুলুন', 'https://play.tailwindcss.com']]),
    i: live('AI UI/UX ও Tailwind', 'AI দিয়ে UI বানানো, layout পরিকল্পনা, responsive UI, নিজের মতো বদলানো',
      ['Tailwind Play খোলা', 'যে পেজটা বানাতে চান, খাতায় তার আঁকা ছবি'],
      ['AI-কে layout বোঝাতে কী কী বলতে হয়', 'AI-এর বানানো UI-তে কী কী যাচাই করতে হয়', 'বানানো UI নিজের রঙে বদলাবেন কীভাবে'],
      'How can I describe a layout clearly to an AI tool?'),
  },
};
