# Compliance checklist

Summary of how this project aligns with Reddit developer policies. Full detail in [privacy.md](./privacy.md) and [architecture.md](./architecture.md).

## Use case

- [x] Non-commercial operational research
- [x] Single developer, single Reddit account
- [x] Read-only Data API access via OAuth
- [x] Not a Devvit / on-platform application
- [x] Not moderation tooling

## Data API boundaries

- [x] Explicit approval requested before API use
- [x] Descriptive User-Agent on all requests
- [x] Rate limits respected (delay between requests; low weekly volume)
- [x] No scraping of logged-out `.json` endpoints at scale
- [x] No use of Reddit data to train ML/AI models
- [x] No commercialization or resale of Reddit data
- [x] No republication of Reddit content beyond fair internal research reference

## On-platform behavior

- [x] No automated posting
- [x] No automated commenting
- [x] No voting manipulation
- [x] No unsolicited private messages
- [x] No moderation actions

## Human oversight

- [x] Discovery output is provisional
- [x] Analyst review required before structured research use
- [x] Rejection patterns logged for calibration, not redistribution

## Repository disclosure

- [x] This public repo documents API access and data handling
- [x] Main Research Core codebase remains private
- [x] No secrets committed (`.env` in `.gitignore`)
