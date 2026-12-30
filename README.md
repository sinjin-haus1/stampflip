# StampFlip 🪨

**Faceless AI video generator for stamped concrete contractors.**

Upload before/after photos of a stamped concrete install → get a faceless, narration-backed
before/after video optimized for TikTok, Reels, and Shorts. No face time, no editing skills.

> *"This slab was cracked and stained. Watch what it is now."*
> — StampFlip auto-generated narration hook

---

## Why This Niche

Stamped concrete is one of the most satisfying transformation formats on short-form video, and
the before/after gap is enormous: a cracked, weedy, bare-gray slab becomes a textured ashlar
patio in a single video.

**Live view-count evidence (YouTube, verified Dec 30 2026 via `yt-dlp` flat-playlist):**

| Search | Top view counts |
|---|---|
| `stamped concrete patio installation` | 4.91M · 5.54M · 4.70M · 641K · 85K |
| `concrete patio makeover` | 4.91M · 2.66M · 4.91M · 280K · 224K |
| `stamped concrete patio before and after` | 3.38K · 227K · 41K · 1.16K · 641K |
| `concrete driveway before and after` | 6.14M · 7.89M · 1.01M · 1.49K |
| `paver patio installation before and after` (adjacent comparator) | 2.32M · 1.45M · 845K · 629K |

**Rejected comparators:** roof replacement before/after (max 153K views — the vertical is
dead), screen porch installation (max 509K, low ceiling), outdoor kitchen build (max 932K,
DIY-skewed).

**TikTok tags in play:** `#stampedconcrete` · `#concretepatio` · `#patiodesign` ·
`#concretedriveway` · `#hardscape` · `#beforeandafter` · `#satisfyingprocess` ·
`#homeimprovement`

**Why it works as a product:**

- **Zero audience mismatch.** Every stamped concrete contractor already shoots the before and
  the after — usually from a drone. The raw material already exists and is already vertical video.
- **A finished patio is the only ad that matters.** For this buyer, the transformation *is* the
  sales pitch. A homeowner signs a $6K–$25K install after seeing the yard go from cracked slab
  to stamped ashlar.
- **The work is inherently faceless.** Forming, rebar, matting, stamping, coloring, curing,
  sealing — no presenter needed. Perfect for a faceless model.
- **High ticket, real budget.** A $6K–$25K patio means one extra closed job per month pays for
  this many times over.
- **Zero coverage in the portfolio.** No existing app serves concrete contractors — the 80-app
  portfolio covers auto detail, HVAC, tint, pool, lawn, turf, pressure washing, pet, hair, brow,
  lash, nail, tattoo, teeth, golf, combat, flooring, cabinet refinishing and more.

---

## Stack

- **Backend:** NestJS 11 · TypeScript · MongoDB (Mongoose) · GraphQL (Apollo) · JWT
- **Media:** FFmpeg pipeline · TTS narration service · Cloudinary upload
- **Frontend:** Next.js · React · Material UI (dark theme) · Apollo Client
- **Publishing:** TikTok · Instagram Reels · YouTube Shorts (social accounts module)

---

## Core Features

- **Concrete job intake** — job type (install / replace / resurface / seal / stamp / repair),
  stamp pattern (ashlar, brick, flagstone, fish scale, wood grain, stone, paver, slab), project
  style (patio, driveway, walkway, entryway, courtyard, pool deck, commercial), before/after
  images, location.
- **One-click faceless video generation** — 6 render styles:
  `PATIO_REVEAL`, `DRONE_TRANSFORM`, `STAMP_DETAIL`, `COLOR_SEAL`, `BEFORE_AFTER`,
  `FULL_PROJECT_REVEAL`; aspect ratios 9:16 / 1:1 / 16:9.
- **Narration that sells the job** — TTS hooks written for stamped concrete contractors, not
  generic home-improvement filler.
- **Trending caption + hashtag library** — per-style captions carrying `#stampedconcrete`,
  `#concretepatio`, `#patiodesign`.
- **Social publishing** — connect TikTok / Instagram / YouTube and publish straight from the
  dashboard.
- **Stripe billing** — Starter / Pro / Team subscriptions with Stripe Checkout, webhook-driven
  subscription state, customer portal, and per-plan monthly video quota enforced on generation.
- **Deployment pipeline** — GitHub Actions CI (typecheck + jest + `next build`), Render blueprint
  for API + static frontend, Dockerfile for container deploys.
- **Launch assets** — landing page copy, cold email / DM / phone scripts, 30-day launch plan and
  activation checklist in `LAUNCH.md`.

---

## Billing

```graphql
query { plans { tier name priceMonthly monthlyVideoQuota features } }
query { myQuota { allowed used limit tier } }
mutation { createCheckoutSession(tier: PRO) { url } }
```

Set `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` and the three `STRIPE_PRICE_*` ids in `.env`.
Without a Stripe key the API still runs and returns a local checkout URL, so the flow is testable
in development.

---

## Getting Started

```bash
# Backend
npm install
cp .env.example .env
npm run start:dev        # http://localhost:4000/graphql

# Frontend
cd frontend
npm install
npm run dev              # http://localhost:3000
```

**Environment:** `MONGODB_URI`, `JWT_SECRET`, `CLOUDINARY_*`, `OPENAI_API_KEY` (TTS),
`TIKTOK_*` / `INSTAGRAM_*` / `YOUTUBE_*` for publishing, `STRIPE_*` for billing.
See `.env.example`.

---

## API (GraphQL)

```graphql
mutation {
  createStampJob(input: {
    jobType: INSTALL
    stampPattern: ASHLAR
    projectStyle: PATIO
    beforeImageUrl: "https://..."
    afterImageUrl: "https://..."
  }) { _id }
}

mutation {
  generateVideo(input: {
    stampJobId: "<job id>"
    beforeImageUrl: "https://..."
    afterImageUrl: "https://..."
    style: DRONE_TRANSFORM
    aspectRatio: R9_16
  }) { _id status outputUrl }
}
```

---

## Revenue Model

| Plan | Price | Includes |
|---|---|---|
| Starter | $49/mo | 15 videos/mo |
| Pro | $99/mo | 40 videos/mo + auto-posting |
| Team | $249/mo | 3 seats + API access |

~50–100 Pro subscribers → $5K–$10K/mo.

---

## License

MIT
