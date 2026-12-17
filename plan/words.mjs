// প্রতিদিনের ১০টি শব্দ: শব্দ|উচ্চারণ|অর্থ|উদাহরণ
const W = (s) => s.trim().split('\n').map((l) => l.trim().split('|'));

export const WORDS = {
  '2026-12-18': W(`
    declare|ডিক্লেয়ার|ঘোষণা করা|You can declare a variable with val.
    function|ফাংশন|নির্দিষ্ট কাজ করা কোডের অংশ|A function performs one task.
    body|বডি|ভেতরের মূল অংশ|The body is inside curly braces.
    curly braces|কার্লি ব্রেসেস|{ } চিহ্ন|Close the curly braces.
    standard output|স্ট্যান্ডার্ড আউটপুট|যেখানে লেখা প্রিন্ট হয়|println() prints to standard output.
    read-only|রিড-ওনলি|শুধু পড়া যায়, বদলানো যায় না|This file is read-only.
    mutable|মিউটেবল|বদলানো যায়|A mutable value can change.
    assign|অ্যাসাইন|মান বসানো|Assign a value with the = sign.
    reassigned|রি-অ্যাসাইন্ড|আবার নতুন মান বসানো|A val cannot be reassigned.
    accidentally|অ্যাক্সিডেন্টালি|ভুল করে|I accidentally deleted the file.`),
  '2026-12-19': W(`
    add|অ্যাড|যোগ করা|Add a new page.
    fix|ফিক্স|ঠিক করা|Fix the wrong name.
    change|চেঞ্জ|বদলানো|Change the button color.
    remove|রিমুভ|সরিয়ে ফেলা|Remove the old image.
    update|আপডেট|হালনাগাদ করা|Update the app today.
    unused|আনইউজড|ব্যবহার হয়নি এমন|Delete the unused files.
    spelling|স্পেলিং|বানান|Check the spelling.
    screen|স্ক্রিন|পর্দা|The screen is too small.
    broken|ব্রোকেন|ভাঙা, কাজ করে না|The link is broken.
    background|ব্যাকগ্রাউন্ড|পেছনের অংশ|The background is blue.`),
  '2026-12-20': W(`
    introduce|ইন্ট্রোডিউস|পরিচয় দেওয়া|Let me introduce myself.
    everyone|এভরিওয়ান|সবাই|Hello, everyone.
    hear|হিয়ার|শোনা|Can you hear me?
    clearly|ক্লিয়ারলি|পরিষ্কারভাবে|Please speak clearly.
    meet|মিট|দেখা হওয়া|Nice to meet you.
    experience|এক্সপিরিয়েন্স|অভিজ্ঞতা|I have some experience.
    a little|আ লিটল|একটু, অল্প|I know a little English.
    basic|বেসিক|প্রাথমিক|I know basic HTML.
    development|ডেভেলপমেন্ট|বানানোর কাজ|I am learning app development.
    student|স্টুডেন্ট|শিক্ষার্থী|My students love this app.`),
  '2026-12-21': W(`
    error|এরর|ভুল|There is an error on line three.
    line|লাইন|সারি|Look at the last line.
    reason|রিজন|কারণ|Read the reason first.
    missing|মিসিং|নেই, হারানো|A bracket is missing.
    bracket|ব্র্যাকেট|বন্ধনী|Close the bracket.
    import|ইমপোর্ট|অন্য জায়গা থেকে আনা|Import the Modifier class.
    unresolved|আনরিজলভড|যার খোঁজ পাওয়া যায়নি|The name is unresolved.
    expected|এক্সপেক্টেড|যা হওয়ার কথা ছিল|A number was expected here.
    mismatch|মিসম্যাচ|মিল না থাকা|There is a type mismatch.
    search|সার্চ|খোঁজা|Search the exact message.`),
  '2026-12-22': W(`
    plan|প্ল্যান|পরিকল্পনা|I have a learning plan.
    set up|সেট আপ|চালু করার মতো তৈরি করা|I set up Android Studio.
    project|প্রজেক্ট|হাতে নেওয়া কাজ|This is my first project.
    difference|ডিফারেন্স|পার্থক্য|What is the difference?
    emulator|ইমুলেটর|কম্পিউটারের ভেতরে নকল ফোন|The emulator is slow.
    hard|হার্ড|কঠিন|This part is hard.
    slow|স্লো|ধীর|My computer is slow.
    other|আদার|অন্য|Close the other programs.
    join|জয়েন|যোগ দেওয়া|I joined the live class.
    want|ওয়ান্ট|চাওয়া|I want to learn Compose.`),
  '2026-12-23': W(`
    build|বিল্ড|বানানো|I want to build an app.
    practise|প্র্যাকটিস|অনুশীলন করা|I practise English every day.
    by hand|বাই হ্যান্ড|নিজে হাতে|Write the code by hand.
    lesson|লেসন|পাঠ|Today's lesson is short.
    type|টাইপ|টাইপ করা|Type the code again.
    give up|গিভ আপ|হাল ছেড়ে দেওয়া|Do not give up.
    error message|এরর মেসেজ|ভুলের বার্তা|Read the error message.
    slowly|স্লোলি|ধীরে|Please read slowly.
    mistake|মিস্টেক|ভুল|Everyone makes mistakes.
    step|স্টেপ|ধাপ|Take one small step.`),
  '2026-12-24': W(`
    composable|কম্পোজেবল|পর্দায় কিছু আঁকে এমন ফাংশন|This is a composable function.
    inside|ইনসাইড|ভেতরে|The text is inside the box.
    top|টপ|উপর|Start from the top.
    bottom|বটম|নিচ|Go to the bottom of the page.
    item|আইটেম|একটা জিনিস|There are two items.
    greeting|গ্রিটিং|সালাম, শুভেচ্ছা|The first line is a greeting.
    second|সেকেন্ড|দ্বিতীয়|Read the second line.
    put|পুট|রাখা|Put the text in a column.
    use|ইউজ|ব্যবহার করা|I use a Column here.
    call|কল|ডাকা|Call the function twice.`),
  '2026-12-25': W(`
    fundamentals|ফান্ডামেন্টালস|মূল বিষয়|Learn the fundamentals first.
    element|এলিমেন্ট|HTML-এর একটা অংশ|This element has two tags.
    opening tag|ওপেনিং ট্যাগ|শুরুর ট্যাগ|Write the opening tag first.
    closing tag|ক্লোজিং ট্যাগ|শেষের ট্যাগ|Do not forget the closing tag.
    paragraph|প্যারাগ্রাফ|অনুচ্ছেদ|This paragraph is short.
    heading|হেডিং|শিরোনাম|The heading is big.
    nesting|নেস্টিং|একটার ভেতরে আরেকটা রাখা|The nesting is correct.
    overlap|ওভারল্যাপ|একটার উপর আরেকটা চলে যাওয়া|The two boxes overlap.
    attributes|অ্যাট্রিবিউটস|ট্যাগের বাড়তি তথ্য|Attributes give extra information.
    forward slash|ফরোয়ার্ড স্ল্যাশ|/ চিহ্ন|A closing tag has a forward slash.`),
  '2026-12-26': W(`
    simple|সিম্পল|সাদামাটা, সহজ|It is a simple app.
    short|শর্ট|ছোট|Read a short dua.
    count|কাউন্ট|গোনা|Count to thirty-three.
    meaning|মিনিং|অর্থ|What is the meaning of this word?
    both|বোথ|দুটোই|It works on both phones.
    button|বাটন|বোতাম|Press the green button.
    home screen|হোম স্ক্রিন|প্রথম পর্দা|The app has a home screen.
    tap|ট্যাপ|আঙুলে হালকা চাপ দেওয়া|Tap the card to open it.
    help|হেল্প|সাহায্য করা|This app helps students.
    easy|ইজি|সহজ|It is easy to use.`),
  '2026-12-27': W(`
    excuse me|এক্সকিউজ মি|মাফ করবেন|Excuse me, sir.
    repeat|রিপিট|আবার বলা|Could you repeat that?
    understand|আন্ডারস্ট্যান্ড|বোঝা|I do not understand this part.
    part|পার্ট|অংশ|Which part is hard?
    mean|মিন|মানে হওয়া|What does this word mean?
    extra|এক্সট্রা|বাড়তি|It gives extra information.
    exactly|এক্স্যাক্টলি|একদম ঠিক|Exactly! You are right.
    clear|ক্লিয়ার|পরিষ্কার|It is clear now.
    explain|এক্সপ্লেইন|বুঝিয়ে বলা|Please explain it again.
    example|এক্সাম্পল|উদাহরণ|Can you give an example?`),
  '2026-12-28': W(`
    sync|সিঙ্ক|মিলিয়ে নেওয়া|Sync the project again.
    failed|ফেইল্ড|ব্যর্থ হয়েছে|The build failed.
    resolve|রিজলভ|খুঁজে সমাধান করা|It could not resolve the file.
    exception|এক্সেপশন|অপ্রত্যাশিত সমস্যা|The app stopped with an exception.
    dependency|ডিপেন্ডেন্সি|বাইরের যে কোড লাগে|This dependency is old.
    device|ডিভাইস|ফোন বা যন্ত্র|No device is connected.
    connect|কানেক্ট|যুক্ত করা|Connect your phone first.
    location|লোকেশন|জায়গা|The SDK location is wrong.
    install|ইনস্টল|বসানো|Install the plugin.
    settings|সেটিংস|ব্যবস্থা বদলানোর পাতা|Open the settings.`),
  '2026-12-29': W(`
    arrange|অ্যারেঞ্জ|সাজানো|Arrange the items in a row.
    order|অর্ডার|ক্রম|The order is important.
    important|ইম্পর্ট্যান্ট|জরুরি|This rule is important.
    without|উইদাউট|ছাড়া|Write it without looking.
    again|অ্যাগেইন|আবার|Try again tomorrow.
    image|ইমেজ|ছবি|The image is too big.
    list|লিস্ট|তালিকা|Make a list of words.
    tag|ট্যাগ|HTML-এর চিহ্ন|Close every tag.
    thing|থিং|জিনিস|I learned many things.
    live class|লাইভ ক্লাস|সরাসরি ক্লাস|The live class starts at eight.`),
  '2026-12-30': W(`
    address|অ্যাড্রেস|ঠিকানা|Type the address here.
    browser|ব্রাউজার|Chrome-এর মতো প্রোগ্রাম|Open your browser.
    request|রিকোয়েস্ট|অনুরোধ|The browser sends a request.
    server|সার্ভার|যে কম্পিউটারে ওয়েবসাইট থাকে|The server is down.
    store|স্টোর|জমা রাখা|We store the photos here.
    response|রেসপন্স|উত্তর|The response is fast.
    content|কনটেন্ট|ভেতরের লেখা ও ছবি|HTML holds the content.
    design|ডিজাইন|সাজ|I like this design.
    piece|পিস|টুকরো|Send it in small pieces.
    usually|ইউজুয়ালি|সাধারণত|I usually study at night.`),
  '2026-12-31': W(`
    folder|ফোল্ডার|ফাইল রাখার জায়গা|The image is in this folder.
    resource|রিসোর্স|দরকারি ফাইল|Images are resources.
    size|সাইজ|মাপ|The size is small.
    wide|ওয়াইড|চওড়া|The box is too wide.
    height|হাইট|উচ্চতা|Change the height.
    hundred|হান্ড্রেড|একশ|It is one hundred wide.
    below|বিলো|নিচে|The list is below the image.
    scroll|স্ক্রল|পাতা উপর-নিচ করা|Scroll down to see more.
    come from|কাম ফ্রম|কোথাও থেকে আসা|The image comes from the web.
    large|লার্জ|বড়|This is a large picture.`),
  '2027-01-01': W(`
    under the hood|আন্ডার দ্য হুড|ভেতরে ভেতরে|How does it work under the hood?
    default|ডিফল্ট|আগে থেকে ঠিক করা|This is the default color.
    readable|রিডেবল|সহজে পড়া যায়|Make the text readable.
    layout|লেআউট|সাজানোর ধরন|The layout is simple.
    rule|রুল|নিয়ম|Write one CSS rule.
    selector|সিলেক্টর|কাকে সাজাবে তা বাছাই|The selector is h1.
    declaration block|ডিক্লারেশন ব্লক|{ } এর ভেতরের অংশ|The declaration block has two lines.
    property|প্রপার্টি|যে জিনিসটা বদলাবে|Color is a property.
    value|ভ্যালু|মান|Red is the value.
    stylesheet|স্টাইলশিট|CSS-এর ফাইল|Link the stylesheet.`),
  '2027-01-02': W(`
    download|ডাউনলোড|নামানো|Download the file.
    wait|ওয়েট|অপেক্ষা করা|Wait a few minutes.
    until|আনটিল|যতক্ষণ না|Wait until it finishes.
    finish|ফিনিশ|শেষ হওয়া|The download finished.
    choose|চুজ|বাছাই করা|Choose your phone.
    run|রান|চালানো|Run the app now.
    turn on|টার্ন অন|চালু করা|Turn on the internet.
    right-click|রাইট-ক্লিক|মাউসের ডান বোতাম চাপা|Right-click the file.
    follow|ফলো|মেনে চলা|Follow these steps.
    before|বিফোর|আগে|Save it before you close.`),
  '2027-01-03': W(`
    wrong|রং|ভুল|The file name is wrong.
    appear|অ্যাপিয়ার|দেখা যাওয়া|The image does not appear.
    see|সি|দেখা|Do you see the error?
    say|সে|বলা|It says "not found".
    not yet|নট ইয়েট|এখনো না|Not yet. Let me check.
    restart|রিস্টার্ট|আবার চালু করা|Restart the app.
    close|ক্লোজ|বন্ধ হওয়া|The app closes by itself.
    suddenly|সাডেনলি|হঠাৎ|It stopped suddenly.
    try|ট্রাই|চেষ্টা করা|Try another file.
    thank you for|থ্যাঙ্ক ইউ ফর|…এর জন্য ধন্যবাদ|Thank you for your help.`),
  '2027-01-04': W(`
    console|কনসোল|বার্তা দেখার জায়গা|Open the console.
    warning|ওয়ার্নিং|সতর্কতা|This is only a warning.
    path|পাথ|ফাইলের পথ|The path is wrong.
    found|ফাউন্ড|পাওয়া গেছে|The page was not found.
    load|লোড|খোলা, নেমে আসা|The page does not load.
    defined|ডিফাইন্ড|বানানো হয়েছে এমন|The name is not defined.
    unexpected|আনএক্সপেক্টেড|যা আশা করা হয়নি|There is an unexpected token.
    unknown|আননোন|অজানা|It is an unknown property.
    because|বিকজ|কারণ|It failed because the name is wrong.
    empty|এম্পটি|খালি|The box is empty.`),
  '2027-01-05': W(`
    spacing|স্পেসিং|মাঝের ফাঁকা|The spacing is equal.
    direction|ডিরেকশন|দিক|Change the direction.
    mix up|মিক্স আপ|গুলিয়ে ফেলা|I mix up rows and columns.
    draw|ড্র|আঁকা|Draw the boxes first.
    paper|পেপার|কাগজ|Write it on paper.
    happy with|হ্যাপি উইথ|… নিয়ে খুশি|I am happy with my work.
    beautiful|বিউটিফুল|সুন্দর|The card is beautiful.
    better|বেটার|আরও ভালো|This design is better.
    most|মোস্ট|সবচেয়ে বেশি|This is the most useful part.
    counter|কাউন্টার|গোনার ঘর|The counter starts at zero.`),
  '2027-01-06': W(`
    press|প্রেস|চাপ দেওয়া|Press the blue button.
    happen|হ্যাপেন|ঘটা|Nothing happened.
    again and again|অ্যাগেইন অ্যান্ড অ্যাগেইন|বারবার|He tried again and again.
    check|চেক|যাচাই করা|Check the code first.
    problem|প্রবলেম|সমস্যা|I found the problem.
    action|অ্যাকশন|কাজ|The button has no action.
    forgot|ফরগট|ভুলে গিয়েছিল|She forgot the last line.
    smile|স্মাইল|হাসা|Her brother smiled.
    test|টেস্ট|পরীক্ষা করা|Test your app first.
    show|শো|দেখানো|Show it to a friend.`),
  '2027-01-07': W(`
    weight|ওয়েইট|ভাগের পরিমাণ|Each button has a weight.
    each|ইচ|প্রতিটি|Each card has a title.
    space|স্পেস|জায়গা|There is no space here.
    equally|ইকুয়ালি|সমানভাবে|Share the space equally.
    share|শেয়ার|ভাগ করে নেওয়া|We share one computer.
    copy|কপি|নকল করা|Copy this text.
    mark|মার্ক|চিহ্ন দেওয়া|Mark it as read.
    click|ক্লিক|মাউসে চাপা|Click the first button.
    between|বিটুইন|দুটোর মাঝখানে|Add space between them.
    width|উইডথ|চওড়ার মাপ|The width is equal.`),
  '2027-01-08': W(`
    keyword|কিওয়ার্ড|ভাষার নিজের শব্দ|fun is a keyword.
    parameter|প্যারামিটার|ফাংশনে দেওয়া মান|This function has one parameter.
    separated by commas|সেপারেটেড বাই কমাস|কমা দিয়ে আলাদা করা|The names are separated by commas.
    return type|রিটার্ন টাইপ|ফেরত দেওয়া মানের ধরন|The return type is Int.
    omitted|অমিটেড|বাদ দেওয়া|The return type can be omitted.
    concise|কনসাইস|ছোট ও গোছানো|This code is concise.
    named arguments|নেমড আর্গুমেন্টস|নাম লিখে দেওয়া মান|Named arguments are easy to read.
    default values|ডিফল্ট ভ্যালুজ|না দিলে যে মান ধরা হয়|Parameters can have default values.
    lowercase|লোয়ারকেস|ছোট হাতের অক্ষর|Use lowercase letters.
    skip|স্কিপ|বাদ দিয়ে যাওয়া|Skip this part today.`),
  '2027-01-09': W(`
    bug|বাগ|প্রোগ্রামের ভুল|I found a bug.
    report|রিপোর্ট|প্রতিবেদন|Write a short report.
    title|টাইটেল|শিরোনাম|Write a clear title.
    actual|অ্যাকচুয়াল|আসলে যা হলো|The actual result is different.
    different|ডিফরেন্ট|আলাদা|The color is different.
    keep|কিপ|চলতে থাকা|It keeps going up.
    stay|স্টে|একই থাকা|The number stays at ten.
    stop|স্টপ|থামা|The counter stops.
    times|টাইমস|… বার|Tap it ten times.
    nothing|নাথিং|কিছুই না|Nothing changes.`),
  '2027-01-10': W(`
    need|নিড|দরকার হওয়া|I need a website.
    shop|শপ|দোকান|My shop is near here.
    product|প্রোডাক্ট|পণ্য|We sell good products.
    form|ফর্ম|ফরম|Fill in the form.
    enough|এনাফ|যথেষ্ট|One page is enough.
    week|উইক|সপ্তাহ|I need two weeks.
    send|সেন্ড|পাঠানো|I will send it today.
    price|প্রাইস|দাম|What is the price?
    cost|কস্ট|খরচ হওয়া|How much does it cost?
    deadline|ডেডলাইন|শেষ সময়|The deadline is Sunday.`),
  '2027-01-11': W(`
    accepted answer|অ্যাকসেপ্টেড আনসার|গৃহীত উত্তর|Read the accepted answer.
    vote|ভোট|সমর্থন|This answer has many votes.
    comment|কমেন্ট|মন্তব্য|Read the comments too.
    duplicate|ডুপ্লিকেট|একই জিনিস আবার|This question is a duplicate.
    workaround|ওয়ার্কঅ্যারাউন্ড|সাময়িক সমাধান|This is only a workaround.
    deprecated|ডেপ্রিকেটেড|পুরনো, আর ব্যবহার না করাই ভালো|This function is deprecated.
    solution|সলিউশন|সমাধান|I found a solution.
    useful|ইউজফুল|কাজের|This page is useful.
    related|রিলেটেড|সম্পর্কিত|See the related questions.
    recent|রিসেন্ট|সাম্প্রতিক|Choose a recent answer.`),
  '2027-01-12': W(`
    state|স্টেট|যে মান অ্যাপ মনে রাখে|The state changes.
    position|পজিশন|অবস্থান|Change the position.
    responsive|রেসপনসিভ|সব পর্দায় মানানসই|My page is responsive.
    at a time|অ্যাট আ টাইম|একবারে|Change one thing at a time.
    real|রিয়েল|আসল|This is a real app.
    look like|লুক লাইক|দেখতে … এর মতো|It looks like a card.
    clean|ক্লিন|পরিষ্কার করা|Clean your code.
    friend|ফ্রেন্ড|বন্ধু|My friend likes it.
    already|অলরেডি|এরই মধ্যে|I have already finished.
    just|জাস্ট|এইমাত্র|I have just started.`),
  '2027-01-13': W(`
    remember|রিমেম্বার|মনে রাখা|I cannot remember everything.
    official|অফিশিয়াল|মূল, আনুষ্ঠানিক|Read the official page.
    documentation|ডকুমেন্টেশন|নির্দেশনা-পত্র|The documentation is free.
    section|সেকশন|অংশ|Find the right section.
    result|রেজাল্ট|ফল|Watch the result.
    exact|এক্স্যাক্ট|হুবহু|Copy the exact message.
    habit|হ্যাবিট|অভ্যাস|Reading is a good habit.
    everything|এভরিথিং|সবকিছু|You do not need everything.
    still|স্টিল|এখনো|I still have a question.
    saves time|সেভস টাইম|সময় বাঁচায়|This shortcut saves time.`),
  '2027-01-14': W(`
    present|প্রেজেন্ট|সবার সামনে দেখানো|I will present my app.
    people|পিপল|মানুষজন|Many people use it.
    main|মেইন|প্রধান|This is the main screen.
    text|টেক্সট|লেখা|The text is too small.
    number|নাম্বার|সংখ্যা|The number is correct.
    go up|গো আপ|বাড়া|The number goes up.
    reach|রিচ|পৌঁছানো|It reaches thirty-three.
    start again|স্টার্ট অ্যাগেইন|আবার শুরু হওয়া|The counter starts again.
    next|নেক্সট|পরের|Go to the next word.
    side|সাইড|পাশ|Look at the other side.`),
  '2027-01-15': W(`
    approach|অ্যাপ্রোচ|কাজের ধরন|This is a good approach.
    screen sizes|স্ক্রিন সাইজেস|পর্দার মাপ|Phones have many screen sizes.
    flexible|ফ্লেক্সিবল|নমনীয়|The layout is flexible.
    viewport|ভিউপোর্ট|পর্দার দৃশ্যমান অংশ|The text fits the viewport.
    narrow|ন্যারো|সরু|The screen is narrow.
    squashed|স্কোয়াশড|চেপে যাওয়া|The columns look squashed.
    media query|মিডিয়া কোয়েরি|পর্দার মাপ দেখে চলা CSS|Add one media query.
    breakpoints|ব্রেকপয়েন্টস|যে মাপে সাজ বদলায়|Use two breakpoints.
    mobile first|মোবাইল ফার্স্ট|আগে ফোনের জন্য সাজানো|We design mobile first.
    single-column|সিঙ্গেল-কলাম|এক কলামের|It is a single-column page.`),
  '2027-01-16': W(`
    feature|ফিচার|বৈশিষ্ট্য|This app has three features.
    publish|পাবলিশ|প্রকাশ করা|I published my page.
    reusable|রিইউজেবল|বারবার ব্যবহার করা যায়|Make reusable buttons.
    learn|লার্ন|শেখা|I learned a new word.
    improve|ইমপ্রুভ|আরও ভালো করা|I want to improve my app.
    save|সেভ|জমা রাখা|Save your work.
    offline|অফলাইন|ইন্টারনেট ছাড়া|It works offline.
    support|সাপোর্ট|চালানোর ব্যবস্থা থাকা|It supports two languages.
    language|ল্যাঙ্গুয়েজ|ভাষা|Bangla is my language.
    version|ভার্সন|সংস্করণ|This is the first version.`),
  '2027-01-17': W(`
    demo|ডেমো|কাজ করে দেখানো|Let me show you a demo.
    ready|রেডি|তৈরি|The app is ready.
    left|লেফট|বাম|Look at the left side.
    right|রাইট|ডান|The menu is on the right.
    quickly|কুইকলি|দ্রুত|It opens quickly.
    search box|সার্চ বক্স|খোঁজার ঘর|Add a search box.
    maybe|মেবি|হয়তো|Maybe next week.
    later|লেটার|পরে|I will do it later.
    feedback|ফিডব্যাক|মতামত|Thank you for your feedback.
    good luck|গুড লাক|শুভকামনা|Good luck with your work!`),
  '2027-01-18': W(`
    try to|ট্রাই টু|করার চেষ্টা করা|I am trying to fix it.
    same|সেম|একই|They have the same width.
    equal|ইকুয়াল|সমান|The buttons are equal.
    instead|ইনস্টেড|তার বদলে|Use a row instead.
    crash|ক্র্যাশ|হঠাৎ বন্ধ হয়ে যাওয়া|The app crashes.
    detail|ডিটেইল|খুঁটিনাটি|Give more details.
    attempt|অ্যাটেম্পট|চেষ্টা|This is my second attempt.
    solve|সলভ|সমাধান করা|I solved the problem.
    polite|পোলাইট|ভদ্র|Be polite when you ask.
    answer|আনসার|উত্তর|I am waiting for an answer.`),
  '2027-01-19': W(`
    ago|অ্যাগো|… আগে|I started a month ago.
    goal|গোল|লক্ষ্য|My goal is clear.
    tired|টায়ার্ড|ক্লান্ত|I was tired last night.
    even when|ইভেন হোয়েন|এমনকি যখন|I study even when I am tired.
    progress|প্রগ্রেস|অগ্রগতি|I can see my progress.
    proud|প্রাউড|গর্বিত|I am proud of my work.
    confident|কনফিডেন্ট|আত্মবিশ্বাসী|Now I am more confident.
    continue|কন্টিনিউ|চালিয়ে যাওয়া|I will continue next month.
    teach|টিচ|শেখানো|Teach someone else.
    review|রিভিউ|ঝালাই করা|Review your notes.`),
};
