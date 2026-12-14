# দৈনিক শেখার রুটিন

নামাজের সময় ধরে প্রতিদিন ৬ ঘণ্টার শেখার রুটিন: Kotlin, Full-Stack ও English। প্রতিটি কাজে চাপ দিলে ধাপে ধাপে কী করতে হবে দেখা যায়।

**খুলুন:** https://ibnhosain.github.io/daily-learning-routine/

- অগ্রগতি আর কোথায় থেমেছিলেন, সেটা যে ডিভাইসে পড়েন সেখানেই জমা থাকে।
- সব কিছু একটাই ফাইলে: `index.html`

## নতুন মাস যোগ করা

লেখা থাকে `plan/english.mjs`, `plan/kotlin.mjs` আর `plan/fullstack.mjs`-এ, সাজ `plan/template.html`-এ। শেষ তারিখ বদলান `plan/build.mjs`-এর `END`-এ, তারপর:

```
cd plan
node build.mjs ../index.html
```
