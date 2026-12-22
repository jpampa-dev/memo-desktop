# How the AWS Amplify skill was used

The competition asks for proof that the Amplify skill of the AWS Agent Toolkit was installed and used. This file records it as the work happens. Account identifiers and local paths are left out.

## Installed

Checked on December 22, 2026:

```text
$ aws agent-toolkit list-installed-skills --agent claude-code
  "agent": "Claude Code", "name": "aws-amplify"
$ aws agent-toolkit list-installed-skills --agent codex
  "agent": "Codex", "name": "aws-amplify"
```

## Used

| Date | Step | What the skill said (`references/`) | What we did |
|---|---|---|---|
| 2026-12-22 | Choose the generation | `SKILL.md`: a new project goes to Gen 3 | Gen 3, `aws amplifygen3` |
| 2026-12-22 | Choose the framework | `getting-started.md`: the adapter needs Next.js 16.2 or later to avoid warnings | Next.js 16.5.3 |
| 2026-12-22 | Configure the build | `getting-started.md`, `core-app.md`: the adapter is the build command and writes `.amplify` | `amplify.jsonc` |
| 2026-12-22 | Scaffold | `getting-started.md`: avoid Partial Prerendering when pages should stay static | `create-next-app --no-cache-components` |
| 2026-12-22 | Security headers | `SKILL.md`: `amplify.jsonc` has no headers setting, use the framework | `headers()` in `next.config.ts` |
| 2026-12-22 | Keep uploads small | `deployment-deploy.md`: `.amplifyignore` is honoured | `.amplifyignore` |
| 2026-12-22 | Plan for the free plan | `backend-environments.md`: an unused backend pauses after 7 days | An example mode that needs no database |

## Notes for the article

- Costs so far: nothing deployed yet.
- An early finding: the free plan shares its compute hours between builds and page rendering, so we test locally and deploy rarely.
