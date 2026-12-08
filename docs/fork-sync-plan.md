# 二开同步上游：本仓库迁移计划

2026-12-08 北京，由 ai-workflow 工作流开出（用户 2026-12-08 14:02 北京：「把每个项目应该怎么做给他们开出去 PR，对应项目直接去进行」）。
做法依据：GOXF/ai-workflow 的 docs/fork-sync.md（模板在 templates/fork-sync/）。本 PR 只放计划，**由本项目的 AI 接手执行**；做完删掉本文件或改成「已完成」。
动线上分支（改默认分支、重置 main、force 推）前先推备份分支 `backup/<分支>-20261208`，并先问用户。

## 现状
- 上游 setube/github-chinese@main；默认分支 main 即定制（「仓库分组」等，领先 56）。
- 2026-12-08 已手动同步一次（PR #2，普通合并），现在落后 0。无自动同步、无台账。

## 进度（本项目接手，2026-12-08 北京）
- [x] 4. CUSTOMIZATIONS.md（GX-001～GX-008）
- [x] 5. AGENTS.md 分支说明
- [x] 3 的文件：.github/workflows/sync-upstream.yml（UPSTREAM_REPO=setube/github-chinese）
- [x] 1 的文件改动：release.yml 只按 tag 触发，没有写死 main；security.yml 的 main 改为 [main, goxf]
- [ ] 线上：建 goxf、设默认分支、备份 main、重置 main、Actions 权限、SYNC_PAT、手动跑一次（先问用户）

## 要做（原计划）
1. 从 main 建 goxf，设为默认分支；release.yml 里写死 main 的地方改成 goxf。
2. 推备份 backup/main-20261208 后，main 重置为上游 main。
3. 拷同步工作流模板，UPSTREAM_REPO=setube/github-chinese；上游会改 .github/workflows/，需在 Secrets 加 SYNC_PAT（见 docs/fork-sync.md）。手动跑一次。
4. 补 CUSTOMIZATIONS.md：仓库分组（core/groups、设置页「分组」标签）、标题「GitHub 中文化 + 仓库分组」等逐项编号。
5. AGENTS.md 加分支说明一行。
