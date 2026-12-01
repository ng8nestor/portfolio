export type Profile = {
  name: string
  university: string
  graduation: string
  email: string
  about: string | null
  aboutPrompt: string
  /** A line from the about copy, set large as a pull quote. */
  pullQuote: string
  /** Root URL of a résumé PDF in public/, or null to hide every résumé link. */
  resume: string | null
  /** How this site was made, shown in the footer and the README. */
  siteNote: string
  /** Project ids the footer points to for hands-on engineering work. Each needs a repo in projects.ts. */
  engineeringWork: string[]
  links: { label: string; href: string }[]
}

export const profile: Profile = {
  name: 'Nestor Gonzalez',
  university: 'Montclair State University',
  graduation: 'January 2027',
  email: 'ng8.nestor@gmail.com',
  about: `I'm Nestor, a Computer Science student at Montclair State University, graduating in January 2027.

I build software for problems that are widespread but under-served — the ones common enough that everyone shrugs at them, and unglamorous enough that nobody's built the good version. My current project is a debt payoff tool for people carrying high-interest credit card balances. Millions of people are in that position, and most tools built for them stop at categorizing what they already spent. Mine starts somewhere more useful: what that balance is quietly costing you every month, and exactly how much sooner it ends if you change something.

I'm drawn to the point where engineering meets design. A correct answer presented badly is still a bad answer, so I spend real time on typography, spacing, and restraint — and I'd rather ship something small and finished than something large and half-built.

Right now I'm working toward a full-time software engineering role, with an interest in AI and backend systems. Outside of code, I follow soccer closely enough that it's turned into a machine learning project.`,
  aboutPrompt: 'TODO: 100–150 words in your own voice. What pulled you into computer science? What kinds of problems do you like working on? Connect one thing outside of code to the way you think. End with what you want to do next.',
  pullQuote: 'A correct answer presented badly is still a bad answer.',
  // TODO: Add your résumé PDF to public/ (for example public/resume.pdf) and set this to '/resume.pdf'.
  resume: null,
  siteNote: 'Built with Claude Code as an experiment in AI-assisted development.',
  engineeringWork: ['nest-finance', 'reprise'],
  links: [
    { label: 'GitHub', href: 'https://github.com/ng8nestor' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nestorgonzalez8' },
    { label: 'YouTube', href: 'https://www.youtube.com/@ng8.nestor' },
    { label: 'Spotify', href: 'https://open.spotify.com/user/tetor.ng' },
  ],
}
