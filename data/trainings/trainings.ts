import { Training } from "@/data/types";

// Trainings: a card on /links + a details page at /trainings/<id>. Edit this file only.
// Empty array hides the /links section. Draft content: check the date, time, seats and sign-up link before sharing.

export const trainings: Training[] = [
  {
    id: "ai-essentials",
    title: "من الصفر للإحتراف في إستعمال الذكاء الإصطناعي مع ودود في ساعتين",
    description:
      "ساعتين كاملين راح نعلمك فيهم كامل واش تحتاج تعرف على الذكاء الإصطناعي، واش هو الذكاء الإصطناعي؟ كيفاش تستخدمو باش تسهل حياتك؟ و حتى كيفاش تدخل بيه دراهم",
    date: "دورة مسجّلة بالفيديو",
    time: "ساعتين",
    // No platform (2026-12-24): the course becomes a recorded video course, so the "المكان" fact is hidden
    price: "دورة مدفوعة",
    level: "مبتدئين",
    maxParticipants: "20-25",
    // "لمن هاد التكوين؟": who it's for and what you need, summed up in a few ticks (hidden for now: hideAudience)
    hideAudience: true,
    // No offer card on /links while no session is planned (the training page still shows the done sessions)
    hideOnLinks: true,
    // Waiting list form on the training page (2026-12-24): list it with automations/training-bot/waitlist.mjs
    waitlist: true,
    // The course becomes a filmed, recorded course (2026-12-24): shown above the waiting list button
    waitlistBadge: "قريبا · دورة مسجّلة",
    waitlistIntro:
      "الدورة راح تولّي مسجّلة بالفيديو: نصوّرها و تقدر تتفرج فيها وقتما تحب، بالسرعة تاعك، و ترجعلها كل ما تحتاج. الحصص المباشرة كملت، و النسخة المسجّلة راهي في الطريق. سجّل في قائمة الانتظار و تكون من الأوائل لي يعرفو كي تخرج.",
    waitlistSuccess: "تم! راك في قائمة الانتظار، و تكون من الأوائل لي نخبروهم كي تخرج الدورة المسجّلة.",
    audience: [
      "للمبتدئين: لي حاب يفهم الذكاء الإصطناعي و يستعملو صح",
      "للطلبة و الخدامين لي حابين يربحو الوقت، و لي حاب يدخل بيه دراهم",
      "تحتاج غير PC ولا تيليفون مع كونيكسيون مليحة",
    ],
    notFor: [
      "تحوس على طريقة سحرية باش تربح الدراهم بلا ما تخدم",
      "عندك خبرة كبيرة في الذكاء الاصطناعي: الدورة للمبتدئين",
      "حاب خطة على حسابك: الحصة الخاصة 1:1 خير ليك",
    ],
    // seatsLeft is the fallback: once telegramBot is set, the page shows the bot's live count (paid + held seats).
    // seatsLeft 0 shows "مكتملة", `done: true` shows "تمّت" (session took place, no booking). Keep sessions in date order.
    // All three took place (last one 12 Dec): all done, booking closed, offer card off /links (2026-12-24).
    sessions: [
      {
        id: "2026-11-07",
        done: true,
        date: "السبت 7 نوفمبر",
        day: "2026-11-07",
        time: "20:00 - 22:00",
        seats: 25,
        seatsLeft: 0,
        reservedSeats: 25,
        price: "2000 DA",
      },
      {
        // id = the bot's key (first planned date), kept when the date moves: never change it
        id: "2026-11-28",
        done: true,
        // Closed and shown as full ("مكتملة") on the website since the session took place (2026-11-21)
        displaySeatsLeft: 0,
        date: "السبت 21 نوفمبر",
        day: "2026-11-21",
        time: "20:00 - 22:00",
        seats: 25,
        seatsLeft: 25,
        price: "990 DA",
        oldPrice: "2000 DA",
      },
      {
        id: "2026-12-12",
        done: true,
        // Shown on the website only (2026-11-23); the bot keeps its real count and never shows it
        displaySeatsLeft: 14,
      // 990 DA offer ends Saturday 28 Nov at 01:00 Algiers time (countdown on the website, set 2026-11-25)
      offerEndsAt: "2026-11-28T01:00:00+01:00",
        date: "السبت 12 ديسمبر",
        day: "2026-12-12",
        time: "20:00 - 22:00",
        // Booking closed: the session took place on 12 Dec
        seats: 25,
        seatsLeft: 25,
        price: "990 DA",
        oldPrice: "3000 DA",
      },
    ],
    // "كيفاش تسجل": the Telegram bot flow (automations/training-bot)
    registrationSteps: [
      "اضغط على «تسجيل» في الحصة اللي تناسبك: يتفتحلك البوت تاعنا في تيليغرام",
      "ابعث اسمك و رقم التيليفون (بزر واحد)",
      "خلّص بـ BaridiMob ولا في مكتب البريد، و ابعث صورة الوصل في البوت على تيليغرام",
      "كي تبعت صورة الوصل راح نأكد لك التسجيل في 24 ساعة بعد ما نتأكد من الوصل وندخلك في رابط المجموعة اللي فيها كامل تفاصيل ورابط الحصة",
    ],
    paymentMethods: [
      {
        kind: "baridimob",
        title: "BaridiMob",
        description: "تحويل من تطبيق BaridiMob لحساب CCP",
      },
      {
        kind: "post-office",
        title: "Algérie Poste",
        description: "دفع نقدي في أي مكتب بريد وتاخذ وصل",
      },
    ],
    program: [
      {
        title: "واش هو الذكاء الإصطناعي، كيفاش يخدم و واش يقدر يدير",
        points: [
          "تفهم واش هو الذكاء الاصطناعي وكيفاش يخدم",
          "تعرف واش يقدر يدير و واش ما يقدرش، و كيفاش تشوف الأخطاء تاعو و تتجنبها",
        ],
      },
      {
        title: "كيفاش تهدر معا أدوات الذكاء الإصطناعي: الـ prompt engineering",
        points: [
          "نعلمك الـ prompt engineering و كيفاه تكتب أفضل prompt يخليك تتحصل على أفضل نتيجة ممكنة.",
          "تطبيق خطوة بخطوة على عدة أمثلة يومية في ChatGPT و Gemini",
          "نعلمك كيفاه تستعمل claude, chatgpt, gemini باش تسهل أي مهمة عندك",
        ],
      },
      {
        title: "شرح كامل لـ Claude Code",
        points: [
          "كيفاه تخدم بيه كامل المهام الرقمية (تخدم فيديوهات الشايعة، مونطاج فيديو، ديزاين، كتابة...)",
          "نعلمك تخدم الفيديوهات المنتشرة (فيديوهات الفواكه، التعليمية، الأنيمايشن)",
          "نعلمك كيفاه دير مونطاج فيديو بالAI",
        ],
      },
      {
        title: "كيفاش تدخل الدراهم بالذكاء الإصطناعي",
        points: [
          "نشوفو مع بعض مجموعة من المجالات لي تقدر تدخل فيها الدراهم بالذكاء الإصطناعي (خدمات رقمية، صناعة المحتوى، ديزاين، مونطاج...)",
          "نشارك معاك الخبرة تاعي في هاد المجالات: كيفاش بديت، واش خدم معايا و واش ما خدمش، و كيفاش تبدا انت",
        ],
      },
    ],
    // Add real attendee reviews after the first session, e.g. { name: "Amine", text: "...", rating: 5 }
    reviews: [],
    // Messages from the free session (cropped Telegram screenshots, no profile photos), best first
    reviewsCount: "+40",
    feedbackImages: [
      { src: "/links/ai-session/feedback-1.webp", width: 900, height: 544 },
      { src: "/links/ai-session/feedback-2.webp", width: 900, height: 542 },
      { src: "/links/ai-session/feedback-3.webp", width: 900, height: 434 },
      { src: "/links/ai-session/feedback-4.webp", width: 900, height: 324 },
      { src: "/links/ai-session/feedback-5.webp", width: 900, height: 275 },
      { src: "/links/ai-session/feedback-6.webp", width: 900, height: 275 },
      { src: "/links/ai-session/feedback-7.webp", width: 900, height: 283 },
      { src: "/links/ai-session/feedback-8.webp", width: 900, height: 252 },
      { src: "/links/ai-session/feedback-9.webp", width: 859, height: 197 },
      { src: "/links/ai-session/feedback-10.webp", width: 900, height: 184 },
      { src: "/links/ai-session/feedback-11.webp", width: 900, height: 189 },
      { src: "/links/ai-session/feedback-12.webp", width: 900, height: 115 },
      { src: "/links/ai-session/feedback-13.webp", width: 900, height: 368 },
      { src: "/links/ai-session/feedback-14.webp", width: 900, height: 301 },
    ],
    faq: [
      {
        question: "لازم يكون عندي مستوى في الذكاء الاصطناعي؟",
        answer: "لا، التكوين للمبتدئين. إذا تعرف تستعمل التيليفون ولا PC يكفي.",
      },
      // Live-session questions (limited seats, missing a session) replaced for the recorded course (2026-12-24)
      {
        question: "واش الدورة مباشرة؟",
        answer: "لا، الدورة مسجّلة بالفيديو: تتفرج فيها وقتما تحب، بالسرعة تاعك، و ترجعلها كل ما تحتاج.",
      },
      {
        question: "وقتاش تخرج الدورة؟",
        answer: "راهي في التصوير. سجّل في قائمة الانتظار و تكون من الأوائل لي نخبروهم كي تخرج.",
      },
    ],
    // Registration bot (automations/training-bot); without it, open sessions show "التسجيل يتفتح قريبا"
    telegramBot: "LearnAiWithOuadoudBot",
    // Telegram username link (never a t.me/+<phone> link: it would publish the number)
    questionsHref: "https://t.me/abdelouadoud_mahdaoui",
    // signupHref: "https://forms.gle/...",
  },
];
