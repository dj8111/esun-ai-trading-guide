# Graph Report - esun-ai-api-onepage  (2026-12-13)

## Corpus Check
- 20 files · ~8,457 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: .css 2, (none) 1, .zip 1)

## Summary
- 34 nodes · 35 edges · 9 communities (8 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c2f2ca45`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- deploy
- deploy.yml
- permissions
- True
- with
- jobs
- steps
- steps
- env

## God Nodes (most connected - your core abstractions)
1. `steps` - 6 edges
2. `deploy` - 5 edges
3. `permissions` - 4 edges
4. `with` - 4 edges
5. `steps` - 4 edges
6. `concurrency` - 3 edges
7. `jobs` - 3 edges
8. `build` - 3 edges
9. `environment` - 3 edges
10. `push` - 2 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (9 total, 1 thin omitted)

### Community 0 - "deploy"
Cohesion: 0.33
Nodes (6): environment, needs, runs-on, name, url, deploy

### Community 1 - "deploy.yml"
Cohesion: 0.40
Nodes (4): concurrency, cancel-in-progress, group, name

### Community 2 - "permissions"
Cohesion: 0.50
Nodes (4): permissions, contents, id-token, pages

### Community 3 - "True"
Cohesion: 0.50
Nodes (4): branches, True, push, workflow_dispatch

### Community 4 - "with"
Cohesion: 0.50
Nodes (4): with, cache, node-version, path

### Community 5 - "jobs"
Cohesion: 0.67
Nodes (3): runs-on, jobs, build

### Community 6 - "steps"
Cohesion: 0.67
Nodes (3): steps, name, run

### Community 7 - "steps"
Cohesion: 0.67
Nodes (3): steps, id, uses

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `jobs` connect `jobs` to `deploy`, `deploy.yml`?**
  _High betweenness centrality (0.548) - this node is a cross-community bridge._
- **Why does `steps` connect `steps` to `env`, `with`, `jobs`, `steps`?**
  _High betweenness centrality (0.411) - this node is a cross-community bridge._
- **Why does `deploy` connect `deploy` to `jobs`, `steps`?**
  _High betweenness centrality (0.360) - this node is a cross-community bridge._