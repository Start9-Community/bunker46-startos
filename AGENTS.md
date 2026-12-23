# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- Keep `startos-server-entrypoint.sh` ahead of the upstream entrypoint; reversing them replays the initial schema over a pre-migrations database.
- Derive WebAuthn settings from the primary URL when fixing passkeys; widening CORS does not fix relying-party identity.
- Use the upstream argon2 implementation for password resets; a substitute hash can look valid yet fail application verification.
