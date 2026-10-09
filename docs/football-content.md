# Add an attended match

Edit `src/data/football.ts`. Find Barcelona or México in `footballTeams`, then add an object to that team's `matches` array. Each match renders automatically with its score, stadium, location, and photos.

This is a template, not an actual attended match. Replace the text with your details:

```ts
{
  id: 'unique-match-id',
  opponent: 'Opponent name',
  opponentLogo: '/logos/football/opponent.svg', // Optional.
  competition: 'Friendly',
  favorite: false,
  opponentFirst: false, // True to display the opponent on the left.
  // date: 'YYYY-MM-DD', // Optional; use a real calendar date.
  score: null, // Replace with { team: 2, opponent: 1 } for a 2–1 result.
  stadium: 'Stadium name',
  location: 'City, country',
  note: 'Your memory of the match', // Optional.
  goals: [], // Optional: { minute: '43', scorer: 'Player name', side: 'team', assist: 'Assist name' }
  photos: [
    {
      src: '/football/your-photo.jpg',
      alt: 'Describe what is visible in your photo',
      caption: 'Optional photo caption',
    },
  ],
}
```

`score.team` always means the team whose card contains the match, regardless of whether it played at home or away. Leave `score: null` until you add the result. Use `photos: []` if photos are not ready; the match still displays correctly. Matches appear in array order.

Put your images in `public/football/`. A file at `public/football/your-photo.jpg` uses the URL `/football/your-photo.jpg`; no import is needed. You can add multiple photos, each with meaningful alt text. Missing images retain their frame with a “Photo unavailable” fallback.

The same team objects also support optional `why`, `moment`, and favorite `players` content. Empty fields remain hidden. The XI has its own data file, `src/data/lineup.ts`.

`goals` accepts `kind: 'penalty'` or `kind: 'own-goal'`. The `side` is the team receiving the goal, including an own goal. Only add `assist` when credited or verified. Goals appear in array order inside Match events. `sources` can contain `{ label, url }` entries, shown inside that dropdown.
