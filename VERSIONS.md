# Nexus — Design Versions

A static prototype of the **Nexus AI outbound platform** UI, built across multiple design iterations. Each version is a self-contained branch on GitHub with the same 8 pages but a different design language.

> **Repo:** https://github.com/Raviejaneuzen/nexus-ai
> **Author:** Jaswanth S.
> **Last updated:** _<add date>_

---

## Pages covered (all versions)

| Page | File | Purpose |
|---|---|---|
| Dashboard | `dashboard.html` | KPIs, intent signals chart, plan usage, top roles & products |
| Lead Journey | `gtm.html` | Lead pipeline · conversation thread · outreach flow |
| New Run | `new-run.html` | Onboarding flow to index a new product/service URL |
| Bookings | `bookings.html` | Demo calendar + agenda + booking insights |
| Automations | `automation.html` | Schedule of automated lead-gen sequences |
| Inbox | `inbox.html` | Inbound replies triaged by AI intent |
| Reports | `reports.html` | Daily/weekly digest configuration + history |
| Analytics | `analytics.html` | Campaign performance · funnel · per-step breakdown |

---

## Version 1 — _Editorial Bento_

> **Branch:** `version1` · **Commit:** `cfff53b` · **PR / preview:** _<add link>_

### Design philosophy
A warm editorial publication aesthetic — like reading a magazine spread, not a SaaS dashboard. Big serif headlines, generous whitespace, lettered section markers, italic pull-quote subtitles.

### Key characteristics
- **Background:** Cream `#fbf8f3` with subtle dotted texture overlay
- **Typography:**
  - **Fraunces** (serif, weights 400–700, italics) — page titles, stat numbers, card labels
  - **Inter** — body, UI
- **Navigation:** Left **icon rail sidebar (82px wide)** with hover-expand → 220px
- **Cards:** Soft-shadow rounded cards in a **bento grid** layout (asymmetric, multi-size)
- **Accent palette:** Orange brand + warm secondary (plum, mustard, sky, berry) for avatars
- **Section markers:** Lettered chips (A, B, C…) in front of each card label
- **Active state:** Page nav uses subtle orange-tint fill

### What makes it distinctive
- Lots of `<em>` italic accent words inside page titles
- Numbered/lettered "editorial flourish" markers on every card
- Subtle paper-grain feel
- Generous 24px+ padding on cards

### Reference / inspirations
- _<add link to inspiration site>_
- _<add link to mood board>_
- _<add Figma file>_

### Deploy
**Render:** _<add live URL>_

### Screenshots
- _<add screenshot links>_

---

## Version 2 — _Refined SaaS × Editorial Hybrid_

> **Branch:** `version2` · **Commit:** `5c2a926` · **PR / preview:** _<add link>_

### Design philosophy
A Stripe/Notion-grade clean SaaS base with a touch of editorial warmth retained from v1. Pure white, generous, professional — but page titles and stat numbers still use Fraunces serif for character.

### Key characteristics
- **Background:** Pure white `#ffffff`
- **Typography:**
  - **Fraunces** — page titles, stat numbers, card-head titles only
  - **Inter** — body, UI, tags, buttons
  - **JetBrains Mono** — small labels, breadcrumbs
- **Navigation:** Left **icon rail sidebar (64px)** with hover-expand → 220px (push layout, no overlap)
- **Cards:** White surface with 1px `#ececef` border + 12px radius + subtle inset highlight
- **Buttons:** Black `btn-primary`, orange `btn-orange`, ghost variant
- **Tabs:** Segmented control inside a `paper-2` background tray
- **KPI hover:** Orange-tinted glow shadow + 1px lift
- **Color discipline:** Pure white bg, orange brand only, cool neutral grayscale text

### What makes it distinctive
- Best balance of "professional" + "approachable"
- Editorial italic emphasis still present but restrained
- Hover-expand sidebar is the signature interaction

### Reference / inspirations
- _<add link to Stripe Atlas / Notion reference>_
- _<add link to inspiration site>_

### Deploy
**Render:** _<add live URL>_

### Screenshots
- _<add screenshot links>_

---

## Version 3 — _Top Nav · Custom Per-Page Layouts_

> **Branch:** `version3` · **Commit:** `e94e864` · **PR / preview:** _<add link>_

### Design philosophy
Maximum information density and per-page domain-specific layouts. Top navigation frees up horizontal space below. Every major page got a fundamentally different structural template instead of a generic card grid.

### Key characteristics
- **Background:** Pure white with subtle top gradient haze (orange + slate radial blobs)
- **Typography:**
  - **Plus Jakarta Sans** — UI, page titles, stat numbers
  - **JetBrains Mono** — labels, breadcrumbs, data
  - No serif anywhere
- **Navigation:** **Top horizontal bar (60px)** with frosted blur — logo + "+ New run" CTA + 7 nav items inline + notifications + avatar
- **Active nav:** Subtle orange-soft pill background

### Per-page custom layouts (this is the v3 signature)

| Page | Custom pattern |
|---|---|
| **Dashboard** | Activity-feed timeline (replaces flat inbox list) · radial meter dials (replaces progress bars) · 3 sparkline product cards (replaces table) · tag-cloud roles (replaces bar chart) · funnel + AI insight + quick-action tiles |
| **Lead Journey** | **Kanban board** with 5 stage columns + lead cards (gradient avatars, score temperature `92°`, channel chips). Click any card → slide-in detail drawer with sequential reveal animation. List tab = full prospect-search w/ filter sidebar + data table |
| **New Run** | Animated orange orb hero + 3-step indicator + product/service choice cards + URL input with gradient CTA + recent runs list + floating chat bubble |
| **Bookings** | Dark gradient "Up next" hero with live countdown + week strip + hourly agenda timeline w/ "now" line + right rail insights stack (donut, sparkline, leaderboard) |
| **Automations** | Tabbed: **Schedule table** (default) + **Sequence builder** (step blocks · message editor · email envelope · rich-text toolbar) |
| **Inbox** | Triage hero w/ intent distribution bar + main conversation pane with **key-info extraction chips** + **AI suggestion carousel** (3 reply options) + right rail message queue |
| **Reports** | Email-style subscription cards (Daily / Weekly / Custom) + countdown banner + snapshot KPI tiles + dual-line chart + date-grouped delivery timeline |
| **Analytics** | KPI strip w/ inline sparklines + per-product **leaderboard** w/ rank badges + horizontal bars + treemap intent breakdown + per-step bars |

### What makes it distinctive
- No two pages look structurally similar — each page has a layout that matches its data model
- Heavy use of gradients on avatars, KPI bars, and CTAs (later toned down to orange-only)
- Live "now" indicators, sequential reveal animations, pulse dots
- Tab toggles wired up (Calendar/List, Board/List/Timeline, Schedule/Builder, Hot/Q&A/OOO filters)

### Reference / inspirations
- Linear · Vercel · Attio · Cron · HubSpot
- _<add link to reference 1>_
- _<add link to reference 2>_

### Deploy
**Render:** _<add live URL>_

### Screenshots
- _<add screenshot links>_

---

## Side-by-side comparison

| | v1 Editorial Bento | v2 Refined Hybrid | v3 Top Nav + Custom |
|---|---|---|---|
| Background | Cream + dots | Pure white | White + faint gradient |
| Title font | Fraunces serif | Fraunces serif | Plus Jakarta Sans |
| Body font | Inter | Inter | Plus Jakarta Sans |
| Numbers | Fraunces | Fraunces | Plus Jakarta + tabular |
| Mono font | — | JetBrains Mono | JetBrains Mono |
| Navigation | Icon rail, hover-expand | Icon rail, hover-expand | Horizontal top bar |
| Card style | Soft shadow + 16px radius | Hairline + 12px radius | Hairline + 14px radius, hover lifts |
| Buttons | Black pills | Black + orange filled | Orange filled, gradient on CTAs |
| Tabs | Segmented pills | Segmented pills | Segmented pills |
| Accents | Plum / mustard / sky / berry | Orange only | Multi-color → toned to orange |
| Per-page layout | Same bento everywhere | Same bento everywhere | **Custom per page** |
| Signature feel | Editorial magazine | Stripe-grade SaaS | Dense per-domain app |

---

## Tech stack (all versions)

- Static HTML + CSS + vanilla JS — no build step
- Google Fonts (Fraunces / Inter / Plus Jakarta Sans / JetBrains Mono)
- Each page is a single `.html` file sharing `styles.css` and `_shell.js`
- Sidebar/top-nav rendered by `_shell.js` injecting into `<div id="shell"></div>`
- Deployed as a **Static Site on Render** — Publish Directory `.`, no build command

### File structure
```
nexus-ai/
├── index.html         # redirect to dashboard
├── styles.css         # shared design tokens + components
├── _shell.js          # renders sidebar / top nav
├── dashboard.html
├── gtm.html
├── new-run.html
├── bookings.html
├── automation.html
├── inbox.html
├── reports.html
└── analytics.html
```

---

## How to switch versions locally

```bash
git checkout version1   # editorial bento
git checkout version2   # refined hybrid
git checkout version3   # top nav + custom layouts
```

## How to deploy a specific version on Render

1. Render dashboard → **New +** → **Static Site**
2. Connect repo: `Raviejaneuzen/nexus-ai`
3. **Branch:** `version1` | `version2` | `version3`
4. **Build command:** _(empty)_
5. **Publish directory:** `.`

---

## References & inspiration (shared across versions)

_<add the links you want to include — design references, Figma files, articles, screenshots>_

- _<reference 1>_
- _<reference 2>_
- _<reference 3>_

---

## Changelog

| Date | Version | Note |
|---|---|---|
| _<date>_ | v1 | Initial editorial bento |
| _<date>_ | v2 | Refined Stripe/Notion hybrid |
| _<date>_ | v3 | Top nav + 8 custom page layouts |

---

## Credits

Built by **Jaswanth S.** with [Claude Code](https://claude.com/claude-code).
