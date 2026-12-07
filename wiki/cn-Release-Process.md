# 发布流程

发布由 tag 驱动。在任意分支上推送名为 `r-X.Y.Z` 的 tag，`.github/workflows/release.yml` 会完成其余步骤。

## 流程

1. 校验 tag，并从 tag 切出 `prerelease-X.Y.Z`。
2. 修改根目录、`@hxbl/data` 和 `@hxbl/components` 的版本号，推送分支。
3. 执行 `pnpm install --frozen-lockfile`、`build:all` 和 `test:all`。
4. 发布两个包到 npm。
5. 把 tag 移动到版本号提交上。
6. 创建以版本号命名的 GitHub Release。
7. 从 `prerelease-X.Y.Z` 向 tag 所在分支创建 pull request。

如果 manifest 版本已经等于 tag 版本，不会生成版本号提交，因此没有内容需要合并回去，也不会创建 pull request。

## npm 认证

新包的首次发布不能用 trusted publishing，因为 npm 要求包已经存在才能配置。首次发布时，把一个 granular npm token 设为仓库 secret `NPM_TOKEN`。两个包都发布成功后，在 npmjs.com 上为每个包配置 GitHub Actions trusted publishing，然后删除这个 secret。之后的发布走 OIDC，不再需要 token。

## 约束

- tag 必须位于某个远程分支包含的 commit 上。如果 commit 同时属于多个分支，优先选择 `main`。
- workflow 会强制更新 tag，因此 tag 保护规则必须允许 Actions 更新 tag。
- workflow 用 pull request 而不是直接推送源分支，因此分支保护不会阻塞它。
- workflow 文件名保持为 `release.yml`，trusted publisher 的配置会精确匹配这个文件名。
