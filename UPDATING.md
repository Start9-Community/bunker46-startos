# Updating the upstream version

This package builds [bunker46/bunker46](https://github.com/bunker46/bunker46) from the pinned `upstream-project` Git submodule. Select the newest stable upstream `v*` tag, not the head of `main`.

## Determine the latest upstream ref

```sh
git ls-remote --tags --refs https://github.com/bunker46/bunker46.git 'refs/tags/v*'
```

Before changing the pin, verify that the tag still contains `pnpm-lock.yaml`, the web and server workspaces, and the server's Prisma schema and entrypoint.

## Apply the bump

1. Run `git submodule update --init`, fetch the upstream submodule, and check out
   the verified commit in `upstream-project`. Both Dockerfiles use that same gitlink.
   Revalidate every carried patch in `patches/README.md`; retire patches only when
   their documented conditions are met.
   Set the `GIT_COMMIT` build argument in both Dockerfiles to the full hash of that commit
   (`git -C upstream-project rev-parse HEAD`); Settings shows it, and the build has no `.git`.
   If upstream changes its Node.js or pnpm version, match it in both Dockerfiles.
2. Confirm the upstream workspace version in `upstream-project/package.json`. If it remains
   unchanged, increment the downstream revision in `startos/versions/current.ts`;
   reset it to `:0` when the upstream version changes. The exact source pin lives
   in the submodule gitlink, not in `README.md`.

## Sidecar images

`images.db` and `images.valkey` in `startos/manifest/index.ts` are pinned to exact tags. Bring each to the newest tag in its major: `postgres:17.<minor>-alpine` and `valkey/valkey:8.<minor>.<patch>-alpine`. A Postgres major bump needs a data migration.

```sh
curl -fsSL "https://hub.docker.com/v2/repositories/library/postgres/tags?page_size=50&name=17.&ordering=last_updated" \
  | jq -r '.results[].name' | grep -E '^17\.[0-9]+-alpine$' | head
curl -fsSL "https://hub.docker.com/v2/repositories/valkey/valkey/tags?page_size=50&name=8.&ordering=last_updated" \
  | jq -r '.results[].name' | grep -E '^8\.[0-9]+\.[0-9]+-alpine$' | head
```

If the upstream app changes required environment variables, update `startos/main.ts`, `README.md`, and `instructions.md` together.
