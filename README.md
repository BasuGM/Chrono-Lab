# ChronoLab

![Node.js 22](https://img.shields.io/badge/Node.js-22-43853D?logo=nodedotjs&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white)
![TypeScript 7](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)
![React Router 7](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
![date-fns 4](https://img.shields.io/badge/date--fns-4-770C56)
[![Vite CI](https://github.com/BasuGM/Chrono-Lab/actions/workflows/ci.yml/badge.svg)](https://github.com/BasuGM/Chrono-Lab/actions/workflows/ci.yml)

**Same input. Different libraries.** ChronoLab is an interactive laboratory for comparing JavaScript date libraries side by side.

- **Run one input everywhere.** Format, parse, add, subtract, start/end of unit, diff, and convert time zones across date-fns, Day.js, and Luxon.
- **Inspect the edges.** Load DST spring-forward, leap day, month-end overflow, invalid dates, and zone offsets with one chip.
- **Choose with evidence.** Filter a feature matrix, estimate tree-shaken bundle size, or answer a short wizard and open the ranked pick in the Playground.

![ChronoLab hero illustration of a clock, calendar, and three comparison columns](docs/images/hero.jpg)

**Home.** The landing page opens the Playground or the decision Wizard, then teases Bundle.

Live site: [https://basugm.github.io/Chrono-Lab/](https://basugm.github.io/Chrono-Lab/)

## Quick start

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open [ChronoLab in development](http://localhost:5173/). Build and preview the production bundle with these commands.

```sh
npm run build
npm run preview
```

Open [the static preview](http://localhost:4173/). The build writes the site to `dist/` and copies `index.html` to `404.html` so client routes resolve on GitHub Pages.

## Screens

![ChronoLab home page with the ChronoLab title, subtitle, Open Playground, and Start Wizard](docs/images/home.jpg)

**Home.** A full-viewport hero with one primary action, then three quiet links into Playground, Bundle, and Wizard.

![Playground running a DST spring-forward format across date-fns, Day.js, and Luxon](docs/images/playground.jpg)

**Playground.** Set date, time, zone, locale, and operation, then Run. Each column shows the live output, a copyable snippet, and notes. Share writes the current comparison into the URL.

![Compare page with a filterable feature matrix and edge-case chips](docs/images/compare.jpg)

**Compare.** Filter libraries by style, immutability, tree-shaking, time zone, calendars, TypeScript, and status. The Edge-case Lab reuses the Playground columns.

![Bundle page with operation checkboxes and horizontal gzip size bars](docs/images/bundle.jpg)

**Bundle.** Toggle operations or apply Format only, Timezone dashboard, and Full calendar presets. Bars show precomputed gzip estimates.

![Wizard asking whether the project needs time zones](docs/images/wizard.jpg)

**Wizard.** One question per viewport, with a thin progress line. Answers score time zones, immutability, bundle budget, Temporal readiness, and calendars.

![Wizard ranked recommendation with Luxon first and links into Playground and Compare](docs/images/wizard-result.jpg)

**Wizard result.** The ranked list links into the Playground with a shareable query string, or back to the Compare matrix.

## Stack

| Area | Tools |
| --- | --- |
| Application | Vite, React, React Router |
| Language and styling | TypeScript, CSS Modules, design tokens |
| Date engines | date-fns, `@date-fns/tz`, Day.js, Luxon |
| Comparison data | Feature matrix, edge-case presets, bundle estimates, wizard scores |
| Delivery | oxlint, GitHub Actions, GitHub Pages |

## Architecture

ChronoLab is a client-only single-page app. Pages read shared input, adapters run each library in the browser, and the URL holds the Playground state.

```mermaid
flowchart TB
  subgraph ui [Pages]
    Home[Home]
    Playground[Playground]
    Compare[Compare]
    Bundle[Bundle]
    Wizard[Wizard]
  end

  subgraph shared [Shared input]
    Controls[Control bar]
    Chips[Edge-case chips]
    URL[URL search params]
  end

  subgraph runtime [In-browser runtime]
    Registry[Adapter registry]
    DateFns[date-fns]
    Dayjs[Day.js]
    Luxon[Luxon]
    Stubs["@internationalized/date, Temporal, Moment.js"]
  end

  Home --> Playground
  Home --> Wizard
  Playground --> Controls
  Playground --> Chips
  Controls --> URL
  Chips --> URL
  URL --> Registry
  Compare --> Registry
  Registry --> DateFns
  Registry --> Dayjs
  Registry --> Luxon
  Registry --> Stubs
  Wizard --> Playground
```

### Playground flow

Editing a field updates the query string. Results refresh when you click Run, pick an edge-case chip, or open a shared link.

```mermaid
sequenceDiagram
  actor User
  participant Bar as Control bar
  participant URL as URL state
  participant Registry as Adapter registry
  participant Grid as Result columns

  User->>Bar: Edit date, zone, locale, or operation
  Bar->>URL: Replace search params
  User->>Bar: Click Run
  Bar->>Registry: Pass PlaygroundInput
  Registry->>Registry: date-fns, Day.js, Luxon, stubs
  Registry->>Grid: Output, snippet, notes
  User->>URL: Share copies the current URL
```

### Wizard scoring

Each answer adds or subtracts library scores. The ranked list keeps Moment.js last when immutability is required.

```mermaid
flowchart LR
  Q1[Time zones] --> Score[Score libraries]
  Q2[Immutability] --> Score
  Q3[Bundle budget] --> Score
  Q4[Temporal readiness] --> Score
  Q5[Calendars] --> Score
  Score --> Rank[Ranked recommendation]
  Rank --> Playground[Open Playground]
  Rank --> Compare[Compare libraries]
```

## Libraries

| Library | Playground | Notes |
| --- | --- | --- |
| date-fns | Live | Modular functions, `TZDate` from `@date-fns/tz` |
| Day.js | Live | utc, timezone, and customParseFormat plugins |
| Luxon | Live | `DateTime` with IANA zones through Intl |
| @internationalized/date | Stub | Listed on Compare for calendars and `ZonedDateTime` |
| Temporal | Stub | Native cost is near zero; Bundle notes the polyfill |
| Moment.js | Stub | Marked legacy; mutable API |

Operations: format, parse, add, subtract, start of, end of, diff, convert zone.

## Verification

```sh
npm run lint
npm run typecheck
npm run build
```

CI builds both the origin-root site and the `/Chrono-Lab` Pages path.

## GitHub Actions and Pages

[Vite CI](.github/workflows/ci.yml) runs lint, type checks, and the static build on pushes and pull requests to `main`. It verifies both origin-root and Pages project-path builds.

[Deploy ChronoLab to Pages](.github/workflows/pages.yml) builds `dist/` with GitHub Pages’ configured base path and deploys it through the `github-pages` environment. It runs on pushes to `main` and can also be run manually from that branch. The repository’s Pages source is set under **Settings → Pages → Build and deployment → Source → GitHub Actions**. [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

To preview the project-site build locally, pass the same path to the build and preview.

```sh
BASE_PATH=/Chrono-Lab npm run build
BASE_PATH=/Chrono-Lab npm run preview
```

Open [the project-site preview](http://localhost:4173/Chrono-Lab/). For an origin-root build, omit the variable from both commands.
