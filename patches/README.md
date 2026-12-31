# Carried patches

The server build applies every `*.patch` in this folder to the pinned `upstream-project`
submodule with `git apply --check` followed by `git apply`. Changed context must fail the
build so every upstream update revalidates the fix. The submodule stays unmodified.
The build skips this step when the folder holds no patch.

- **0002 — prefer usable client connections.** On a shared signer key, a revoked connection
  must not block a usable connection or an operator-authorized pairing on another account.
  Retire when upstream covers both lookup and pairing with a revoked match.

## Retired

- **0001 — survive relay handshake timeouts.** Upstream now treats the `ws` error
  `WebSocket was closed before the connection was established` as transient in
  `apps/server/src/common/process-guards.ts` (dsbaars/bunker46 #25), with handler tests
  in `process-guards.spec.ts`. It matches on the message alone, which is broader than the
  patch's message-plus-stack check.
