# TBC Arena Toolkit

A static GitHub Pages-ready web app for **World of Warcraft: The Burning Crusade arena**.

It includes:

1. **Arena Points Calculator**
   - Calculates estimated weekly points for 2v2, 3v3, and 5v5.
   - Applies TBC Anniversary bracket multipliers.
   - Checks the 10-games eligibility rule.
   - Shows which eligible bracket pays the most.
   - Includes a simple purchase/weeks planner.

2. **Arena Comp + Matchup Cheat Sheet**
   - TBC-only 2v2 and 3v3 comp notes.
   - Win condition, opener, target plan, danger points, and matchup quick plans.
   - Designed for fast between-queue review.

3. **Arena Macro Builder**
   - Focus macros.
   - Arena1/2/3 macros.
   - Party/self macros.
   - Set/clear focus macro.
   - Class-based spell suggestions.
   - Saved favorites using local storage.

## Static hosting

This app uses only:

- `index.html`
- `style.css`
- `script.js`
- `.nojekyll`

There is no backend, no API key, no build step, no npm, and no database.

## Data and source notes

This app is intentionally **TBC-only**.

Arena point rules are based on Blizzard's Burning Crusade Classic Anniversary arena points post, including:

- At least 10 games in a bracket are required for weekly eligibility.
- The weekly payout comes from the eligible bracket that gives the highest reward.
- 2v2 uses a 0.76 multiplier.
- 3v3 uses a 0.88 multiplier.
- 5v5 uses no reduction.

The comp and macro notes are seeded from high-rated TBC PvP educational sources, especially Skill Capped TBC Classic Anniversary Patch 2.5.5 tier lists and macro guides, plus widely used arena macro/focus concepts from Wowhead and classic focus macro references.

The matchup notes are intentionally practical summaries, not a promise of perfect play. TBC arena depends heavily on map, race, gear, season tuning, cooldown trades, and individual player skill.

## Privacy

All data is stored locally in the browser. Saved macro favorites are stored in `localStorage`. Nothing is uploaded anywhere.

## Deploy to GitHub Pages

1. Create a GitHub repository.
2. Upload all extracted files to the repository root.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose the `main` branch and `/ root` folder.
6. Save.
7. Open the GitHub Pages URL after deployment completes.

## How to use

### Arena Points Calculator

1. Enter your 2v2, 3v3, and 5v5 ratings.
2. Enter games played in each bracket.
3. The app marks eligible brackets and highlights the best payout.
4. Add current arena points and target item cost to estimate weeks remaining.

### Comp + Matchup Cheat Sheet

1. Pick 2v2 or 3v3.
2. Select your comp.
3. Review win condition, opener, target plan, and danger points.
4. Choose an enemy style/comp for a quick matchup plan.
5. Copy the matchup note for Discord or your arena partner.

### Macro Builder

1. Pick your class.
2. Pick a macro type.
3. Choose or type the spell name.
4. Copy the generated macro.
5. Save favorites locally if desired.

## Browser compatibility

Works in modern versions of:

- Chrome
- Edge
- Firefox
- Safari

Clipboard copy requires a modern browser. If clipboard access is blocked, the app attempts a fallback copy method.

## Disclaimer

This project is not affiliated with Blizzard Entertainment, Wowhead, Skill Capped, or any guide source. World of Warcraft and The Burning Crusade are trademarks of Blizzard Entertainment.
