# Carried patches

The server build applies every `*.patch` in this folder to the pinned `upstream-project`
submodule with `git apply --check` followed by `git apply`. Changed context must fail the
build so every upstream update revalidates the fix. The submodule stays unmodified.
The build skips this step when the folder holds no patch.

None at the moment.

## Retired

- **0003 — skip permission requests already stored.** Upstream v0.2.3 ships the same fix
  (bunker46/bunker46 #52) under the same migration name,
  `20270101220000_deduplicate_connection_permissions`. It also makes the unique index
  `NULLS NOT DISTINCT`. A box that already ran the migration from this patch keeps it recorded,
  and `prisma migrate deploy` does not run it again, so such a box keeps the old index until it
  is replaced by hand (no effect on permissions; the service still skips stored rows).
- **0002 — prefer usable client connections.** Upstream v0.2.2 covers both conditions
  (bunker46/bunker46 #48): `findByClientAndSigner` prefers ACTIVE/PENDING over REVOKED
  connections, and `connect` with a revoked match goes through pairing.
- **0001 — survive relay handshake timeouts.** Upstream now treats the `ws` error
  `WebSocket was closed before the connection was established` as transient in
  `apps/server/src/common/process-guards.ts` (bunker46/bunker46 #25), with handler tests
  in `process-guards.spec.ts`. It matches on the message alone, which is broader than the
  patch's message-plus-stack check.
