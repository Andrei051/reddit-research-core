# Privacy & data handling

## Scope of Reddit data collected

- **Public post content only** — titles, selftext, URLs, subreddit, timestamps, post IDs
- **Fixed subreddit set** — finance-related communities (see README)
- **Bounded time window** — typically the past 7 days per search
- **No private or restricted content** — no access to private subreddits the account cannot already view

## What we do not collect or use

| Activity | Status |
|----------|--------|
| Private messages | **Not accessed** |
| Voting / downvoting | **Not performed** |
| Posting or commenting | **Not performed** |
| Moderation actions | **Not performed** |
| User profiling or tracking | **Not performed** |
| Cross-platform identity linking | **Not performed** |
| Personal data enrichment | **Not performed** |
| Selling or licensing Reddit data | **Not performed** |
| Training ML/AI models on Reddit content | **Not performed** |
| Bulk republication of Reddit threads | **Not performed** |

## Storage

- Raw API responses stored **locally** on the operator's machine
- Discovery artifacts are **separate** from canonical research records
- No cloud redistribution of Reddit content
- Credentials (`.env`) are never committed to version control

## Retention

- Raw snapshots retained for audit and reproducibility of triage decisions
- Review-queue files are disposable working artifacts
- No indefinite archive of full Reddit corpora

## Human review

All candidates pass through **analyst review** before any structured use in research. Automated output is treated as provisional hypotheses, not facts.

## Account

- Single Reddit account (`Live-Version-563`)
- Single script-type app (`signal-discovery`)
- No separate bot account

## Policy alignment

This workflow is designed to comply with Reddit's:

- [Responsible Builder Policy](https://support.reddithelp.com/hc/en-us/articles/42728983564564-Responsible-Builder-Policy)
- [Developer Terms](https://www.redditinc.com/policies/developer-terms)
- [Data API Terms](https://www.redditinc.com/policies/data-api-terms)

See [COMPLIANCE.md](./COMPLIANCE.md) for a concise checklist.

## Contact

Questions about this data-handling posture may be directed via the Reddit Data Access Request process or to the repository maintainer.
