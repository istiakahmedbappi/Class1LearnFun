# Ayatastic! with Baghu (Class 1)

Learn · Laugh · Level Up! Bangla + English learning games for Class 1. Works offline. Developed by Istiak Ahmed Bappi.

(Formerly "Learn with Fun".)

**Developed by Istiak Ahmed Bappi** · istiakbappi@gmail.com

## কীভাবে চালাবেন / How to open
- **কম্পিউটারে:** `index.html` ফাইলে ডাবল-ক্লিক করুন (Chrome/Edge)। ইন্টারনেট লাগে না।
- **ফোনে:** পুরো ফোল্ডারটি ফোনে কপি করে `index.html` Chrome দিয়ে খুলুন। অথবা ফোল্ডারটি GitHub Pages / Netlify-তে ফ্রি আপলোড করুন, তারপর ফোনে লিংক খুলে "Add to Home screen" দিন। একবার খোলার পর অ্যাপের মতো অফলাইনে চলবে।
- Whole app is one file (`index.html`, ~60 KB). No internet, no ads, no login.

## ১৪টি খেলা / 14 games (from the Class 1 book pages)
| Section | Game | Book topic it practises |
|---|---|---|
| Numbers & Maths | গুনে দেখি (Count, tap each object) | Counting numbers |
| | যোগ-বিয়োগ (story sums with pictures) | Addition, subtraction, word problems |
| | বড়-ছোট (> < =, crocodile hint) | Mathematical symbols |
| | জোড়-বিজোড় বেলুন (pop balloons) | Even and odd numbers |
| | গুণের ফুল (Times flower) | Multiplication flowers, tables 2–20 |
| | ভাগের মজা (watermelon/orange fractions) | Fractions |
| | রোমান সংখ্যা | Roman numbers |
| Time, Money & World | ঘড়ি দেখি (o'clock, half past, quarter) | Time |
| | টাকার দোকান (pay with coins and notes) | Bangladeshi currency |
| | দিন ও মাস (days, months, Bangla months) | Days of the week, months of the year |
| | দিক চিনি (map with Baghu the tiger) | Directions |
| Shapes & Letters | আকার চিনি | Geometrical shapes |
| | বর্ণমালা খেলা | Bangla letters |
| | ABC খেলা | English letters |

## Design choices (why it works for Bangladeshi children)
- **Bangla + English together** on every question: fits both Bangla-medium and English-version pupils, and the book itself is English while home language is Bangla.
- **🔊 Read aloud** (phone's own voice), so non-readers can play. Bangla voice is used if the phone has it, otherwise English.
- **Local life**: taka coins and notes, mango, hilsa, rickshaw, paddy field, Pohela Boishakh, Royal Bengal tiger mascot "বাঘু".
- **Adaptive levels**: 8 questions per round; 7+ right on first try unlocks the next level, 3 or fewer makes it easier.
- **No punishment**: a wrong tap just shakes and says "try again"; stars for every finished round; 20 Bangladesh stickers to collect.
- **Low-end phones**: no images to download, no libraries, emoji + small SVG drawings, sound made in code, progress saved on the phone.
- Ideas taken from Khan Academy Kids (no ads, read-aloud, adaptive), SplashLearn (short game rounds), mKiddo / Bangla alphabet apps (Bangla letters with pictures).

## Files
- `index.html` the app · `manifest.json` + `sw.js` make it installable/offline when hosted · `images/` app icon and Baghu mascot.

## v3 additions
- **Player names:** each child saves stars and levels under their own name (👤 button on top).
- **5 levels in every game** (Easy to Champion): place value with tens, carrying and borrowing, missing numbers, change money, elapsed time, 5-minute clock, 3D shapes, sides and corners, Roman to 1000, listening letters, reading words.
- **Easy / Medium / Hard** in all World, Bangladesh and Measuring quizzes (Hard = 6 choices, 10 questions, all countries).
- **World Explorer, My Bangladesh, Measuring Lab** pages (world map, money of the world, continents, oceans, liberation war, national days, places, famous people, ruler, balance, measuring jug).
- **Clearer voice:** picks the best Bangla voice, reads slower, says symbols and units in full (× = গুণ, সেমি = সেন্টিমিটার), skips emoji.
- **Bangla font bundled** (Hind Siliguri, SIL Open Font License) so text looks the same on every phone.

## Credits
- Map data: Natural Earth via world-atlas; country facts: world-countries (mledoze); flags: country-flag-icons (MIT).
- Photos: Wikimedia Commons, each under its own free licence (see images/photos/CREDITS.md).

## Android app

Every push to `main` builds an Android app with GitHub Actions (Capacitor). Get `Ayatastic.apk` from the **Releases** page, copy it to an Android phone and open it to install (allow "install unknown apps" once).
