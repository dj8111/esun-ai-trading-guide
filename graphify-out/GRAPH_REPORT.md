# Graph Report - esun-ai-api-onepage  (2026-12-13)

## Corpus Check
- 20 files · ~8,672 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: .css 2, (none) 1, .zip 1)

## Summary
- 66 nodes · 80 edges · 7 communities (6 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5268dc19`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- deploy
- deploy.yml
- index.astro
- steps
- quizConfig.ts
- Navbar.tsx

## God Nodes (most connected - your core abstractions)
1. `steps` - 6 edges
2. `deploy` - 5 edges
3. `permissions` - 4 edges
4. `with` - 4 edges
5. `steps` - 4 edges
6. `SkillDemoPlayer()` - 3 edges
7. `PersonaId` - 3 edges
8. `QUIZ_STORAGE_KEY` - 3 edges
9. `PERSONA_CHANGE_EVENT` - 3 edges
10. `PERSONA_PROFILES` - 3 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (7 total, 1 thin omitted)

### Community 0 - "deploy"
Cohesion: 0.22
Nodes (9): runs-on, environment, needs, runs-on, name, url, jobs, build (+1 more)

### Community 1 - "deploy.yml"
Cohesion: 0.15
Nodes (12): concurrency, cancel-in-progress, group, name, permissions, contents, id-token, pages (+4 more)

### Community 3 - "index.astro"
Cohesion: 0.22
Nodes (3): Navbar(), ScenarioVisualCard(), SkillDemoPlayer()

### Community 4 - "steps"
Cohesion: 0.18
Nodes (12): steps, steps, GITHUB_ACTIONS, env, id, name, run, uses (+4 more)

### Community 5 - "quizConfig.ts"
Cohesion: 0.29
Nodes (6): PERSONA_LIST, PersonaId, PersonaProfile, QUIZ_QUESTIONS, QuizOption, QuizQuestion

### Community 6 - "Navbar.tsx"
Cohesion: 0.33
Nodes (3): PERSONA_CHANGE_EVENT, PERSONA_PROFILES, QUIZ_STORAGE_KEY

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `jobs` connect `deploy` to `deploy.yml`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Why does `steps` connect `steps` to `deploy`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Why does `deploy` connect `deploy` to `steps`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._