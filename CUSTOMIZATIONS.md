# 定制台账（CUSTOMIZATIONS）

本仓库 fork 自 setube/github-chinese（上游分支 main）。main 是上游只读镜像，定制都在 goxf。规则见 GOXF/ai-workflow 的 docs/fork-sync.md。
每个定制 PR 正文写对应编号；新定制先在下表加一行。退役的不删，状态改「退役」并写原因和日期。
合上游前对一遍下表的「涉及文件」，撞车多发在 GX-003、GX-005（上游也常改的文件）。

| 编号 | 改了什么 | 涉及文件或目录 | 原因 | 能否回馈上游 | 状态 |
|---|---|---|---|---|---|
| GX-001 | 扩展改名「GitHub 中文化 + 仓库分组」/「GitHub Chinese + Groups」，描述加分组 | public/_locales/*/messages.json、src/i18n/*.ts 的 appName、src/entrypoints/popup/App.vue（长名换行） | 和原版区分，名字体现分组 | 否（自用） | 现役 |
| GX-002 | Chrome 固定扩展 ID（清单 key，ID coppcnllbiamgllobllobkhohjfgmndm） | wxt.config.ts、tests/unit/shared/extension-key.test.ts、tests/unit/shared/build-id.test.ts | 换电脑、换路径后 ID 不变，storage.sync 跟得过去；不和原版扩展 ID 冲突 | 否 | 现役 |
| GX-003 | 存储库分组：个人主页、组织、/repos 页的分组视图，接入内容脚本与后台 | src/core/groups/、src/entrypoints/content.ts、src/entrypoints/background.ts、wxt.config.ts（alarms 权限） | 用户要仓库分组 | 否（自用，2026-11-29 决定不回馈） | 现役 |
| GX-004 | 设置页「分组」标签：存储方式、配置仓库、精细令牌、加密令牌备份、「我之前设置过」、「用 GitHub 登录」（含自己的 App） | src/components/groups/、src/entrypoints/options/App.vue、src/i18n/*.ts（groups* 键） | 分组的设置与可靠存储 | 否 | 现役 |
| GX-005 | 设置备份的「全部」范围带上分组 | src/shared/backup.ts、src/entrypoints/options/useBackup.ts | 导出导入不丢分组 | 否 | 现役 |
| GX-006 | 分组文档 | GROUPS.md | 说明用法、存储、令牌与登录 | 否 | 现役 |
| GX-007 | 分组测试与上游测试里的名称断言 | tests/unit/groups/、tests/e2e/groups.spec.ts、tests/e2e/fixtures/groups-*.html、tests/unit/ui/*.test.ts | 跟着 GX-001～GX-005 | 否 | 现役 |
| GX-008 | 二开同步：sync-upstream.yml；security.yml 的分支加 goxf；本台账；AGENTS.md | .github/workflows/sync-upstream.yml、.github/workflows/security.yml、CUSTOMIZATIONS.md、AGENTS.md | 按 ai-workflow fork-sync 持续拿上游更新 | 否 | 现役 |
| GX-009 | 锁定 typescript ~6.0.3，不跟上游升到 7 | package.json（devDependencies.typescript）、bun.lock | 上游 9b90c06 升到 ~7.0.2 后 vue-tsc、typescript-eslint（peer <6.1.0）、wxt prepare 都不能用；等这些工具支持 TS 7 再放开 | 否 | 退役：上游 5bc77ec 已恢复 TypeScript 6，与上游一致 |
| GX-010 | 发布工作流放行 -groups 标签 | .github/workflows/release.yml（核对版本号、创建 Release 草稿） | 二开标签 v<版本>-groups.<n> 与 package.json 版本不同，原检查必失败；-groups 标签不当预发布 | 否 | 现役 |

发版：Release 从 goxf 打 tag，命名 v<上游版本>-groups.<n>（如 v1.7.5-groups.6）。
