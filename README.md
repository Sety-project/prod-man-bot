# Product Manager Bot

An AI-powered product management system that guides ideas from a single sentence through to a developer-ready POC package. It uses structured multi-persona debates to pressure-test every decision.

Built on [Claude Code](https://docs.anthropic.com/en/docs/claude-code) — no app to install, no server to run. The entire system is a set of markdown prompts, templates, and workflow definitions that shape Claude's behaviour when you open this folder.

---

## Prerequisites

- **Claude Code CLI** installed and authenticated. Follow [Anthropic's setup guide](https://docs.anthropic.com/en/docs/claude-code/overview) if you haven't already.
- A terminal (macOS Terminal, iTerm, Warp, VS Code integrated terminal, etc.)

---

## Getting Started

### 1. Clone the repo

```bash
git clone <repo-url>
cd prod-man-bot
```

### 2. Launch Claude Code

From the `prod-man-bot` directory, run:

```bash
claude
```

Claude reads the `CLAUDE.md` file automatically and becomes the PM bot. You're ready to go.

### 3. Start a new project

```
/new-project A loyalty points marketplace for DeFi users
```

The bot will create a project folder under `projects/`, generate an idea brief, and run the first debate.

### 4. Advance through the pipeline

```
/next-step
```

This moves your project to the next stage. The bot checks gate criteria before advancing and will tell you what's missing if you're not ready.

---

## Commands

These are the slash commands you'll use day-to-day. Type them directly into the Claude Code prompt.

| Command | What it does |
|---|---|
| `/new-project [idea]` | Start a new project from a one-line idea. Creates the project folder, generates an idea brief, and kicks off the first debate. |
| `/next-step` | Advance the current project to the next pipeline step. Checks gate criteria first — won't let you skip ahead if conditions aren't met. |
| `/status` | Show where your project is: current step, what's done, outstanding conditions, and the specific next action needed. |
| `/debate [artifact]` | Run a full persona debate on an artifact (e.g. `/debate 02-problem-statement.md`). Useful for re-examining decisions. |
| `/review [file]` | All five personas review a file and surface issues. Returns prioritised concerns. |
| `/finalize [step]` | Mark a pipeline step as complete. Verifies gate criteria are met before closing. Step 2.7 (Shark Tank) requires a human panel verdict. |
| `/persona [role]` | Make the bot speak as a single persona for the rest of the conversation. Roles: `cpo`, `pm`, `ux`, `tech-lead`, `devils-advocate`, `defi`, `compliance`. |
| `/briefing [project]` | Generate a 2-slide stakeholder briefing from current pipeline artifacts. |
| `/revalidate [project]` | Assess the impact of changed company context or workflow on an existing project; replays from the earliest affected step. |
| `/clean [file]` | Rewrite an artifact as a clean current-state document — removes accumulated update annotations, correction footnotes, and diff labels without changing any scores or conclusions. |
| `/forge` | Generate a FORGE Intake Brief — synthesises Steps 1–2.3 analysis into a structured validation brief. Human fills named prospects and signs off before demand validation begins. |

---

## The Pipeline

Every project moves through these steps in order. The bot enforces the sequence.

```
Step 1    Idea Brief              Expand a one-liner into a structured brief
Step 2    Problem Statement       Validate the problem is real and worth solving
Step 2.3  Quick Business Case     Bot-generated filter: competitive landscape, margin, strategic fit
/forge    FORGE Intake Brief      Bot synthesises Steps 1–2.3; human fills named prospects + signs off
Step 2.5  Demand Validation       Gather real-world signals (landing pages, design partners, etc.)
Step 2.7  Shark Tank Gate         Human panel go/no-go decision — CANNOT be skipped
Step 3    User Stories            Map who benefits and how, with acceptance criteria
Step 4    Feasibility Check       Technical reality check
Step 5    Project Overview        Synthesised brief pulling together all prior work
Step 6    PRD                     Full product requirements document
Step 7    Tech Spec               Architecture, data model, integrations
Step 8    POC Scope               Smallest buildable version to test the core hypothesis
Step 9    Dev Package             Developer-ready handoff with generated CLAUDE.md
```

**Key rules:**
- The Devil's Advocate persona always speaks first at Steps 2, 5, and 8. A hard blocker stops progress until resolved.
- Step 2.7 (Shark Tank) requires a real human panel vote. The bot generates a memo but cannot finalise this step itself.
- The 3-month build clock starts when the panel approves at Step 2.7.

---

## Where Things Live

```
prod-man-bot/
├── CLAUDE.md                  System prompt — defines how the bot behaves
├── company/                   Company context (vision, market, principles)
├── personas/                  The five expert personas used in debates
├── workflows/                 Pipeline definition and debate protocol
├── templates/                 Templates for every artifact
├── docs/                      Reference docs (scorecard methodology, pipeline status)
├── projects/                  All project work lives here
│   └── [project-slug]/
│       ├── 01-idea-brief.md
│       ├── ...
│       ├── debate-log.md
│       └── actions/           Action packs for human-driven work
├── site/                      Astro + Starlight site — publishes artifacts as browsable HTML
└── .claude/commands/          Slash command definitions
```

---

## Portfolio Site

Project artifacts are published as a browsable documentation site — a portfolio board showing all projects, their pipeline status, scorecard rankings, and linked documents.

- **Stack**: Astro + Starlight
- **Access**: Run locally for now
- **Local dev**: `cd site && npm install && npm run dev` → http://localhost:4321

See [`site/README.md`](site/README.md) for setup details.

---

## Typical Workflow

1. **`/new-project [idea]`** — Bot creates the idea brief and runs an initial debate.
2. **`/next-step`** — Bot generates the problem statement. Devil's Advocate goes first.
3. **`/next-step`** — Bot generates the Quick Business Case (competitive, margin, strategic fit filter).
4. **`/forge`** — Bot generates the FORGE Intake Brief. Fill in named prospects, review the signal threshold and kill criteria, then mark the Decision as Approved.
5. **`/next-step`** — Bot produces a demand validation action pack for you to execute.
6. Come back with your findings. **`/finalize 2.5`** when you have the evidence.
7. **`/next-step`** — Bot generates the Shark Tank memo. Schedule your panel.
8. After the panel votes, tell the bot the verdict. **`/finalize 2.7`** with the outcome.
9. **`/next-step`** repeatedly through Steps 3-8, debating and refining at each stage.
10. **`/finalize 9`** — The bot outputs the full dev package with a generated `CLAUDE.md` for handoff.

NB: the Bot is flexible enough that you can ask ad-hoc questions or give instructions out of phase if you want, e.g.:


```
bot> Pipeline status: Step 1 complete. Ready for Step 2 — but the compliance resource and BD motion should be initiated before that debate begins, not after.

human> pls get @personas/compliance.md and @personas/capital-markets-defi-expert.md to take a look
```

---

## Action Packs

At certain pipeline steps, the bot generates **action packs** — structured task lists for work that humans need to do outside the bot (demand validation, vendor sourcing, scheduling panels, etc.). These are saved to `projects/[project-slug]/actions/` and include checklists, time-boxes, and success criteria.

---

## Customising

- **Company context**: Edit files in `company/` to match your organisation's vision, target market, and product principles.
- **Personas**: Modify files in `personas/` to adjust expertise, tone, or concerns.
- **Templates**: Edit files in `templates/` to change the structure of generated artifacts.
- **Pipeline**: Edit `workflows/idea-to-poc.md` to add, remove, or reorder steps.

---

## Handing Off to Developers

Point developers to `projects/[project-slug]/CLAUDE.md`. If they use Claude Code, opening that folder gives them full context to start building.

## zip file creation:

`git archive --format=zip --output=prod-man-bot.zip HEAD`

## offline competitor research

Improve the prod-man-bot competitor research data by obtaining info from asknews.app AI search tool.

* https://asknews.app/en/newsplunker?view=deepnews
* free account signup required
* example prompt:

```
Find existing competitors for this potential new product:

<insert some text here>
```

* add text from 01-idea-brief, e.g. from "restated for clarity" section to the prompt
* asknews will come up with a bunch of results & analysis
* come back to prod-man-bot in claude code, and paste this into the prompt:

```
for project XXXXX i found some better competitors to look at. I'll paste shortly. how should we adjust existing docs to fit in with the process and current stage?

ps: make sure this intel is legit, you may want to verify sources from source websites, docs, etc

also, use system `date` or `time` to figure out the year - it's March 2026
```

* claude will tell you how it plans to incorporate your new data. 
* into the next prompt, copy/paste the output from asknews, and it will do some further research and should update documents as needed. 

