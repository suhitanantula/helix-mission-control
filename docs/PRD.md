# Helix Mission Control — Product Requirements Document

**Version:** 1.0
**Date:** 11 March 2026
**Author:** Suhit Anantula (via Claude Code)
**Status:** Draft — Ready for Engineering

---

## 1. Vision and Goals

### 1.1 Vision Statement

Helix Mission Control is a local-first personal operating system dashboard that gives Suhit a single pane of glass across his consulting practice, AI product, knowledge systems, and machines — removing the context-switching tax of bouncing between Outlook, GitHub, Finder, Supabase, and Obsidian throughout the day.

It runs entirely on localhost. No cloud hosting. No authentication. No database. It reads from what already exists and surfaces what matters.

### 1.2 Problem Statement

Suhit operates across three overlapping domains — advisory consulting (Helix), a live AI product (Ethnobot), and a personal knowledge infrastructure (Helix Mind). The cognitive overhead of maintaining situational awareness across these domains without a unified view costs roughly 30-45 minutes of orientation time per day, and creates risk of dropped threads, missed follow-ups, and stale client context going into meetings.

Current state:
- Calendar awareness requires switching between Outlook and Google Calendar
- Client context before meetings requires manually navigating clawd-workspace and helix-mind
- Ethnobot study status requires logging into Supabase
- Recent work visibility requires navigating Finder or running git commands
- Helix captures are siloed in helix-mind with no quick entry point

### 1.3 Goals

**Primary goal:** Reduce daily orientation overhead from 30-45 minutes to under 5 minutes.

**Secondary goals:**
- Eliminate the need to open Supabase dashboard for routine Ethnobot monitoring
- Enable one-click meeting prep that is actually useful (not generic)
- Give visibility into Mac Mini agent activity without SSH
- Create a persistent capture point for Helix Mind that lives in the flow of work

### 1.4 Non-Goals

- This is not a task manager. Linear handles tasks.
- This is not a note editor. Obsidian handles notes.
- This is not a CRM. Helix Clients handles client rhythm.
- This does not replace Ethnobot's own UI for study management.
- This does not run in the cloud or require login.
- This is not multi-user.

---

## 2. User Stories

### 2.1 Morning Orientation

**US-001** — As Suhit, I want to see today's full calendar (both Outlook work and Google personal/family) on a single screen, colour-coded by calendar, so I know what my day looks like without opening two calendar apps.

**US-002** — As Suhit, I want to see the next meeting prominently at the top with a countdown timer and a "Prep" button, so I am never caught unprepared going into a call.

**US-003** — As Suhit, I want to see what happened on my repos yesterday (commits, files changed, branches) without running git commands, so I can orient to where I left off.

**US-004** — As Suhit, I want to see the most recently modified files across my watched folders (clawd-sync, Git, OneDrive), so I can quickly resume interrupted work.

### 2.2 Client and Meeting Work

**US-005** — As Suhit, I want to click a "Prep" button on any calendar event and receive a one-page brief within 30 seconds, so I walk into meetings with context already loaded.

**US-006** — As Suhit, I want the meeting brief to pull from clawd-workspace client memory, helix-mind captures, and recent files for that client, so the brief is specific not generic.

**US-007** — As Suhit, I want to see which clients have had recent file activity (clawd-workspace), so I know which engagements are active without opening Finder.

### 2.3 Ethnobot Monitoring

**US-008** — As Suhit, I want to see all active Ethnobot studies with their interview counts and completion rates at a glance, so I can answer client questions about study progress without logging into Supabase.

**US-009** — As Suhit, I want to see when the last interview was conducted for each study, so I can proactively follow up with clients if a study has stalled.

**US-010** — As Suhit, I want to click into a study and see participant-level detail (ID, status, completion), so I have a lightweight alternative to the Supabase table view for quick checks.

### 2.4 Knowledge Capture and Search

**US-011** — As Suhit, I want a quick capture box on the dashboard that writes directly to helix-mind with a date-stamped file, so I can capture insights without switching to another app.

**US-012** — As Suhit, I want to see recent Readwise helixbrief captures (last 24 hours), so I know what articles have been queued for me to process.

**US-013** — As Suhit, I want to search across all my watched folders (clawd-sync, Git, OneDrive, Obsidian) from one search box, so I can find files and content without knowing where they live.

**US-014** — As Suhit, I want search results to show file path, a content preview, and last modified date, so I can quickly judge relevance without opening files.

**US-015** — As Suhit, I want to search helix-mind captures by theme or keyword, so I can pull relevant past thinking before a meeting or writing session.

### 2.5 Infrastructure and Agent Awareness

**US-016** — As Suhit, I want to see what processes are running on my Mac Mini (specifically Claude Code and agent-related processes), so I know if background work is happening without SSH-ing in.

**US-017** — As Suhit, I want a "Git Pull All" button that pulls latest changes across all repos in /Documents/Git/, so I can sync Mac Mini work to my MacBook in one action.

**US-018** — As Suhit, I want to see recent commits across all local repos in a unified feed, so I have a single changelog view of everything that happened.

---

## 3. Feature List

### Priority Definitions
- **P1** — Must have for launch. Core value. Build in Sprint 1-2.
- **P2** — High value. Build in Sprint 3.
- **P3** — Nice to have. Build in Sprint 4 or post-launch.

---

### 3.1 Dashboard Shell

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-001 | Three-panel layout: Left nav, Main content, Right sidebar | P1 | Persistent across views |
| F-002 | Active view indicator in left nav | P1 | VIEW / ACT / SEARCH modes |
| F-003 | Adelaide timezone applied globally to all timestamps | P1 | Australia/Adelaide, auto DST |
| F-004 | Auto-refresh — data refreshes every 5 minutes without user action | P1 | Per-widget configurable |
| F-005 | Last refreshed indicator per widget | P2 | "Updated 3 min ago" |
| F-006 | Error states — each widget handles its own failure gracefully | P1 | "Calendar unavailable" not blank |
| F-007 | Dark mode | P3 | System preference detection |

### 3.2 VIEW Mode — Today Feed

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-010 | Today's calendar events from Microsoft Graph (work Outlook) | P1 | Via msgraph-local-cli |
| F-011 | Today's calendar events from Google (personal + family) | P1 | Via gworkspace-local-cli |
| F-012 | Calendar events displayed in chronological order, colour-coded by calendar source | P1 | Outlook=blue, Google personal=green, Google family=teal |
| F-013 | "Next event" hero card with countdown timer | P1 | Prominent at top of Today view |
| F-014 | Prep button on each calendar event | P1 | Triggers meeting brief generation |
| F-015 | Past events visually dimmed | P2 | Already-passed events de-emphasised |
| F-016 | All-day events shown separately at top | P2 | Not mixed with timed events |
| F-017 | Recent helix-mind file changes (last 24 hours) | P1 | Files modified in helix-mind repo |
| F-018 | Recent clawd-workspace changes (last 24 hours) | P1 | Client files recently modified |
| F-019 | Recent Readwise helixbrief captures (last 24 hours) | P1 | Via Readwise API, helixbrief tag |
| F-020 | MacWhisper recent transcripts (last 7 days) | P2 | Files in designated transcript folder |
| F-021 | File activity feed across all watched folders | P2 | Unified "what changed" view |

### 3.3 VIEW Mode — Git Activity

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-030 | List all repos in /Documents/Git/ | P1 | Auto-detected, no config needed |
| F-031 | Per-repo: last commit message, author, time | P1 | Git log via Node child_process |
| F-032 | Per-repo: current branch | P1 | |
| F-033 | Per-repo: uncommitted changes count | P1 | git status --short |
| F-034 | Per-repo: unpushed commits count | P2 | git log @{u}.. |
| F-035 | Unified commit feed across all repos (last 48 hours) | P2 | Chronological merge |
| F-036 | Highlight helix-mind and clawd-workspace repos | P1 | These are priority repos |

### 3.4 VIEW Mode — Ethnobot Dashboard

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-040 | List all active studies from Supabase | P1 | is_discover + org studies |
| F-041 | Per-study: interview count, completion rate, last interview date | P1 | |
| F-042 | Per-study: progress bar visualisation | P2 | Completed / target |
| F-043 | Stale study indicator — no interviews in 7+ days | P1 | Visual alert |
| F-044 | Click-through to participant list per study | P2 | ID, status, completion |
| F-045 | Ethnobot system health — is the Supabase connection live | P1 | Green/red indicator |
| F-046 | ARI study highlighted (pinned at top) | P1 | As named priority client |

### 3.5 VIEW Mode — Mac Mini Status

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-050 | SSH to Mac Mini, list running processes matching agent patterns | P2 | claude, npx, python patterns |
| F-051 | Last seen / connection status for Mac Mini | P2 | Ping-based |
| F-052 | Recently modified files on Mac Mini (shared folder) | P3 | Via shared filesystem or SSH |

### 3.6 ACT Mode — Meeting Prep

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-060 | Meeting prep triggered from calendar event "Prep" button | P1 | Also accessible from ACT panel |
| F-061 | Extract attendee names and meeting title from calendar event | P1 | |
| F-062 | Match event to client folder in clawd-workspace by name matching | P1 | Fuzzy match event title/attendees to client folder names |
| F-063 | Pull clientmemory-[client].md from matched client folder | P1 | Last 500 lines to avoid context overflow |
| F-064 | Pull recent helix-mind captures mentioning client name | P1 | File scan for keyword matches |
| F-065 | Pull last 5 modified files from client folder | P2 | For recent deliverables context |
| F-066 | Generate 1-page brief: context, last actions, open items, suggested agenda | P1 | Via Claude API call from API route |
| F-067 | Brief displayed in-dashboard with copy-to-clipboard | P1 | |
| F-068 | Brief loading state — "Building brief..." with progress indication | P1 | LLM call takes 5-15 seconds |
| F-069 | Brief can be regenerated | P2 | "Refresh" button |

### 3.7 ACT Mode — Git Operations

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-070 | "Git Pull All" — runs git pull across all repos in /Documents/Git/ | P1 | Sequential with per-repo status |
| F-071 | Pull results shown inline — success, already up to date, conflict | P1 | |
| F-072 | Per-repo pull button | P2 | Individual repo control |

### 3.8 ACT Mode — Helix Capture

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-080 | Quick capture text area in dashboard | P1 | Keyboard shortcut: Cmd+K to focus |
| F-081 | Capture saved as markdown file to helix-mind repo | P1 | Filename: YYYY-MM-DD-HH-mm-capture.md |
| F-082 | Capture tagged by category: thought, insight, task, reference | P2 | Dropdown before save |
| F-083 | Capture confirmation — "Saved to helix-mind" with file path | P1 | |
| F-084 | Capture triggers git add + commit to helix-mind (optional) | P3 | Configurable |

### 3.9 SEARCH Mode

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-090 | Unified search box — single entry point | P1 | |
| F-091 | Search clawd-workspace client files | P1 | Full text, recursive |
| F-092 | Search helix-mind repo files | P1 | Full text, recursive |
| F-093 | Search clawd-sync folder | P1 | Full text, recursive |
| F-094 | Search Obsidian vault | P2 | Full text, recursive |
| F-095 | Search OneDrive project folders | P2 | Full text, recursive (may be slow) |
| F-096 | Results show: file path, content preview (2-3 lines around match), last modified | P1 | |
| F-097 | Results grouped by data source | P1 | Clear section headers |
| F-098 | Click result to open file in default app | P1 | shell open command |
| F-099 | Click result to reveal in Finder | P2 | Secondary action |
| F-100 | Search debounced at 300ms (no search on every keystroke) | P1 | |
| F-101 | Search limited to first 50 results per source | P1 | Performance guard |
| F-102 | Search history — last 10 queries accessible via dropdown | P3 | |

---

## 4. Screen and View Designs

### 4.1 Overall Layout

```
+------------------+------------------------------------------+--------------------+
|   LEFT NAV       |          MAIN CONTENT AREA               |   RIGHT SIDEBAR    |
|   (180px)        |          (flexible)                      |   (280px)          |
|                  |                                          |                    |
|  HELIX           |                                          |                    |
|  MISSION         |                                          |                    |
|  CONTROL         |                                          |                    |
|                  |                                          |                    |
|  -- VIEW --      |                                          |                    |
|  > Today         |                                          |                    |
|    Git           |                                          |                    |
|    Ethnobot      |                                          |                    |
|    Mac Mini      |                                          |                    |
|                  |                                          |                    |
|  -- ACT --       |                                          |                    |
|    Meeting Prep  |                                          |                    |
|    Git Ops       |                                          |                    |
|    Capture       |                                          |                    |
|                  |                                          |                    |
|  -- SEARCH --    |                                          |                    |
|    Find Files    |                                          |                    |
|                  |                                          |                    |
|  ____________    |                                          |                    |
|  Adelaide time   |                                          |                    |
|  11:43 AM Tue   |                                          |                    |
+------------------+------------------------------------------+--------------------+
```

### 4.2 VIEW — Today Screen (Default Landing)

```
+------------------------------------------+--------------------+
|  TUESDAY 11 MARCH 2026                   |  QUICK CAPTURE     |
|                                          |  ________________  |
|  +--------------------------------------+|  |              |  |
|  |  NEXT: Advisory Call — Dept of Ed   ||  |              |  |
|  |  Starts in 23 minutes  [PREP]       ||  +______________+  |
|  |  10:00 AM — 11:00 AM               ||  [Tag: thought  v]  |
|  +--------------------------------------+|  [  Save to HM  ]  |
|                                          |                    |
|  TODAY'S CALENDAR                        |  RECENT CAPTURES   |
|  ----------------------------------------|  (last 24 hrs)    |
|  [G] 08:30 School run (family)           |  helix-mind        |
|  [O] 10:00 Advisory Call — Dept of Ed    |  > 09:15 "AI polic |
|       [Prep]                             |    y gap in SA..."  |
|  [O] 13:00 Ethnobot — ARI check-in      |  > Yesterday 23:01 |
|       [Prep]                             |    "Itziar call..."  |
|  [G] 14:30 School pickup (family)        |                    |
|  [O] 16:00 Helix strategy review         |  Readwise (4 new)  |
|       [Prep]                             |  > "The end of..."  |
|                                          |  > "Why enterprise  |
|  GIT ACTIVITY (last 24 hrs)              |    AI fails..."    |
|  ----------------------------------------|  > "SA Government  |
|  helix-mind      3 commits   main        |    AI strategy..." |
|  > "add: ai policy brief notes"          |                    |
|  clawd-workspace 1 commit    main        |  MAC MINI          |
|  > "update: dept-of-ed clientmemory"     |  Connected         |
|  helix-listen    0 commits   main        |  2 agents running  |
|  ethnobot        2 commits   main [2u]   |  > claude [8h]     |
|  [2u = 2 unpushed]                       |  > npx watcher[2d] |
+------------------------------------------+--------------------+
```

**Key design decisions:**
- Calendar colour coding: `[O]` = Outlook work (blue text), `[G]` = Google personal (green), `[F]` = Google family (teal)
- Next event always shown as hero card regardless of current view
- Quick Capture lives in right sidebar — always accessible without navigation
- Right sidebar shows at-a-glance summaries; full detail on navigation

### 4.3 VIEW — Git Activity Screen

```
+------------------------------------------+
|  GIT REPOSITORIES                        |
|  /Users/suhitanantula/Documents/Git/     |
|                                          |
|  [  Pull All Repos  ]                    |
|                                          |
|  REPO               BRANCH  LAST COMMIT  |
|  ----------------------------------------|
|  * helix-mind       main    2 hrs ago    |
|    "add: ai policy notes"                |
|    3 changes  0 untracked  0 unpushed    |
|                                          |
|  * clawd-workspace  main    4 hrs ago    |
|    "update: dept-of-ed memory"           |
|    0 changes  0 untracked  0 unpushed    |
|                                          |
|  helix-listen       main    2 days ago   |
|    "fix: readwise webhook parsing"       |
|    0 changes  0 untracked  0 unpushed    |
|                                          |
|  ethnobot           main    6 hrs ago    |
|    "fix: segment denorm in analyze"      |
|    2 changes  1 untracked  2 unpushed    |
|    [!] 2 unpushed commits                |
|                                          |
|  helix-engine       main    3 days ago   |
|    "initial commit"                      |
|    0 changes  0 untracked  0 unpushed    |
|                                          |
|  UNIFIED COMMIT FEED (last 48 hrs)       |
|  ----------------------------------------|
|  12:30 helix-mind    "add: policy notes" |
|  10:15 clawd-wkspc   "update: dept-ed"  |
|  08:45 ethnobot      "fix: segment"     |
|  Yesterday 18:20 ethnobot "fix: ARI"    |
+------------------------------------------+
```

**Priority repos (`helix-mind`, `clawd-workspace`) shown with asterisk and at top of list.**

### 4.4 VIEW — Ethnobot Dashboard Screen

```
+------------------------------------------+
|  ETHNOBOT STUDIES                        |
|  Connected to Supabase [green dot]       |
|  Last updated: 2 min ago                 |
|                                          |
|  ACTIVE STUDIES                          |
|  ----------------------------------------|
|  [PINNED] ARI — AI Policy Study          |
|  Study ID: 747aa6f6                      |
|  Interviews: 8 / 15  [====------] 53%   |
|  Last interview: 2 days ago              |
|  Discover pool: 5   Org: 3               |
|  [View Participants]                     |
|                                          |
|  Itziar Moreno / ALC — Basque AI        |
|  Study ID: [id]                          |
|  Interviews: 0 / 12  [----------]  0%   |
|  Last interview: Never                   |
|  [!] Not started                         |
|  [View Participants]                     |
|                                          |
|  [+] 2 more studies (click to expand)   |
|                                          |
|  STALE ALERT                             |
|  ----------------------------------------|
|  [!] ARI study: no new interviews in    |
|      2 days. Target is 15 interviews.   |
+------------------------------------------+
```

### 4.5 VIEW — Ethnobot Participant Drill-Down

```
+------------------------------------------+
|  < Back to Studies                       |
|  ARI — AI Policy Study                   |
|  747aa6f6                                |
|                                          |
|  PARTICIPANTS (8 of 15 completed)        |
|  ----------------------------------------|
|  ID              STATUS      COMPLETED   |
|  P-001           Complete    2 days ago  |
|  P-002           Complete    3 days ago  |
|  P-003           In Progress Started     |
|  P-004           Invited     —           |
|  P-005           Complete    5 days ago  |
|  ...                                     |
|                                          |
|  POOL BREAKDOWN                          |
|  Discover (is_discover=true): 5          |
|  Org pool (is_discover=false): 3         |
+------------------------------------------+
```

### 4.6 ACT — Meeting Prep Screen

```
+------------------------------------------+
|  MEETING PREP                            |
|                                          |
|  Select a meeting or click [Prep] from   |
|  the Today view.                         |
|                                          |
|  TODAY'S MEETINGS                        |
|  ----------------------------------------|
|  10:00  Advisory Call — Dept of Ed       |
|         [Generate Brief]                  |
|  13:00  Ethnobot — ARI check-in          |
|         [Generate Brief]                  |
|  16:00  Helix strategy review            |
|         [Generate Brief]                  |
|                                          |
|  ----------------------------------------|
|  [BRIEF GENERATION AREA]                 |
|                                          |
|  Building brief for:                     |
|  Advisory Call — Dept of Ed              |
|  10:00 AM today                          |
|                                          |
|  Searching clawd-workspace... [done]     |
|  Reading client memory... [done]         |
|  Scanning helix-mind captures... [done]  |
|  Generating brief... [in progress]       |
|                                          |
|  ----------------------------------------|
|  [GENERATED BRIEF — when complete]       |
|                                          |
|  ADVISORY CALL — DEPT OF EDUCATION SA   |
|  Tuesday 11 March 2026, 10:00 AM        |
|  ----------------------------------------|
|                                          |
|  CONTEXT                                 |
|  [2-3 sentences from clientmemory.md]   |
|                                          |
|  LAST ACTIONS                            |
|  - [from clientmemory.md]               |
|                                          |
|  OPEN ITEMS                              |
|  - [from clientmemory.md]               |
|                                          |
|  RELEVANT CAPTURES                       |
|  - [from helix-mind keyword scan]       |
|                                          |
|  SUGGESTED AGENDA                        |
|  - [LLM generated from context]         |
|                                          |
|  [Copy to Clipboard]  [Regenerate]      |
+------------------------------------------+
```

### 4.7 ACT — Git Operations Screen

```
+------------------------------------------+
|  GIT OPERATIONS                          |
|                                          |
|  [  Pull All Repos  ]                    |
|                                          |
|  Last pull: 47 minutes ago               |
|                                          |
|  PULL RESULTS (when run)                 |
|  ----------------------------------------|
|  helix-mind       [OK] Already up to date|
|  clawd-workspace  [OK] 2 new commits     |
|  helix-listen     [OK] Already up to date|
|  ethnobot         [!] Merge conflict     |
|  helix-engine     [OK] 1 new commit      |
|                                          |
|  INDIVIDUAL REPOS                        |
|  ----------------------------------------|
|  helix-mind       main   [Pull]          |
|  clawd-workspace  main   [Pull]          |
|  helix-listen     main   [Pull]          |
|  ethnobot         main   [Pull]          |
|  helix-engine     main   [Pull]          |
+------------------------------------------+
```

### 4.8 ACT — Quick Capture (available in sidebar always)

```
+--------------------+
|  QUICK CAPTURE     |
|  ________________  |
|  |              |  |
|  |  Type your   |  |
|  |  capture...  |  |
|  |              |  |
|  +______________+  |
|  [Tag: thought  v]  |
|  thought           |
|  insight           |
|  task              |
|  reference         |
|  [  Save to HM  ]  |
|                    |
|  Saved: 09:15 AM   |
|  ai-policy-brief-  |
|  thoughts.md       |
+--------------------+
```

### 4.9 SEARCH Screen

```
+------------------------------------------+
|  SEARCH                                  |
|                                          |
|  [  Search everything...           ] [x] |
|   Searching: clawd | helix-mind | sync   |
|              obsidian | onedrive         |
|                                          |
|  RESULTS FOR "dept of education"         |
|  ----------------------------------------|
|  CLAWD-WORKSPACE  (4 matches)            |
|                                          |
|  clients/dept-of-ed/                     |
|  clientmemory-dept-of-ed.md             |
|  Modified: 4 hrs ago                     |
|  "...engagement with Department of      |
|   Education SA on AI literacy..."       |
|  [Open]  [Reveal in Finder]              |
|                                          |
|  clients/dept-of-ed/2026-03-10-meeting   |
|  Modified: 1 day ago                     |
|  "...action items from Dept of Ed..."   |
|  [Open]  [Reveal in Finder]              |
|                                          |
|  ----------------------------------------|
|  HELIX-MIND  (2 matches)                 |
|                                          |
|  captures/2026-03-08-ai-policy-sa.md    |
|  Modified: 3 days ago                    |
|  "...SA Dept of Ed is behind on AI..."  |
|  [Open]  [Reveal in Finder]              |
|                                          |
|  ----------------------------------------|
|  CLAWD-SYNC  (1 match)                   |
|  ----------------------------------------|
|  OBSIDIAN  (0 matches)                   |
+------------------------------------------+
```

---

## 5. Technical Architecture

### 5.1 Overview

```
+------------------+        +------------------+        +------------------+
|  Next.js App     |        |  API Routes      |        |  External APIs   |
|  (localhost:3000)|<------>|  (Node.js)       |<------>|                  |
|                  |        |                  |        |  Microsoft Graph |
|  React UI        |        |  /api/calendar   |        |  Google Calendar |
|  SWR for data    |        |  /api/git        |        |  GitHub API      |
|  fetching        |        |  /api/ethnobot   |        |  Readwise API    |
|  Tailwind CSS    |        |  /api/search     |        |  Supabase        |
|                  |        |  /api/capture    |        |  Claude API      |
|                  |        |  /api/prep       |        |                  |
|                  |        |  /api/files      |        +------------------+
+------------------+        |  /api/mini       |
                            |                  |        +------------------+
                            |  child_process   |        |  Local Filesystem|
                            |  for git, ssh    |<------>|                  |
                            |                  |        |  /Documents/Git/ |
                            |  chokidar for    |        |  /Documents/     |
                            |  file watching   |        |   clawd-sync     |
                            |  (optional SSE)  |        |  /Documents/     |
                            +------------------+        |   Obsidian       |
                                                        |  OneDrive paths  |
                                                        +------------------+
```

### 5.2 Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | Next.js 14 (App Router) | API routes + React in one repo |
| UI Library | React 18 | |
| Styling | Tailwind CSS | Rapid development, consistent design tokens |
| Data fetching | SWR | Stale-while-revalidate, auto-refresh, loading/error states |
| Git operations | simple-git (npm) | Node.js git wrapper, safer than raw child_process |
| File watching | chokidar | Robust cross-platform file watching |
| File search | fast-glob + grep via child_process | fast-glob for file discovery, grep for content |
| Calendar | Python scripts via child_process | msgraph-local-cli and gworkspace-local-cli already exist |
| Supabase client | @supabase/supabase-js | Direct from API route, no edge function needed |
| LLM (brief gen) | Anthropic SDK | Claude Sonnet for brief generation |
| Timezone | date-fns-tz | Australia/Adelaide throughout |
| TypeScript | Yes | Type safety for API contracts |

### 5.3 Project Structure

```
helix-listen/
  helix-mission-control/          ← New Next.js app within existing repo
    app/
      page.tsx                    ← Today view (default)
      layout.tsx                  ← Shell with nav + sidebar
      git/page.tsx
      ethnobot/page.tsx
      ethnobot/[studyId]/page.tsx
      mini/page.tsx
      prep/page.tsx
      git-ops/page.tsx
      capture/page.tsx
      search/page.tsx
    api/
      calendar/
        route.ts                  ← Calls msgraph + gworkspace scripts
      git/
        route.ts                  ← Reads all repos in /Documents/Git/
        pull/route.ts             ← git pull operations
      ethnobot/
        route.ts                  ← Supabase query
        [studyId]/route.ts
      search/
        route.ts                  ← Multi-source file search
      capture/
        route.ts                  ← Write to helix-mind
      prep/
        route.ts                  ← Meeting brief generation
      files/
        recent/route.ts           ← Recently modified files
      mini/
        route.ts                  ← Mac Mini SSH status
      readwise/
        route.ts                  ← Readwise API
    components/
      layout/
        Nav.tsx
        Sidebar.tsx
        Shell.tsx
      today/
        CalendarFeed.tsx
        NextEventHero.tsx
        GitSummary.tsx
        RecentCaptures.tsx
        ReadwiseFeed.tsx
      git/
        RepoList.tsx
        CommitFeed.tsx
      ethnobot/
        StudyList.tsx
        StudyCard.tsx
        ParticipantTable.tsx
      prep/
        MeetingList.tsx
        BriefViewer.tsx
      search/
        SearchBox.tsx
        ResultList.tsx
        ResultCard.tsx
      shared/
        StatusDot.tsx
        TimeAgo.tsx
        LoadingCard.tsx
        ErrorCard.tsx
    lib/
      calendar.ts                 ← Calls Python scripts, parses output
      git.ts                      ← simple-git wrapper
      search.ts                   ← Multi-source search logic
      ethnobot.ts                 ← Supabase client + queries
      brief.ts                    ← Meeting brief generation logic
      filewatch.ts                ← chokidar setup
      timezone.ts                 ← Adelaide timezone utilities
    config/
      sources.ts                  ← Watched folder paths, repo paths
      env.ts                      ← Environment variable validation
    types/
      calendar.ts
      git.ts
      ethnobot.ts
      search.ts
    .env.local                    ← API keys (gitignored)
    package.json
    tsconfig.json
    tailwind.config.ts
    next.config.ts
```

### 5.4 Environment Variables

```bash
# .env.local

# Anthropic (for meeting brief generation)
ANTHROPIC_API_KEY=sk-ant-...

# Supabase (Ethnobot)
NEXT_PUBLIC_SUPABASE_URL=https://mogvaywdulmnhdjegqhv.supabase.co
SUPABASE_SERVICE_ROLE_KEY=...

# GitHub (for repo metadata — optional, git CLI used primarily)
GITHUB_TOKEN=...

# Readwise
READWISE_TOKEN=...

# Mac Mini (for SSH status check)
MAC_MINI_HOST=mac-mini.local
MAC_MINI_USER=suhit

# Path overrides (if needed — defaults are hardcoded from context)
GIT_REPOS_PATH=/Users/suhitanantula/Documents/Git
CLAWD_WORKSPACE_PATH=/Users/suhitanantula/Documents/Git/clawd-workspace
HELIX_MIND_PATH=/Users/suhitanantula/Documents/Git/helix-mind
CLAWD_SYNC_PATH=/Users/suhitanantula/Documents/clawd-sync
OBSIDIAN_PATH=/Users/suhitanantula/Documents/Obsidian
ONEDRIVE_PROJECTS_PATH=/Users/suhitanantula/Library/CloudStorage/OneDrive-HumanomicsStudios/1 Projects
TRANSCRIPT_PATH=/Users/suhitanantula/Documents/MacWhisper
```

### 5.5 Calendar Integration

The calendar integration wraps the two existing Python CLI tools:

```typescript
// lib/calendar.ts
import { exec } from 'child_process'
import { promisify } from 'util'

const execAsync = promisify(exec)

export async function getOutlookEvents(dateStr: string) {
  // msgraph-local-cli is a Python script already configured
  const { stdout } = await execAsync(
    `cd /Users/suhitanantula/Documents/Git/msgraph-local-cli && python main.py calendar --date ${dateStr} --format json`
  )
  return JSON.parse(stdout)
}

export async function getGoogleEvents(dateStr: string) {
  // gworkspace-local-cli equivalent
  const { stdout } = await execAsync(
    `cd /Users/suhitanantula/Documents/Git/gworkspace-local-cli && python main.py calendar --date ${dateStr} --format json`
  )
  return JSON.parse(stdout)
}
```

**Note:** The exact command signatures for msgraph-local-cli and gworkspace-local-cli must be confirmed against the actual scripts before Sprint 1 begins. Engineering agent should read those scripts first.

### 5.6 Search Implementation

Search uses a two-phase approach:
1. **File discovery:** `fast-glob` to find all `.md`, `.txt`, `.docx` files in watched paths
2. **Content search:** Node.js `child_process` calling `grep -r -i -l` for file-level matches, then `grep -n -i` for line-level content extraction

```typescript
// lib/search.ts
const SEARCH_SOURCES = [
  { name: 'clawd-workspace', path: process.env.CLAWD_WORKSPACE_PATH, priority: 1 },
  { name: 'helix-mind',      path: process.env.HELIX_MIND_PATH,      priority: 1 },
  { name: 'clawd-sync',      path: process.env.CLAWD_SYNC_PATH,      priority: 2 },
  { name: 'obsidian',        path: process.env.OBSIDIAN_PATH,        priority: 2 },
  { name: 'onedrive',        path: process.env.ONEDRIVE_PROJECTS_PATH, priority: 3 },
]

// Max 50 results per source, 300ms debounce on frontend
```

### 5.7 Meeting Brief Generation

```typescript
// lib/brief.ts
// 1. Extract client name from meeting title (fuzzy match)
// 2. Read clientmemory-[client].md (last 500 lines)
// 3. Scan helix-mind for files mentioning client name (grep)
// 4. Collect 5 most recently modified files from client folder
// 5. Assemble context string
// 6. Call Claude API (claude-sonnet-4-5, ~1000 token output)
// 7. Return structured brief

const BRIEF_PROMPT = `You are preparing a meeting brief for Suhit Anantula, an AI strategy consultant.

Meeting: {meetingTitle}
Date/Time: {datetime} (Adelaide time)

CLIENT MEMORY:
{clientMemory}

RECENT HELIX CAPTURES MENTIONING THIS CLIENT:
{helixCaptures}

RECENT FILES:
{recentFiles}

Produce a concise one-page meeting brief with these sections:
1. CONTEXT (2-3 sentences max — what is this engagement about)
2. LAST ACTIONS (bullet points — what has been done recently)
3. OPEN ITEMS (bullet points — what is unresolved or pending)
4. RELEVANT INSIGHTS (bullet points — from helix captures, if any)
5. SUGGESTED AGENDA (3-4 bullet points for this meeting)

Be specific. Use information from the client memory, not generic advice.`
```

### 5.8 Data Refresh Strategy

| Widget | Refresh Interval | Method |
|--------|-----------------|--------|
| Calendar | 5 minutes | SWR revalidateOnInterval |
| Git repo status | 5 minutes | SWR |
| Ethnobot studies | 2 minutes | SWR |
| Recent files | 30 seconds | SWR or SSE via chokidar |
| Readwise captures | 10 minutes | SWR |
| Mac Mini status | 60 seconds | SWR |
| Search results | On-demand | Manual trigger |

### 5.9 Running the App

```bash
# Install and start
cd /Users/suhitanantula/Documents/Git/helix-listen/helix-mission-control
npm install
npm run dev
# → App available at http://localhost:3000

# Or add to login items via a simple shell script:
# ~/.local/bin/helix-mc
#!/bin/bash
cd /Users/suhitanantula/Documents/Git/helix-listen/helix-mission-control
npm run dev &
open http://localhost:3000
```

---

## 6. Sprint Plan

### Sprint Overview

| Sprint | Duration | Focus | Key Deliverables |
|--------|---------|-------|-----------------|
| 1 | Weeks 1-2 | Shell + Today View | Calendar, git summary, layout |
| 2 | Weeks 3-4 | Ethnobot + Meeting Prep | Supabase integration, brief gen |
| 3 | Weeks 5-6 | Search + Capture | Full search, quick capture |
| 4 | Weeks 7-8 | Polish + Mac Mini | Mac Mini status, P2 features |

---

### Sprint 1 — Shell and Today View

**Goal:** A working dashboard that shows today's calendar and git activity. Suhit can use this daily from day one of Sprint 1 completion.

**Acceptance criteria:**
- App runs on localhost:3000
- Today view shows calendar events from both Outlook and Google, colour-coded
- Next event hero card visible with countdown
- Git repos in /Documents/Git/ listed with last commit and branch
- Quick capture saves a file to helix-mind
- Layout renders correctly with nav, main content, sidebar
- Adelaide timezone used throughout

**Tasks:**

| Task | Description | Effort |
|------|-------------|--------|
| S1-T1 | Scaffold Next.js app with Tailwind inside helix-listen repo | 2h |
| S1-T2 | Build layout shell: left nav, main content, right sidebar | 3h |
| S1-T3 | Implement `/api/calendar` — calls msgraph-local-cli and gworkspace-local-cli, returns unified JSON | 4h |
| S1-T4 | Build `CalendarFeed` component with colour-coding and time formatting | 3h |
| S1-T5 | Build `NextEventHero` component with countdown timer | 2h |
| S1-T6 | Implement `/api/git` — discovers repos in /Documents/Git/, returns status via simple-git | 4h |
| S1-T7 | Build `RepoList` component for git view | 2h |
| S1-T8 | Implement timezone utility (Australia/Adelaide via date-fns-tz) | 1h |
| S1-T9 | Implement `/api/capture` — writes markdown file to helix-mind path | 2h |
| S1-T10 | Build `QuickCapture` component in sidebar | 2h |
| S1-T11 | Implement SWR for calendar and git with auto-refresh | 2h |
| S1-T12 | Error states for calendar and git widgets | 2h |
| S1-T13 | Read msgraph-local-cli and gworkspace-local-cli source to confirm exact CLI interface | 1h |

**Sprint 1 total estimated effort:** 28h

**Risk:** Calendar integration depends on confirming the exact CLI interface for the two Python scripts. S1-T13 must be done first, before S1-T3.

---

### Sprint 2 — Ethnobot Dashboard and Meeting Prep

**Goal:** Suhit can check Ethnobot study status without opening Supabase, and can generate a meeting brief before any calendar event.

**Acceptance criteria:**
- Ethnobot view shows all active studies with interview counts and completion rates
- Stale study alert visible for studies with no interviews in 7+ days
- ARI study pinned at top
- Participant drill-down works for each study
- Meeting Prep generates a brief for any today calendar event in under 30 seconds
- Brief pulls from correct clawd-workspace client folder based on meeting title matching
- Brief includes context, last actions, open items, helix captures, suggested agenda

**Tasks:**

| Task | Description | Effort |
|------|-------------|--------|
| S2-T1 | Configure Supabase client with service role key | 1h |
| S2-T2 | Implement `/api/ethnobot` — query studies, interview counts, last interview date | 4h |
| S2-T3 | Build `StudyList` and `StudyCard` components | 3h |
| S2-T4 | Build `ParticipantTable` component for drill-down view | 3h |
| S2-T5 | Implement stale alert logic (7-day threshold) | 1h |
| S2-T6 | Implement `/api/prep` — client name extraction from event title, clawd-workspace matching | 3h |
| S2-T7 | Implement client memory file reading (last 500 lines of clientmemory-[client].md) | 2h |
| S2-T8 | Implement helix-mind keyword scan (grep for client name across captures) | 2h |
| S2-T9 | Integrate Anthropic SDK, implement brief generation prompt | 3h |
| S2-T10 | Build `BriefViewer` component with loading states and copy-to-clipboard | 3h |
| S2-T11 | Add [Prep] button to calendar events in Today view | 1h |
| S2-T12 | Build `MeetingList` in Act/Prep view | 2h |
| S2-T13 | Test brief generation with real meetings (Dept of Ed, ARI) | 2h |

**Sprint 2 total estimated effort:** 30h

**Risk:** Client name matching from meeting title is heuristic (fuzzy match). This needs testing with real meeting titles to tune matching accuracy. Plan for a fallback that shows a dropdown of client folders if automatic match fails.

---

### Sprint 3 — Search and Recent Files

**Goal:** Suhit can search across all watched folders from one box and see recently modified files across all sources.

**Acceptance criteria:**
- Search returns results from clawd-workspace, helix-mind, clawd-sync within 3 seconds for common queries
- Results show file path, content preview, and last modified date
- Results grouped by source
- Clicking result opens file in default app
- Recent files feed shows last 20 modified files across watched folders
- Readwise helixbrief captures appear in sidebar

**Tasks:**

| Task | Description | Effort |
|------|-------------|--------|
| S3-T1 | Implement `/api/search` — multi-source search via grep and fast-glob | 6h |
| S3-T2 | Build `SearchBox` component with 300ms debounce | 2h |
| S3-T3 | Build `ResultList` and `ResultCard` components | 3h |
| S3-T4 | Implement "Open" (shell open) and "Reveal in Finder" actions | 1h |
| S3-T5 | Add Obsidian and OneDrive to search sources | 2h |
| S3-T6 | Implement `/api/files/recent` — recently modified files across all watched paths | 3h |
| S3-T7 | Build `RecentFiles` widget for sidebar/today view | 2h |
| S3-T8 | Implement `/api/readwise` — fetch helixbrief tag captures from Readwise API | 2h |
| S3-T9 | Build `ReadwiseFeed` component | 2h |
| S3-T10 | Performance test search across large OneDrive folder (may need limits) | 2h |
| S3-T11 | Add MacWhisper transcripts to recent captures feed | 2h |

**Sprint 3 total estimated effort:** 27h

**Risk:** OneDrive folder search may be slow due to large number of files. Implement a timeout (5 seconds) and show partial results if OneDrive search times out.

---

### Sprint 4 — Polish, Git Ops, Mac Mini, and P2 Features

**Goal:** All P2 features complete, app is reliable enough for daily use without babysitting.

**Acceptance criteria:**
- Git Pull All works and shows per-repo results
- Mac Mini status shows connected/disconnected and running processes
- Unified commit feed works across all repos
- Auto-refresh indicators ("Updated 3 min ago") on all widgets
- Error states are friendly and informative
- App survives calendar API being offline (shows cached or error gracefully)

**Tasks:**

| Task | Description | Effort |
|------|-------------|--------|
| S4-T1 | Implement `/api/git/pull` — git pull across all repos, return per-repo results | 3h |
| S4-T2 | Build `GitOps` view with pull results display | 2h |
| S4-T3 | Implement unified commit feed (last 48 hours across all repos) | 2h |
| S4-T4 | Implement `/api/mini` — SSH to Mac Mini, list claude/npx/python processes | 4h |
| S4-T5 | Build `MacMiniStatus` widget | 2h |
| S4-T6 | Add "last updated" timestamps to all widgets | 2h |
| S4-T7 | Past events dimming in calendar (F-015) | 1h |
| S4-T8 | All-day events shown separately (F-016) | 1h |
| S4-T9 | Unified commit feed in today view (F-035) | 2h |
| S4-T10 | Per-repo pull button (F-072) | 1h |
| S4-T11 | Brief regenerate button (F-069) | 1h |
| S4-T12 | Add launch script for login startup | 1h |
| S4-T13 | End-to-end test of full daily workflow with Suhit | 3h |
| S4-T14 | Fix bugs from daily use during Sprint 3 | 4h |

**Sprint 4 total estimated effort:** 29h

---

## 7. Success Metrics

### 7.1 Primary Metric

**Daily orientation time.** Target: under 5 minutes from opening the dashboard to having full situational awareness. Baseline: ~35 minutes currently.

Measurement: Suhit tracks subjectively for 2 weeks post-launch. No instrumentation needed.

### 7.2 Usage Metrics

These are observational — no analytics tooling required. Tracked by reviewing file modification timestamps.

| Metric | Target | How to Measure |
|--------|--------|----------------|
| Days per week dashboard is opened | 5 (every work day) | Check browser history |
| Meeting preps generated per week | At least 3 | Count prep files generated (log to console) |
| Quick captures per week | At least 5 | Count files created in helix-mind via dashboard |
| Search queries per week | At least 10 | Server log count |

### 7.3 Reliability Metrics

| Metric | Target |
|--------|--------|
| Calendar data available on open | 95% of opens |
| Meeting brief generated within 30 seconds | 90% of briefs |
| Search returns results within 3 seconds | 90% of queries |
| Ethnobot data available on open | 99% of opens (Supabase is reliable) |

### 7.4 Qualitative Outcomes (4-week check-in)

At 4 weeks post-launch, Suhit should be able to answer yes to:

- "I opened Supabase dashboard fewer than 5 times in the last week for routine status checks."
- "I had a meeting brief ready before at least 3 meetings this week without manually writing one."
- "I found a file I was looking for faster than I would have using Finder."
- "I did not feel the need to open two calendar apps to know what my day looked like."

### 7.5 Definition of Done (for engineering)

The product is considered ready for handover when:

- [ ] App runs on `localhost:3000` with `npm run dev`
- [ ] All P1 features from Section 3 are implemented and tested against Suhit's real data
- [ ] Calendar shows real events from both Outlook and Google on launch day
- [ ] Ethnobot shows real ARI study data from Supabase
- [ ] Meeting prep generates a meaningful brief for a real upcoming meeting
- [ ] Search returns real results from at least clawd-workspace and helix-mind
- [ ] Git pull all works against real repos in /Documents/Git/
- [ ] Quick capture saves a real file to helix-mind
- [ ] All error states handled (no blank screens when an API is unavailable)
- [ ] Adelaide timezone displayed correctly (including DST transitions)
- [ ] `.env.local.example` file documents all required environment variables

---

## Appendix A — Watched Paths Reference

| Label | Path | Used For |
|-------|------|---------|
| Git repos | `/Users/suhitanantula/Documents/Git/` | Repo list, git activity, search |
| Helix Mind | `/Users/suhitanantula/Documents/Git/helix-mind/` | Recent captures, search, brief gen |
| Clawd Workspace | `/Users/suhitanantula/Documents/Git/clawd-workspace/` | Client memory, search, brief gen |
| Clawd Sync | `/Users/suhitanantula/Documents/clawd-sync/` | Search, recent files |
| Obsidian | `/Users/suhitanantula/Documents/Obsidian/` | Search |
| OneDrive Projects | `/Users/suhitanantula/Library/CloudStorage/OneDrive-HumanomicsStudios/1 Projects/` | Search |
| OneDrive Downloads | `/Users/suhitanantula/Library/CloudStorage/OneDrive-HumanomicsStudios/Downloads Helix 2026/` | Recent files |

## Appendix B — Supabase Tables Used

Based on existing Ethnobot knowledge:

| Table | Query | Purpose |
|-------|-------|---------|
| `studies` (or equivalent) | All active studies | Study list |
| `individual_profiles` | By study, with segment | Participant list |
| `analyses` | Count by study | Interview count, last interview date |

Engineering agent should verify exact table names and schema against Supabase before implementing `/api/ethnobot`.

## Appendix C — Open Questions for Engineering Agent

Before starting Sprint 1, confirm:

1. Exact CLI interface for `msgraph-local-cli` — what command returns today's calendar events as JSON?
2. Exact CLI interface for `gworkspace-local-cli` — same question.
3. What folder does MacWhisper save transcripts to? (needed for F-020)
4. Mac Mini hostname or IP for SSH — is `mac-mini.local` correct?
5. Exact Supabase table names for Ethnobot studies, participants, and analyses.
6. Does helix-listen already have an `npm` package.json, or does the new app go alongside existing files?

---

*This document is the complete specification for Helix Mission Control. Engineering agent should begin with Appendix C questions before writing any code, then proceed sprint by sprint. All file paths in this document are absolute.*
