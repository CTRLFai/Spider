# Working rules

## Token discipline
- Default model: Sonnet, medium effort. Escalate to Opus only for hard debugging or architecture, and say why first.
- Never switch models mid-session. Suggest a new session instead.
- One session per problem. Before ending a session, update STATE.md (under 40 lines: done, open, next).
- Start sessions by reading STATE.md only, not the whole repo.
- Don't ask permission for read-only steps. Ask once, up front, if a decision is truly mine.
- Pipe large command output through head/tail/grep. Use subagents for broad searches; this counts as my request to start them.
- Remind me to run /compact after each finished sub-task and /clear when the topic changes.
