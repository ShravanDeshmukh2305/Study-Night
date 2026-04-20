# Study Night

A digital flashcard study application for the modern world. Create, browse, and study flashcard sets — anywhere, anytime.

---

## Tech Stack

- **HTML / CSS / JavaScript** — Vanilla front-end application
- **Parcel** — Bundler for building and optimizing assets
- **Gulp** — Task automation (build, test)
- **Mocha + Chai** — Unit testing
- **Cypress** — End-to-end testing
- **ESLint** — Linting
- **Prettier** — Code formatting

---

## Environment Setup

### Mac / Linux
```bash
curl -fsSL https://fnm.vercel.app/install | bash
source ~/.bashrc
fnm use --install-if-missing 20
node -v
npm -v
```

### Windows (PowerShell)
```powershell
winget install Schniz.fnm
fnm env --use-on-cd | Out-String | Invoke-Expression
fnm use --install-if-missing 20
node -v
npm -v
```

---

## Installation

```bash
npm install
```

---

## Running the Application

### Serve with Parcel dev server (via Gulp):
```bash
npm run gulp
```

Then open **http://localhost:1234** in your browser.

### Build only (production bundle → `dist/`):
```bash
npm run gulp:build
# or directly:
npm run build
```

---

## Running Tests

### Unit tests (Mocha):
```bash
npm run gulp:test
# or directly:
npm test
```

### End-to-end tests (Cypress):
> **Requires the Parcel dev server running in a separate terminal first.**

Terminal 1:
```bash
npm run start
```

Terminal 2 (headless):
```bash
npm run gulp:cypress
```

Or open the Cypress interactive UI:
```bash
npx cypress open
```

---

## Project Structure

```
study-night/
├── index.html              # App entry point
├── data/
│   └── data.js             # Initial flashcard data
├── src/
│   ├── index.js            # Navigation + initialization
│   ├── shuffle.js          # Fisher-Yates shuffle (fixed + linted)
│   ├── utilityRenderFunctions.js  # DOM helper functions (fixed + linted)
│   ├── homePage.js         # Home page renderer
│   ├── aboutPage.js        # About page renderer
│   ├── cardSetsPage.js     # Card sets list page
│   ├── cardsPage.js        # Flashcard viewer with flip animation
│   ├── createSet.js        # Create set form logic
│   ├── createCard.js       # Create card form logic
│   └── errors.js           # Error display helper
├── styles/
│   ├── style.css           # Global styles
│   ├── about.css           # About page (optimized selectors)
│   ├── flipcard.css        # Flip card + card sets (optimized selectors)
│   ├── form.css            # Form styles (removed duplicates)
│   ├── home.css            # Home page styles
│   └── navigationMenu.css  # Navigation (optimized selectors)
├── images/
│   ├── aboutImage.png
│   └── homePage.png
├── test/
│   └── shuffle.js          # Mocha unit tests for shuffle()
├── cypress/
│   ├── e2e/
│   │   ├── navigation.cy.js  # Navigation E2E tests
│   │   └── form.cy.js        # Form E2E tests (happy + unhappy paths)
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── gulpfile.js             # Gulp tasks: default, build, test, cypress
├── cypress.config.js       # Cypress configuration
├── eslint.config.js        # ESLint rules
├── .prettierrc             # Prettier configuration
└── package.json
```

---

## CSS Optimization Notes

CSS selectors were manually simplified as required by the project rubric:

| File | Before | After |
|---|---|---|
| `about.css` | `body main div .aboutContainer` | `.aboutContainer` |
| `about.css` | `body main div .textContainer h2` | `.textContainer h2` |
| `flipcard.css` | `body main div .cardSets` | `.cardSets` |
| `flipcard.css` | `body main div .cardContainer` | `.cardContainer` |
| `flipcard.css` | `body main div .cardPageContainer` | `.cardPageContainer` |
| `navigationMenu.css` | `body header` (duplicate width) | `header` (single width) |
| `form.css` | Three duplicate `form {}` blocks | One clean `form {}` block |

---

## ESLint Rules Configured

- `no-var` — Disallows `var`; enforces `const` / `let`
- `no-unused-vars` — Flags unused variables
- `semi` — Requires semicolons
- `prefer-const` — Requires `const` where variable is never reassigned
- `eqeqeq` — Requires strict equality (`===`)
- `no-console` — Warns on `console` statements
