export type Project = {
  id: string
  name: string
  tagline: string
  status: 'live' | 'wip'
  category: string
  description: string[]
  /** Short product claims, each drawn from the description. Shown as feature tiles on the live project. */
  highlights?: { title: string; body: string }[]
  /** Interface and visual choices, in your own words. Rendered beside technical decisions when present. */
  designDecisions?: { title: string; body: string }[]
  technicalDecisions: { title: string; body: string }[]
  stack: string[]
  repo?: string
  demo?: string
  /** 'private' when the live app sits behind a sign-in only you can pass. The repo then leads and the live link is labeled. */
  demoAccess?: 'public' | 'private'
  logo?: string
  logoBackground?: string
  media?: { src: string; alt: string }
}

export const projects: Project[] = [
  {
    id: 'nest-finance', name: 'nest finance', status: 'live', category: 'Personal finance',
    tagline: 'Debt payoff planner that shows you what interest is actually costing you.',
    repo: 'https://github.com/ng8nestor/nest-finance',
    // /demo is the public dashboard with sample cards; the root URL is the sign-up page.
    demo: 'https://nest-finance-nine.vercel.app/demo',
    logo: '/logos/brand%20copy/nest-logo.png',
    media: {
      src: '/media/nest-finance-demo.gif',
      alt: 'Screen recording of the nest finance dashboard: the interest bleed meter shows $357.95 a month in interest leaving your pocket ($4,295.40 over a year), above a credit-used bar at 51% and a choice between avalanche and snowball payoff strategies.',
    },
    stack: ['React', 'Vite', 'Supabase (Postgres, Auth, Row Level Security)', 'Recharts', 'Vercel'],
    description: [
      'A personal finance app for people carrying balances across several credit cards. You add your cards with their balances, APRs, and minimums, and nest finance models what happens next: how much interest each card is bleeding per month, which one to attack first, and how the payoff date moves when you change what you pay.',
      'The core of it is the Debt Command Center. It ranks your cards by both avalanche (highest APR first) and snowball (smallest balance first), then runs a month-by-month amortization forward so you can see the two strategies diverge instead of just being told which is mathematically optimal.',
    ],
    highlights: [
      { title: 'Interest, made visible.', body: 'See how much interest each card is bleeding every month, not just what you already spent.' },
      { title: 'Avalanche or snowball.', body: 'Cards ranked by highest APR and by smallest balance, side by side.' },
      { title: 'Watch the date move.', body: 'A month-by-month amortization shows how your payoff date shifts when you change what you pay.' },
    ],
    // TODO: Add 1–3 design decisions in your own words (layout, color, what you cut). They render next to the technical decisions.
    designDecisions: [],
    technicalDecisions: [
      { title: 'The database is the security boundary.', body: 'Authorization lives in the database, not the application. Every table has Row Level Security policies keyed to auth.uid(), so Postgres itself refuses to return another user’s rows. The application never filters by user ID, because a filter you can forget isn’t a security boundary. I verified isolation by signing into a second account in a private window and confirming an empty card list rather than assuming the policies worked.' },
      { title: 'Money stays decimal.', body: 'Money is numeric(12,2) throughout, never a float. Floating-point cents drift, and a debt payoff simulator that’s off by a penny per month compounds into a wrong payoff date.' },
    ],
  },
  {
    id: 'reprise', name: 'reprise', status: 'live', category: 'Applied AI',
    logo: '/logos/reprise_logo%20copy.png', logoBackground: '#C54C6D',
    tagline: 'A daily review for the highlights in my physical books.',
    repo: 'https://github.com/ng8nestor/reprise',
    demo: 'https://reprise-five-kappa.vercel.app',
    demoAccess: 'private',
    stack: ['TypeScript', 'React', 'Claude API', 'Supabase', 'Zod', 'Vercel'],
    description: [
      "A capture-and-review app for the books I read on paper. I photograph a highlighted page, and Claude's vision API extracts each passage, its highlighter color, and my handwritten margin codes: pink for the claim, yellow for the evidence, pen codes like RCT or n= for what kind of evidence it is. I correct anything it got wrong, then save.",
      'Each day it resurfaces 5–10 highlights using spaced repetition, so passages I already know come back less often. I measured the extraction against human-corrected labels: on 16 held-out pages (42 highlights), it found 97.6% of the highlights with 91.1% precision.',
    ],
    technicalDecisions: [],
  },
]
