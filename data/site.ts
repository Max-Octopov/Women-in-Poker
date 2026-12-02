// Single place for every link and fact used on the page.
// TODO markers = waiting on answers from Victoria.

export const site = {
  name: "Women in Poker",
  url: "https://go.octopipoker.ai/women-in-poker/",
  tagline: "A global poker community for women",
  description:
    "Women in Poker is a global community for women who play poker, inside Octopi Poker: free coaching in monthly video lectures with Victoria Livschitz, the My First Solver course, weekly practice, a private Discord and an Octopi group. Included with any paid Octopi plan. Founded by Octopi Poker and Ladies of the Hippodrome League.",

  // All "Join now" buttons. TODO: confirm with Victoria.
  joinUrl: "https://octopipoker.ai/groups/invite/t_TD1IRiWFiP7XOchKRn5A",
  promoCode: "Poker4Women",
  discordUrl: "https://discord.gg/HrKaazAWGf",
  pricingUrl: "https://octopipoker.ai/pricing",

  lecture: {
    rule: "First Wednesday of every month",
    timePT: "10:00 AM PT",
    // 10:00 PST = 18:00 UTC. All dates below fall in PST (DST starts Mar 14, 2027).
    datesUtc: [
      "2026-12-02T18:00:00Z",
      "2027-01-06T18:00:00Z",
      "2027-02-03T18:00:00Z",
      "2027-03-03T18:00:00Z",
    ],
  },
} as const;

// Octopi plans shown in the membership section. Prices as on octopipoker.ai/pricing (Dec 1, 2026).
// Any paid plan gets a member into the group (code Poker4Women at checkout, or the invite link).
const checkout = (productId: string) =>
  `https://octopipoker.ai/pricing/checkout?cart_items=${encodeURIComponent(JSON.stringify([{ productId, quantity: 1 }]))}&cart_force=true`;

// What Octopi Poker is — short tour for the platform section (wording from Octopi's own pages).
export const platform = [
  { title: "The Trainer", text: "Practice preflop and postflop spots in ChipEV or ICM against a GTO opponent." },
  { title: "Sim Library", text: "Preflop ranges, postflop sims, aggregate reports and range maps." },
  { title: "The Vault", text: "18,000+ hands from Triton, PokerGO and the WSOP to replay and test yourself on." },
  { title: "Octopi Academy", text: "Courses with videos, drills and quizzes from top tournament coaches." },
] as const;

export const plans = [
  {
    name: "90 Days for $90",
    featured: true,
    badge: "Best value · New users",
    price: "$90",
    per: "/90 days",
    yearly: "",
    line: "Full Professional plan + My First Solver and 3 bonus courses. Just $1 a day.",
    cta: "Start for $90",
    href: checkout("professional-90-days"),
  },
  {
    name: "Personal",
    featured: false,
    badge: "",
    price: "$25",
    per: "/month",
    yearly: "$160",
    line: "Ranges, trainer drills and hand review for small-stakes tournaments.",
    cta: "Choose Personal",
    href: site.pricingUrl,
  },
  {
    name: "Professional",
    featured: false,
    badge: "",
    price: "$75",
    per: "/month",
    yearly: "$600",
    line: "Everything in Personal, plus ICM, final tables and the full Vault.",
    cta: "Choose Professional",
    href: site.pricingUrl,
  },
] as const;

// The education program that comes with membership — five parts.
export const program = [
  {
    n: "I",
    title: "My First Solver Course",
    tag: "Free course",
    text: "Free for members. Learn solver study from scratch.",
  },
  {
    n: "II",
    title: "Monthly Video Lectures",
    tag: "Free coaching · Recorded",
    text: "Live with Victoria. Recorded for members.",
  },
  {
    n: "III",
    title: "Weekly Homework Study",
    tag: "Drills & quizzes",
    text: "Drills and quizzes to practice.",
  },
  {
    n: "IV",
    title: "Private Community Discord",
    tag: "Members only",
    text: "Ask questions. Talk hands with other women.",
  },
  {
    n: "V",
    title: "Private Octopi Group",
    tag: "Inside Octopi Poker",
    text: "Your study space inside Octopi Poker.",
  },
] as const;

export const people = [
  {
    initials: "VL",
    name: "Victoria Livschitz",
    role: "Your Coach",
    org: "Octopi Poker",
    photo: "images/coach-victoria.webp",
    photoClass: "",
    points: [
      { icon: "octopus", text: "Co-Founder of Octopi Poker" },
      { icon: "spade", text: "Professional Poker Player" },
      { icon: "trophy", text: "$3.3 Million Career Winnings" },
      { icon: "star", text: "4 PGT / EPT Titles" },
    ],
  },
  {
    initials: "KC",
    name: "Kerryjane Craigie",
    role: "Co-founder and Partner",
    org: "Ladies of the Hippodrome League",
    photo: "images/coach-kerryjane.webp",
    // source photo has a cream rounded frame baked in — zoom slightly to crop it out
    photoClass: "scale-[1.07]",
    points: [
      { icon: "spade", text: "Director of Poker, Hippodrome Casino, London" },
      { icon: "star", text: "PokerStars Team Ambassador for Women" },
      { icon: "globe", text: "WPA - Vice President, International" },
      { icon: "people", text: "Connecting women players in the UK, Europe and beyond" },
    ],
  },
] as const;

export const faq = [
  {
    q: "Who can join?",
    a: "Women from anywhere in the world, at any level — from your first hands to years at the table. There are no experience requirements.",
  },
  {
    q: "Do I need an Octopi membership?",
    a: "Yes. Women in Poker runs inside Octopi Poker, so you need a paid Octopi plan — any plan works. The coaching and the My First Solver course are free for members; there's nothing extra to pay on top of your plan.",
  },
  {
    q: "Which Octopi plan should I choose?",
    a: [
      "New to Octopi? Start with 90 Days for $90: three months of the full Professional plan plus My First Solver and three bonus MTT courses — just $1 a day, our best value.",
      "Prefer a regular plan? Personal is $25/month ($200/year) and Professional is $75/month ($600/year).",
    ],
  },
  {
    q: "Is there an additional cost to join the Women in Poker program?",
    // Paragraphs; the promo code is rendered bold.
    a: [
      "No. The Women in Poker program is included with any paid Octopi plan. It includes full access to the My First Solver course, monthly video lectures, weekly study assignments, and a private women's study group.",
      "If you already have a paid plan, there's nothing extra to pay. If you're not yet a member, just sign up for a plan using the code Poker4Women at checkout.",
    ],
  },
  {
    q: "I already have an Octopi plan. How do I join?",
    a: "Just click Join now or scan the QR code — the invite link gets you straight in. Entering the code Poker4Women at checkout works too.",
  },
  {
    q: "What happens after the 90 days?",
    a: "The offer renews as Professional Monthly at the standard rate ($75/month). You can switch to Personal or cancel anytime in your account settings — you stay in Women in Poker as long as you have any paid Octopi plan.",
  },
  {
    q: "Is this a poker course?",
    a: "Not exactly. Women in Poker is a community first — a place to meet, talk and play with other women. Membership comes with an education program: a starter course, monthly lectures and weekly practice.",
  },
  {
    q: "When are the lectures?",
    a: "On the first Wednesday of every month at 10:00 AM Pacific Time, starting December 2, 2026. Dial-in details are sent to members separately, and recordings are shared after each session.",
  },
  {
    q: "How do I join the Discord?",
    a: "Our private Discord is where the community talks hands, asks questions and keeps in touch between lectures. Join here:",
    link: { href: site.discordUrl, label: "discord.gg/HrKaazAWGf" },
  },
  {
    q: "Can I leave?",
    a: "Of course. Leave the group whenever you like. If you cancel your Octopi plan, you leave Women in Poker too.",
  },
] as const;
