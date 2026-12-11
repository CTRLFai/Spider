# Working rules

## Token discipline
- Default model: Sonnet, medium effort. Escalate to Opus only for hard debugging or architecture, and say why first.
- Never switch models mid-session. Suggest a new session instead.
- One session per problem. Before ending a session, update STATE.md (under 40 lines: done, open, next).
- Start sessions by reading STATE.md only, not the whole repo.
- Don't ask permission for read-only steps. Ask once, up front, if a decision is truly mine.
- Pipe large command output through head/tail/grep. Use subagents for broad searches.
- Run /compact after each finished sub-task and /clear when the topic changes.

## Delegation rules (from the model-router benchmarks; small samples, API list prices, Opus lead, so treat as defaults, not law)
Pick one setup per task and state it in one line before starting.
- **Small job** (a few files, or a question answerable by one script/grep): do it myself, no subagents. For bulk reading, write a short script and answer from its output.
- **Big read/review job** (docs check, audit, many files or pages): split into pieces of about 400 lines, max 16, and launch them in parallel as `chunk-reader` agents (Haiku, read-only). Give each piece its own explicit file/line range. Do not give one helper everything.
- **Merge step**: before keeping any finding, check it against the code and drop what I can't confirm. Do not add verifier agents, Haiku-reviews-Haiku, or a second checking layer; they cost more and didn't cut false claims.
- **Well-defined coding task with tests**: delegate the implementation to `haiku-implementer`, then do one review of its diff myself (only its changes, even if the tree has other uncommitted work). If the task is unclear, risky, or every case must be covered, split it into helpers or do it myself.
- Pin models in agent definitions (`.claude/agents/`), never rely on me to remember. Never delegate unprompted for small jobs: briefing overhead usually costs more than it saves.
- After a delegated job, add one line to STATE.md: setup used, rough cost/outcome, so we can check whether the rules hold here.
