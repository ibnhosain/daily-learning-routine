// ইংরেজি — প্রতিদিন একই ৬ ধাপ: ঝালাই ৫, মূল কাজ ১৫, শব্দ ১০, গ্রামার ১০, বলা ১০, লেখা ১০ (মোট ৬০)
// শব্দ words.mjs-এ, গ্রামার grammar.mjs-এ।
// ব্লক: "লেখা" | {c} কোড | {o} ফল | {li} | {q} | {say, hide} শোনা | {d} কথোপকথন | {ans} উত্তর | {rv} ঝালাই | {W} শব্দ | {G} গ্রামার
import { WORDS } from './words.mjs';
import { GRAMMAR } from './grammar.mjs';

const D = (s) => s.replaceAll('§', '$');

const read = (o) => ({
  t: 'Reading: ' + o.title, g: 'পড়া', u: [['পেজ খুলুন', o.url]],
  main: ['ইংরেজিতে পড়ুন', [o.why, o.read, 'বাংলায় অনুবাদ করবেন না। একই অংশ দুবার পড়ুন: প্রথমবার মোটামুটি বুঝে, দ্বিতীয়বার জোরে।']],
  say: ['কোড দেখে ইংরেজিতে বলুন', [o.codeText, { c: D(o.code) }, { o: o.out }, 'প্রতিটি লাইনের জন্য একটা বাক্য জোরে বলুন। শুরু করুন এভাবে: This line …']],
  wr: ['৩টি বাক্যে সারাংশ', ['পেজ না দেখে পুরো বাক্যে উত্তর লিখুন। আজকের অন্তত ৩টা শব্দ ব্যবহার করুন।', { q: o.sum }]],
});

const listen = (o) => ({
  t: 'Listening: ' + o.title, g: 'শোনা',
  main: ['শুনুন, তারপর শুনে লিখুন', ['প্রথমে লেখা না দেখে দুবার শুনুন। গল্পটা কী নিয়ে?', { say: o.text, hide: true }, 'এবার এই তিনটা বাক্য ধীরে শুনে খাতায় লিখুন। শেষে মিলিয়ে ভুলের নিচে দাগ দিন।', { say: o.dict.join(' '), hide: true }]],
  say: ['সাথে সাথে বলুন', ['উপরের গল্পের লেখা খুলুন আর ধীরে চালান। যন্ত্রের ঠিক পেছনে পেছনে একই সুরে জোরে পড়ুন, তিনবার। শেষে না দেখে গল্পটা ৪–৫ বাক্যে বলুন।']],
  wr: ['প্রশ্নের উত্তর লিখুন', ['পুরো বাক্যে উত্তর লিখুন। তারপর নিজের একই রকম একটা ঘটনা ৩ বাক্যে লিখুন।', { q: o.qs }]],
});

const explain = (o) => ({
  t: 'Speaking: ' + o.title, g: 'বলা',
  main: ['কোড আর ব্যাখ্যা মিলিয়ে পড়ুন', ['প্রতিটি বাক্য কোন লাইনের কথা বলছে, মিলিয়ে দেখুন। তারপর ধীরে চালিয়ে পেছনে পেছনে তিনবার বলুন।', { c: D(o.code) }, { say: o.script.join(' ') }]],
  say: ['নিজের কোড নিয়ে রেকর্ড করুন', ['এ সপ্তাহে লেখা একটা কোড খুলুন। ২–৩ মিনিট থামা ছাড়া বলুন, ফোনে রেকর্ড করুন। আটকে গেলে এই শুরুগুলো:', { li: ['This function …', 'Inside it, I use …', 'When the user clicks …', 'I added this because …'] }, 'রেকর্ড শুনুন। যেখানে আটকেছেন, সেই বাক্যটা আবার বলুন।']],
  wr: ['৫টি বাক্যে ব্যাখ্যা লিখুন', ['যে কোড নিয়ে বললেন, সেটার ব্যাখ্যা ৫ বাক্যে লিখুন।', o.write]],
});

const write = (o) => ({ t: 'Writing: ' + o.title, g: 'লেখা', main: ['নমুনা পড়ুন', o.main], say: ['জোরে বলুন', o.say], wr: ['নিজে লিখুন', o.wr] });

const talk = (o) => ({
  t: 'Conversation: ' + o.title, g: 'কথোপকথন',
  main: ['শুনুন ও দুজনের অংশ পড়ুন', ['পুরোটা দুবার শুনুন। তারপর জোরে পড়ুন: আগে শুধু A, তারপর শুধু B। কোনো লাইনে চাপ দিলে শুধু সেটা শোনা যাবে।', { d: o.lines }]],
  say: ['নিজের মতো করে বলুন', ['A-র কথাগুলোয় নিজের নাম, কাজ আর প্রয়োজন বসিয়ে বলুন, দুবার, না দেখে। এই বাক্যগুলো আজ সত্যিই কোথাও ব্যবহার করুন:', { li: o.phrases }]],
  wr: ['নিজের সংস্করণ লিখুন', [o.write]],
});

const tech = (o) => ({ t: 'Technical English: ' + o.title, g: 'টেকনিক্যাল', main: ['বার্তাগুলো পড়ুন ও বুঝুন', o.main], say: ['সমাধান মুখে বলুন', o.say], wr: ['লিখে রাখুন', o.wr] });

const week = (o) => ({
  t: 'Speaking: ' + o.title, g: 'সারাংশ',
  main: ['সপ্তাহটা মনে করুন, নমুনা শুনুন', ['খাতা দেখে ৪টি পয়েন্ট লিখুন:', { li: o.hints }, 'এবার নমুনা শুনুন। বাক্যের গঠন খেয়াল করুন।', { say: o.sample }]],
  say: ['২ মিনিট রেকর্ড করুন', ['না দেখে বলুন, ভুল হলেও থামবেন না। গত সপ্তাহের রেকর্ড থাকলে পাশাপাশি শুনুন: কোনটা ভালো হয়েছে?', { li: ['This week I learned …', 'The hardest part was …', 'I fixed it by …', 'Next week I want to …'] }]],
  wr: ['সপ্তাহের ডায়েরি', ['৬–৮টা বাক্যে সপ্তাহটার কথা লিখুন। এই সপ্তাহের অন্তত ৫টা নতুন শব্দ ব্যবহার করুন।']],
});

const LESSONS = {
  // ═══ সপ্তাহ ১ ═══
  '2026-12-18': read({
    title: 'Hello world', url: 'https://kotlinlang.org/docs/kotlin-tour-hello-world.html',
    why: 'Kotlin শেখার একদম প্রথম পেজ: প্রোগ্রাম কোথা থেকে শুরু হয়, variable কী, আর কীভাবে লেখা প্রিন্ট হয়।',
    read: 'পড়ুন: Hello world, Variables, String templates। নিচের Practice অংশ লাগবে না।',
    codeText: 'এই কোডটা দেখে প্রতিটি লাইন কী করে বলুন।',
    code: 'fun main() {\n    val name = "Mary"\n    val age = 20\n    println("§name is §age years old")\n    println("§name will be §{age + 1} next year")\n}',
    out: 'Mary is 20 years old\nMary will be 21 next year',
    sum: ['What is the difference between val and var?', 'What does println() do?', 'What is a string template? Give one example.'],
  }),
  '2026-12-19': write({
    title: 'commit message',
    main: ['commit message মানে কোডে কী বদলালেন, তার এক লাইনের নোট। ক্রিয়া দিয়ে শুরু, ছোট, শেষে দাঁড়ি নেই। জোরে পড়ুন:', { li: ['Add home screen title', 'Fix wrong app name', 'Change button color to green', 'Remove unused image', 'Update README'] }, 'প্রতিটিতে একটা ভুল আছে, ধরুন:', { li: ['added new page', 'Fixing bug.', 'i changed the color of the button on the first page because it was not nice'] }, { ans: ['Add new page', 'Fix crash on start (কোন bug, সেটা লিখুন)', 'Change button color on first page'] }],
    say: ['আজ সারাদিন যা যা করবেন, ক্রিয়া দিয়ে শুরু করে ৮টা ছোট বাক্য বলুন। যেমন: Open the app. Watch the video. Write the code.'],
    wr: ['ইংরেজিতে commit message লিখুন:', { li: ['লগইন পেজ যোগ করলাম', 'বানান ভুল ঠিক করলাম', 'পেছনের রং বদলালাম', 'তালিকায় তিনটা দুআ যোগ করলাম', 'মোবাইলে মেনু ভাঙার সমস্যা ঠিক করলাম'] }, { ans: ['Add login page', 'Fix spelling mistake', 'Change background color', 'Add three duas to the list', 'Fix broken menu on mobile'] }],
  }),
  '2026-12-20': talk({
    title: 'অনলাইন ক্লাসে পরিচয়',
    lines: [['A', 'Hello, everyone. Can you hear me?', 'সবাইকে সালাম। আমাকে শোনা যাচ্ছে?'], ['B', 'Yes, we can hear you clearly.', 'হ্যাঁ, পরিষ্কার শোনা যাচ্ছে।'], ['A', 'Thank you. My name is Yusuf. I am from Bangladesh.', 'ধন্যবাদ। আমার নাম ইউসুফ। আমি বাংলাদেশ থেকে।'], ['B', 'Nice to meet you. What do you do?', 'পরিচিত হয়ে ভালো লাগল। কী করেন?'], ['A', 'I work at a school. I am learning web and app development.', 'একটা স্কুলে কাজ করি। ওয়েব আর অ্যাপ বানানো শিখছি।'], ['B', 'Do you have any experience?', 'কোনো অভিজ্ঞতা আছে?'], ['A', 'A little. I know some basic HTML.', 'অল্প। কিছু সাধারণ HTML জানি।'], ['B', 'Great. What do you want to build?', 'দারুণ। কী বানাতে চান?'], ['A', 'I want to build an app for my students.', 'আমার শিক্ষার্থীদের জন্য একটা অ্যাপ বানাতে চাই।']],
    phrases: ['Can you hear me?', 'I am learning web development.', 'I want to build …'],
    write: 'সামনের লাইভ ক্লাসে কাজে লাগবে। নিজের পরিচয় ৫ বাক্যে লিখুন: নাম, কোথা থেকে, কী করেন, কী শিখছেন, কী বানাতে চান। ক্লাসে এটাই বলবেন।',
  }),
  '2026-12-21': tech({
    title: 'Kotlin-এর error message',
    main: ['error-এ তিনটা জিনিস থাকে: ফাইলের নাম, লাইন নম্বর আর কারণ। জোরে পড়ুন। Android Studio-তে লেখা একটু আলাদা হতে পারে।', { w: [["Unresolved reference 'Modifier'", 'নামটা চেনে না। সাধারণত import লাগে: Alt+Enter'], ["'val' cannot be reassigned", 'val বদলানো যায় না, var দিন'], ["Expecting ')'", 'বন্ধনী বন্ধ করা হয়নি'], ['Argument type mismatch', 'ভুল ধরনের মান দেওয়া হয়েছে'], ['@Composable invocations can only happen from the context of a @Composable function', 'Text বা Column সাধারণ ফাংশনে ডাকা যায় না']] }],
    say: ['প্রতিটি error-এর জন্য এক বাক্যে সমাধান বলুন। ছাঁচ: You can … বা You cannot …', { ans: ['You can press Alt+Enter to import it.', 'You cannot change a val. You can use var.', 'You can close the bracket.', 'You can change the type.', 'You cannot call Text from a normal function.'] }],
    wr: ['খাতায় তিন কলামের ছক বানান: Message, Meaning, Fix। আজকের ৫টা বসান। সামনের সব error এখানে যোগ হবে। Fix কলামটা ইংরেজিতে লিখুন।'],
  }),
  '2026-12-22': week({
    title: 'প্রথম সপ্তাহ',
    sample: 'This week I started my learning plan. I set up Android Studio and made my first Kotlin project. I learned the difference between val and var. The hardest part was running the app on the emulator, because it was very slow. I fixed it by closing other programs. On Thursday, I joined my first live class about frontend development. Next week I want to learn layouts in Compose and write my first HTML page.',
    hints: ['Kotlin-এ কোন কোন ক্লাস দেখলেন (১০০৪–১০০৬)', 'লাইভ ক্লাসে কী শিখলেন', 'কোথায় আটকে গিয়েছিলেন, কীভাবে পার হলেন', 'সামনের সপ্তাহে কী করবেন'],
  }),

  // ═══ সপ্তাহ ২ ═══
  '2026-12-23': listen({
    title: 'A New Habit',
    text: 'My name is Yusuf. I work at a school, and I am learning to build apps. Every day I study for six hours. After the morning prayer, I practise English for one hour. In the afternoon, I write Kotlin code by hand. At night, I watch a video lesson and type the code with the teacher. Sometimes my code does not work. I feel tired, but I do not give up. I read the error message slowly and look for the mistake. Last week, I could not run my first app. This week, it runs on my phone. Small steps every day make a big change.',
    dict: ['I read the error message slowly and look for the mistake.', 'Last week, I could not run my first app.', 'Small steps every day make a big change.'],
    qs: ['How many hours does Yusuf study every day?', 'When does he practise English?', 'What does he do when his code does not work?'],
  }),
  '2026-12-24': explain({
    title: 'Column আর Text',
    code: '@Composable\nfun Greeting() {\n    Column {\n        Text("আসসালামু আলাইকুম")\n        Text("আমি Compose শিখছি")\n    }\n}',
    script: ['This is a composable function.', 'Its name is Greeting.', 'Inside it, I use a Column.', 'A Column puts items from top to bottom.', 'There are two Text items in this Column.', 'The first text is a greeting.', 'The second text says that I am learning Compose.'],
    write: 'অন্তত দুটো বাক্য There is বা There are দিয়ে শুরু করুন।',
  }),
  '2026-12-25': read({
    title: 'Basic HTML syntax', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax',
    why: 'লাইভ ক্লাসে HTML শুরু হয়েছে। একই জিনিস ইংরেজিতে পড়ে পাকা করুন, যা বোঝেননি তা পরের ক্লাসে জিজ্ঞাসা করবেন।',
    read: 'পড়ুন: What is HTML?, Anatomy of an HTML element আর Attributes।',
    codeText: 'ভেতরের ট্যাগ আগে বন্ধ হয়, সেটা খেয়াল করুন।',
    code: '<h1>My first page</h1>\n<p>I am learning <strong>HTML</strong> today.</p>\n<p><em>This is my text.</em></p>',
    out: 'বড় একটা শিরোনাম, "HTML" মোটা অক্ষরে, আর শেষ লাইন বাঁকা অক্ষরে।',
    sum: ['What parts does an HTML element have?', 'What is nesting? Why is the order important?', 'What is an attribute? Give one example.'],
  }),
  '2026-12-26': write({
    title: 'README-র About অংশ',
    main: ['README হলো প্রজেক্টের পরিচয়পত্র। GitHub-এ কেউ আপনার কাজ খুললে আগে এটাই পড়ে। জোরে পড়ুন, প্রতিটি a আর the-এর নিচে দাগ দিন।', { c: '# Dua and Tasbih\n\nA simple app to read short duas and count tasbih.\n\nIt shows the Arabic text with the meaning in Bangla.\nIt works on Android and desktop.' }],
    say: ['এক বন্ধুকে নিজের দুআ অ্যাপের কথা ১ মিনিটে বলুন:', { li: ['It is a simple app to …', 'It shows …', 'It has a … and a …', 'It is easy to use.'] }],
    wr: ['নিজের অ্যাপের About অংশ ৪–৫ বাক্যে লিখুন। দুআ অ্যাপের README বানানোর দিন এটাই বসবে। শেষে প্রতিটি জিনিসের নামের আগে a, an, the ঠিক আছে কি না দেখুন।'],
  }),
  '2026-12-27': talk({
    title: 'ক্লাসে প্রশ্ন করা',
    lines: [['A', 'Excuse me, sir. May I ask a question?', 'মাফ করবেন স্যার, একটা প্রশ্ন করতে পারি?'], ['B', 'Sure, go ahead.', 'অবশ্যই, বলুন।'], ['A', 'I did not understand the last part. Could you repeat it, please?', 'শেষ অংশটা বুঝিনি। আবার বলবেন?'], ['B', 'Which part do you mean?', 'কোন অংশটা?'], ['A', 'The part about attributes.', 'attribute-এর অংশটা।'], ['B', 'An attribute gives extra information about an element.', 'attribute একটা element সম্পর্কে বাড়তি তথ্য দেয়।'], ['A', 'I see. So "src" is an attribute of the image tag, right?', 'বুঝেছি। তাহলে src হলো image ট্যাগের attribute, তাই না?'], ['B', 'Exactly.', 'একদম।'], ['A', 'Thank you. That is clear now.', 'ধন্যবাদ। এখন পরিষ্কার।']],
    phrases: ['May I ask a question?', 'Could you repeat it, please?', 'So … , right?'],
    write: 'পরের লাইভ ক্লাসের বিষয় রুটিনের একদম উপরে লেখা আছে। সেটা নিয়ে ৪টা ভদ্র প্রশ্ন লিখুন, প্রতিটি Could you বা May I দিয়ে শুরু।',
  }),
  '2026-12-28': tech({
    title: 'Android Studio-র error',
    main: ['নিচের Build জানালায় লাল লেখার প্রথম লাইনটাই আসল কারণ। জোরে পড়ুন:', { w: [['Gradle sync failed', 'প্রজেক্ট তৈরির যন্ত্র ঠিকমতো চলেনি'], ['SDK location not found', 'Android SDK কোথায় আছে জানে না'], ['Could not resolve …', 'ইন্টারনেট থেকে দরকারি ফাইল আনা যায়নি'], ['No connected devices', 'ফোন বা emulator চালু নেই'], ['Build failed with an exception', 'তৈরি করতে গিয়ে থেমে গেছে']] }],
    say: ['প্রতিটির সমস্যা আর সমাধান বলুন। ছাঁচ: The … is not … বা The … does not …', { ans: ['The device is not connected. Start the emulator first.', 'The internet does not work. Check it and sync again.', 'The SDK path is not correct. Set it in the settings.'] }],
    wr: ['Message–Meaning–Fix ছকে এই ৫টা যোগ করুন। তারপর আপনার অ্যাপে এখনো যা নেই, তা নিয়ে ৫টা বাক্য লিখুন: My app does not have …'],
  }),
  '2026-12-29': week({
    title: 'দ্বিতীয় সপ্তাহ',
    sample: 'This week I learned how to arrange things on the screen with Row and Column. I also learned that the order of modifiers is important. In my live class, I wrote my first HTML page. I used headings, paragraphs, images and lists. I did not remember all the tags at first. I fixed it by writing the page again without looking. Next week I want to show images in my app and learn CSS.',
    hints: ['Compose-এ কী বানালেন (Row, Column, modifier)', 'HTML-এ কোন ট্যাগগুলো শিখলেন', 'কোন জিনিসটা কঠিন লেগেছে', 'সামনের সপ্তাহে কী শিখতে চান'],
  }),

  // ═══ সপ্তাহ ৩ ═══
  '2026-12-30': listen({
    title: 'How a Web Page Opens',
    text: 'When you type an address in your browser, many things happen very fast. First, your browser sends a request to a server. A server is a computer that stores websites. The server finds the page and sends it back. This is called a response. The page comes as small pieces of text: HTML for the content, CSS for the design, and JavaScript for the actions. Your browser reads these files and draws the page on your screen. If one file is missing, the page can look broken. If the server cannot find the page, you see the number four zero four. All of this usually takes less than one second.',
    dict: ['A server is a computer that stores websites.', 'Your browser reads these files and draws the page on your screen.', 'If one file is missing, the page can look broken.'],
    qs: ['What is a server?', 'What are HTML, CSS and JavaScript for?', 'What does 404 mean?'],
  }),
  '2026-12-31': explain({
    title: 'ছবি আর scroll',
    code: 'Column(Modifier.verticalScroll(rememberScrollState())) {\n    Image(\n        painterResource(Res.drawable.header),\n        contentDescription = "Header image",\n        modifier = Modifier.fillMaxWidth().height(180.dp)\n    )\n    duas.forEach { Text(it) }\n}',
    script: ['This code shows an image at the top of the screen.', 'The image comes from the resources folder.', 'I use a modifier to change its size.', 'Fill max width makes it as wide as the screen.', 'The height is one hundred and eighty d p.', 'Below the image, there is a list of texts.', 'The screen can scroll, because I added vertical scroll.'],
    write: 'প্রতিটি জিনিস কোথায় আছে লিখুন: at the top, below, next to, between।',
  }),
  '2027-01-01': read({
    title: 'What is CSS?', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/What_is_CSS',
    why: 'লাইভ ক্লাসে CSS শুরু হয়েছে। CSS কী আর কীভাবে HTML-এ কাজ করে, ইংরেজিতে পড়ে পাকা করুন।',
    read: 'শুরু থেকে "CSS syntax basics" পর্যন্ত পড়ুন।',
    codeText: 'প্রতিটি লাইন কী বদলায়, বলুন।',
    code: 'h1 {\n  color: teal;\n  font-size: 2.5em;\n}\np {\n  color: #333333;\n  padding: 5px;\n}',
    out: 'শিরোনাম সবুজাভ ও বড়, অনুচ্ছেদের চারপাশে একটু ফাঁকা।',
    sum: ['What is CSS for?', 'What is the difference between a property and a value?', 'What does a selector do?'],
  }),
  '2027-01-02': write({
    title: 'README-র How to run অংশ',
    main: ['কীভাবে চালাতে হয়, সেটা ধাপে ধাপে লেখার নমুনা। জোরে পড়ুন:', { c: '## How to run\n\n1. Open the project in Android Studio.\n2. Wait until Gradle finishes.\n3. Choose a phone or an emulator.\n4. Click Run.' }, 'খালি ঘরে ক্রিয়া বসান: Download, Open, Press, Turn on', { li: ['___ the file from this page.', '___ the app on your phone.', '___ the green button.', '___ the internet first.'] }, { ans: ['Download the file from this page.', 'Open the app on your phone.', 'Press the green button.', 'Turn on the internet first.'] }],
    say: ['চা বানানো বা ওজু করার নিয়ম ৬ ধাপে ইংরেজিতে বলুন। First, … Then, … After that, … Wait until … Finally, …'],
    wr: ['আপনার HTML পেজ কীভাবে খুলতে হয়, ৪–৫ ধাপে লিখুন।', { ans: ['1. Open the folder in VS Code.', '2. Right-click index.html and choose "Open with Live Server".', '3. Wait until the browser opens.', '4. Make the window small before you test the mobile view.'] }],
  }),
  '2027-01-03': talk({
    title: 'সমস্যা বুঝিয়ে বলা',
    lines: [['A', 'Hi, I have a problem with my app.', 'আমার অ্যাপে একটা সমস্যা হচ্ছে।'], ['B', 'What is the problem?', 'কী সমস্যা?'], ['A', 'The app opens, but the image is not showing.', 'অ্যাপ খোলে, কিন্তু ছবি আসছে না।'], ['B', 'Do you see any error message?', 'কোনো error দেখাচ্ছে?'], ['A', 'Yes. It says "Unresolved reference".', 'হ্যাঁ, লেখা আসছে Unresolved reference।'], ['B', 'Did you check the file name?', 'ফাইলের নাম দেখেছেন?'], ['A', 'Not yet. I am checking it now. Oh, the name is wrong.', 'এখনো না। এখন দেখছি। ওহ, নামটা ভুল।'], ['B', 'Fix it and build the project again.', 'ঠিক করে আবার build দিন।'], ['A', 'It is working now. Thank you for your help!', 'এখন কাজ করছে। সাহায্যের জন্য ধন্যবাদ!']],
    phrases: ['I have a problem with …', 'It says "…".', 'It is working now.'],
    write: 'এই মুহূর্তে চারপাশে কী কী হচ্ছে, am/is/are + ing দিয়ে ৫টা বাক্য লিখুন। যেমন: I am sitting at my desk.',
  }),
  '2027-01-04': tech({
    title: 'ব্রাউজারের console',
    main: ['Chrome-এ F12 চাপুন, তারপর Console। লাল মানে error, হলুদ মানে সতর্কতা। জোরে পড়ুন:', { w: [['404 (Not Found)', 'ফাইল বা পেজ পাওয়া যায়নি'], ['net::ERR_FILE_NOT_FOUND', 'নিজের কম্পিউটারে ওই ফাইল নেই'], ['ReferenceError: x is not defined', 'x নামের কিছু বানানোই হয়নি'], ['SyntaxError: Unexpected token', 'কোড লেখার নিয়মে ভুল'], ['Unknown property name', 'CSS-এর property-র বানান ভুল']] }, 'নিজের পেজে ছবির নাম ভুল দিন আর CSS-এ colr লিখুন। কী বার্তা আসে দেখে আবার ঠিক করুন।'],
    say: ['প্রতিটি বার্তার কারণ বলুন, because দিয়ে।', { ans: ['The browser cannot find the image because the file name is wrong.', 'The color does not change because I wrote "colr".'] }],
    wr: ['ছকে এই ৫টা যোগ করুন। তারপর because আর so দিয়ে আজকের দিন নিয়ে ৬টা বাক্য লিখুন।'],
  }),
  '2027-01-05': week({
    title: 'তৃতীয় সপ্তাহ',
    sample: 'This week I worked with images, buttons and scrolling in Compose. I made a row of buttons that you can scroll. In my live classes, I learned CSS colors, fonts, spacing and Flexbox. Flexbox was the hardest part, because I mixed up the directions. I fixed it by drawing the boxes on paper first. My dua screen is better than before, and I am happy with it. Next week I want to make beautiful cards and add a tasbih counter.',
    hints: ['Compose-এ ছবি, scroll, বোতাম নিয়ে কী করলেন', 'CSS-এ কী শিখলেন (রং, box model, flexbox)', 'কোথায় গুলিয়ে গিয়েছিল', 'সামনের সপ্তাহের লক্ষ্য'],
  }),

  // ═══ সপ্তাহ ৪ ═══
  '2027-01-06': listen({
    title: 'The Button That Did Nothing',
    text: 'Sara made her first app with three buttons. She was very happy. Then she gave her phone to her brother. He pressed the blue button, but nothing happened. He pressed it again and again. Sara opened her laptop and checked the code. She found the problem. The button was there, but it had no action. She forgot to write what it should do. She added one line of code and ran the app again. This time, the button worked. Her brother smiled. Sara learned an important lesson. Always test your app before you show it to other people.',
    dict: ['He pressed the blue button, but nothing happened.', 'She added one line of code and ran the app again.', 'Always test your app before you show it to other people.'],
    qs: ['What was wrong with the blue button?', 'How did Sara fix it?', 'What lesson did she learn?'],
  }),
  '2027-01-07': explain({
    title: 'সমান দুটো বোতাম',
    code: 'Row(Modifier.fillMaxWidth()) {\n    Button(\n        onClick = { },\n        modifier = Modifier.weight(1f),\n        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF0F766E))\n    ) { Text("কপি") }\n    Button(onClick = { }, modifier = Modifier.weight(1f)) { Text("পড়েছি") }\n}',
    script: ['This row has two buttons.', 'Both buttons have a weight of one, so they share the space equally.', 'The first button copies the text.', 'The second button marks it as read.', 'I changed the color of the first button.', 'When the user clicks a button, the code inside on click runs.'],
    write: 'each, both আর all তিনটাই অন্তত একবার ব্যবহার করুন।',
  }),
  '2027-01-08': read({
    title: 'Functions', url: 'https://kotlinlang.org/docs/kotlin-tour-functions.html',
    why: 'Compose-এর প্রতিটি জিনিস একটা function। "modifier = …, onClick = …" কেন লেখেন, সেটা এই পেজেই আছে।',
    read: 'শুরু থেকে "Default parameter values" পর্যন্ত পড়ুন।',
    codeText: 'আগে খাতায় লিখুন কী প্রিন্ট হবে, তারপর বলুন কেন।',
    code: 'fun printDua(name: String, times: Int = 1) {\n    println("§name × §times")\n}\n\nfun main() {\n    printDua("SubhanAllah", 33)\n    printDua("Alhamdulillah")\n    printDua(times = 34, name = "Allahu Akbar")\n}',
    out: 'SubhanAllah × 33\nAlhamdulillah × 1\nAllahu Akbar × 34',
    sum: ['What is a parameter?', 'What happens when you skip a parameter with a default value?', 'Why are named arguments useful?'],
  }),
  '2027-01-09': write({
    title: 'bug report',
    main: ['ভালো bug report-এ চারটা জিনিস: Title, Steps, Expected, Actual। জোরে পড়ুন:', { c: 'Title: The counter stops at 10\n\nSteps:\n1. Open the app.\n2. Tap the button ten times.\n\nExpected: The number should keep going up.\nActual: The number stays at 10.' }],
    say: ['নিজের অ্যাপের একটা সমস্যা মুখে বলুন: I opened … I tapped … The … should … But …', { ans: ['I opened the app and tapped the button. The color should change, but nothing happens.'] }],
    wr: ['অ্যাপে একটা সমস্যা খুঁজুন, না পেলে ভাবুন। চার অংশে একটা bug report লিখুন। শিরোনাম ৬ শব্দের মধ্যে।'],
  }),
  '2027-01-10': talk({
    title: 'কাজ নিয়ে প্রথম কথা',
    lines: [['A', 'Hello. I need a simple website for my shop.', 'আমার দোকানের জন্য একটা সাধারণ ওয়েবসাইট দরকার।'], ['B', 'Sure. What do you want on the website?', 'অবশ্যই। ওয়েবসাইটে কী কী চান?'], ['A', 'I want to show my products and my phone number.', 'আমার পণ্য আর ফোন নম্বর দেখাতে চাই।'], ['B', 'Do you need an order form?', 'অর্ডারের ফর্ম লাগবে?'], ['A', 'Yes, a small form is enough.', 'হ্যাঁ, ছোট একটা ফর্ম হলেই চলবে।'], ['B', 'When do you need it?', 'কবে লাগবে?'], ['A', 'Can you finish it in two weeks?', 'দুই সপ্তাহে শেষ করতে পারবেন?'], ['B', 'Yes. I will send you the first design on Sunday.', 'হ্যাঁ। রবিবার প্রথম ডিজাইন পাঠাব।'], ['A', 'Great. How much will it cost?', 'দারুণ। কত খরচ হবে?'], ['B', 'I will send you the price today.', 'আজই দামটা পাঠিয়ে দেব।']],
    phrases: ['What do you want on the website?', 'When do you need it?', 'I will send you the first design on Sunday.'],
    write: 'ক্রেতাকে ৫ বাক্যের একটা মেসেজ লিখুন, will আর going to দিয়ে: কী বানাবেন, কবে দেবেন, দাম কবে জানাবেন।',
  }),
  '2027-01-11': tech({
    title: 'Stack Overflow পড়া',
    main: ['stackoverflow.com-এ একটা প্রশ্ন খুলুন আর এই অংশগুলো খুঁজে বের করুন:', { w: [['question', 'মূল প্রশ্ন'], ['accepted answer', 'সবুজ টিক দেওয়া উত্তর'], ['votes', 'কতজন ভালো বলেছে'], ['comments', 'নিচের ছোট মন্তব্য']] }, 'উত্তরের তারিখ দেখুন। ২–৩ বছরের পুরনো হলে আগে মন্তব্য পড়ুন। এগুলো খুঁজুন:', { li: ['compose row two buttons equal width', 'css center div flexbox', 'kotlin val vs var'] }],
    say: ['তিনটা উত্তরের মূল কথা এক বাক্যে বলুন। ছাঁচ: The answer says that …', { ans: ['The answer says that both buttons need weight one.', 'The answer says that you should use justify-content and align-items.'] }],
    wr: ['যে উত্তরটা সবচেয়ে কাজে লাগল, সেটা নিয়ে ৪ বাক্য লিখুন: I searched for … I found an answer that … It says that … It is useful because …'],
  }),
  '2027-01-12': week({
    title: 'চতুর্থ সপ্তাহ',
    sample: 'This week I finished the last lesson of the Compose section. I made a card for each dua, and I added a tasbih counter with state. In class, I learned about position and responsive design. The hardest part was understanding state. I fixed it by changing one small thing at a time. My app looks like a real app now. I have just shown it to my friend, and I have already started the next part. Next week I want to clean my code and present the app.',
    hints: ['card আর state নিয়ে কী বানালেন', 'position আর responsive design-এ কী শিখলেন', 'state বুঝতে কী কষ্ট হয়েছিল', 'অ্যাপ কাকে দেখাবেন'],
  }),

  // ═══ সপ্তাহ ৫ ═══
  '2027-01-13': listen({
    title: 'Reading Like a Developer',
    text: 'Good developers do not remember everything. They know how to find answers. When they see a new word or a new error, they read the official documentation first. They do not read every line. They look at the headings, find the right section, and try the example. Then they change one small thing and watch the result. If they still do not understand, they search the exact error message. They also ask questions, but first they explain what they tried. This habit saves time. You can do the same. You do not need to know everything today. You only need to know the next step.',
    dict: ['They look at the headings, find the right section, and try the example.', 'Then they change one small thing and watch the result.', 'You only need to know the next step.'],
    qs: ['What do good developers read first?', 'What do they do after trying the example?', 'What do they explain before asking a question?'],
  }),
  '2027-01-14': explain({
    title: 'নিজের অ্যাপ দেখানো',
    code: '// আপনার দুআ ও তাসবিহ অ্যাপ খুলুন: তালিকা, কার্ড, কাউন্টার',
    script: ['I want to show you my app.', 'It helps people read short duas.', 'On the main screen, you can see a list of cards.', 'Each card has the Arabic text and the meaning in Bangla.', 'At the top, there is a counter.', 'You tap the button, and the number goes up.', 'When it reaches thirty-three, it starts again with the next word.', 'I built it with Kotlin and Compose.', 'It works on my phone and on my computer.'],
    write: 'When বা If দিয়ে অন্তত ৩টা বাক্য লিখুন: কোথায় চাপলে কী হয়।',
  }),
  '2027-01-15': read({
    title: 'Responsive web design', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design',
    why: 'Responsive Design ক্লাসের বিষয়। একই পেজ ফোনে আর কম্পিউটারে দুভাবে সুন্দর দেখানোর নিয়ম।',
    read: '"Introducing responsive web design" আর "Media Queries", এই দুটো অংশ পড়ুন। is/are-এর পরে ed দেখলেই দাগ দিন, আজকের গ্রামার ওটাই।',
    codeText: 'এটা ফোনে আর কম্পিউটারে কী করে, বলুন।',
    code: '.cards {\n  display: grid;\n  gap: 16px;\n}\n@media (width >= 700px) {\n  .cards {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}',
    out: 'ফোনে কার্ডগুলো নিচে নিচে, ৭০০px-এর বড় পর্দায় পাশাপাশি তিনটা।',
    sum: ['What is responsive web design?', 'What is a breakpoint?', 'Why do people design for mobile first?'],
  }),
  '2027-01-16': write({
    title: 'README-র Features ও What I learned',
    main: ['Features বর্তমানে, What I learned অতীতে। জোরে পড়ুন:', { c: '## Features\n\n- Shows short duas with Bangla meaning\n- Counts tasbih up to 33\n- Works on Android and desktop\n\n## What I learned\n\nI learned how to use state in Compose.\nI improved my code by making reusable cards.\nI published my project on GitHub.' }],
    say: ['এক মাসে কী কী শিখলেন, by …ing দিয়ে ৫টা বাক্য বলুন। যেমন: I learned Flexbox by drawing boxes.'],
    wr: ['আপনার অ্যাপ আর ওয়েব পেজ, দুটোর জন্য ৩টা Features আর ৩টা What I learned লিখুন। GitHub-এর README-তে বসিয়ে commit দিন: Add features to README'],
  }),
  '2027-01-17': talk({
    title: 'নিজের কাজ দেখানো',
    lines: [['A', 'Can you see my screen?', 'আমার স্ক্রিন দেখা যাচ্ছে?'], ['B', 'Yes, we can see it.', 'হ্যাঁ, দেখা যাচ্ছে।'], ['A', 'This is my first app. It has a list of duas.', 'এটা আমার প্রথম অ্যাপ। এতে দুআর একটা তালিকা আছে।'], ['B', 'What happens when you tap this button?', 'এই বোতামে চাপলে কী হয়?'], ['A', 'The counter goes up by one.', 'গণনা এক করে বাড়ে।'], ['B', 'That is nice. How did you make it?', 'সুন্দর। কীভাবে বানালেন?'], ['A', 'I used Kotlin and Compose. It also runs on desktop.', 'Kotlin আর Compose দিয়ে। কম্পিউটারেও চলে।'], ['B', 'What will you add next?', 'এরপর কী যোগ করবেন?'], ['A', 'I want to add a search box.', 'খোঁজার একটা ঘর যোগ করতে চাই।'], ['B', 'Good luck!', 'শুভকামনা!']],
    phrases: ['Can you see my screen?', 'This is my first app.', 'I want to add …'],
    write: 'যে আপনার অ্যাপ প্রথমবার দেখবে, সে কী কী জানতে চাইবে? ৬টা প্রশ্ন লিখুন (What, When, Why, How, Who, Where), আর নিজেই উত্তর দিন।',
  }),
  '2027-01-18': tech({
    title: 'ভালো প্রশ্ন করা',
    main: ['ফোরাম, ক্লাসের গ্রুপ বা AI-কে প্রশ্ন করার ছাঁচ। জোরে পড়ুন:', { c: 'I am trying to show two buttons with the same width.\nI expected them to be equal.\nBut I got one big button and one small button.\nI have tried fillMaxWidth().\nHere is my code: …' }, 'চার অংশ: কী করতে চাইছেন, কী হওয়ার কথা, কী হলো, কী কী চেষ্টা করেছেন।'],
    say: ['"my app not working help", এই দুর্বল প্রশ্নটা ছাঁচে বলুন। সমস্যা: বোতামে চাপ দিলে অ্যাপ বন্ধ হয়ে যায়।', { ans: ['I am trying to open the counter. I expected the number to go up when I tap the button. But the app crashes. I have tried restarting it.'] }],
    wr: ['এই মাসের একটা সত্যিকারের সমস্যা নিয়ে ছাঁচে প্রশ্ন লিখুন। সেটা Claude বা ক্লাসের গ্রুপে পাঠান। উত্তরের মূল কথা এক বাক্যে লিখুন।'],
  }),
  '2027-01-19': week({
    title: 'এক মাসের কথা',
    sample: 'One month ago, I started this learning plan. Now I have my first app and my first website. In Kotlin, I learned layouts, modifiers, images, buttons, cards and state. In my frontend course, I learned HTML, CSS, Flexbox and responsive design. The best day was when my app ran on my phone for the first time. The hardest thing was studying every day, even when I was tired. I am proud of my progress. Next month I want to learn Tailwind and JavaScript, and I want to make my app better.',
    hints: ['মাসের শুরুতে কী জানতেন না, এখন কী পারেন', 'সবচেয়ে ভালো দিন কোনটা', 'সবচেয়ে কঠিন জিনিস কোনটা', 'দ্বিতীয় মাসের লক্ষ্য'],
  }),
};

export const ENGLISH = Object.fromEntries(Object.entries(LESSONS).map(([k, l]) => [k, {
  t: l.t, g: l.g, ...(l.u ? { u: l.u } : {}), w: WORDS[k], gr: GRAMMAR[k],
  s: [
    ['পুরনো শব্দ ঝালাই', 5, [{ rv: 1 }]],
    [l.main[0], 15, l.main[1]],
    ['১০টি শব্দ', 10, ['শব্দে চাপ দিয়ে উচ্চারণ শুনুন, সাথে সাথে বলুন। তারপর প্রতিটি দিয়ে নিজের একটা করে বাক্য মুখে বলুন।', { W: 1 }]],
    ['গ্রামার: ' + GRAMMAR[k]?.n, 10, [{ G: 1 }]],
    [l.say[0], 10, l.say[1]],
    [l.wr[0], 10, l.wr[1]],
  ],
}]));
