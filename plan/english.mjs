// ইংরেজি — ৩৩ দিন (১৪ ডিসে. ২০২৬ – ১৫ জানু. ২০২৭)। ধাপ: [শিরোনাম, মিনিট, [ব্লক…]]
// ব্লক: "লেখা" | {c:কোড} | {o:যা দেখাবে} | {w:[[শব্দ,অর্থ]]} | {q:[প্রশ্ন]} | {li:[…]} | {say:ইংরেজি, hide:true} | {d:[[কে,ইংরেজি,বাংলা]]} | {ans:[…]}
const D = (s) => s.replaceAll('§', '$');

// ───── সোমবার: ডকুমেন্টেশন পড়া (আপনার ৫ ধাপ) ─────
const read = (o) => ({
  t: o.title, g: o.lang, u: [['পেজ খুলুন', o.url]],
  s: [
    ['পেজ খুলুন', 5, ['উপরের হলুদ বোতামে পেজটি খুলুন। আগে শুধু শিরোনামগুলো দেখে নিন, কী কী আছে।', o.why]],
    ['ইংরেজিতে পড়ুন', 20, [o.read, 'বাংলায় অনুবাদ করবেন না। কোনো শব্দ না বুঝলে তখনই শুধু সেটা খুঁজুন।']],
    ['১০টি শব্দ লিখুন', 10, ['এই শব্দগুলো পেজে খুঁজুন। যে বাক্যে শব্দটা আছে, সেটা খাতায় লিখুন।', { w: o.words }]],
    ['কোড লিখুন ও বদলান', 15, [o.codeText, { c: D(o.code) }, { o: o.out }]],
    ['৩টি বাক্যে সারাংশ', 10, ['পেজ না দেখে ইংরেজিতে ৩টি বাক্যে উত্তর লিখুন। তারপর জোরে বলে পড়ুন।', { q: o.sum }]],
  ],
});

// ───── শনিবার: শোনা ─────
const listen = (title, text, words, dict, qs) => ({
  t: 'Listening: ' + title, g: 'শোনা',
  s: [
    ['না দেখে দুবার শুনুন', 10, ['লেখা দেখবেন না। শুধু শুনে বোঝার চেষ্টা করুন গল্পটা কী নিয়ে।', { say: text, hide: true }]],
    ['১০টি শব্দ', 15, ['আবার শুনুন আর এই শব্দগুলো কানে ধরার চেষ্টা করুন। তারপর প্রতিটি দিয়ে নিজের একটা বাক্য লিখুন।', { w: words }]],
    ['শুনে লিখুন (dictation)', 15, ['ধীরে শুনে খাতায় লিখুন। শেষে মিলিয়ে দেখুন, ভুলগুলোর নিচে দাগ দিন।', { say: dict.join(' '), hide: true }]],
    ['সাথে সাথে বলুন', 10, ['লেখা খুলে গল্পটা ধীরে চালান। যন্ত্রের ঠিক পেছনে পেছনে একই সুরে জোরে পড়ুন। তিনবার।']],
    ['প্রশ্নের উত্তর', 10, ['ইংরেজিতে পুরো বাক্যে উত্তর বলুন, তারপর লিখুন।', { q: qs }]],
  ],
});

// ───── রবিবার: নিজের কোড ইংরেজিতে ─────
const explain = (title, code, script) => ({
  t: 'Speaking: ' + title, g: 'বলা',
  s: [
    ['কোড আর ব্যাখ্যা মিলিয়ে পড়ুন', 10, ['প্রতিটি বাক্য কোন লাইনের কথা বলছে, আঙুল দিয়ে মিলিয়ে দেখুন।', { c: D(code) }, { say: script.join(' ') }]],
    ['সাথে সাথে বলুন', 10, ['ব্যাখ্যাটা ধীরে চালান আর পেছনে পেছনে জোরে বলুন। তিনবার।']],
    ['নিজের কোড নিয়ে বলুন', 20, ['এই সপ্তাহে আপনার লেখা একটা কোড খুলুন। একই ধরনের বাক্যে সেটা বুঝিয়ে বলুন। আটকে গেলে এই শুরুগুলো কাজে লাগান:', { li: ['This function …', 'Inside it, I use …', 'This line makes …', 'When the user clicks …', 'I added this because …'] }]],
    ['৩ মিনিট রেকর্ড করুন', 10, ['ফোনে রেকর্ড করুন। মাঝে থামবেন না, ভুল হলেও বলে যান।']],
    ['শুনে ঠিক করুন', 10, ['নিজের রেকর্ড শুনুন। যে তিনটা জায়গায় আটকেছেন, সেগুলো লিখে আবার বলুন।']],
  ],
});

// ───── মঙ্গলবার: লেখা ─────
const write = (title, steps) => ({ t: 'Writing: ' + title, g: 'লেখা', s: steps });

// ───── বুধবার: কথোপকথন ─────
const talk = (title, lines, phrases) => ({
  t: 'Conversation: ' + title, g: 'কথোপকথন',
  s: [
    ['শুনুন', 10, ['পুরো কথোপকথন দুবার শুনুন, লেখা দেখে।', { d: lines }]],
    ['দুজনের অংশ পড়ুন', 15, ['জোরে পড়ুন। আগে শুধু A, তারপর শুধু B, শেষে দুজন।']],
    ['নিজের মতো বদলান', 15, ['A-র কথাগুলো নিজের নাম, কাজ আর প্রয়োজন দিয়ে বদলে খাতায় লিখুন।']],
    ['না দেখে বলুন', 10, ['খাতা বন্ধ করে পুরোটা বলুন। সম্ভব হলে কাউকে B বানান।']],
    ['তিনটা বাক্য কাজে লাগান', 10, ['এই বাক্যগুলো আজ বা এই সপ্তাহে সত্যিই ব্যবহার করুন, ক্লাসে, মেসেজে বা নিজের সাথে:', { li: phrases }]],
  ],
});

// ───── বৃহস্পতিবার: টেকনিক্যাল ইংরেজি ─────
const tech = (title, steps) => ({ t: 'Technical English: ' + title, g: 'টেকনিক্যাল', s: steps });

// ───── শুক্রবার: সপ্তাহের সারাংশ ─────
const week = (title, sample, hints) => ({
  t: 'Speaking: ' + title, g: 'সারাংশ',
  s: [
    ['সপ্তাহটা মনে করুন', 10, ['খাতা দেখে বাংলায় ৪টি পয়েন্ট লিখুন:', { li: hints }]],
    ['নমুনা শুনুন', 10, ['এটা একটা নমুনা। সুর আর বাক্যের গঠন খেয়াল করুন।', { say: sample }]],
    ['নিজের সারাংশ লিখুন', 20, ['এই শুরুগুলো দিয়ে ৬–৮টি বাক্য লিখুন:', { li: ['This week I learned …', 'The hardest part was …', 'I fixed it by …', 'I am happy with …', 'Next week I want to …'] }]],
    ['বলুন ও রেকর্ড করুন', 10, ['না দেখে ২ মিনিট বলুন, রেকর্ড করুন।']],
    ['আগেরটার সাথে মেলান', 10, ['গত সপ্তাহের রেকর্ড থাকলে পাশাপাশি শুনুন। একটা জিনিস লিখুন যা ভালো হয়েছে, একটা যা আরও দরকার।']],
  ],
});

export const ENGLISH = {
  // ═══ সপ্তাহ ১ ═══
  '2026-12-14': read({
    title: 'Reading: Hello world', lang: 'Kotlin', url: 'https://kotlinlang.org/docs/kotlin-tour-hello-world.html',
    why: 'Kotlin শেখার একদম প্রথম পেজ: প্রোগ্রাম কোথা থেকে শুরু হয়, variable কী, আর কীভাবে লেখা প্রিন্ট হয়।',
    read: 'পুরো পেজ পড়ুন: Hello world, Variables, String templates। নিচের Practice অংশ এখন নয়, ওটা ৪ নম্বর ধাপে।',
    words: [['declare', 'ঘোষণা করা'], ['function', 'নির্দিষ্ট কাজ করা কোডের অংশ'], ['body', 'ফাংশনের ভেতরের অংশ'], ['curly braces', '{ } চিহ্ন'], ['standard output', 'যেখানে লেখা প্রিন্ট হয়'], ['read-only', 'বদলানো যায় না'], ['mutable', 'বদলানো যায়'], ['assign', 'মান বসানো'], ['reassigned', 'আবার নতুন মান বসানো'], ['accidentally', 'ভুল করে']],
    codeText: 'পেজের Practice-এর কোডটি নিজে লিখুন। তারপর শেষ লাইনটি যোগ করুন, নিজের নাম আর বয়স বসান।',
    code: 'fun main() {\n    val name = "Mary"\n    val age = 20\n    println("§name is §age years old")\n    println("§name will be §{age + 1} next year")\n}',
    out: 'Mary is 20 years old\nMary will be 21 next year',
    sum: ['What is the difference between val and var?', 'What does println() do?', 'What is a string template? Give one example.'],
  }),

  '2026-12-15': write('commit message', [
    ['নিয়মটা শিখুন', 10, ['commit message মানে কোডে কী বদলালেন, তার এক লাইনের নোট। তিনটা নিয়ম:', { li: ['ক্রিয়া দিয়ে শুরু: Add, Fix, Change, Remove, Update', 'ছোট রাখুন, ৫০ অক্ষরের মধ্যে', 'শেষে দাঁড়ি নেই'] }]],
    ['ভালো উদাহরণ পড়ুন', 10, ['জোরে পড়ুন, তারপর খাতায় তুলুন।', { li: ['Add home screen title', 'Fix wrong app name', 'Change button color to green', 'Remove unused image', 'Update README'] }]],
    ['নিজে লিখুন', 20, ['ইংরেজিতে commit message লিখুন। লেখা শেষ হলে তবেই উত্তর দেখুন।', { li: ['লগইন পেজ যোগ করলাম', 'বানান ভুল ঠিক করলাম', 'পেছনের রং বদলালাম', 'পুরনো ছবি মুছলাম', 'তালিকায় তিনটা দুআ যোগ করলাম', 'মোবাইলে মেনু ভাঙার সমস্যা ঠিক করলাম'] }, { ans: ['Add login page', 'Fix spelling mistake', 'Change background color', 'Remove old image', 'Add three duas to the list', 'Fix broken menu on mobile'] }]],
    ['ভুল ধরুন', 10, ['প্রতিটিতে একটা ভুল আছে, ঠিক করুন।', { li: ['added new page', 'Fixing bug.', 'i changed the color of the button on the first page because it was not nice'] }, { ans: ['Add new page', 'Fix crash on start (কোন bug, সেটা লিখুন)', 'Change button color on first page'] }]],
    ['আজকের কাজের জন্য লিখুন', 10, ['আজ যা যা করবেন, তার জন্য ৩টা commit message আগেই লিখে রাখুন। রাতে মিলিয়ে দেখবেন।']],
  ]),

  '2026-12-16': talk('অনলাইন ক্লাসে পরিচয়', [
    ['A', 'Hello, everyone. Can you hear me?', 'সবাইকে সালাম। আমাকে শোনা যাচ্ছে?'],
    ['B', 'Yes, we can hear you clearly.', 'হ্যাঁ, পরিষ্কার শোনা যাচ্ছে।'],
    ['A', 'Thank you. My name is Yusuf. I am from Bangladesh.', 'ধন্যবাদ। আমার নাম ইউসুফ। আমি বাংলাদেশ থেকে।'],
    ['B', 'Nice to meet you. What do you do?', 'পরিচিত হয়ে ভালো লাগল। কী করেন?'],
    ['A', 'I work at a school. I am learning web and app development.', 'একটা স্কুলে কাজ করি। ওয়েব আর অ্যাপ বানানো শিখছি।'],
    ['B', 'Do you have any experience?', 'কোনো অভিজ্ঞতা আছে?'],
    ['A', 'A little. I know some basic HTML.', 'অল্প। কিছু সাধারণ HTML জানি।'],
    ['B', 'Great. What do you want to build?', 'দারুণ। কী বানাতে চান?'],
    ['A', 'I want to build an app for my students.', 'আমার শিক্ষার্থীদের জন্য একটা অ্যাপ বানাতে চাই।'],
  ], ['Can you hear me?', 'I am learning web development.', 'I want to build …']),

  '2026-12-17': tech('Kotlin-এর error message', [
    ['error-এর তিনটা অংশ', 10, ['প্রতিটি error-এ তিনটা জিনিস থাকে: ফাইলের নাম, লাইন নম্বর, আর কারণ। আগে লাইন নম্বর দেখুন, তারপর কারণ পড়ুন।']],
    ['৫টা সাধারণ error', 15, ['জোরে পড়ুন, অর্থ মিলিয়ে নিন। আপনার Android Studio-তে লেখা একটু আলাদা হতে পারে।', { w: [["Unresolved reference 'Modifier'", 'নামটা চেনে না। সাধারণত import লাগে: Alt+Enter'], ["'val' cannot be reassigned", 'val বদলানো যায় না। var দিন'], ["Expecting ')'", 'বন্ধনী বন্ধ করা হয়নি'], ['Argument type mismatch', 'ভুল ধরনের মান দেওয়া হয়েছে'], ['@Composable invocations can only happen from the context of a @Composable function', 'Text বা Column সাধারণ ফাংশনে ডাকা যায় না']] }]],
    ['ইচ্ছা করে ভুল করুন', 20, ['play.kotlinlang.org-এ এই কোডটা বসান। প্রতিবার একটা করে ভুল করুন আর error-টা খাতায় লিখুন।', { c: D('fun main() {\n    val count = 5\n    count = 6\n    println("Total: §count"\n}') }, { li: ['৩ নম্বর লাইন: val বদলানোর চেষ্টা', '৪ নম্বর লাইন: বন্ধনী বন্ধ নেই'] }]],
    ['খোঁজার ভাষা', 10, ['গুগলে এভাবে খুঁজুন: kotlin + error-এর হুবহু লেখা। ফাইলের নাম বা নিজের variable-এর নাম বাদ দিন।', { li: ['kotlin val cannot be reassigned', 'compose unresolved reference modifier'] }]],
    ['৩টা বাক্য', 5, ['ইংরেজিতে লিখুন:', { q: ['What does "unresolved reference" mean?', 'How do you fix "val cannot be reassigned"?', 'What do you read first in an error message?'] }]],
  ]),

  '2026-12-18': week('প্রথম সপ্তাহ',
    'This week I started my learning plan. I set up Android Studio and made my first Kotlin project. I learned the difference between val and var. The hardest part was running the app on the emulator, because it was very slow. I fixed it by closing other programs. On Thursday, I joined my first live class about frontend development. Next week I want to learn layouts in Compose and write my first HTML page.',
    ['Kotlin-এ কোন কোন ক্লাস দেখলেন (১০০৪–১০০৬)', 'লাইভ ক্লাসে কী শিখলেন', 'কোথায় আটকে গিয়েছিলেন, কীভাবে পার হলেন', 'সামনের সপ্তাহে কী করবেন']),

  // ═══ সপ্তাহ ২ ═══
  '2026-12-19': listen('A New Habit',
    'My name is Yusuf. I work at a school, and I am learning to build apps. Every day I study for six hours. After the morning prayer, I practise English for one hour. In the afternoon, I write Kotlin code by hand. At night, I watch a video lesson and type the code with the teacher. Sometimes my code does not work. I feel tired, but I do not give up. I read the error message slowly and look for the mistake. Last week, I could not run my first app. This week, it runs on my phone. Small steps every day make a big change.',
    [['build', 'বানানো'], ['practise', 'অনুশীলন করা'], ['by hand', 'নিজে হাতে'], ['lesson', 'পাঠ'], ['type', 'টাইপ করা'], ['give up', 'হাল ছেড়ে দেওয়া'], ['error message', 'ভুলের বার্তা'], ['slowly', 'ধীরে'], ['mistake', 'ভুল'], ['step', 'ধাপ']],
    ['I read the error message slowly and look for the mistake.', 'Last week, I could not run my first app.', 'Small steps every day make a big change.'],
    ['How many hours does Yusuf study every day?', 'When does he practise English?', 'What does he do when his code does not work?']),

  '2026-12-20': explain('Column আর Text',
    '@Composable\nfun Greeting() {\n    Column {\n        Text("আসসালামু আলাইকুম")\n        Text("আমি Compose শিখছি")\n    }\n}',
    ['This is a composable function.', 'Its name is Greeting.', 'Inside it, I use a Column.', 'A Column puts items from top to bottom.', 'There are two Text items in this Column.', 'The first text is a greeting.', 'The second text says that I am learning Compose.']),

  '2026-12-21': read({
    title: 'Reading: Basic HTML syntax', lang: 'HTML', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax',
    why: 'কাল রাতের লাইভ ক্লাসের বিষয় HTML Basics। আগে পড়ে রাখলে ক্লাসে প্রশ্ন করতে পারবেন।',
    read: 'শুরু থেকে "Attributes" পর্যন্ত পড়ুন। "Adding attributes to an element" আর তার পরের অনুশীলন আজ বাদ।',
    words: [['fundamentals', 'মূল বিষয়'], ['element', 'HTML-এর একটা অংশ'], ['opening tag', 'শুরুর ট্যাগ'], ['closing tag', 'শেষের ট্যাগ'], ['paragraph', 'অনুচ্ছেদ'], ['heading', 'শিরোনাম'], ['nesting', 'একটার ভেতরে আরেকটা রাখা'], ['overlap', 'একটার উপর আরেকটা চলে যাওয়া'], ['attributes', 'ট্যাগের বাড়তি তথ্য'], ['forward slash', '/ চিহ্ন']],
    codeText: 'পেজের "Creating your first HTML element"-এ Play চাপুন, অথবা VS Code-এ নিজে লিখুন। ভেতরের ট্যাগ আগে বন্ধ হয়, সেটা খেয়াল করুন।',
    code: '<h1>My first page</h1>\n<p>I am learning <strong>HTML</strong> today.</p>\n<p><em>This is my text.</em></p>',
    out: 'বড় একটা শিরোনাম, "HTML" মোটা অক্ষরে, আর শেষ লাইন বাঁকা অক্ষরে দেখাবে।',
    sum: ['What does an HTML element have?', 'What is nesting? Why is the order important?', 'What is an attribute? Give one example.'],
  }),

  '2026-12-22': write('README-র About অংশ', [
    ['README কী', 5, ['README হলো প্রজেক্টের পরিচয়পত্র। GitHub-এ কেউ আপনার কাজ খুললে আগে এটাই পড়ে।']],
    ['নমুনা পড়ুন', 10, ['জোরে পড়ুন। প্রতিটি বাক্য কী তথ্য দিচ্ছে লিখুন।', { c: '# Dua and Tasbih\n\nA simple app to read short duas and count tasbih.\n\nIt shows the Arabic text with the meaning in Bangla.\nIt works on Android and desktop.' }]],
    ['ছক পূরণ করুন', 15, ['নিজের দুআ ও তাসবিহ অ্যাপের জন্য লিখুন:', { li: ['A simple app to … (কী কাজ করে)', 'It shows … (কী দেখায়)', 'It works on … (কোথায় চলে)', 'I built it with … (কী দিয়ে বানানো)'] }]],
    ['a / an / the ঠিক করুন', 15, ['ফাঁকা ঘরে a, an বা the বসান।', { li: ['This is ___ app for students.', '___ app has ___ home screen.', 'Tap ___ green button to start.'] }, { ans: ['This is an app for students.', 'The app has a home screen.', 'Tap the green button to start.'] }]],
    ['শেষ লেখা', 15, ['৪–৫টা বাক্যে পুরো About অংশ লিখে রাখুন। ১০ জানুয়ারিতে এটাই আসল README-তে বসবে।']],
  ]),

  '2026-12-23': talk('ক্লাসে প্রশ্ন করা', [
    ['A', 'Excuse me, sir. May I ask a question?', 'মাফ করবেন স্যার, একটা প্রশ্ন করতে পারি?'],
    ['B', 'Sure, go ahead.', 'অবশ্যই, বলুন।'],
    ['A', 'I did not understand the last part. Could you repeat it, please?', 'শেষ অংশটা বুঝিনি। আবার বলবেন?'],
    ['B', 'Which part do you mean?', 'কোন অংশটা?'],
    ['A', 'The part about attributes.', 'attribute-এর অংশটা।'],
    ['B', 'An attribute gives extra information about an element.', 'attribute একটা element সম্পর্কে বাড়তি তথ্য দেয়।'],
    ['A', 'I see. So "src" is an attribute of the image tag, right?', 'বুঝেছি। তাহলে src হলো image ট্যাগের attribute, তাই না?'],
    ['B', 'Exactly.', 'একদম।'],
    ['A', 'Thank you. That is clear now.', 'ধন্যবাদ। এখন পরিষ্কার।'],
  ], ['May I ask a question?', 'Could you repeat it, please?', 'So … , right?']),

  '2026-12-24': tech('Android Studio-র error', [
    ['কোথায় দেখবেন', 5, ['নিচের Build জানালা খুলুন। লাল লেখার প্রথম লাইনটাই আসল কারণ, নিচেরগুলো সাধারণত তার ফল।']],
    ['৫টা সাধারণ বার্তা', 15, ['জোরে পড়ুন, অর্থ মিলিয়ে নিন।', { w: [['Gradle sync failed', 'প্রজেক্ট তৈরি করার যন্ত্র ঠিকমতো চলেনি'], ['SDK location not found', 'Android SDK কোথায় আছে জানে না'], ['Could not resolve …', 'ইন্টারনেট থেকে দরকারি ফাইল আনা যায়নি'], ['No connected devices', 'ফোন বা emulator চালু নেই'], ['Build failed with an exception', 'তৈরি করতে গিয়ে থেমে গেছে, উপরের লাইনে কারণ']] }]],
    ['শব্দগুলো শিখুন', 10, ['এই শব্দগুলো সব error-এ ঘুরেফিরে আসে।', { w: [['sync', 'মিলিয়ে নেওয়া'], ['failed', 'ব্যর্থ'], ['resolve', 'খুঁজে বের করা'], ['exception', 'অপ্রত্যাশিত সমস্যা'], ['dependency', 'বাইরের যে কোড লাগে'], ['device', 'ফোন বা যন্ত্র']] }]],
    ['সমাধান বলুন', 15, ['প্রতিটির জন্য ইংরেজিতে একটা বাক্য বলুন। উদাহরণ: "Start the emulator first."', { li: ['No connected devices', 'Could not resolve …', 'SDK location not found'] }, { ans: ['Start the emulator first.', 'Check your internet connection and sync again.', 'Set the SDK path in Android Studio settings.'] }]],
    ['খাতায় একটা ছক', 15, ['তিন কলাম: Message, Meaning, Fix। সামনের যেকোনো error এখানে যোগ করবেন।']],
  ]),

  '2026-12-25': week('দ্বিতীয় সপ্তাহ',
    'This week I learned how to arrange things on the screen with Row and Column. I also learned that the order of modifiers is important. In my live class, I wrote my first HTML page. I used headings, paragraphs, images and lists. The hardest part was remembering all the tags. I fixed it by writing the page again without looking. Next week I want to show images in my app and learn CSS.',
    ['Compose-এ কী বানালেন (Row, Column, modifier)', 'HTML-এ কোন ট্যাগগুলো শিখলেন', 'কোন জিনিসটা কঠিন লেগেছে', 'সামনের সপ্তাহে কী শিখতে চান']),

  // ═══ সপ্তাহ ৩ ═══
  '2026-12-26': listen('How a Web Page Opens',
    'When you type an address in your browser, many things happen very fast. First, your browser sends a request to a server. A server is a computer that stores websites. The server finds the page and sends it back. This is called a response. The page comes as small pieces of text: HTML for the content, CSS for the design, and JavaScript for the actions. Your browser reads these files and draws the page on your screen. If one file is missing, the page can look broken. If the server cannot find the page, you see the number four zero four. All of this usually takes less than one second.',
    [['address', 'ঠিকানা'], ['browser', 'Chrome-এর মতো প্রোগ্রাম'], ['request', 'অনুরোধ'], ['server', 'যে কম্পিউটারে ওয়েবসাইট থাকে'], ['store', 'জমা রাখা'], ['response', 'উত্তর'], ['content', 'ভেতরের লেখা-ছবি'], ['design', 'সাজ'], ['missing', 'নেই'], ['broken', 'ভাঙা, এলোমেলো']],
    ['A server is a computer that stores websites.', 'Your browser reads these files and draws the page on your screen.', 'If one file is missing, the page can look broken.'],
    ['What is a server?', 'What are HTML, CSS and JavaScript for?', 'What does 404 mean?']),

  '2026-12-27': explain('ছবি আর scroll',
    'Column(Modifier.verticalScroll(rememberScrollState())) {\n    Image(\n        painterResource(Res.drawable.header),\n        contentDescription = "Header image",\n        modifier = Modifier.fillMaxWidth().height(180.dp)\n    )\n    duas.forEach { Text(it) }\n}',
    ['This code shows an image at the top of the screen.', 'The image comes from the resources folder.', 'I use a modifier to change its size.', 'Fill max width makes it as wide as the screen.', 'The height is one hundred and eighty d p.', 'Below the image, there is a list of texts.', 'The screen can scroll, because I added vertical scroll.']),

  '2026-12-28': read({
    title: 'Reading: What is CSS?', lang: 'CSS', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/What_is_CSS',
    why: 'কাল রাতের লাইভ ক্লাস CSS Fundamentals। CSS কী আর কীভাবে HTML-এ কাজ করে, সেটা আগেই জেনে নিন।',
    read: 'শুরু থেকে "How is CSS applied to HTML?" পর্যন্ত পড়ুন।',
    words: [['under the hood', 'ভেতরে ভেতরে'], ['default', 'আগে থেকে ঠিক করা'], ['readable', 'পড়ার মতো'], ['layout', 'সাজানোর ধরন'], ['rule', 'নিয়ম'], ['selector', 'কোন অংশে কাজ করবে তা বাছাই'], ['declaration block', '{ } এর ভেতরের অংশ'], ['property', 'কোন জিনিস বদলাবে, যেমন color'], ['value', 'কী হবে, যেমন red'], ['stylesheet', 'CSS-এর ফাইল']],
    codeText: 'VS Code-এ নিজের পেজে এই CSS যোগ করুন। তারপর color আর font-size বদলে দেখুন কী হয়।',
    code: 'h1 {\n  color: teal;\n  font-size: 2.5em;\n}\np {\n  color: #333333;\n  padding: 5px;\n}',
    out: 'শিরোনাম সবুজাভ ও বড় হবে, অনুচ্ছেদের চারপাশে একটু ফাঁকা থাকবে।',
    sum: ['What is CSS for?', 'What is the difference between a property and a value?', 'What does a selector do?'],
  }),

  '2026-12-29': write('README-র How to run অংশ', [
    ['নির্দেশের বাক্য', 10, ['নির্দেশ দিতে ক্রিয়া দিয়ে বাক্য শুরু হয়: Open, Wait, Choose, Click, Type। "you" লাগে না।']],
    ['নমুনা', 10, ['জোরে পড়ুন।', { c: '## How to run\n\n1. Open the project in Android Studio.\n2. Wait until Gradle finishes.\n3. Choose a phone or an emulator.\n4. Click Run.' }]],
    ['ক্রিয়া বসান', 10, ['খালি ঘরে ক্রিয়া বসান: Download, Open, Turn on, Press', { li: ['___ the file from this page.', '___ the app on your phone.', '___ the green button.', '___ the internet first.'] }, { ans: ['Download the file from this page.', 'Open the app on your phone.', 'Press the green button.', 'Turn on the internet first.'] }]],
    ['ওয়েব পেজের জন্য লিখুন', 15, ['আপনার HTML পেজ কীভাবে খুলতে হয়, ৩ ধাপে লিখুন। (VS Code, Live Server, browser)', { ans: ['1. Open the folder in VS Code.', '2. Right-click index.html and choose "Open with Live Server".', '3. The page opens in your browser.'] }]],
    ['নিজের অ্যাপের জন্য', 15, ['দুআ অ্যাপ চালানোর ৪–৫টা ধাপ লিখে রাখুন। README-তে লাগবে।']],
  ]),

  '2026-12-30': talk('সমস্যা বুঝিয়ে বলা', [
    ['A', 'Hi, I have a problem with my app.', 'আমার অ্যাপে একটা সমস্যা হচ্ছে।'],
    ['B', 'What is the problem?', 'কী সমস্যা?'],
    ['A', 'The app opens, but the image does not show.', 'অ্যাপ খোলে, কিন্তু ছবি আসে না।'],
    ['B', 'Do you see any error message?', 'কোনো error দেখাচ্ছে?'],
    ['A', 'Yes. It says "Unresolved reference".', 'হ্যাঁ, লেখা আসছে Unresolved reference।'],
    ['B', 'Did you check the file name?', 'ফাইলের নাম দেখেছেন?'],
    ['A', 'Not yet. Let me check. Oh, I wrote the wrong name.', 'এখনো না। দেখছি। ওহ, ভুল নাম লিখেছি।'],
    ['B', 'Fix it and build the project again.', 'ঠিক করে আবার build দিন।'],
    ['A', 'It works now. Thank you for your help!', 'এখন কাজ করছে। সাহায্যের জন্য ধন্যবাদ!'],
  ], ['I have a problem with …', 'It says "…".', 'It works now.']),

  '2026-12-31': tech('ব্রাউজারের console', [
    ['console খুলুন', 5, ['Chrome-এ F12 চাপুন, তারপর Console ট্যাব। লাল লেখা মানে error, হলুদ মানে সতর্কতা।']],
    ['৫টা সাধারণ বার্তা', 15, ['জোরে পড়ুন, অর্থ মিলিয়ে নিন।', { w: [['404 (Not Found)', 'ফাইল বা পেজ পাওয়া যায়নি, নাম বা পথ ভুল'], ['net::ERR_FILE_NOT_FOUND', 'নিজের কম্পিউটারে ওই ফাইল নেই'], ['ReferenceError: x is not defined', 'x নামের কিছু বানানোই হয়নি'], ['SyntaxError: Unexpected token', 'কোড লেখার নিয়মে ভুল'], ['Unknown property name', 'CSS-এর property-র বানান ভুল']] }]],
    ['ইচ্ছা করে ভুল করুন', 20, ['নিজের পেজে এগুলো করুন আর console বা Styles-এ কী আসে লিখুন:', { li: ['ছবির নাম ভুল দিন: photo1.jpg', 'CSS-এ লিখুন: colr: red;'] }, 'শেষে দুটোই ঠিক করে নিন।']],
    ['বাক্য বানান', 10, ['এই ছাঁচে ৩টা বাক্য লিখুন: The browser cannot find … because …', { ans: ['The browser cannot find the image because the file name is wrong.'] }]],
    ['ছকে যোগ করুন', 10, ['গত সপ্তাহের Message–Meaning–Fix ছকে এই ৫টা যোগ করুন।']],
  ]),

  '2027-01-01': week('তৃতীয় সপ্তাহ',
    'This week I worked with images, buttons and scrolling in Compose. I made a row of buttons that you can scroll. In my live classes, I learned CSS colors, fonts, spacing and Flexbox. Flexbox was the hardest part, because I mixed up the directions. I fixed it by drawing the boxes on paper first. I am happy with my new dua screen. Next week I want to make beautiful cards and add a tasbih counter.',
    ['Compose-এ ছবি, scroll, বোতাম নিয়ে কী করলেন', 'CSS-এ কী শিখলেন (রং, box model, flexbox)', 'কোথায় গুলিয়ে গিয়েছিল', 'সামনের সপ্তাহের লক্ষ্য']),

  // ═══ সপ্তাহ ৪ ═══
  '2027-01-02': listen('The Button That Did Nothing',
    'Sara made her first app with three buttons. She was very happy. Then she gave her phone to her brother. He pressed the blue button, but nothing happened. He pressed it again and again. Sara opened her laptop and checked the code. She found the problem. The button was there, but it had no action. She forgot to write what it should do. She added one line of code and ran the app again. This time, the button worked. Her brother smiled. Sara learned an important lesson. Always test your app before you show it to other people.',
    [['press', 'চাপ দেওয়া'], ['happen', 'ঘটা'], ['again and again', 'বারবার'], ['check', 'যাচাই করা'], ['problem', 'সমস্যা'], ['action', 'কাজ'], ['forgot', 'ভুলে গিয়েছিল'], ['add', 'যোগ করা'], ['test', 'পরীক্ষা করা'], ['show', 'দেখানো']],
    ['He pressed the blue button, but nothing happened.', 'She added one line of code and ran the app again.', 'Always test your app before you show it to other people.'],
    ['What was wrong with the blue button?', 'How did Sara fix it?', 'What lesson did she learn?']),

  '2027-01-03': explain('সমান দুটো বোতাম',
    'Row(Modifier.fillMaxWidth()) {\n    Button(\n        onClick = { },\n        modifier = Modifier.weight(1f),\n        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF0F766E))\n    ) { Text("কপি") }\n    Button(onClick = { }, modifier = Modifier.weight(1f)) { Text("পড়েছি") }\n}',
    ['This row has two buttons.', 'Both buttons have a weight of one, so they share the space equally.', 'The first button copies the text.', 'The second button marks it as read.', 'I changed the color of the first button.', 'When the user clicks a button, the code inside on click runs.']),

  '2027-01-04': read({
    title: 'Reading: Functions', lang: 'Kotlin', url: 'https://kotlinlang.org/docs/kotlin-tour-functions.html',
    why: 'Compose-এর প্রতিটি জিনিস একটা function। "modifier = …, onClick = …" কেন লেখেন, সেটা এই পেজেই আছে।',
    read: 'শুরু থেকে "Default parameter values" পর্যন্ত ভালো করে পড়ুন। "Lambda expressions" অংশ আজ শুধু একবার দেখে যান।',
    words: [['keyword', 'ভাষার নিজের শব্দ, যেমন fun'], ['parameter', 'ফাংশনে দেওয়া মান'], ['separated by commas', 'কমা দিয়ে আলাদা করা'], ['return type', 'ফাংশন কী ধরনের মান ফেরত দেয়'], ['omitted', 'বাদ দেওয়া'], ['concise', 'ছোট ও গোছানো'], ['named arguments', 'নাম লিখে মান দেওয়া'], ['default values', 'না দিলে যে মান ধরা হয়'], ['skip', 'বাদ দিয়ে যাওয়া'], ['curly braces', '{ } চিহ্ন']],
    codeText: 'play.kotlinlang.org-এ নিজে লিখুন। চালানোর আগে খাতায় লিখুন কী প্রিন্ট হবে।',
    code: 'fun printDua(name: String, times: Int = 1) {\n    println("§name × §times")\n}\n\nfun main() {\n    printDua("SubhanAllah", 33)\n    printDua("Alhamdulillah")\n    printDua(times = 34, name = "Allahu Akbar")\n}',
    out: 'SubhanAllah × 33\nAlhamdulillah × 1\nAllahu Akbar × 34',
    sum: ['What is a parameter?', 'What happens when you skip a parameter with a default value?', 'Why are named arguments useful?'],
  }),

  '2027-01-05': write('bug report', [
    ['চারটা অংশ', 5, ['ভালো bug report-এ চারটা জিনিস থাকে: Title, Steps, Expected, Actual।']],
    ['নমুনা', 10, ['জোরে পড়ুন।', { c: 'Title: The counter stops at 10\n\nSteps:\n1. Open the app.\n2. Tap the button ten times.\n\nExpected: The number keeps going up.\nActual: The number stays at 10.' }]],
    ['নিজের অ্যাপের একটা সমস্যা', 20, ['অ্যাপে সত্যিকারের কোনো সমস্যা খুঁজুন। না পেলে একটা ভাবুন, যেমন লম্বা দুআ কেটে যায়। ওই চার অংশে লিখুন।']],
    ['expected / actual বাক্য', 15, ['বাক্য দুটো মেলান:', { li: ['বোতামে চাপ দিলে রং বদলানোর কথা, কিন্তু কিছুই হয় না।', 'ছবি দেখানোর কথা, কিন্তু সাদা জায়গা আসে।'] }, { ans: ['Expected: The color changes. Actual: Nothing happens.', 'Expected: The image shows. Actual: There is an empty white space.'] }]],
    ['ছোট করে লিখুন', 10, ['শিরোনামটা ৬ শব্দের মধ্যে আনুন।']],
  ]),

  '2027-01-06': talk('কাজ নিয়ে প্রথম কথা', [
    ['A', 'Hello. I need a simple website for my shop.', 'আমার দোকানের জন্য একটা সাধারণ ওয়েবসাইট দরকার।'],
    ['B', 'Sure. What do you want on the website?', 'অবশ্যই। ওয়েবসাইটে কী কী চান?'],
    ['A', 'I want to show my products and my phone number.', 'আমার পণ্য আর ফোন নম্বর দেখাতে চাই।'],
    ['B', 'Do you need an order form?', 'অর্ডারের ফর্ম লাগবে?'],
    ['A', 'Yes, a small form is enough.', 'হ্যাঁ, ছোট একটা ফর্ম হলেই চলবে।'],
    ['B', 'When do you need it?', 'কবে লাগবে?'],
    ['A', 'Can you finish it in two weeks?', 'দুই সপ্তাহে শেষ করতে পারবেন?'],
    ['B', 'Yes. I will send you the first design on Sunday.', 'হ্যাঁ। রবিবার প্রথম ডিজাইন পাঠাব।'],
    ['A', 'Great. How much will it cost?', 'দারুণ। কত খরচ হবে?'],
    ['B', 'I will send you the price today.', 'আজই দামটা পাঠিয়ে দেব।'],
  ], ['What do you want on the website?', 'When do you need it?', 'I will send you the first design on Sunday.']),

  '2027-01-07': tech('Stack Overflow পড়া', [
    ['পেজের অংশগুলো চিনুন', 10, ['stackoverflow.com-এ যেকোনো একটা প্রশ্ন খুলুন আর এগুলো খুঁজে বের করুন:', { w: [['question', 'মূল প্রশ্ন'], ['accepted answer', 'সবুজ টিক দেওয়া উত্তর'], ['votes', 'কতজন ভালো বলেছে'], ['comments', 'নিচের ছোট মন্তব্য'], ['duplicate', 'এই প্রশ্ন আগে করা হয়েছে'], ['workaround', 'সাময়িক সমাধান'], ['deprecated', 'পুরনো, এখন আর ব্যবহার না করাই ভালো']] }]],
    ['তারিখ দেখুন', 5, ['উত্তর কত পুরনো? Compose-এর কোড দ্রুত বদলায়। ২–৩ বছরের পুরনো উত্তর হলে আগে মন্তব্যগুলো পড়ুন।']],
    ['তিনটা জিনিস খুঁজুন', 25, ['এই তিনটা দিয়ে খুঁজে একটা করে ভালো উত্তর বের করুন। উত্তরের প্রথম দুটো বাক্য খাতায় লিখুন।', { li: ['compose row two buttons equal width', 'css center div flexbox', 'kotlin val vs var'] }]],
    ['নিজের ভাষায় বলুন', 10, ['প্রতিটির উত্তর এক বাক্যে ইংরেজিতে বলুন: The answer says that …']],
    ['ভালো না মন্দ উত্তর', 10, ['কোন উত্তরটা সবচেয়ে কাজে লাগল? কেন? ইংরেজিতে ২টা বাক্য: This answer is better because …']],
  ]),

  '2027-01-08': week('চতুর্থ সপ্তাহ',
    'This week I finished the last lesson of the Compose section. I made a card for each dua, and I added a tasbih counter with state. In class, I learned about position and responsive design. The hardest part was understanding state. I fixed it by changing one small thing at a time. I am happy because my app looks like a real app now. Next week I want to clean my code and show the app to my friends.',
    ['card আর state নিয়ে কী বানালেন', 'position আর responsive design-এ কী শিখলেন', 'state বুঝতে কী কষ্ট হয়েছিল', 'অ্যাপ কাকে দেখাবেন']),

  // ═══ সপ্তাহ ৫ ═══
  '2027-01-09': listen('Reading Like a Developer',
    'Good developers do not remember everything. They know how to find answers. When they see a new word or a new error, they read the official documentation first. They do not read every line. They look at the headings, find the right section, and try the example. Then they change one small thing and watch the result. If they still do not understand, they search the exact error message. They also ask questions, but first they explain what they tried. This habit saves time. You can do the same. You do not need to know everything today. You only need to know the next step.',
    [['remember', 'মনে রাখা'], ['official', 'আনুষ্ঠানিক, মূল'], ['documentation', 'নির্দেশনা-পত্র'], ['heading', 'শিরোনাম'], ['section', 'অংশ'], ['example', 'উদাহরণ'], ['result', 'ফল'], ['exact', 'হুবহু'], ['explain', 'বুঝিয়ে বলা'], ['saves time', 'সময় বাঁচায়']],
    ['They look at the headings, find the right section, and try the example.', 'Then they change one small thing and watch the result.', 'You only need to know the next step.'],
    ['What do good developers read first?', 'What do they do after trying the example?', 'What do they explain before asking a question?']),

  '2027-01-10': explain('নিজের অ্যাপ দেখানো',
    '// আপনার দুআ ও তাসবিহ অ্যাপ: তালিকা, কার্ড, কাউন্টার',
    ['I want to show you my app.', 'It helps people read short duas.', 'On the main screen, you can see a list of cards.', 'Each card has the Arabic text and the meaning in Bangla.', 'At the top, there is a counter.', 'You tap the button, and the number goes up.', 'When it reaches thirty-three, it starts again with the next word.', 'I built it with Kotlin and Compose.', 'It works on my phone and on my computer.']),

  '2027-01-11': read({
    title: 'Reading: Responsive web design', lang: 'CSS', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design',
    why: 'গত বৃহস্পতিবারের ক্লাসের বিষয়। একই পেজ ফোনে আর কম্পিউটারে দুভাবে সুন্দর দেখানোর নিয়ম।',
    read: '"Introducing responsive web design" আর "Media Queries", এই দুটো অংশ পড়ুন। বাকিটা আজ নয়।',
    words: [['approach', 'কাজের ধরন'], ['screen sizes', 'পর্দার মাপ'], ['flexible', 'নমনীয়, মাপ বদলাতে পারে'], ['viewport', 'পর্দার দৃশ্যমান অংশ'], ['narrow', 'সরু'], ['squashed', 'চেপে যাওয়া'], ['media query', 'পর্দার মাপ দেখে CSS চালানো'], ['breakpoints', 'যে মাপে সাজ বদলায়'], ['mobile first', 'আগে ফোনের জন্য সাজানো'], ['single-column', 'এক কলামের']],
    codeText: 'নিজের মাদরাসার পেজে যোগ করুন। ব্রাউজারের জানালা ছোট-বড় করে দেখুন কখন সাজ বদলায়।',
    code: '.cards {\n  display: grid;\n  gap: 16px;\n}\n@media (width >= 700px) {\n  .cards {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}',
    out: 'ফোনে কার্ডগুলো নিচে নিচে, ৭০০px-এর বড় পর্দায় পাশাপাশি তিনটা।',
    sum: ['What is responsive web design?', 'What is a breakpoint?', 'Why do people design for mobile first?'],
  }),

  '2027-01-12': write('README-র Features আর What I learned', [
    ['Features', 10, ['বৈশিষ্ট্য লিখতে বর্তমান কাল, ছোট বাক্য।', { c: '## Features\n\n- Shows short duas with Bangla meaning\n- Counts tasbih up to 33\n- Works on Android and desktop' }]],
    ['What I learned', 10, ['শেখার কথা লিখতে অতীত কাল।', { c: '## What I learned\n\nI learned how to use state in Compose.\nI made reusable cards and buttons.\nI published my project on GitHub.' }]],
    ['কাল বদলান', 15, ['প্রথমটা Features-এর জন্য (বর্তমান), দ্বিতীয়টা What I learned-এর জন্য (অতীত) লিখুন।', { li: ['তালিকা দেখায় / তালিকা বানাতে শিখেছি', 'ফোনে চলে / ফোনে চালিয়েছি'] }, { ans: ['Shows a list. / I learned to build a list.', 'Runs on a phone. / I ran it on a phone.'] }]],
    ['নিজেরটা লিখুন', 20, ['আপনার অ্যাপ আর ওয়েব পেজ, দুটোর জন্যই ৩টা Features আর ৩টা What I learned লিখুন।']],
    ['GitHub-এ বসান', 5, ['README-তে যোগ করে commit দিন: Add features to README']],
  ]),

  '2027-01-13': talk('নিজের কাজ দেখানো (demo)', [
    ['A', 'Can you see my screen?', 'আমার স্ক্রিন দেখা যাচ্ছে?'],
    ['B', 'Yes, we can see it.', 'হ্যাঁ, দেখা যাচ্ছে।'],
    ['A', 'This is my first app. It has a list of duas.', 'এটা আমার প্রথম অ্যাপ। এতে দুআর একটা তালিকা আছে।'],
    ['B', 'What happens when you tap this button?', 'এই বোতামে চাপলে কী হয়?'],
    ['A', 'The counter goes up by one.', 'গণনা এক করে বাড়ে।'],
    ['B', 'That is nice. Can I use it on my computer too?', 'সুন্দর। কম্পিউটারেও ব্যবহার করা যাবে?'],
    ['A', 'Yes. It runs on Android and on desktop.', 'হ্যাঁ। Android আর কম্পিউটার দুটোতেই চলে।'],
    ['B', 'What will you add next?', 'এরপর কী যোগ করবেন?'],
    ['A', 'I want to add a search box.', 'খোঁজার একটা ঘর যোগ করতে চাই।'],
    ['B', 'Good luck!', 'শুভকামনা!'],
  ], ['Can you see my screen?', 'This is my first app.', 'I want to add …']),

  '2027-01-14': tech('ভালো প্রশ্ন করা', [
    ['ছাঁচটা শিখুন', 10, ['যেকোনো ফোরাম, ক্লাসের গ্রুপ বা AI-কে প্রশ্ন করার ছাঁচ:', { li: ['I am trying to … (কী করতে চাইছেন)', 'I expected … (কী হওয়ার কথা)', 'But I got … (কী হলো)', 'I have tried … (কী কী চেষ্টা করেছেন)', 'Here is my code: … (শুধু দরকারি অংশ)'] }]],
    ['নমুনা', 10, ['জোরে পড়ুন।', { c: 'I am trying to show two buttons with the same width.\nI expected them to be equal.\nBut I got one big button and one small button.\nI have tried fillMaxWidth().\nHere is my code: …' }]],
    ['দুর্বল প্রশ্ন ঠিক করুন', 15, ['"my app not working help" — এটা ছাঁচে লিখুন। সমস্যাটা: বোতামে চাপ দিলে অ্যাপ বন্ধ হয়ে যায়।', { ans: ['I am trying to open the counter screen. I expected the number to go up when I tap the button. But the app closes. I have tried restarting the app. Here is my code: …'] }]],
    ['আসল প্রশ্ন', 15, ['এই মাসের একটা সত্যিকারের সমস্যা নিয়ে প্রশ্ন লিখুন। সেটা Claude বা ক্লাসের গ্রুপে পাঠান।']],
    ['উত্তর পড়ুন', 10, ['যে উত্তর পেলেন, তার মূল কথা এক বাক্যে ইংরেজিতে লিখুন।']],
  ]),

  '2027-01-15': week('এক মাসের কথা',
    'One month ago, I started this learning plan. Now I have my first app and my first website. In Kotlin, I learned layouts, modifiers, images, buttons, cards and state. In my frontend course, I learned HTML, CSS, Flexbox and responsive design. The best day was when my app ran on my phone for the first time. The hardest thing was studying every day, even when I was tired. Next month I want to learn Tailwind and JavaScript, and I want to make my app better.',
    ['মাসের শুরুতে কী জানতেন না, এখন কী পারেন', 'সবচেয়ে ভালো দিন কোনটা', 'সবচেয়ে কঠিন জিনিস কোনটা', 'দ্বিতীয় মাসের লক্ষ্য']),
};
