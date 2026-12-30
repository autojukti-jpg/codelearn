// CodeLearn — Rust কোর্স (১০ পাঠ) · নিজের ভাষায় লেখা বাংলা কনটেন্ট
window.CL_RUST = [
{
id:"intro", title:"Rust কী?", level:"বেসিক", mins:12,
goals:["Rust কী আর কেন এটা এত নিরাপদ ও দ্রুত, তা বলতে পারবে","fn main() আর println! দিয়ে প্রথম প্রোগ্রাম চালাতে পারবে","মন্তব্য (//) আর সেমিকোলন (;) কেন লাগে, তা বুঝবে"],
story:["ধরো তুমি একটা সাইকেল বানাচ্ছো। এক ধরনের সাইকেল খুব হালকা আর দ্রুত, কিন্তু ব্রেক দুর্বল — জোরে চালালেই বিপদ। আরেকটা খুব নিরাপদ, কিন্তু ভারী আর ধীর। তুমি চাও দুটোই: দ্রুতও হবে, নিরাপদও হবে। প্রোগ্রামিংয়ের জগতে Rust ঠিক এই চাওয়াটা পূরণ করতে এসেছে।","Rust দিয়ে বানানো হয় ব্রাউজারের ভিতরের অংশ, অপারেটিং সিস্টেমের টুকরো, গেম, আর এমন সব প্রোগ্রাম যেখানে গতি আর নিরাপত্তা দুটোই লাগে। এর সবচেয়ে বড় গুণ: অনেক ভুল প্রোগ্রাম চালানোর আগেই ধরে ফেলে — যেন পরীক্ষার আগেই শিক্ষক খাতা দেখে ভুল ধরিয়ে দিলেন।"],
what:["প্রোগ্রাম মানে কম্পিউটারকে দেওয়া ধাপে ধাপে নির্দেশ। Rust-এ প্রতিটা প্রোগ্রাম শুরু হয় fn main() থেকে। fn মানে function (কাজের ব্লক), আর main হলো প্রধান দরজা — প্রোগ্রাম চালু হলে কম্পিউটার প্রথমে এই দরজা দিয়েই ঢোকে।","দরজার ভিতরে কাজগুলো থাকে { } বন্ধনীর মধ্যে। পর্দায় কিছু দেখাতে ব্যবহার হয় println! — শেষের ! চিহ্নটা দেখে বোঝা যায় এটা একটা macro, মানে তৈরি-করা বিশেষ নির্দেশ। এখন শুধু মনে রাখো: লেখা দেখাতে println!(\"...\") লিখতে হয়।","প্রতিটা নির্দেশের শেষে সেমিকোলন (;) দিতে হয়। এটা অনেকটা বাক্যের শেষে দাঁড়ি দেওয়ার মতো — কম্পিউটার বোঝে, এই নির্দেশটা শেষ। সেমিকোলন ভুলে গেলে Rust রাগ করে ভুল দেখাবে, তবে ভয় পেয়ো না, সে বলে দেবে কোথায় ভুল।","// দিয়ে শুরু লাইনকে বলে মন্তব্য (comment)। এটা মানুষের জন্য নোট, কম্পিউটার পড়ে না। আর কোড চলে উপর থেকে নিচে, এক লাইন করে।","Rust কোড প্রথমে compile হয় — মানে পুরো কোডটা আগে যাচাই করে মেশিনের ভাষায় বদলে নেওয়া হয়, তারপর চলে। তাই ভুল থাকলে প্রোগ্রাম চলার আগেই ধরা পড়ে। এটাই Rust-এর নিরাপত্তার একটা বড় কারণ।"],
ex:`fn main() {
    println!("Hello, Rust!");
    println!("I am learning Rust");
    // this is a comment, Rust ignores it
}`,
line:["fn main() { — প্রোগ্রামের প্রধান দরজা। প্রতিটা Rust প্রোগ্রাম এখান থেকে শুরু হয়।","println!(\"Hello, Rust!\"); — উদ্ধৃতির ভিতরের লেখাটা পর্দায় দেখায় আর নতুন লাইনে যায়। শেষে সেমিকোলন খেয়াল করো।","দ্বিতীয় println! আরেকটা লেখা দেখায়। কোড উপর থেকে নিচে চলে বলে Hello আগে আসে।","// দিয়ে শুরু লাইনটা মন্তব্য — আউটপুটে আসবে না।","শেষের } দিয়ে main-এর দরজা বন্ধ হলো। খোলা { থাকলে বন্ধ } থাকতেই হবে।"],
ex2:`fn main() {
    println!("=== My Card ===");
    println!("Name: Rafi");
    println!("City: Dhaka");
    println!("=== End ===");
}`,
ex2note:"একই println! বারবার ব্যবহার করে একটা কার্ডের মতো সাজানো আউটপুট বানানো হলো। বাস্তবে প্রোগ্রামের ফলাফল এভাবেই সাজিয়ে দেখানো হয়।",
try2:["নিজের নাম দিয়ে আরেকটা println! লাইন যোগ করো।","একটা লাইনের শেষের সেমিকোলন মুছে রান করে দেখো, Rust কী ভুল দেখায়।","// দিয়ে নিজের একটা মন্তব্য লিখে দেখো আউটপুটে আসে কিনা।"],
mistakes:[
{bad:`println!("Hello")`,good:`fn main() {
    println!("Hello");
}`,note:"println! একা বাইরে রাখা যায় না — সব কাজ fn main()-এর ভিতরে থাকতে হয়।"},
{bad:`fn main() {
    println!("Hello")
}`,good:`fn main() {
    println!("Hello");
}`,note:"নির্দেশের শেষে সেমিকোলন (;) ভুলে গেলে ভুল দেখাবে।"},
{bad:`fn main() {
    println!(Hello);
}`,good:`fn main() {
    println!("Hello");
}`,note:"লেখা দেখাতে উদ্ধৃতি চিহ্ন লাগবেই, নাহলে Rust ভাববে Hello নামের কিছু খুঁজতে হবে।"}],
remember:"main হলো দরজা, println! হলো মুখ, সেমিকোলন হলো দাঁড়ি।",
task:"তিনটা println! দিয়ে নিজের পরিচয় ছাপাও: নাম, শহর, আর প্রিয় বিষয়। প্রতিটা লাইনে আলাদা println! ব্যবহার করো।",
start:`fn main() {
    println!("Name: ");
    // add two more println! lines here
}`,
check:"println!\\s*\\([\\s\\S]*println!\\s*\\([\\s\\S]*println!",
hint:"প্রতিটা লাইন এমন হবে: println!(\"City: Dhaka\"); — মোট তিনটা println! লাগবে।",
quiz:[
{q:"Rust প্রোগ্রাম কোন জায়গা থেকে শুরু হয়?",opts:["fn main() থেকে","প্রথম println! থেকে","ফাইলের শেষ থেকে"],ans:0},
{q:"পর্দায় লেখা দেখাতে কোনটা ব্যবহার হয়?",opts:["print","println!","show!"],ans:1},
{q:"// দিয়ে শুরু লাইন কী?",opts:["ভুল কোড","মন্তব্য — কম্পিউটার পড়ে না","নতুন ফাংশন"],ans:1}],
summary:"Rust দ্রুত ও নিরাপদ ভাষা। প্রোগ্রাম শুরু fn main() থেকে, লেখা দেখাতে println!, প্রতিটা নির্দেশের শেষে সেমিকোলন, আর // হলো মন্তব্য।"
},
{
id:"variables", title:"ভেরিয়েবল ও mut", level:"বেসিক", mins:14,
goals:["let দিয়ে ভেরিয়েবল বানিয়ে মান রাখতে পারবে","কেন Rust-এ ভেরিয়েবল প্রথমে বদলানো যায় না, তা বুঝবে","mut দিয়ে বদলানো যায় এমন ভেরিয়েবল বানাতে পারবে"],
story:["ধরো তোমার কাছে দুই ধরনের বাক্স আছে। একটা বাক্সে তালা লাগানো — একবার জিনিস রাখলে আর বদলানো যায় না। আরেকটা বাক্স খোলা — যখন খুশি জিনিস বদলাতে পারো। Rust-এ ভেরিয়েবল প্রথমে তালা-লাগানো বাক্সের মতো: মান বসালে বদলানো যায় না। বদলাতে চাইলে আগেই বলে দিতে হয় mut — মানে ‘এটা বদলানো যাবে’।","কেন এই নিয়ম? কারণ ভুল করে মান বদলে ফেলাই অনেক বাগের কারণ। Rust বলে: বদলাতে চাইলে স্পষ্ট করে বলো, নাহলে আমি পাহারা দেবো।"],
what:["ভেরিয়েবল মানে নাম দেওয়া বাক্স, যার ভিতরে একটা মান থাকে। Rust-এ বাক্স বানাতে লিখতে হয় let নাম = মান; যেমন let age = 15; — age নামের বাক্সে ১৫ রাখা হলো।","println!-এ মান দেখাতে লেখার ভিতরে {} বসাতে হয়, আর কমা দিয়ে ভেরিয়েবলের নাম দিতে হয়: println!(\"Age: {}\", age); — {}-এর জায়গায় age-এর মান বসে যাবে। একাধিক {} থাকলে পরপর মানগুলো বসে।","সাধারণ let বাক্সের মান বদলানো যায় না। বদলাতে চাইলে let mut লিখতে হয়: let mut score = 10; তারপর score = 20; লিখলেই মান বদলে যাবে। খেয়াল করো, বদলানোর সময় let আবার লিখতে হয় না।","আরেকটা মজার জিনিস: একই নামে আবার let লিখলে নতুন বাক্স তৈরি হয়, পুরনোটা ঢাকা পড়ে — একে বলে shadowing। যেমন let x = 5; তারপর let x = x + 1; — এখন x হলো ৬।","ভেরিয়েবলের নাম ছোট হাতের অক্ষরে, শব্দের মাঝে _ দিয়ে লেখার চল: my_age, total_marks। নাম দেখেই যেন বোঝা যায় ভিতরে কী আছে।"],
ex:`fn main() {
    let name = "Rafi";
    let age = 15;
    println!("Name: {}", name);
    println!("Age: {}", age);
    println!("{} is {} years old", name, age);
}`,
line:["let name = \"Rafi\"; — name বাক্সে লেখা (string) রাখা হলো।","let age = 15; — age বাক্সে সংখ্যা রাখা হলো।","println!(\"Name: {}\", name); — {}-এর জায়গায় name-এর মান বসবে।","একইভাবে age-এর মান দেখানো হলো।","দুটো {} আর দুটো মান — প্রথম {}-এ name, দ্বিতীয়টায় age।"],
ex2:`fn main() {
    let mut score = 10;
    println!("Score: {}", score);
    score = score + 5;
    println!("Score now: {}", score);
    let score = score * 2;
    println!("Double: {}", score);
}`,
ex2note:"mut থাকায় score বদলানো গেছে। শেষে let দিয়ে আবার বানানোয় নতুন বাক্স তৈরি হলো (shadowing) — মান হলো আগেরটার দ্বিগুণ।",
try2:["score-এর শুরুর মান বদলে রান করে দেখো।","mut শব্দটা মুছে রান করো — Rust কী ভুল দেখায় পড়ো।","নিজের নাম আর বয়স দিয়ে নতুন দুটো ভেরিয়েবল বানাও।"],
mistakes:[
{bad:`fn main() {
    let score = 10;
    score = 20;
}`,good:`fn main() {
    let mut score = 10;
    score = 20;
    println!("{}", score);
}`,note:"mut ছাড়া মান বদলানো যায় না — Rust ভুল দেখাবে।"},
{bad:`fn main() {
    let age = 15;
    println!("Age: {age}");
}`,good:`fn main() {
    let age = 15;
    println!("Age: {}", age);
}`,note:"এই কোর্সে {} দিয়ে মান বসাবো আর কমা দিয়ে নাম দেবো — সহজ আর পরিষ্কার।"},
{bad:`fn main() {
    let mut score = 10;
    let score = 20;
    println!("{}", score);
}`,good:`fn main() {
    let mut score = 10;
    score = 20;
    println!("{}", score);
}`,note:"মান বদলাতে let আবার নয়; let আবার মানে নতুন বাক্স। বদলাতে শুধু নাম = নতুন মান।"}],
remember:"let = তালা-লাগানো বাক্স, let mut = খোলা বাক্স।",
task:"let mut দিয়ে money = 100 বানাও, তারপর money থেকে 30 কমিয়ে (money = money - 30) শেষ মানটা println! দিয়ে দেখাও।",
start:`fn main() {
    let mut money = 100;
    // subtract 30 from money
    println!("Money: {}", money);
}`,
check:"money\\s*=\\s*money\\s*-\\s*30",
hint:"মাঝের লাইনে লিখো: money = money - 30;",
quiz:[
{q:"সাধারণ let ভেরিয়েবলের মান কি বদলানো যায়?",opts:["হ্যাঁ, সবসময়","না, mut লাগবে","শুধু সংখ্যা হলে যায়"],ans:1},
{q:"println!-এ মান বসাতে লেখার ভিতরে কী দিতে হয়?",opts:["[]","{}","()"],ans:1},
{q:"let mut score = 10; এরপর মান বদলাতে কী লিখবে?",opts:["let score = 20;","score = 20;","mut score = 20;"],ans:1}],
summary:"let দিয়ে বাক্স বানানো হয়, মান দেখাতে {}। বদলাতে চাইলে let mut। একই নামে আবার let মানে নতুন বাক্স (shadowing)।"
},
{
id:"types", title:"ডেটার ধরন", level:"বেসিক", mins:15,
goals:["সংখ্যা, দশমিক, সত্য/মিথ্যা আর লেখা — এই ধরনগুলো চিনবে","যোগ-বিয়োগ-গুণ-ভাগ Rust-এ করতে পারবে","একই ধরনের মানের সাথেই হিসাব হয়, এই নিয়ম বুঝবে"],
story:["ধরো রান্নাঘরে আলাদা আলাদা পাত্র: চালের পাত্রে চাল, তেলের বোতলে তেল, পানির জগে পানি। তেলের বোতলে চাল ঢালতে গেলেই ঝামেলা। Rust-ও তেমনি: প্রতিটা মানের একটা ধরন (type) আছে, আর ভুল ধরন মেশাতে গেলেই সে আগেই থামিয়ে দেয়।","এই কড়াকড়ি প্রথমে বিরক্তিকর লাগতে পারে, কিন্তু এটাই পরে বড় ভুল থেকে বাঁচায়।"],
what:["Rust-এর মূল ধরনগুলো: পূর্ণ সংখ্যা i32 (যেমন 15, -3), দশমিক সংখ্যা f64 (যেমন 3.5), সত্য/মিথ্যা bool (true অথবা false), একটা অক্ষর char ('A'), আর লেখা &str (\"Dhaka\")। বেশিরভাগ সময় Rust নিজেই ধরন বুঝে নেয়, তোমাকে লিখতে হয় না।","হিসাবের চিহ্ন: যোগ +, বিয়োগ -, গুণ *, ভাগ /, ভাগশেষ %। খেয়াল রাখো: পূর্ণ সংখ্যার ভাগে দশমিক অংশ বাদ যায় — 7 / 2 মানে 3, 3.5 নয়। ভাগশেষ 7 % 2 মানে 1।","গুরুত্বপূর্ণ নিয়ম: হিসাব শুধু একই ধরনের মধ্যে হয়। i32-এর সাথে f64 যোগ করা যায় না। দশমিক চাইলে দুটোই দশমিক লিখতে হবে: 7.0 / 2.0 মানে 3.5।","bool দিয়ে হ্যাঁ/না জাতীয় তথ্য রাখা হয়: let is_student = true;। পরের পাঠে শর্তের কাজে এটা খুব লাগবে।","চাইলে ধরন নিজে লিখেও দেওয়া যায়: let age: i32 = 15; — নামের পর কোলন দিয়ে ধরন। এখন না লিখলেও চলবে, Rust বুঝে নেবে।"],
ex:`fn main() {
    let a = 20;
    let b = 6;
    println!("a + b = {}", a + b);
    println!("a - b = {}", a - b);
    println!("a * b = {}", a * b);
    println!("a / b = {}", a / b);
    println!("a % b = {}", a % b);
}`,
line:["a আর b দুটোই পূর্ণ সংখ্যা (i32) — Rust নিজে বুঝে নিয়েছে।","যোগ: 20 + 6 = 26।","বিয়োগ: 20 - 6 = 14।","গুণ: 20 * 6 = 120।","ভাগ: 20 / 6 = 3 — পূর্ণ সংখ্যার ভাগে দশমিক বাদ।","ভাগশেষ: 20 % 6 = 2 — ৬ দিয়ে ভাগ করলে ২ বাকি থাকে।"],
ex2:`fn main() {
    let price = 250.0;
    let discount = 50.0;
    let final_price = price - discount;
    let is_cheap = final_price < 300.0;
    println!("Final price: {}", final_price);
    println!("Is it cheap? {}", is_cheap);
}`,
ex2note:"দাম দশমিক (f64) বলে 250.0 লেখা হয়েছে। তুলনা < দিলে উত্তর আসে bool — true বা false।",
try2:["a আর b-এর মান বদলে ভাগ আর ভাগশেষের ফল মিলিয়ে দেখো।","7.0 / 2.0 ছাপিয়ে দেখো দশমিক আসে কিনা।","let x = 5 + 2.5; লিখে রান করো — ধরন না মেলার ভুলটা পড়ো।"],
mistakes:[
{bad:`fn main() {
    let x = 5 + 2.5;
    println!("{}", x);
}`,good:`fn main() {
    let x = 5.0 + 2.5;
    println!("{}", x);
}`,note:"পূর্ণ সংখ্যার সাথে দশমিক যোগ হয় না — দুটোই এক ধরনের হতে হবে।"},
{bad:`fn main() {
    println!("{}", 7 / 2);
}`,good:`fn main() {
    println!("{}", 7.0 / 2.0);
}`,note:"7 / 2 মানে 3, দশমিক চাইলে 7.0 / 2.0 লিখতে হবে।"},
{bad:`fn main() {
    let ok = True;
    println!("{}", ok);
}`,good:`fn main() {
    let ok = true;
    println!("{}", ok);
}`,note:"Rust-এ true/false সব ছোট হাতের অক্ষরে লিখতে হয়।"}],
remember:"একই ধরনেই হিসাব; পূর্ণ ভাগে দশমিক বাদ, দশমিক চাইলে .0 দাও।",
task:"দুটো বিষয়ের নম্বর নাও: math = 80, english = 70। মোট (total) আর গড় (average, দশমিকে) ছাপাও। গড়ের জন্য দশমিক সংখ্যা ব্যবহার করো।",
start:`fn main() {
    let math = 80.0;
    let english = 70.0;
    // make total and average
    println!("Total: {}", math + english);
}`,
check:"let\\s+average\\s*=",
hint:"let total = math + english; তারপর let average = total / 2.0; শেষে দুটোই println! করো।",
quiz:[
{q:"7 / 2-এর ফল Rust-এ কত?",opts:["3.5","3","4"],ans:1},
{q:"true/false কোন ধরনের মান?",opts:["i32","f64","bool"],ans:2},
{q:"কোনটা ঠিক?",opts:["5 + 2.5","5.0 + 2.5","\"5\" + 2"],ans:1}],
summary:"মূল ধরন: i32, f64, bool, char, &str। হিসাব একই ধরনে হয়, পূর্ণ ভাগে দশমিক বাদ যায়।"
},
{
id:"if", title:"শর্ত (if else)", level:"বেসিক", mins:14,
goals:["if / else দিয়ে সিদ্ধান্ত নেওয়া প্রোগ্রাম বানাতে পারবে","তুলনার চিহ্নগুলো (>=, ==, !=) ঠিকমতো ব্যবহার করবে","else if দিয়ে একাধিক শর্ত সাজাতে পারবে"],
story:["ধরো তুমি দোকানে গেছো। পকেটে ১০০ টাকা থাকলে খাতা কিনবে, না থাকলে শুধু কলম। প্রতিদিন আমরা এমন ‘যদি... তাহলে... নাহলে...’ সিদ্ধান্ত নিই। প্রোগ্রামকেও ঠিক এভাবেই সিদ্ধান্ত নিতে শেখানো হয় if দিয়ে।","পরীক্ষার নম্বর দেখে গ্রেড দেওয়া, বয়স দেখে টিকিটের দাম ঠিক করা — সবই এই শর্তের খেলা।"],
what:["গঠনটা এমন: if শর্ত { কাজ } else { অন্য কাজ }। শর্ত সত্য (true) হলে প্রথম ব্লক চলবে, মিথ্যা হলে else-এর ব্লক। খেয়াল করো: Rust-এ শর্তের চারপাশে বন্ধনী () লাগে না, কিন্তু { } লাগবেই।","তুলনার চিহ্ন: বড় >, ছোট <, বড় বা সমান >=, ছোট বা সমান <=, সমান কিনা ==, সমান নয় !=। সাবধান: সমান কিনা যাচাইয়ে দুটো = (==), একটা = মানে মান বসানো।","একাধিক শর্ত হলে else if জুড়ে দেওয়া যায়: প্রথমটা না হলে দ্বিতীয়টা দেখো, তাও না হলে শেষে else। উপর থেকে নিচে একটা একটা করে যাচাই হয়, যেটা প্রথম সত্য সেটাই চলে।","শর্তের উত্তর সবসময় bool হতে হবে — true বা false। সংখ্যা সরাসরি শর্তে বসানো যায় না, তুলনা করে bool বানাতে হয়।","মজার ব্যাপার: if দিয়ে মানও বানানো যায় — let result = if marks >= 33 { \"Pass\" } else { \"Fail\" }; — এখানে দুই ব্লকের শেষ লাইনে সেমিকোলন নেই, কারণ ওই মানটাই result-এ যাচ্ছে।"],
ex:`fn main() {
    let marks = 75;
    if marks >= 80 {
        println!("Grade: A+");
    } else if marks >= 70 {
        println!("Grade: A");
    } else if marks >= 33 {
        println!("Grade: Pass");
    } else {
        println!("Grade: Fail");
    }
}`,
line:["marks-এ ৭৫ রাখা হলো।","প্রথম শর্ত: 75 >= 80? মিথ্যা, তাই এই ব্লক চলবে না।","দ্বিতীয় শর্ত: 75 >= 70? সত্য! তাই Grade: A ছাপা হবে, বাকিগুলো আর দেখাই হবে না।","তৃতীয় শর্ত পাস কিনা যাচাইয়ের জন্য রাখা।","কোনোটাই সত্য না হলে else — মানে ফেল।"],
ex2:`fn main() {
    let age = 16;
    let ticket = if age < 18 { 50 } else { 100 };
    println!("Ticket price: {} taka", ticket);
    if age >= 18 {
        println!("You can vote");
    } else {
        println!("Wait {} more years to vote", 18 - age);
    }
}`,
ex2note:"if দিয়ে সরাসরি ticket-এর মান ঠিক করা হলো — বয়স ১৮-এর কম হলে ৫০, নাহলে ১০০।",
try2:["marks বদলে 85, 40, 20 দিয়ে তিনবার রান করে গ্রেড দেখো।","age = 20 করে টিকিটের দাম দেখো।","নিজে একটা শর্ত যোগ করো: marks >= 90 হলে \"Excellent\"।"],
mistakes:[
{bad:`fn main() {
    let marks = 75;
    if marks = 75 {
        println!("ok");
    }
}`,good:`fn main() {
    let marks = 75;
    if marks == 75 {
        println!("ok");
    }
}`,note:"সমান কিনা যাচাইয়ে ==, একটা = মানে মান বসানো — শর্তে চলবে না।"},
{bad:`fn main() {
    let marks = 75;
    if marks >= 33
        println!("Pass");
}`,good:`fn main() {
    let marks = 75;
    if marks >= 33 {
        println!("Pass");
    }
}`,note:"Rust-এ if-এর পর { } বাধ্যতামূলক, এক লাইন হলেও।"},
{bad:`fn main() {
    if 1 {
        println!("yes");
    }
}`,good:`fn main() {
    if 1 > 0 {
        println!("yes");
    }
}`,note:"শর্তে সংখ্যা নয়, true/false লাগে — তুলনা করে বানাতে হয়।"}],
remember:"if শর্ত { } else { } — শর্ত মানেই true/false, সমান যাচাইয়ে ==।",
task:"temperature = 32 নাও। 30-এর বেশি হলে \"Hot day\", নাহলে \"Normal day\" ছাপাও।",
start:`fn main() {
    let temperature = 32;
    // write if / else here
}`,
check:"if[\\s\\S]*temperature\\s*>\\s*30[\\s\\S]*else",
hint:"if temperature > 30 { println!(\"Hot day\"); } else { println!(\"Normal day\"); }",
quiz:[
{q:"সমান কিনা যাচাইয়ের চিহ্ন কোনটা?",opts:["=","==","!="],ans:1},
{q:"if-এর শর্তের উত্তর কী হতে হবে?",opts:["সংখ্যা","লেখা","true/false"],ans:2},
{q:"marks = 75 হলে কোন গ্রেড আসবে উপরের উদাহরণে?",opts:["A+","A","Pass"],ans:1}],
summary:"if / else if / else দিয়ে সিদ্ধান্ত। শর্ত bool, { } বাধ্যতামূলক, == দিয়ে সমান যাচাই।"
},
{
id:"loops", title:"লুপ", level:"বেসিক", mins:15,
goals:["for লুপ দিয়ে নির্দিষ্ট বার কাজ করাতে পারবে","while লুপ দিয়ে শর্ত পর্যন্ত চালাতে পারবে","loop আর break দিয়ে মাঝপথে থামাতে পারবে"],
story:["ধরো শিক্ষক বললেন, ‘একই লাইন খাতায় ১০ বার লেখো।’ তুমি কি ১০ বার আলাদা করে ভাববে? না, তুমি একই কাজ বারবার করবে গুনে গুনে। কম্পিউটারকে বারবার একই কাজ করানোর এই ব্যবস্থার নাম লুপ (loop)।","নামতা ছাপানো, ১ থেকে ১০০ যোগ করা, তালিকার প্রতিটা জিনিস দেখা — সব লুপের কাজ।"],
what:["Rust-এ তিন ধরনের লুপ: for, while, আর loop। সবচেয়ে বেশি ব্যবহার হয় for। গঠন: for i in 1..=5 { ... } — মানে i-এর মান ১,২,৩,৪,৫ হয়ে প্রতিবার ব্লকটা চলবে। 1..=5 মানে ১ থেকে ৫ পর্যন্ত দুটোইসহ; 1..5 লিখলে ৫ বাদ (১ থেকে ৪)।","while লুপ চলে যতক্ষণ শর্ত সত্য: while count < 3 { ... }। ভিতরে count বাড়াতে ভুলে গেলে লুপ কখনো থামবে না — একে বলে infinite loop, সাবধান!","loop হলো অনন্ত লুপ — নিজে থেকে থামে না, break দিয়ে থামাতে হয়। যেমন গুনতে গুনতে নির্দিষ্ট জায়গায় পৌঁছালে break।","লুপের ভিতরে যোগফল জমানো খুব সাধারণ কাজ: বাইরে let mut total = 0; রেখে প্রতিবার total = total + i; করলেই শেষে মোট যোগফল পাওয়া যায়।","কোন লুপ কখন? কতবার চলবে জানা থাকলে for, শর্তের উপর নির্ভর করলে while, আর মাঝপথে সিদ্ধান্ত নিয়ে থামাতে হলে loop + break।"],
ex:`fn main() {
    for i in 1..=5 {
        println!("Number: {}", i);
    }
    let mut total = 0;
    for i in 1..=10 {
        total = total + i;
    }
    println!("Sum 1 to 10 = {}", total);
}`,
line:["for i in 1..=5 — i একে একে ১ থেকে ৫ হবে।","প্রতিবার i-এর মান ছাপা হচ্ছে।","total বাক্সে যোগফল জমবে, তাই mut।","দ্বিতীয় লুপে i যাবে ১ থেকে ১০।","প্রতিবার total-এর সাথে i যোগ হচ্ছে।","শেষে মোট যোগফল ৫৫ ছাপা হবে।"],
ex2:`fn main() {
    let mut count = 3;
    while count > 0 {
        println!("{}...", count);
        count = count - 1;
    }
    println!("Go!");
    let mut n = 1;
    loop {
        if n > 4 {
            break;
        }
        println!("loop n = {}", n);
        n = n + 1;
    }
}`,
ex2note:"while দিয়ে উল্টো গোনা (৩,২,১), আর loop + break দিয়ে ৪ পর্যন্ত গিয়ে থামা — দুটোই এক প্রোগ্রামে।",
try2:["1..=5 বদলে 1..5 করে দেখো শেষ সংখ্যা আসে কিনা।","while-এ count কমানোর লাইন মুছলে কী হবে ভাবো — রান কোরো না, লুপ থামবে না!","৫-এর নামতা ছাপানোর লুপ বানাও: for i in 1..=10 { println!(\"5 x {} = {}\", i, 5 * i); }"],
mistakes:[
{bad:`fn main() {
    for i in 1..5 {
        println!("{}", i);
    }
}`,good:`fn main() {
    for i in 1..=5 {
        println!("{}", i);
    }
}`,note:"1..5 মানে ৫ বাদ; ৫ পর্যন্ত চাইলে 1..=5 লিখতে হবে।"},
{bad:`fn main() {
    let mut count = 0;
    while count < 3 {
        println!("{}", count);
    }
}`,good:`fn main() {
    let mut count = 0;
    while count < 3 {
        println!("{}", count);
        count = count + 1;
    }
}`,note:"count না বাড়ালে শর্ত কখনো মিথ্যা হবে না — লুপ চলতেই থাকবে।"},
{bad:`fn main() {
    loop {
        println!("hi");
    }
}`,good:`fn main() {
    let mut n = 0;
    loop {
        n = n + 1;
        if n >= 3 {
            break;
        }
        println!("hi");
    }
}`,note:"loop নিজে থামে না — break দেওয়ার ব্যবস্থা রাখতেই হবে।"}],
remember:"জানা বার = for, শর্ত পর্যন্ত = while, break দিয়ে থামা = loop।",
task:"for লুপ দিয়ে ২-এর নামতা ছাপাও: 2 x 1 = 2 থেকে 2 x 10 = 20 পর্যন্ত।",
start:`fn main() {
    for i in 1..=10 {
        // print 2 x i = result
    }
}`,
check:"println!\\s*\\([^)]*2\\s*\\*\\s*i",
hint:"println!(\"2 x {} = {}\", i, 2 * i);",
quiz:[
{q:"1..=5 লুপে i-এর শেষ মান কত?",opts:["4","5","6"],ans:1},
{q:"while লুপ কখন থামে?",opts:["১০ বার পর","শর্ত মিথ্যা হলে","নিজে নিজে"],ans:1},
{q:"loop থামাতে কোন শব্দ লাগে?",opts:["stop","end","break"],ans:2}],
summary:"for নির্দিষ্ট বার, while শর্ত পর্যন্ত, loop break দিয়ে থামে। 1..=5 মানে ৫সহ।"
},
{
id:"functions", title:"ফাংশন", level:"মাঝারি", mins:16,
goals:["নিজের ফাংশন বানিয়ে বারবার ব্যবহার করতে পারবে","প্যারামিটার দিয়ে ফাংশনে মান পাঠাতে পারবে","ফাংশন থেকে মান ফেরত (return) আনতে পারবে"],
story:["ধরো মা প্রতিদিন চা বানান। প্রতিবার তিনি নতুন করে ভাবেন না — একই ধাপ: পানি গরম, চা পাতা, দুধ, চিনি। এই তৈরি ধাপের সেটটাই হলো রেসিপি। প্রোগ্রামে এমন তৈরি ধাপের সেটকে বলে ফাংশন (function) — একবার বানালে বারবার ডাকা যায়।","fn main() নিজেও একটা ফাংশন, যেটা তুমি প্রথম পাঠ থেকেই ব্যবহার করছো!"],
what:["ফাংশন বানানোর গঠন: fn নাম() { কাজ }। তারপর main-এর ভিতর থেকে নাম() লিখে ডাকলেই কাজটা হবে। ফাংশন main-এর বাইরে, আলাদা করে লিখতে হয়।","ফাংশনে মান পাঠাতে প্যারামিটার লাগে: fn greet(name: &str) { ... } — বন্ধনীর ভিতরে নাম আর তার ধরন। ডাকার সময় greet(\"Rafi\") লিখলে name-এর জায়গায় \"Rafi\" বসে যাবে। ধরন লিখতেই হবে, Rust এখানে ছাড় দেয় না।","ফাংশন মান ফেরতও দিতে পারে: fn add(a: i32, b: i32) -> i32 { a + b } — তীর চিহ্নের পর ফেরতের ধরন, আর শেষ লাইনে সেমিকোলন ছাড়া মানটা লিখলেই সেটা ফেরত যায়। সেমিকোলন দিলে মান ফেরত যাবে না!","ফেরত পাওয়া মান ভেরিয়েবলে রাখা যায়: let sum = add(10, 20); তারপর ছাপানো যায়। এভাবেই বড় প্রোগ্রাম ছোট ছোট ফাংশনে ভাগ করা হয় — পড়তে সহজ, ভুল ধরতে সহজ।","নিয়ম মনে রাখো: প্যারামিটারের ধরন লিখতেই হবে, ফেরত দিলে -> ধরন লিখতে হবে, আর ফেরতের লাইনে সেমিকোলন নয়।"],
ex:`fn greet(name: &str) {
    println!("Hello, {}!", name);
}

fn add(a: i32, b: i32) -> i32 {
    a + b
}

fn main() {
    greet("Rafi");
    greet("Nusrat");
    let sum = add(10, 20);
    println!("10 + 20 = {}", sum);
}`,
line:["greet ফাংশন name নামের লেখা (&str) নেয়।","ভিতরে সেই নাম দিয়ে শুভেচ্ছা ছাপায়।","add ফাংশন দুটো i32 নেয়, -> i32 মানে একটা i32 ফেরত দেবে।","a + b — সেমিকোলন নেই, তাই এই মানটাই ফেরত যাবে।","main থেকে greet দুইবার ডাকা হলো, দুই নামে।","add(10, 20) ফেরত দিল ৩০, sum-এ রাখা হলো।"],
ex2:`fn area(length: i32, width: i32) -> i32 {
    length * width
}

fn main() {
    let room = area(12, 10);
    let field = area(50, 30);
    println!("Room area: {} sq ft", room);
    println!("Field area: {} sq ft", field);
}`,
ex2note:"একই area ফাংশন ঘর আর মাঠ — দুই জায়গায় কাজে লাগলো। একবার বানিয়ে বারবার ব্যবহার, এটাই ফাংশনের শক্তি।",
try2:["greet-এ নিজের নাম পাঠিয়ে ডাকো।","add-এর শেষ লাইনে সেমিকোলন দিয়ে রান করো — ভুলটা পড়ো।","বিয়োগের ফাংশন subtract বানিয়ে ডাকো।"],
mistakes:[
{bad:`fn add(a: i32, b: i32) -> i32 {
    a + b;
}`,good:`fn add(a: i32, b: i32) -> i32 {
    a + b
}`,note:"ফেরতের লাইনে সেমিকোলন দিলে মান ফেরত যায় না — ভুল দেখাবে।"},
{bad:`fn greet(name) {
    println!("Hello, {}!", name);
}`,good:`fn greet(name: &str) {
    println!("Hello, {}!", name);
}`,note:"প্যারামিটারের ধরন লিখতেই হবে, Rust নিজে আন্দাজ করে না।"},
{bad:`fn main() {
    fn greet() {
        println!("hi");
    }
}`,good:`fn greet() {
    println!("hi");
}

fn main() {
    greet();
}`,note:"এই কোর্সে ফাংশন main-এর বাইরে বানাবো আর main থেকে ডাকবো।"}],
remember:"fn নাম(মান: ধরন) -> ফেরতের ধরন { শেষ লাইনে মান, সেমিকোলন ছাড়া }",
task:"square নামে ফাংশন বানাও যেটা একটা i32 নিয়ে তার বর্গ (নিজেকে নিজে গুণ) ফেরত দেয়। main থেকে square(7) ছাপাও।",
start:`fn square(n: i32) -> i32 {
    // return n * n
    0
}

fn main() {
    println!("7 squared = {}", square(7));
}`,
check:"\\n\\s*n\\s*\\*\\s*n\\s*\\n",
hint:"ফাংশনের ভিতরে 0-এর জায়গায় লিখো: n * n — সেমিকোলন ছাড়া।",
quiz:[
{q:"ফাংশন থেকে মান ফেরত দিতে শেষ লাইনে কী থাকবে না?",opts:["মান","সেমিকোলন","বন্ধনী"],ans:1},
{q:"fn add(a: i32) -> i32 মানে কী?",opts:["a-এর ধরন i32, ফেরতও i32","a যোগ হবে","কিছুই না"],ans:0},
{q:"প্যারামিটারের ধরন না লিখলে কী হবে?",opts:["Rust বুঝে নেবে","ভুল দেখাবে","0 ধরে নেবে"],ans:1}],
summary:"ফাংশন = তৈরি রেসিপি। প্যারামিটারে ধরন বাধ্যতামূলক, ফেরতের লাইনে সেমিকোলন নয়।"
},
{
id:"ownership", title:"Ownership", level:"মাঝারি", mins:18,
goals:["Ownership মানে কী, গল্প দিয়ে বলতে পারবে","String এক ভেরিয়েবল থেকে আরেকটায় দিলে কী হয় বুঝবে","ধার দেওয়া (&) আর clone-এর পার্থক্য বুঝবে"],
story:["ধরো তোমার একটা ক্রিকেট ব্যাট আছে। ব্যাটটা বন্ধুকে দিয়ে দিলে সেটা এখন বন্ধুর — তুমি আর সেটা দিয়ে খেলতে পারবে না, যতক্ষণ না সে ফেরত দেয়। কিন্তু বন্ধুকে শুধু দেখতে দিলে ব্যাট তোমারই থাকে। Rust-এর Ownership ঠিক এই নিয়ম: প্রতিটা মানের একজনই মালিক। মালিক বদলালে আগেরজন আর ব্যবহার করতে পারে না।","শুনতে অদ্ভুত লাগলেও এই এক নিয়মেই Rust মেমরির বড় বড় ভুল আটকে দেয় — যেসব ভুলে অন্য ভাষায় প্রোগ্রাম হঠাৎ বন্ধ হয়ে যায়।"],
what:["প্রথমে দুই ধরনের লেখা চেনো: \"Rafi\" হলো &str — তৈরি লেখা, বদলানো যায় না। আর String::from(\"Rafi\") হলো String — নিজের মালিকানার লেখা, বদলানো যায়, বড় করা যায়। Ownership-এর খেলা মূলত String-এর মতো মান নিয়ে।","let s1 = String::from(\"hello\"); তারপর let s2 = s1; লিখলে মালিকানা s1 থেকে s2-তে চলে যায় — একে বলে move। এরপর s1 ব্যবহার করতে গেলেই Rust ভুল দেখাবে, কারণ ব্যাট এখন বন্ধুর কাছে।","তাহলে শুধু দেখতে দিতে চাইলে? ধার দাও: let len = calculate(&s1); — & মানে ধার (borrow)। ফাংশন মানটা দেখে ফেরত দেয়, মালিকানা তোমার কাছেই থাকে, s1 আবার ব্যবহার করা যায়।","আর যদি সত্যিই আলাদা কপি চাও, clone() করো: let s2 = s1.clone(); — এখন দুটো আলাদা ব্যাট, দুজনেই মালিক। কপি করতে সময় লাগে বলে Rust এটা নিজে থেকে করে না, তোমাকে বলতে হয়।","সংখ্যার ক্ষেত্রে নিয়মটা নরম: let a = 5; let b = a; — সংখ্যা ছোট বলে কপি হয়ে যায়, a-ও ব্যবহার করা যায়। Move হয় মূলত String-এর মতো বড় মানের ক্ষেত্রে।"],
ex:`fn main() {
    let s1 = String::from("hello");
    let s2 = s1;
    println!("s2 = {}", s2);
    // println!("{}", s1); // this would be an error!
    let s3 = String::from("Dhaka");
    let s4 = s3.clone();
    println!("s3 = {}, s4 = {}", s3, s4);
}`,
line:["s1 হলো \"hello\" String-এর মালিক।","let s2 = s1; — মালিকানা s2-তে চলে গেল (move)।","s2 ছাপানো যায়, কারণ মালিক এখন সে।","s1 ছাপাতে গেলে ভুল — তাই লাইনটা মন্তব্য করে রাখা।","s3 নতুন String-এর মালিক।","clone() দিয়ে আলাদা কপি s4 — দুটোই ব্যবহার করা যায়।"],
ex2:`fn show_length(text: &String) {
    println!("Length of '{}' is {}", text, text.len());
}

fn main() {
    let city = String::from("Chattogram");
    show_length(&city);
    println!("City is still mine: {}", city);
}`,
ex2note:"&city দিয়ে ধার দেওয়া হলো — ফাংশন দৈর্ঘ্য দেখলো, কিন্তু মালিকানা city-র কাছেই রইলো, তাই পরে আবার ছাপানো গেল।",
try2:["s1 ছাপানোর মন্তব্য লাইনটা চালু করে ভুলের message পড়ো।","clone() সরিয়ে s3 ছাপাতে গেলে কী হয় দেখো।","show_length-এ নিজের শহরের নাম পাঠাও।"],
mistakes:[
{bad:`fn main() {
    let s1 = String::from("hello");
    let s2 = s1;
    println!("{}", s1);
}`,good:`fn main() {
    let s1 = String::from("hello");
    let s2 = s1.clone();
    println!("{} {}", s1, s2);
}`,note:"move-এর পর আগের মালিক ব্যবহার করা যায় না — কপি চাইলে clone()।"},
{bad:`fn show(text: String) {
    println!("{}", text);
}

fn main() {
    let city = String::from("Dhaka");
    show(city);
    println!("{}", city);
}`,good:`fn show(text: &String) {
    println!("{}", text);
}

fn main() {
    let city = String::from("Dhaka");
    show(&city);
    println!("{}", city);
}`,note:"ফাংশনে String পাঠালে মালিকানা চলে যায় — শুধু দেখাতে & দিয়ে ধার দাও।"},
{bad:`fn main() {
    let mut s = "hello";
    s.push_str(" world");
}`,good:`fn main() {
    let mut s = String::from("hello");
    s.push_str(" world");
    println!("{}", s);
}`,note:"বদলানো/বড় করা যায় শুধু String-কে, &str-কে নয়।"}],
remember:"এক মানের এক মালিক; দিলে move, দেখতে দিলে &, কপি চাইলে clone()।",
task:"String::from(\"Bangladesh\") দিয়ে country বানাও, clone() করে copy বানাও, তারপর দুটোই এক println!-এ ছাপাও।",
start:`fn main() {
    let country = String::from("Bangladesh");
    // make a clone named copy
    println!("{} / {}", country, country);
}`,
check:"clone\\s*\\(\\s*\\)",
hint:"let copy = country.clone(); লিখে println!-এ দ্বিতীয় জায়গায় copy বসাও।",
quiz:[
{q:"let s2 = s1; (String) এরপর s1 ব্যবহার করা যাবে?",opts:["হ্যাঁ","না, মালিকানা চলে গেছে","শুধু ছাপানো যাবে"],ans:1},
{q:"শুধু দেখতে দিতে (ধার) কোন চিহ্ন লাগে?",opts:["*","&","#"],ans:1},
{q:"আলাদা কপি বানাতে কী ব্যবহার হয়?",opts:["copy()","clone()","dup()"],ans:1}],
summary:"Ownership: এক মানের এক মালিক। move হলে আগেরজন শেষ, & মানে ধার, clone() মানে আলাদা কপি।"
},
{
id:"structs", title:"Struct ও impl", level:"মাঝারি", mins:16,
goals:["struct দিয়ে নিজের ধরনের ডেটা বানাতে পারবে","struct-এর field পড়তে ও ব্যবহার করতে পারবে","impl দিয়ে struct-এর নিজস্ব ফাংশন (method) বানাতে পারবে"],
story:["ধরো স্কুলের ছাত্রের তথ্য রাখবে: নাম, বয়স, নম্বর। আলাদা আলাদা ভেরিয়েবলে রাখলে গুলিয়ে যাবে — কার নাম, কার নম্বর? দরকার একটা ফর্ম, যেখানে সব তথ্য একসাথে থাকে। Rust-এ এমন ফর্ম বানানোর উপায় হলো struct।","একবার ফর্মের ছাঁচ বানালে সেই ছাঁচে যত খুশি ছাত্রের তথ্য রাখা যায়।"],
what:["struct বানাতে লিখতে হয়: struct Student { name: String, age: u32, marks: u32 } — ভিতরে প্রতিটা field-এর নাম আর ধরন। u32 মানে ঋণাত্মক নয় এমন পূর্ণ সংখ্যা। struct-এর নাম বড় হাতের অক্ষর দিয়ে শুরু হয়।","ছাঁচ থেকে আসল মান বানাতে: let s = Student { name: String::from(\"Rafi\"), age: 15, marks: 85 }; — প্রতিটা field-এ মান দিতেই হবে, একটা বাদ গেলেই ভুল।","field পড়তে ডট ব্যবহার হয়: s.name, s.marks। println!-এ এগুলো সরাসরি বসানো যায়।","impl দিয়ে struct-এর নিজস্ব ফাংশন বানানো যায়, যাকে বলে method: impl Student { fn is_pass(&self) -> bool { self.marks >= 33 } } — &self মানে ‘আমি নিজে’, ধার হিসেবে। তারপর ডাকা হয় s.is_pass() লিখে।","struct আর impl মিলেই বড় প্রোগ্রামের ডেটা সাজানো হয়: ছাত্র, বই, পণ্য, খেলোয়াড় — সবকিছুর নিজস্ব ছাঁচ আর নিজস্ব কাজ।"],
ex:`struct Student {
    name: String,
    age: u32,
    marks: u32,
}

fn main() {
    let s = Student {
        name: String::from("Rafi"),
        age: 15,
        marks: 85,
    };
    println!("Name: {}", s.name);
    println!("Age: {}", s.age);
    println!("Marks: {}", s.marks);
}`,
line:["struct Student — ছাত্রের ফর্মের ছাঁচ বানানো হলো।","তিনটা field: name (String), age ও marks (u32)।","let s = Student { ... } — ছাঁচ থেকে আসল ছাত্র বানানো হলো।","প্রতিটা field-এ মান দেওয়া হয়েছে।","s.name দিয়ে নাম পড়া হলো — ডট দিয়ে field ধরা হয়।","একইভাবে বয়স আর নম্বর ছাপা হলো।"],
ex2:`struct Student {
    name: String,
    marks: u32,
}

impl Student {
    fn is_pass(&self) -> bool {
        self.marks >= 33
    }
}

fn main() {
    let a = Student { name: String::from("Rafi"), marks: 85 };
    let b = Student { name: String::from("Nusrat"), marks: 28 };
    println!("{} pass? {}", a.name, a.is_pass());
    println!("{} pass? {}", b.name, b.is_pass());
}`,
ex2note:"impl-এর ভিতরে is_pass method — প্রতিটা ছাত্র নিজেই বলতে পারে সে পাস কিনা। a.is_pass() লিখে ডাকা হয়।",
try2:["নিজের নাম আর নম্বর দিয়ে আরেকজন ছাত্র বানাও।","marks বদলে is_pass-এর উত্তর বদলায় কিনা দেখো।","Student-এ city: String field যোগ করে মান দাও।"],
mistakes:[
{bad:`struct Student {
    name: String,
    marks: u32,
}

fn main() {
    let s = Student { name: String::from("Rafi") };
}`,good:`struct Student {
    name: String,
    marks: u32,
}

fn main() {
    let s = Student { name: String::from("Rafi"), marks: 85 };
    println!("{} {}", s.name, s.marks);
}`,note:"সব field-এ মান দিতেই হবে, একটা বাদ গেলেই ভুল।"},
{bad:`struct student {
    name: String,
}`,good:`struct Student {
    name: String,
}

fn main() {
    let s = Student { name: String::from("Rafi") };
    println!("{}", s.name);
}`,note:"struct-এর নাম বড় হাতের অক্ষর দিয়ে শুরু করার নিয়ম।"},
{bad:`struct Student {
    marks: u32,
}

impl Student {
    fn is_pass(self) -> bool {
        self.marks >= 33
    }
}`,good:`struct Student {
    marks: u32,
}

impl Student {
    fn is_pass(&self) -> bool {
        self.marks >= 33
    }
}

fn main() {
    let s = Student { marks: 85 };
    println!("{}", s.is_pass());
}`,note:"method-এ &self লিখতে হয় — ধার হিসেবে নিজেকে নেওয়া, মালিকানা নয়।"}],
remember:"struct = ফর্মের ছাঁচ, impl = ফর্মের নিজস্ব কাজ, ডট দিয়ে field আর method।",
task:"Book নামে struct বানাও যার field: title (String) আর pages (u32)। একটা বই বানিয়ে title আর pages ছাপাও।",
start:`struct Book {
    title: String,
    pages: u32,
}

fn main() {
    // make a book and print it
}`,
check:"let\\s+\\w+\\s*=\\s*Book\\s*\\{",
hint:"let b = Book { title: String::from(\"Rust Book\"), pages: 200 }; তারপর println!(\"{} - {} pages\", b.title, b.pages);",
quiz:[
{q:"struct-এর field পড়তে কোন চিহ্ন লাগে?",opts:["ডট (.)","কমা (,)","তীর (->)"],ans:0},
{q:"method বানাতে কোন ব্লক লাগে?",opts:["fn","impl","struct"],ans:1},
{q:"struct বানানোর সময় field বাদ দিলে কী হবে?",opts:["0 বসবে","ভুল দেখাবে","খালি থাকবে"],ans:1}],
summary:"struct দিয়ে নিজের ডেটার ছাঁচ, impl দিয়ে তার method। field পড়তে ডট।"
},
{
id:"vectors", title:"Vec ও HashMap", level:"মাঝারি", mins:17,
goals:["Vec-এ অনেক মানের তালিকা রাখতে ও ঘুরে দেখতে পারবে","push দিয়ে তালিকায় নতুন মান যোগ করতে পারবে","HashMap দিয়ে নাম ধরে মান খুঁজতে পারবে"],
story:["ধরো বাজারের লিস্ট: চাল, ডাল, তেল, লবণ। একটা একটা করে আলাদা ভেরিয়েবলে রাখা বোকামি — দরকার একটা তালিকা। আবার ধরো ফোনবুক: নাম বললেই নম্বর পাওয়া যায়। Rust-এ তালিকার জন্য Vec, আর নাম-ধরে-খোঁজার জন্য HashMap।","ছাত্রদের নম্বরের তালিকা, দোকানের পণ্য, খেলোয়াড়দের স্কোর — সব জায়গায় এই দুটো লাগে।"],
what:["Vec বানাতে: let mut numbers = vec![10, 20, 30]; — vec! দিয়ে শুরুতেই মান দেওয়া যায়। mut লাগবে যদি পরে যোগ করতে চাও। যোগ করতে push: numbers.push(40); — শেষে নতুন মান বসবে।","তালিকার সব মান ঘুরে দেখতে for লুপ: for n in &numbers { println!(\"{}\", n); } — & দিলে ধার হিসেবে ঘোরা হয়, তালিকা পরে আবার ব্যবহার করা যায়। মোট কয়টা আছে জানতে numbers.len()।","নির্দিষ্ট জায়গার মান পেতে index: numbers[0] মানে প্রথমটা — গোনা শুরু ০ থেকে! ভুল index দিলে প্রোগ্রাম থেমে যাবে, তাই সাবধান।","HashMap বানাতে আগে লিখতে হয় use std::collections::HashMap; তারপর let mut scores = HashMap::new(); আর scores.insert(\"Rafi\", 85); দিয়ে নামের বিপরীতে নম্বর রাখা। খুঁজতে scores.get(\"Rafi\") — এটা Option দেয়, পরের পাঠে বিস্তারিত। এখন নিরাপদ উপায়: if let Some(score) = scores.get(\"Rafi\") { println!(\"{}\", score); }","কোনটা কখন? ক্রম অনুযায়ী তালিকা হলে Vec, নাম/চাবি ধরে খুঁজতে হলে HashMap।"],
ex:`fn main() {
    let mut numbers = vec![10, 20, 30];
    numbers.push(40);
    println!("Total items: {}", numbers.len());
    println!("First: {}", numbers[0]);
    for n in &numbers {
        println!("Number: {}", n);
    }
}`,
line:["vec![10, 20, 30] — তিনটা সংখ্যার তালিকা, mut কারণ পরে যোগ হবে।","push(40) — শেষে ৪০ যোগ হলো, এখন মোট ৪টা।","len() মোট সংখ্যা দেয়।","numbers[0] প্রথম মান — গোনা ০ থেকে শুরু।","for n in &numbers — ধার নিয়ে প্রতিটা মান ঘোরা হচ্ছে।","প্রতিটা সংখ্যা একে একে ছাপা হবে।"],
ex2:`use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert("Rafi", 85);
    scores.insert("Nusrat", 92);
    scores.insert("Arif", 78);
    if let Some(score) = scores.get("Nusrat") {
        println!("Nusrat scored {}", score);
    }
    println!("Total students: {}", scores.len());
}`,
ex2note:"নাম দিয়ে নম্বর রাখা আর নাম দিয়েই খুঁজে বের করা — ফোনবুকের মতো। get নিরাপদে if let দিয়ে ধরা হয়েছে।",
try2:["numbers-এ আরেকটা push করে len দেখো।","numbers[10] ছাপাতে গেলে কী হয় দেখো — ভুলটা পড়ো।","HashMap-এ নিজের নাম আর নম্বর insert করে get করো।"],
mistakes:[
{bad:`fn main() {
    let numbers = vec![10, 20];
    numbers.push(30);
}`,good:`fn main() {
    let mut numbers = vec![10, 20];
    numbers.push(30);
    println!("{}", numbers.len());
}`,note:"push করতে Vec-টা mut হতে হবে।"},
{bad:`fn main() {
    let numbers = vec![10, 20, 30];
    println!("{}", numbers[3]);
}`,good:`fn main() {
    let numbers = vec![10, 20, 30];
    println!("{}", numbers[2]);
}`,note:"গোনা ০ থেকে — ৩টা মানের শেষ index হলো ২, ৩ দিলে প্রোগ্রাম থামবে।"},
{bad:`fn main() {
    let mut scores = HashMap::new();
    scores.insert("Rafi", 85);
}`,good:`use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert("Rafi", 85);
    println!("{}", scores.len());
}`,note:"HashMap ব্যবহারের আগে use লাইনটা লিখতেই হবে।"}],
remember:"তালিকা = Vec (push, len, index ০ থেকে), নামে খোঁজা = HashMap (insert, get)।",
task:"fruits নামে Vec বানাও \"mango\", \"banana\" দিয়ে, তারপর push করে \"apple\" যোগ করো আর মোট সংখ্যা (len) ছাপাও।",
start:`fn main() {
    let mut fruits = vec!["mango", "banana"];
    // push apple and print len
}`,
check:"push\\s*\\(\\s*\"apple\"\\s*\\)[\\s\\S]*len\\s*\\(",
hint:"fruits.push(\"apple\"); তারপর println!(\"Total: {}\", fruits.len());",
quiz:[
{q:"Vec-এ নতুন মান যোগ করতে কোনটা?",opts:["add()","push()","insert_end()"],ans:1},
{q:"vec![10, 20, 30]-এর শেষ মানের index কত?",opts:["3","2","1"],ans:1},
{q:"HashMap ব্যবহারের আগে কী লিখতে হয়?",opts:["use std::collections::HashMap;","import HashMap","কিছুই না"],ans:0}],
summary:"Vec তালিকার জন্য, HashMap নামে খোঁজার জন্য। index শুরু ০ থেকে, push-এ mut লাগে।"
},
{
id:"errors", title:"ভুল সামলানো (Option/Result) + প্রজেক্ট", level:"অ্যাডভান্সড", mins:20,
goals:["Option দিয়ে ‘মান আছে নাকি নেই’ নিরাপদে সামলাতে পারবে","Result দিয়ে সফল/ব্যর্থ দুটোই ধরতে পারবে","শেষ প্রজেক্টে নম্বর থেকে গ্রেড বের করার প্রোগ্রাম বানাবে"],
story:["ধরো তুমি বন্ধুকে ফোন করলে — সে ধরতেও পারে, নাও ধরতে পারে। ভালো পরিকল্পনা হলো দুটো ক্ষেত্রেই কী করবে আগে থেকে ঠিক রাখা। Rust ঠিক এভাবেই ভাবে: কোনো কাজের ফল ‘পাওয়া গেছে’ বা ‘পাওয়া যায়নি’ — দুটোই সামলাতে হবে, নাহলে কোডই চলবে না।","এই কারণে Rust প্রোগ্রাম হঠাৎ বন্ধ হয়ে যাওয়া অনেক কম — ভুলের জায়গাগুলো আগেই ভাবা থাকে।"],
what:["Option মানে মান থাকতেও পারে, নাও পারে: Some(মান) অথবা None। আগের পাঠে HashMap-এর get ঠিক এটাই দিয়েছিল। ধরার উপায় if let Some(x) = ... { } else { } — মান থাকলে প্রথম ব্লক, না থাকলে else।","Result মানে কাজ সফল (Ok) অথবা ব্যর্থ (Err)। যেমন লেখাকে সংখ্যায় বদলানো: \"42\".parse::<i32>() সফল হলে Ok(42), \"abc\".parse::<i32>() হলে Err। match দিয়ে দুটো ক্ষেত্রই ধরা যায়।","match হলো সব সম্ভাবনা একে একে মেলানো: match ফল { Ok(n) => ..., Err(_) => ... } — একটা ক্ষেত্র বাদ দিলে Rust ভুল দেখাবে। সব ক্ষেত্র ভাবতে বাধ্য করাই এর শক্তি।","unwrap() দিয়ে জোর করে মান বের করা যায়, কিন্তু মান না থাকলে প্রোগ্রাম থেমে যাবে। শেখার সময় চললেও আসল কোডে if let বা match ব্যবহার করাই ভালো।","এবার সব শেখা একসাথে: ভেরিয়েবল, শর্ত, ফাংশন, Vec, Option — দিয়ে বানাবো নম্বর-হিসাব প্রোগ্রাম: কয়েকটা বিষয়ের নম্বর থেকে মোট, গড় আর গ্রেড।"],
ex:`fn main() {
    let text = "42";
    match text.parse::<i32>() {
        Ok(number) => println!("Number is {}", number),
        Err(_) => println!("Not a number!"),
    }
    let bad = "abc";
    match bad.parse::<i32>() {
        Ok(number) => println!("Number is {}", number),
        Err(_) => println!("'{}' is not a number!", bad),
    }
}`,
line:["\"42\" লেখাটাকে সংখ্যায় বদলানোর চেষ্টা — parse::<i32>()।","সফল হলে Ok(number) — number-এ আসল সংখ্যা।","ব্যর্থ হলে Err(_) — _ মানে ভুলের বিস্তারিত লাগবে না।","এবার \"abc\" — এটা সংখ্যা নয়।","তাই Err ব্লক চলবে আর বার্তা ছাপা হবে, প্রোগ্রাম থামবে না।"],
ex2:`fn grade(average: f64) -> &'static str {
    if average >= 80.0 {
        "A+"
    } else if average >= 70.0 {
        "A"
    } else if average >= 33.0 {
        "Pass"
    } else {
        "Fail"
    }
}

fn main() {
    let marks = vec![85, 78, 92, 66];
    let mut total = 0;
    for m in &marks {
        total = total + m;
    }
    let average = total as f64 / marks.len() as f64;
    println!("Subjects: {}", marks.len());
    println!("Total: {}", total);
    println!("Average: {}", average);
    println!("Grade: {}", grade(average));
}`,
ex2note:"প্রজেক্ট: Vec-এ নম্বর, লুপে যোগ, as f64 দিয়ে দশমিকে বদলে গড়, আর grade ফাংশনে গ্রেড — পুরো কোর্সের সব শেখা একসাথে!",
try2:["marks-এর নম্বর বদলে গ্রেড বদলায় কিনা দেখো।","আরেকটা বিষয়ের নম্বর Vec-এ যোগ করো।","parse-এ নিজের বয়সের লেখা দিয়ে সংখ্যায় বদলাও।"],
mistakes:[
{bad:`fn main() {
    let text = "abc";
    let number = text.parse::<i32>().unwrap();
    println!("{}", number);
}`,good:`fn main() {
    let text = "abc";
    match text.parse::<i32>() {
        Ok(number) => println!("{}", number),
        Err(_) => println!("Not a number"),
    }
}`,note:"unwrap() ব্যর্থ হলে প্রোগ্রাম থেমে যায় — match দিয়ে দুটো ক্ষেত্রই ধরো।"},
{bad:`fn main() {
    let text = "42";
    match text.parse::<i32>() {
        Ok(number) => println!("{}", number),
    }
}`,good:`fn main() {
    let text = "42";
    match text.parse::<i32>() {
        Ok(number) => println!("{}", number),
        Err(_) => println!("Not a number"),
    }
}`,note:"match-এ সব ক্ষেত্র ধরতেই হবে — Err বাদ দিলে ভুল।"},
{bad:`fn main() {
    let total = 321;
    let average = total / 4;
    println!("{}", average);
}`,good:`fn main() {
    let total = 321;
    let average = total as f64 / 4.0;
    println!("{}", average);
}`,note:"পূর্ণ ভাগে দশমিক হারিয়ে যায় — গড়ের জন্য as f64 দিয়ে বদলে নাও।"}],
remember:"Option = আছে/নেই, Result = Ok/Err, match দিয়ে সব ক্ষেত্র ধরো।",
task:"প্রজেক্টটা নিজের মতো বানাও: marks Vec-এ ৩টা নম্বর রাখো, লুপে total বের করো, average (দশমিকে) ছাপাও।",
start:`fn main() {
    let marks = vec![70, 80, 90];
    let mut total = 0;
    // loop to add marks into total
    println!("Total: {}", total);
}`,
check:"for[\\s\\S]*total\\s*=\\s*total\\s*\\+[\\s\\S]*average",
hint:"for m in &marks { total = total + m; } তারপর let average = total as f64 / marks.len() as f64; ছাপাও।",
quiz:[
{q:"Option-এর দুটো রূপ কী কী?",opts:["Ok / Err","Some / None","true / false"],ans:1},
{q:"match-এ একটা ক্ষেত্র বাদ দিলে কী হবে?",opts:["চলবে","ভুল দেখাবে","None আসবে"],ans:1},
{q:"unwrap() কখন বিপজ্জনক?",opts:["মান না থাকলে প্রোগ্রাম থামে","কখনোই না","শুধু String-এ"],ans:0}],
summary:"Option আর Result দিয়ে ভুল আগেই সামলানো হয়। অভিনন্দন — Rust কোর্স শেষ! এবার নিজের ছোট প্রোগ্রাম বানাতে থাকো।"
}
];
