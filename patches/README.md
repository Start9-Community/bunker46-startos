# Carried patches

The server build applies every `*.patch` in this folder to the pinned `upstream-project`
submodule with `git apply --check` followed by `git apply`. Changed context must fail the
build so every upstream update revalidates the fix. The submodule stays unmodified.
The build skips this step when the folder holds no patch.

- **0002 — prefer usable client connections.** On a shared signer key, a revoked connection
  must not block a usable connection or an operator-authorized pairing on another account.
  Retire when upstream covers both lookup and pairing with a revoked match.
- **0003 — skip permission requests already stored.** The unique index on
  (connection, method, kind) treats two NULL kinds as different, so a client that sends its
  permissions on every connect (Nostr Vault) left a new pending `nip44_encrypt` request each
  time, and approving it stored the grant again. The patch looks existing rows up first, turns
  an approval of something already granted into removing the request, and adds the migration
  `20270101220000_deduplicate_connection_permissions`, which removes the stored duplicates.
  Proposed upstream (bunker46/bunker46, same change). Retire when upstream ships it; if
  upstream names the migration differently, keep an empty migration under this name, because
  boxes that ran it have it recorded in `_prisma_migrations`.

## Retired

- **0001 — survive relay handshake timeouts.** Upstream now treats the `ws` error
  `WebSocket was closed before the connection was established` as transient in
  `apps/server/src/common/process-guards.ts` (bunker46/bunker46 #25), with handler tests
  in `process-guards.spec.ts`. It matches on the message alone, which is broader than the
  patch's message-plus-stack check.
