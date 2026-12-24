import { CollaborationCta, FeaturedReel, FreeResource, LinksProfile, SocialLink } from "@/data/types";

// Content of the /links page (link in bio). Edit this file only, the page updates itself.

export const linksProfile: LinksProfile = {
  name: "Abdelouadoud Mahdaoui",
  tagline: "AI & Tech Content Creator",
  bio: "Salem 👋 Ana Ouadoud, a software engineer living in France and a tech & AI content creator.",
  // 256 px WebP (5 KB) served as is (unoptimized): no Image Optimization use on /links and its pages
  imageUrl: "/shared/avatar-256.webp",
};

// Free guides on /links, right after the follower count (newest first; empty array = section hidden)
export const freeResources: FreeResource[] = [
  {
    id: "style-analysis",
    title: "برومبت style analysis باطل ب chatgpt",
    titles: { en: "Free style analysis prompt for ChatGPT", fr: "Prompt gratuit d'analyse de style pour ChatGPT" },
    href: "https://app.notion.com/p/42012db82f6a814fadebe2e6e0f385b2",
  },
  {
    id: "book-3d",
    title: "تحويل أي كتاب إلى كتاب تفاعلي 3D",
    titles: { en: "Turn any book into an interactive 3D book", fr: "Transformer n'importe quel livre en livre interactif 3D" },
    href: "https://app.notion.com/p/41512db82f6a81ec8f30f5c093bca8be",
  },
  {
    id: "scholarships",
    title: "قائمة البلدان و الجامعات التي تعطي منح للدراسة في الخارج",
    titles: {
      en: "Countries and universities offering scholarships to study abroad",
      fr: "Pays et universités qui offrent des bourses pour étudier à l'étranger",
    },
    href: "https://abdelouadoudmahdaoui.notion.site/44012db82f6a81c090b1ffd54822ddf4",
  },
];

export const collaboration: CollaborationCta = {
  // Hidden for now (spam). Put the address back to show the button again.
  // email: "abdelouadoud.mahdaoui.pro@gmail.com",
  email: "",
  label: "Collaborate with me",
  subject: "Collaboration request",
};

// - `comingSoon: true` shows a greyed "Soon" item that isn't clickable.
export const linksSocials: SocialLink[] = [
  {
    platform: "instagram",
    label: "Instagram",
    handle: "@abdelouadoud.mahdaoui",
    href: "https://www.instagram.com/abdelouadoud.mahdaoui/",
    // Fallback only: /links shows the daily count from igstats (lib/instagram-followers.ts)
    followers: 11349,
  },
  {
    platform: "facebook",
    label: "Facebook",
    handle: "Abdelouadoud Mahdaoui",
    href: "https://www.facebook.com/abdelouadoud.mahdaoui",
    followers: 20430,
  },
  {
    platform: "tiktok",
    label: "TikTok",
    handle: "@abdelouadoud_8",
    // Hidden for now (no href = hidden), so the training card sits higher on /links
    // href: "https://www.tiktok.com/@abdelouadoud_8",
    followers: +1000,
  },
  // {
  //   platform: "snapchat",
  //   label: "Snapchat",
  //   handle: "@abdelwadoud_8",
  //   href: "https://www.snapchat.com/@abdelwadoud_8",
  // },
  {
    platform: "linkedin",
    label: "LinkedIn",
    handle: "Abdelouadoud Mahdaoui",
    href: "https://www.linkedin.com/in/abdelouadoud-mahdaoui/",
    followers: +1176,
  },
  // Not launched yet: add the href to show them (or `comingSoon: true` for a "Soon" badge)
  { platform: "telegram", label: "Telegram" },
  { platform: "youtube", label: "YouTube" },
];

export const featuredReels: FeaturedReel[] = [
  {
    id: "Dde4utyo5Jd",
    title: "إختصارات لازم أي طالب يعرفها",
    description: "4 إختصارات chatgpt راح تبدلك طريقة دراستك",
    imageUrl: "/links/reels/Dde4utyo5Jd.jpg",
    href: "https://www.instagram.com/p/Dde4utyo5Jd/",
    tag: "AI",
    stats: { views: 380000, likes: 7700, comments: 3600 },
  },
  {
    id: "DdmqbYyIMbW",
    title: "أفضل أدوات الذكاء الإصطناعي - الجزء 2",
    description: "مقارنة أفضل أدوات الذكاء الإصطناعي لي راح تسهل عليك حياتك",
    imageUrl: "/links/reels/DdZzfuWIT4d.jpg",
    href: "https://www.instagram.com/p/DdmqbYyIMbW/",
    tag: "AI",
    stats: { views: 607000, likes: 15507, comments: 1720 },
  },
  // {
  //   id: "DdZzfuWIT4d",
  //   title: "أفضل أدوات الذكاء الإصطناعي - الجزء 1",
  //   description: "مقارنة أفضل أدوات الذكاء الإصطناعي لي راح تسهل عليك حياتك",
  //   imageUrl: "/links/reels/DdZzfuWIT4d.jpg",
  //   href: "https://www.instagram.com/p/DdZzfuWIT4d/",
  //   tag: "AI",
  //   stats: { views: 106000, likes: 2808, comments: 411 },
  // },
];
