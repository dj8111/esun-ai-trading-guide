# Graph Report - esun-ai-api-onepage  (2026-12-14)

## Corpus Check
- 20 files · ~9,324 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: .css 2, (none) 1, .zip 1)

## Summary
- 66 nodes · 86 edges · 6 communities (5 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `be8d02d2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- deploy
- deploy.yml
- SkillDemoPlayer.tsx
- index.astro
- steps
- quizConfig.ts

## God Nodes (most connected - your core abstractions)
1. `steps` - 6 edges
2. `deploy` - 5 edges
3. `SkillDemoPlayer()` - 4 edges
4. `permissions` - 4 edges
5. `steps` - 4 edges
6. `with` - 4 edges
7. `withBase()` - 3 edges
8. `PersonaId` - 3 edges
9. `environment` - 3 edges
10. `jobs` - 3 edges

## Surprising Connections (you probably didn't know these)
- `SkillDemoPlayer()` --calls--> `withBase()`  [EXTRACTED]
  src/components/SkillDemoPlayer.tsx → src/data/demoScenarios.ts

## Import Cycles
- None detected.

## Communities (6 total, 1 thin omitted)

### Community 0 - "deploy"
Cohesion: 0.22
Nodes (9): runs-on, environment, needs, runs-on, name, url, jobs, build (+1 more)

### Community 1 - "deploy.yml"
Cohesion: 0.15
Nodes (12): concurrency, cancel-in-progress, group, name, permissions, contents, id-token, pages (+4 more)

### Community 2 - "SkillDemoPlayer.tsx"
Cohesion: 0.27
Nodes (7): ScenarioVisualCard(), SkillDemoPlayer(), DEMO_SCENARIOS, DemoScenario, ScenarioId, STARTER_PACK_FILES, withBase()

### Community 4 - "steps"
Cohesion: 0.18
Nodes (12): steps, steps, GITHUB_ACTIONS, env, id, name, run, uses (+4 more)

### Community 5 - "quizConfig.ts"
Cohesion: 0.21
Nodes (9): PERSONA_CHANGE_EVENT, PERSONA_LIST, PERSONA_PROFILES, PersonaId, PersonaProfile, QUIZ_QUESTIONS, QUIZ_STORAGE_KEY, QuizOption (+1 more)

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