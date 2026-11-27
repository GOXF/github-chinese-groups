# GitHub Plus：存储库分组（阶段 1）

本仓库以 [setube/github-chinese](https://github.com/setube/github-chinese)（MIT）为底座，合并了
[hash7ff/github-repository-groups](https://github.com/hash7ff/github-repository-groups)（MIT）的分组功能，仅供个人使用。
汉化功能与上游完全一致；分组功能的代码都放在独立目录里，对上游文件只做了少量接线，方便以后合并上游的词典更新。

## 新增了什么

- **分组视图**：在自己主页的「存储库」标签页（`github.com/<你>?tab=repositories`）和组织的存储库页
  （`github.com/orgs/<组织>/repositories`）用可折叠的分组显示存储库。
  - 工具栏「分组 / 原始」随时切回 GitHub 自己的列表；读取出错时 GitHub 的列表保持原样。
  - 分组最多嵌套 3 层；分组名只需在同级唯一；保留名「未分组」。
  - 拖动左侧手柄把存储库或分组拖到别的分组上；拖动时窗口顶部出现放置条（分组 → 顶层，存储库 → 未分组）。
  - 「⋯」菜单：新建子分组、移动到…、批量添加存储库、重命名（与同级重名即合并）、删除（内容上移一层，不删 GitHub 上任何东西）。
  - 撤销 / 重做（工具栏按钮或 Ctrl+Z / ⌘Z，一级）；分组在其他标签页、其他设备上改过时撤销自动作废，不会覆盖别处的修改。
  - GitHub 自己的「查找、类型、语言、排序」照常生效（从地址栏读取，作用于分组视图）。
  - 存储库按 **数字 ID** 归属分组，改名、转移不影响。
- **不与汉化引擎冲突**：分组界面直接用简体中文写成，根节点和所有浮层（对话框、菜单、提示、拖放条）都带
  `translate="no"`、`data-gcn-ignore`、`.notranslate`，汉化引擎（`core/ignore.ts` 的退出标记）不会处理它们。
- **自动加载协调**：分组视图取代列表时，该页的「自动加载」暂停；切回「原始」后恢复。
- **存储**：`GroupStore` 接口 + `chrome.storage.sync` 后端（按每项 8 KB 配额分块，`storage.local` 作缓存），
  随浏览器账号同步；GitHub 只读（只发 GET）。
- **设置页「分组」标签**：总开关、组织页开关、他人主页开关；读取存储库列表的令牌（只存 `storage.local`，不同步、不进全部备份）；
  分组数据的用量、导入、导出、全部删除。导出格式与 Repository Groups 扩展相同（`github-repository-groups` v2），可互相导入。
- **全部备份**：设置页顶部的「导出全部 / 导入全部」现在包含分组（有分组时写入 `groups` 字段；导入时文件中的帐户整体替换，其余帐户不变）。

## 文件清单

新增（全部是新文件）：

```
src/core/groups/
  model.ts          分组数据模型与全部变更规则（纯函数）：新建/重命名/移动/合并/删除/归入、校验、导入导出格式
  tree.ts           按分组排好存储库（分组树）、RepoSummary 类型
  filters.ts        读取 GitHub 地址里的筛选与排序，作用于分组树
  sync-layout.ts    chrome.storage.sync 的分块布局（每项 ≤ 8 KB，键前缀 ghp.grp.*）
  store.ts          GroupStore 接口、后端原语 GroupBackend、createGroupStore（串行写入、撤销的冲突检查）
  sync-store.ts     chrome.storage.sync 后端（storage.local 缓存、配额错误转换、变化通知）
  extension.ts      在扩展里创建共享的 GroupStore（以后在这里按设置选后端）
  config.ts         分组设置（sync:groupsConfig）、界面偏好（local:groupsPrefs）、令牌（local:groupsToken）
  repos.ts          GitHub REST 只读请求（/user、/user/repos、/users/{u}/repos、/orgs/{o}/repos）
  background.ts     后台：应答内容脚本读取存储库列表（令牌只在后台用；会话缓存 5 分钟）
  messages.ts       内容脚本 ↔ 后台的消息（ghp:groups-*，与原有 gcn:* 分开）
  pages.ts          页面识别与 GitHub DOM 锚点（个人主页 / 组织页）
  view.ts           分组视图（工具栏、渲染、拖放、撤销、对话框调用）
  index.ts          内容脚本入口：createRepoGroups（挂载、软导航、blocksAutoLoad）
  ui/               h.ts、dialog.ts、dialogs.ts、menu.ts、toast.ts、layer.ts、render.ts、styles.ts、
                    format.ts、icons.ts、icon-font.ts（Bootstrap Icons 子集，MIT）、language-colors.ts（linguist 颜色）
src/components/groups/GroupsSection.vue   设置页「分组」标签
tests/unit/groups/                        单元测试（模型、树与筛选、分块布局与存储后端、API 与后台服务、视图、设置页、备份）
tests/e2e/groups.spec.ts                  Playwright 离线测试（加载构建产物，github.com 与 api.github.com 由夹具应答）
tests/e2e/fixtures/groups-profile.html    个人主页「存储库」标签页的离线夹具
GROUPS.md                                 本文件
```

改动的上游文件（只有接线）：

| 文件                                                       | 改动                                                                                                                              |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `src/entrypoints/content.ts`                               | 创建 `createRepoGroups`；自动加载的 `active` 加上 `!repoGroups.blocksAutoLoad()`；设置变化、软导航时 `refresh()`，失效时 `stop()` |
| `src/entrypoints/background.ts`                            | 调用一次 `registerGroupsBackground()`                                                                                             |
| `src/entrypoints/options/App.vue`                          | 增加「分组」标签；地址带 `#groups` 时直接打开该标签                                                                               |
| `src/entrypoints/options/useBackup.ts`                     | 全部备份的导出、导入包含分组                                                                                                      |
| `src/shared/backup.ts`                                     | `BackupData.groups`：解析时经 `parseImport` 校验；`isEmptyBackup` 计入分组                                                        |
| `src/i18n/zh-CN.ts`、`zh-TW.ts`、`en.ts`                   | 设置页「分组」标签的文案（`groups*` 键）                                                                                          |
| `tests/unit/ui/options.test.ts`、`options-enhance.test.ts` | 断言的标签、标题、开关列表加上「分组」                                                                                            |

## 在 Chrome 中加载

1. 解压 `github-plus-chrome.zip`（或自己构建：`bun install && bun run build`，产物在 `.output/chrome-mv3`）。
2. 打开 `chrome://extensions`，打开右上角「开发者模式」。
3. 点「加载已解压的扩展程序」，选择解压后的目录（含 `manifest.json` 的那一层）。
4. 若同时装着商店版「GitHub 中文化」或「Repository Groups」，请先停用它们，避免同一页面被处理两次。
5. 可选：扩展的设置页 → 「分组」标签 → 填写令牌。精细个人访问令牌只需 **Metadata：只读**；
   要读组织的私有存储库，资源所有者选该组织。不填时使用「下载次数」处的令牌；都没有时只能读取公开存储库（匿名，每 IP 每小时 60 次）。
6. 从 Repository Groups 迁移：在它的设置页导出分组 JSON，再在本扩展「分组」标签点「导入分组」。

## 从上游更新（词典等）

```bash
git fetch upstream                 # upstream = https://github.com/setube/github-chinese.git
git merge upstream/main            # 分组代码在独立目录，冲突通常只会出现在上表的几个接线文件
bun install
bun run lint && bun run compile && bun run test
bun run build
```

冲突时保留上游的改动，再把上表中的几行接线补回去即可（都带「存储库分组」注释，搜索 `repoGroups`、`registerGroupsBackground`、`GroupsSection`、`groups` 可定位）。

## 已知限制

- 没有在登录状态下的真实 github.com 上测试过；GitHub 的 DOM 锚点（`#user-repositories-list`、
  `[data-listview-repos-list]`、`meta[name=user-login]`）来自原扩展 2026-09 的实测，GitHub 改版后可能要调整 `pages.ts`。
  找不到锚点时分组视图不挂载，页面保持原样。
- 只支持 github.com（不支持企业版站点）；默认只在 **自己的** 主页显示（判断依据是页面的 `meta[name=user-login]`），他人主页需在设置里开启。
- 组织页默认对所有组织启用；没有令牌时组织页只显示公开存储库。精细令牌一个只对应一个资源所有者，个人与组织的私有存储库可能需要不同令牌（阶段 1 只支持一个令牌）。
- `chrome.storage.sync` 总共约 100 KB（与原有设置共用），足够几千个已分组的存储库；设置页显示用量。Chrome 限制同步写入频率（约每分钟 120 次），短时间大量拖动可能提示稍后再试。
- 两个标签页几乎同时修改同一帐户的分组时，后写入的一方以写入前读到的最新数据为准（读改写之间的极短窗口可能丢一次修改）；撤销有冲突检查。
- 令牌存在 `storage.local`：与上游「下载次数」令牌相同，内容脚本技术上可读（上游没有收紧 `storage.local` 的访问级别，收紧会影响上游内容脚本读取自定义词条）；分组代码只在后台读取令牌。
- 只做了 Chrome 构建与测试；Edge 应可直接使用；Firefox、Safari 未测试。
- 未跑覆盖率门槛（`bun run coverage`）。

## 阶段 2 / 3 计划

接口已为两个后端预留（`store.ts` 的 `GroupBackendKind`、`GroupStoreCapabilities`、`GroupBackend`）：

- **阶段 2：私有配置存储库后端（config-repo）**——分组存为某个私有存储库里的 JSON 文件（格式同导出文件），
  经 GitHub Contents API 读写，用文件 `sha` 做乐观并发（对应 `save(..., { expect })` 的冲突检查）；
  可跨浏览器（不依赖 Chrome 同步）、有提交历史。需要令牌对该存储库有 Contents 读写权限（只限这一个存储库），写入前界面提示（`capabilities.remote`）。
  设置页增加后端选择与迁移（导出 → 导入）。
- **阶段 3：组织自定义属性后端（org-property）**——组织的存储库自定义属性 `folder`，值为 `"客户A/前端/Web"` 形式的路径，
  分组树由路径推导（最多 3 层），全组织成员共享同一套分组；只用于组织页，没有空分组（`capabilities.emptyGroups = false`），
  需要组织的自定义属性写权限。可与个人的 sync 后端并存（组织页用组织属性，个人主页用 sync）。
