# Third-party content

| What | Source | Commit | License | Where in this repo |
|---|---|---|---|---|
| Claude Code Game Studios (project template: agents, skills, hooks, docs) | https://github.com/Donchitos/Claude-Code-Game-Studios | abc0de7 | MIT | whole repo layout, `.claude/`, `CLAUDE.md` |
| Sculta skill + MCP server config | https://github.com/wrong-nebula/sculta | bdf8553 | GPL-3.0 | `.claude/skills/sculta/`, `.mcp.json` (runs `npx sculta-3d`) |
| ACE-Step Claude skills | https://github.com/ACE-Music/ACE-Step-1.5 | 2e59c9d | MIT | `.claude/skills/acestep*` |

The ACE-Step skills talk to an ACE-Step API server (default http://localhost:8001) that has to run separately on a machine with the ACE-Step app installed.
