# AGENTS

- 分支：main 只读镜像（上游 setube/github-chinese@main，由 sync-upstream.yml 推送），定制在 goxf（默认分支），见 CUSTOMIZATIONS.md。功能分支从 goxf 开、PR 回 goxf，不往 main 提交。
- 同步上游的 PR「同步上游 <sha>」用普通合并（merge commit），不 squash、不 rebase；合前对一遍 CUSTOMIZATIONS.md。
