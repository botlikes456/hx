# Release Process

Releases are driven by tags. Push a tag named `r-X.Y.Z` on any branch, and `.github/workflows/release.yml` runs the rest.

## Flow

1. Validate the tag and create `prerelease-X.Y.Z` from it.
2. Set the version in the root, `@hxbl/data` and `@hxbl/components` manifests, then push the branch.
3. Run `pnpm install --frozen-lockfile`, `build:all` and `test:all`.
4. Publish both packages to npm.
5. Delete the trigger tag and create a tag named after the version on the release commit.
6. Create a GitHub Release on the version tag.
7. Open a pull request from `prerelease-X.Y.Z` back to the branch that contains the tag and try to merge it immediately. A failed merge only raises a warning; it does not fail the release.

When the manifest versions already match the tag, no version-bump commit is created, so there is nothing to merge back: no pull request is opened and the prerelease branch is removed. An existing version tag is left untouched.

## npm authentication

The first release of a new package cannot use trusted publishing because npm requires the package to exist already. For that bootstrap release, set a granular npm token as the `NPM_TOKEN` repository secret. After both packages exist, configure GitHub Actions trusted publishing for each package on npmjs.com, then delete the secret. Later releases use OIDC and need no token.

## Constraints

- The tag must be on a commit contained by a remote branch. `main` is preferred when the commit belongs to several branches.
- The workflow deletes the trigger tag and creates the version tag, so tag protection rules must allow Actions to create and delete tags.
- The workflow opens a pull request instead of pushing to the source branch, so branch protection does not block it.
- Keep the workflow file name `release.yml`; the trusted publisher configuration matches it exactly.
