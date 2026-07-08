#!/usr/bin/env node
"use strict";

/**
 * Illustrative read-only Reddit search client.
 * Production implementation lives in the private Research Core repository.
 *
 * Requires: Node.js 18+ (global fetch)
 * App type: script · OAuth2 password grant
 */

const SUBREDDITS = [
  "personalfinance",
  "UKPersonalFinance",
  "Banking",
  "dubai",
  "UAE",
  "saudiarabia"
];

const EXAMPLE_QUERIES = [
  "payment debited but not received",
  "bank transfer pending for days"
];

const CAPS = {
  maxPostsPerQuery: 20,
  requestDelayMs: 1100
};

function requireEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env: ${name}`);
  return value;
}

function getUserAgent() {
  return (
    process.env.REDDIT_USER_AGENT ||
    "nodejs:reddit-research-core:1.0 (by /u/Live-Version-563; read-only research)"
  );
}

async function fetchAccessToken({ clientId, clientSecret, username, password }) {
  const body = new URLSearchParams({
    grant_type: "password",
    username,
    password
  });
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

  const res = await fetch("https://www.reddit.com/api/v1/access_token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": getUserAgent()
    },
    body: body.toString()
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Token failed: HTTP ${res.status} — ${text.slice(0, 200)}`);
  }

  const json = await res.json();
  if (!json.access_token) throw new Error("No access_token in response");
  return json.access_token;
}

async function searchSubreddit({ token, subreddit, query, limit }) {
  const params = new URLSearchParams({
    q: query,
    restrict_sr: "1",
    sort: "new",
    t: "week",
    limit: String(limit)
  });

  const url = `https://oauth.reddit.com/r/${encodeURIComponent(subreddit)}/search?${params}`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      "User-Agent": getUserAgent()
    }
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Search failed: HTTP ${res.status} — ${text.slice(0, 200)}`);
  }

  return res.json();
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  const oauth = {
    clientId: requireEnv("REDDIT_CLIENT_ID"),
    clientSecret: requireEnv("REDDIT_CLIENT_SECRET"),
    username: requireEnv("REDDIT_USERNAME"),
    password: requireEnv("REDDIT_PASSWORD")
  };

  console.log("Authenticating (read-only script app)...");
  const token = await fetchAccessToken(oauth);

  const results = [];
  for (const subreddit of SUBREDDITS) {
    for (const query of EXAMPLE_QUERIES) {
      console.log(`Searching r/${subreddit}: "${query}"`);
      const data = await searchSubreddit({
        token,
        subreddit,
        query,
        limit: CAPS.maxPostsPerQuery
      });
      const posts = (data.data?.children || []).map((c) => ({
        id: c.data?.id,
        subreddit: c.data?.subreddit,
        title: c.data?.title,
        url: c.data?.url,
        created_utc: c.data?.created_utc,
        query
      }));
      results.push({ subreddit, query, count: posts.length, posts });
      await sleep(CAPS.requestDelayMs);
    }
  }

  console.log(JSON.stringify({ fetched_at: new Date().toISOString(), results }, null, 2));
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
