type Project = {
  id: string;
  slug: string;
  title: string;
  role: string;
  link?: string;
  subtitle: string;
  description: string;
  coverUrl: string;
  topics: { title: string; content: string }[];
  sections: ProjectSectionType[];
  quote?: QuoteType;
};

type ProjectSectionType = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  images: string[];
};

type QuoteType = {
  author: string;
  description: string;
};

type Testimonial = {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
  fullname: string;
  occupation: string;
};

type TopicType = {
  title: string;
  elements?: {
    id: string;
    title: string;
    description: string;
    dates?: string;
    link?: string;
  }[];
  content?: string;
  className?: string;
};

type SocialPlatform =
  | "instagram"
  | "tiktok"
  | "linkedin"
  | "snapchat"
  | "telegram"
  | "youtube"
  | "github"
  | "x"
  | "facebook"
  | "whatsapp"
  | "email";

type SocialLink = {
  platform: SocialPlatform;
  label: string;
  handle?: string;
  href?: string;
  followers?: number;
  comingSoon?: boolean;
};

type ReelStats = {
  views?: number;
  likes?: number;
  comments?: number;
  shares?: number;
};

type FeaturedReel = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  href: string;
  tag?: string;
  stats?: ReelStats;
};

type CollaborationCta = {
  email: string;
  label: string;
  subject: string;
};

// A training / workshop: card on /links + details page at /trainings/<id>
type TrainingModule = {
  title: string;
  // e.g. "30 دقيقة"; hidden when missing
  duration?: string;
  points: string[];
};

type TrainingReview = {
  name: string;
  text: string;
  // 1 to 5
  rating?: number;
};

// One open date of a training (big cards in the "الحصص" section)
type TrainingSession = {
  // Stable id, e.g. "2026-11-28": the bot's session is "<trainingId>_<id>" (never change it once people registered)
  id: string;
  // Darja label, e.g. "السبت 15 نوفمبر"
  date: string;
  // Same day as YYYY-MM-DD: the English and French pages format it ("Saturday 15 November"). Change it with `date`.
  day?: string;
  // e.g. "20:00 - 22:00"
  time?: string;
  seats: number;
  seatsLeft: number;
  // Seats sold outside the Telegram bot (counted as taken by the bot's live count)
  reservedSeats?: number;
  // e.g. "1500 DA"
  price: string;
  // Price before the discount, shown struck through next to `price`
  oldPrice?: string;
  // End of the session's offer (ISO date with time zone, e.g. "2026-11-28T23:59:00+01:00"): a countdown shows on the
  // website until then, then disappears. A real, fixed deadline: it never restarts on its own.
  offerEndsAt?: string;
  // Places left shown on the website instead of the bot's live count (display only: the bot keeps its real count)
  displaySeatsLeft?: number;
  // Not shown on the website (cards, /links, price box) while true; the bot keeps it (closed unless bookingOpen)
  hidden?: boolean;
  // The session took place: its card shows a "done" badge, no booking (counted as full everywhere)
  done?: boolean;
  // Booking open: the "تسجيل" button opens the Telegram bot (training's telegramBot) on this session
  bookingOpen?: boolean;
  // Register link for this date that overrides the bot (e.g. a form); falls back to the training's signupHref
  signupHref?: string;
};

// "طرق الدفع" section: the icon is picked from `kind`
type TrainingPaymentMethod = {
  kind: "baridimob" | "post-office";
  title: string;
  description: string;
};

type TrainingFaq = {
  question: string;
  answer: string;
};

type Training = {
  // Also the URL: /trainings/<id>
  id: string;
  title: string;
  description?: string;
  date?: string;
  time?: string;
  // e.g. "Google Meet"
  platform?: string;
  // Chip at the top of the details page (falls back to `price`), e.g. "دورة للمبتدئين"
  badge?: string;
  // Details page only: every field below is optional, its block is hidden when missing/empty
  price?: string;
  // Struck-through price next to `price` in the price fact (when no session is pushed)
  oldPrice?: string;
  level?: string;
  maxParticipants?: string; // e.g. "20-25"
  // Who it's for / what you'll be able to do / what to bring
  audience?: string[];
  // "ماشي ليك إذا:" card under the audience ticks
  notFor?: string[];
  // true hides the "لمن هاد التكوين؟" section (audience + notFor + requirements) but keeps its text in the data
  hideAudience?: boolean;
  // Leave the training's offer card off /links (the training page still works, e.g. once every session is done)
  hideOnLinks?: boolean;
  // Waiting list form on the training page (POST /api/waitlist), e.g. while no session is planned
  waitlist?: boolean;
  // Waiting list section texts that replace the generic ones (e.g. "coming soon: recorded course"): a badge above
  // the intro, the intro itself and the message shown once someone is on the list
  waitlistBadge?: string;
  waitlistIntro?: string;
  waitlistSuccess?: string;
  outcomes?: string[];
  requirements?: string[];
  sessions?: TrainingSession[];
  // "كيفاش تسجل" steps; the section shows a "coming soon" line while empty
  registrationSteps?: string[];
  paymentMethods?: TrainingPaymentMethod[];
  program?: TrainingModule[];
  reviews?: TrainingReview[];
  // Screenshots of participants' messages (public/links/<…>/), shown as a masonry grid in "آراء المشاركين".
  // Crop out profile photos before adding one (originals stay in the git-ignored private/ folder).
  feedbackImages?: { src: string; width: number; height: number }[];
  // Shown after the "آراء المشاركين" title, e.g. "+40" (total messages received, not just the screenshots shown)
  reviewsCount?: string;
  faq?: TrainingFaq[];
  // "عندك سؤال؟" button (Telegram/WhatsApp chat link); block hidden when missing
  questionsHref?: string;
  // Username of the registration bot (no @), see automations/training-bot
  telegramBot?: string;
  // Sign-up form (Google Forms, Tally, ...); no href → "التسجيل يتفتح قريبا" button that isn't clickable
  signupHref?: string;
};

// Paid services next to the trainings (/services/<id>): 1:1 call, business automation. Every list is optional
// (its block is hidden when empty). The request button opens `requestHref` (Telegram username link).
type ServiceFact = {
  label: string;
  value: string;
  // Duotone icon of the fact card (same set as the training page's facts)
  icon?: "clock" | "video" | "user" | "file" | "tag";
};

type Service = {
  // Also the URL: /services/<id>
  id: string;
  // Short badge on top and on the /links card, e.g. "1:1"
  badge: string;
  // Card on /links
  cardTitle: string;
  cardDescription: string;
  title: string;
  description: string;
  // Shown on the /links card and in the price box
  price: string;
  priceNote?: string;
  duration?: string;
  facts?: ServiceFact[];
  // "واش تخرج بيه" / "واش نديرو"
  includedTitle?: string;
  included?: string[];
  steps?: string[];
  forWho?: string[];
  notFor?: string[];
  honestNote?: string;
  faq?: TrainingFaq[];
  requestLabel: string;
  requestHref: string;
  // Not linked from /links nor the header while true (the page still exists at /services/<id>)
  unlisted?: boolean;
  // Second, outlined button (e.g. LinkedIn for companies)
  secondary?: { label: string; href: string };
};

// Free resource pinned at the top of /links (e.g. a Notion guide). Title stays in the guide's language.
type FreeResource = {
  id: string; // analytics key (free-resource-click {resource})
  title: string; // Darja / Arabic (the guides are in Arabic)
  // Title on /en/links and /fr/links (falls back to the Arabic title)
  titles?: { en?: string; fr?: string };
  href: string;
};

type LinksProfile = {
  name: string;
  tagline: string;
  bio: string;
  imageUrl: string;
};

export type {
  Project,
  ProjectSectionType,
  QuoteType,
  Testimonial,
  TopicType,
  SocialPlatform,
  SocialLink,
  FeaturedReel,
  ReelStats,
  LinksProfile,
  FreeResource,
  CollaborationCta,
  Training,
  TrainingModule,
  TrainingReview,
  TrainingSession,
  TrainingPaymentMethod,
  TrainingFaq,
  Service,
  ServiceFact,
};
