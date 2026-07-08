# Architecture

## Overview

Read-only Reddit Data API access supports the **discovery** layer of a private payment-operations research programme. Reddit is one source among several (e.g. FOS decisions, LinkedIn). Discovery output is provisional until a human analyst reviews it.

```
┌─────────────────┐
│   Reddit API    │  OAuth2 · read-only subreddit search
│ oauth.reddit.com│  bounded volume · fixed subreddit set
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│Search & Collect │  Curated query list · caps per run
│                 │  Raw JSON snapshots (local only)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Review Queue   │  Deterministic heuristics (no ML)
│                 │  CSV/JSON candidate list for triage
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Analyst       │  Approve · reject · hold · duplicate
│ Classification  │  Pattern assignment to frozen atlas
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│Research Metrics │  Programme-level counts & calibration
│                 │  No bulk export or republication
└─────────────────┘
```

## Components

### 1. API client (`reddit-fetch.example.js`)

- Authenticates via OAuth2 password grant (script app)
- Calls `GET /r/{subreddit}/search` on `oauth.reddit.com`
- Respects per-run caps (subreddits, queries, posts)
- Writes immutable raw snapshots to local disk
- Does **not** post, vote, message, moderate, or follow users

### 2. Filter / scoring (private repo)

- Rule-based inclusion and exclusion phrases
- Subreddit weighting and deduplication
- Outputs a review queue — not canonical research data

### 3. Analyst gate (private repo)

- Every candidate manually reviewed
- Promotion to structured research records is rare and deliberate
- Rejected patterns logged for calibration, not for republication

### 4. Research metrics (private repo)

- Aggregate discovery rate, compression, classification stability
- Used for programme health monitoring, not product features

## Boundaries

| Layer | Reddit data role |
|-------|------------------|
| Discovery | Source of candidate hypotheses |
| Review queue | Disposable working set |
| Canonical research | Analyst-curated summaries; not a Reddit mirror |
| Metrics | Counts and rates only |

## Why not Devvit?

[Reddit Developer Platform (Devvit)](https://developers.reddit.com/) targets apps **hosted on Reddit** (games, mod tools, community widgets). This workflow is a **local CLI pipeline** that exports candidates for offline human review. Devvit does not replace that architecture.

## Volume controls

Typical weekly run limits:

- ≤ 6 subreddits
- ≤ 20 posts per query
- ≤ 200 posts total per run
- ≥ 1 s delay between API requests

Runs are manual or scheduled at low frequency (approximately weekly).
