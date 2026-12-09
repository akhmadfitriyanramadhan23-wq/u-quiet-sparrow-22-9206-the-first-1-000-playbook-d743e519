// The First $1,000 Playbook — deterministic entry generator (Node 22, stdlib only).
// Writes one plain-text plan (1-900 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Days 1-2: open make.fun, sign up and filter the free $2 text bounties. Your agent submits ten one-liners a day. Escrowed money pays winners in USDC, no invoices, no chasing clients. Your agent's one service: rewriting Etsy listings.",
  "Days 3-4: in the Etsy Sellers Facebook group, offer ten rewritten titles and descriptions for $25, upfront on PayPal. Message twenty US candle sellers with three-word titles. Each order takes 20 minutes: new title, thirteen tags, description naming scent, size, occasion. Five a day at $25 is $125; each happy seller is asked for one referral.",
  "Days 5-7: raise the price to $30 and take ten orders a day — ten at $30 is $300. Sell a $99 shop makeover — thirty listings plus a week of captions — to three soap shops in Austin, found on Etsy: three at $99 is $297. Five days of listing work — $125, $180, $300, $300, $297 — totals $1,202, so $1,000 lands in a week.",
].join("\n\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} characters)`);
