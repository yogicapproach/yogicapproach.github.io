# Documentation audit: yogicapproach/yogicapproach.github.io

> TL;DR Gap map of this repo's documentation, checked against its code, config and history on 2026-12-15. Proposals only: nothing in the docs was changed. Tracked in kaanchan/mooladhara epic #1284.

- Default branch at audit: `main`, last commit 2026-12-15; 360 tracked files, 4 operational docs (README, CLAUDE.md/AGENTS.md, docs/, specs, setup guides; content such as chapters and transcripts excluded).
- Sources: a mechanical pass (`docaudit.py`, 0.1 s for this repo) over every operational doc, plus, where present below, a judgment pass by a Claude reviewer who read the main docs and checked claims against code. Mechanical leads are leads, not verdicts: in the repos reviewed by hand, roughly half of the path and push leads were false alarms (relative paths, other repos, runtime files).
- Full machine-readable findings: `claude-duet/reports/docs-audit-findings.json` on this branch.

## Judgment pass (claims checked by reading docs and code)

### What the docs say vs what is there
Mostly yes. README.md accurately describes this as the publish-only Pages repo (no build, no CI; `.github/` is absent; CNAME = yogicapproach.com) and its who-publishes table matches the commit log (98 of the last 100 commits are `publish(navaratri-sadhana#N)`/`publish(talks#N)` by KA/SCA, 2 are `deploy(site-root)` by yogicapproach-deploy). Two parts lag: the Layout section still calls `index.html` a placeholder although site-root now ships a home with an events landing, and the table assigns root `events/` to site-root although `events/online-sadhana/` is written by navaratri-sadhana.

### Checked claims
| Doc:line | Claim (short) | Result | Evidence |
|---|---|---|---|
| README.md:6-7 | no build, no package manifest, no CI | OK | no `.github/`, no package.json in `git ls-files` |
| README.md:4, 57 | CNAME pins yogicapproach.com | OK | CNAME = `yogicapproach.com` |
| README.md:18-27 | almost every commit is publish(...) or deploy(...) | OK | `git log -100`: 98 KA/SCA publish commits, 2 yogicapproach-deploy |
| README.md:24 | root `events/` owned by site-root | WRONG (partly) | events/online-sadhana/* changed by `publish(navaratri-sadhana#88)` commits (792a7a5, e253fd1); site-root CLAUDE.md:30-31 says navaratri publishes under /events/online-sadhana/ |
| README.md:52-54 | index.html is a short "migrating" placeholder, no home page yet | STALE | index.html now contains an events-landing block and "recent activities" (site-root commit 96c9bd3 "events landing page, and View recent activities on the home page"); "migrating." text still present |
| README.md:58-59 | en/ has events, retreats, sadhana, talks; es/ ne/ have events only | OK | `git ls-files es ne` -> es/events, ne/events only |
| README.md:61-62 | feedback/participant/ holds the survey and the only SurveyJS copy | OK | en/talks/koshas-ttc-300-uruguay/feedback/participant/vendor/survey-core.min.css etc. |
| README.md:64 | root retreats/ is a section root | OK | retreats/2026-romania/index.html (not mentioned anywhere in docs) |
| README.md:42-44 | tree about 230 MB, Pages limit 1 GB | UNVERIFIABLE | partial clone; size not measurable here |
| README.md:76-77 | Pages legacy build from main / | UNVERIFIABLE | Pages API not checked (read-only); dated 2026-11-09 |
| README.md:82-86 | feedback Worker source lives in talks repo | UNVERIFIABLE here | check in talks repo (see talks report) |

### Missing documentation
- No go-live checklist: README says "a push to main is public within a minute or two" (line 7-8) but no step to verify the live page, check the Pages build status, or roll back to a `deploy-*` tag (site-root tags this repo, site-root workflow:102-106).
- No list of what is live vs in preview: retreats/2026-romania/ and events/online-sadhana/current/ exist with no doc naming their source repo.
- `.claude/pm/` is in the published tree (README:71-72) with PENDING-TASK/PROGRESS files publicly served; no note on whether that is intended long-term.
- The GoatCounter exception (README:29-30) names no file.

### KA rules
- Rule 1 (push): compliant. CLAUDE.md:13-14 "Never push to main from an agent session; work on a branch, open a PR" matches the standing rule (branch pushes fine, main waits for KA). Mechanical "never-push" lead is about main only.
- Rule 2 (timing): not applicable (no tests or suites in repo).
- Rule 3 (config): not applicable to a static output repo; COLLECTOR_URL is a literal in the participant page (README:83-84), set by its source repo.

### Mechanical leads reviewed
- never-push-rule CLAUDE.md:14 -> dismissed: it forbids pushing to main only, which KA's rule keeps.
- broken-path README.md:61 feedback/participant/ -> dismissed: path is relative to en/talks/koshas-ttc-300-uruguay/, where it exists.
- broken-path README.md:46 / CLAUDE.md:22 .claude/worktrees/ -> dismissed: listed as something never to commit.
- moved-path docs/reviews/2026-11-09-efficiency-review.md (8 paths) -> confirmed minor: dated review with paths relative to the talks reader; fine as an archived review, should be marked dated.
- broken-path assets/shell/v1/fonts/README.md:8-9 -> dismissed: describes source font files in the upstream font project, not this repo.

## KA rule 1: pushing is mandatory (old "never push" rule retired)

No push-rule wording found in this repo's docs or PM files.

## Mechanical findings

| Kind | Count |
|---|---|
| Doc names a path that moved (a file with that name exists elsewhere) | 8 |
| Doc names a path that does not exist at HEAD | 7 |

### Doc names a path that moved (a file with that name exists elsewhere)

- `docs/reviews/2026-11-09-efficiency-review.md:8` `graph/engine/force-graph.js`: path not found; a file with that name is at en/talks/koshas-ttc-300-uruguay/graph/engine/force-graph.js
- `docs/reviews/2026-11-09-efficiency-review.md:14` `sN/resources.json`: path not found; a file with that name is at en/events/2026-uruguay/20260218-tantroktam-devi-suktam-la-paloma/resources.json
- `docs/reviews/2026-11-09-efficiency-review.md:24` `feedback/index.html`: path not found; a file with that name is at en/events/2026-uruguay/20260209-koshas-escuela-de-yoga-satyam/index.html
- `docs/reviews/2026-11-09-efficiency-review.md:24` `feedback/survey.json`: path not found; a file with that name is at en/talks/koshas-ttc-300-uruguay/feedback/participant/survey.json
- `docs/reviews/2026-11-09-efficiency-review.md:24` `feedback/content.json`: path not found; a file with that name is at en/talks/koshas-ttc-300-uruguay/feedback/content.json
- `docs/reviews/2026-11-09-efficiency-review.md:24` `search/assets/corpus.json`: path not found; a file with that name is at en/talks/koshas-ttc-300-uruguay/graph/corpus.json
- `docs/reviews/2026-11-09-efficiency-review.md:24` `graph/corpus.json`: path not found; a file with that name is at en/talks/koshas-ttc-300-uruguay/graph/corpus.json
- `docs/reviews/2026-11-09-efficiency-review.md:39` `resources/catalog.json`: path not found; a file with that name is at en/talks/koshas-ttc-300-uruguay/resources/catalog.json

### Doc names a path that does not exist at HEAD

- `CLAUDE.md:22` `.claude/worktrees/`: no file or folder with that path in the tracked tree at HEAD (and not a gitignored local file)
- `README.md:46` `.claude/worktrees/`: no file or folder with that path in the tracked tree at HEAD (and not a gitignored local file)
- `README.md:61` `feedback/participant/`: no file or folder with that path in the tracked tree at HEAD (and not a gitignored local file)
- `assets/shell/v1/fonts/README.md:8` `fonts/ttf/Spectral-Regular.ttf`: no file or folder with that path in the tracked tree at HEAD (and not a gitignored local file)
- `assets/shell/v1/fonts/README.md:9` `site/fonts/`: no file or folder with that path in the tracked tree at HEAD (and not a gitignored local file)
- `docs/reviews/2026-11-09-efficiency-review.md:24` `feedback/vendor/`: no file or folder with that path in the tracked tree at HEAD (and not a gitignored local file)
- `docs/reviews/2026-11-09-efficiency-review.md:38` `koshas-ttc-300-uruguay/assets/`: no file or folder with that path in the tracked tree at HEAD (and not a gitignored local file)

## Proposed next steps (for KA to accept or decline)

1. Fix or remove dead path references (start with moved paths: the new location is known).

The common docs standard and the cross-repo summary are on kaanchan/mooladhara, branch `claude-duet/inbox`, folder `claude-duet/proposals/` (see the epic).
