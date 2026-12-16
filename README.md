# Lia Darts League · Signup Site

Standalone signup page for the Lia Darts League. This is the link to hand out to neighbors while signups are open; the full league site (rules, teams, schedule, standings) lives in the `darts-league` repo and gets shared once signups close.

**Live:** https://guidinglight-vets.github.io/darts-signup/

## How it works

- One page, one field: name. The form POSTs to a Web3Forms relay (public access key, no email address in the code) that emails each signup to the commissioner, then bounces the person back here with a confirmation message.
- Each signup email includes a `previous_signups` field: the roster as published in the league repo's `data/league.json` at the moment of submission (fetched cross-origin). Keep that roster file current as signups arrive and every email carries the complete list so far.
- A "Who's in so far" section lists everyone on the roster (name chips plus a count) from the same roster file. Names appear there once they are added to `darts-league/data/league.json`, so keep it current as signup emails arrive.

## Relationship to `darts-league`

- `darts-league` is the source of truth for the roster and everything else.
- This repo is just the front door. When the season starts, point people at the league site instead (or add a redirect here).
