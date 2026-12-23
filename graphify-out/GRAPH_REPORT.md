# Graph Report - esun-ai-api-onepage  (2026-12-23)

## Corpus Check
- 22 files · ~11,996 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: .css 2, (none) 1, .zip 1)

## Summary
- 78 nodes · 101 edges · 7 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `28cbb53b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- deploy
- deploy.yml
- SkillDemoPlayer.tsx
- index.astro
- steps
- quizConfig.ts
- faqBotKnowledge.ts

## God Nodes (most connected - your core abstractions)
1. `steps` - 6 edges
2. `deploy` - 5 edges
3. `SkillDemoPlayer()` - 4 edges
4. `permissions` - 4 edges
5. `steps` - 4 edges
6. `with` - 4 edges
7. `PersonaId` - 3 edges
8. `withBase()` - 3 edges
9. `environment` - 3 edges
10. `jobs` - 3 edges

## Surprising Connections (you probably didn't know these)
- `SkillDemoPlayer()` --calls--> `withBase()`  [EXTRACTED]
  src/components/SkillDemoPlayer.tsx → src/data/demoScenarios.ts

## Import Cycles
- None detected.

## Communities (7 total, 0 thin omitted)

### Community 0 - "deploy"
Cohesion: 0.22
Nodes (9): runs-on, environment, needs, runs-on, name, url, jobs, build (+1 more)

### Community 1 - "deploy.yml"
Cohesion: 0.15
Nodes (12): concurrency, cancel-in-progress, group, name, permissions, contents, id-token, pages (+4 more)

### Community 2 - "SkillDemoPlayer.tsx"
Cohesion: 0.27
Nodes (7): ScenarioVisualCard(), SkillDemoPlayer(), DEMO_SCENARIOS, DemoScenario, ScenarioId, STARTER_PACK_FILES, withBase()

### Community 3 - "index.astro"
Cohesion: 0.17
Nodes (4): APPLY_STEPS, ApplyTimeline(), TimelineStep, Navbar()

### Community 4 - "steps"
Cohesion: 0.18
Nodes (12): steps, steps, GITHUB_ACTIONS, env, id, name, run, uses (+4 more)

### Community 5 - "quizConfig.ts"
Cohesion: 0.25
Nodes (9): PERSONA_CHANGE_EVENT, PERSONA_LIST, PERSONA_PROFILES, PersonaId, PersonaProfile, QUIZ_QUESTIONS, QUIZ_STORAGE_KEY, QuizOption (+1 more)

### Community 6 - "faqBotKnowledge.ts"
Cohesion: 0.29
Nodes (7): FAQ_KNOWLEDGE_BASE, FaqAction, FaqKnowledgeEntry, normalizeText(), QUICK_FAQ_QUESTIONS, searchFaqKnowledge(), SearchFaqResult

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `jobs` connect `deploy` to `deploy.yml`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Why does `steps` connect `steps` to `deploy`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Why does `deploy` connect `deploy` to `steps`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._