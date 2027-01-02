# Bunker46

Bunker46 is a self-hosted NIP-46 Nostr key manager. It stores your nsec keys encrypted on your StartOS server and signs requests for connected Nostr clients without handing those private keys to every app.

## Documentation

- [Bunker46 on GitHub](https://github.com/bunker46/bunker46) — the upstream project: what NIP-46 signing does, and the application's own guide.

## Getting set up

1. Start Bunker46.
2. Open the **Web UI** interface from the StartOS dashboard and register your account on the sign-up screen.
3. Optionally, turn on TOTP in the web UI for two-factor authentication and save the recovery codes, or register a passkey or hardware security key. Passkeys work at one web address only — see below.
4. Import or create Nostr keys in the Bunker46 web UI.
5. Create NIP-46 connections and copy the generated `bunker://` or `nostrconnect://` URI into compatible Nostr clients.

For everyday use, open the **Web UI** at a hostname dedicated to Bunker46. This keeps your Bunker46 sign-in cookie separate from other StartOS services that use the server's shared `.local` or IP address. For local access, set up a private domain on the **Web UI** interface. [StartOS private domain setup](https://docs.start9.com/start-os/private-domains.html#adding-a-private-domain)

## What StartOS manages

- PostgreSQL data is stored in a dedicated service volume.
- Runtime secrets are generated on install and stored in `store.json`. They are backed up alongside the database.
- Valkey (a Redis-compatible cache) is started for Bunker46's live dashboard and connection updates.
- If a relay connection times out during its handshake, Bunker46 keeps the web interface running and retries the relay automatically.
- The web interface proxies API requests through the same StartOS interface URL.
- New-user registration is kept closed by default after the first account exists.

## Accounts and registration

New-user registration is **disabled by default**. Bunker46 still shows the sign-up screen while no accounts exist, so you can create the first account during setup. After that, no one else can register unless you enable registrations yourself.

- **Forgot your password?** Run the **Reset Account Password** action, pick your account from the dropdown, and StartOS generates and shows a new password for it. Passkeys work at one web address only, so this action is your reliable recovery path.
- **Want to let others sign up?** Run the **Enable Registrations** action to open sign-ups temporarily, and **Disable Registrations** to close them again. Each asks for confirmation first, and Bunker46 restarts to apply the change.

## Backups

Back up Bunker46 from the StartOS backup UI. The backup includes the database (via `pg_dump`) and the generated encryption/JWT secrets. Restoring both is required for stored nsec keys to remain readable.

## Limitations

- Bunker46 and your Nostr client must share a relay. Use a `wss://` relay with a public address; Bunker46 cannot use a LAN-only relay, even by hostname.
- Passkeys work at one address only. A passkey is tied to one exact website address, such as `https://bunker.example.com`, and StartOS can expose Bunker46 under several (a `.local` address, an onion address, custom domains). Choose yours with the **Set Primary URL** action; without a choice Bunker46 uses a public HTTPS domain, else the `.local` address. Register passkeys while you are on that address. Changing it later makes passkeys from the old address stop working. Username/password login, TOTP and NIP-46 signing do not depend on it.
- Keep the Bunker46 service volumes secure. They contain the encrypted key database and the package secrets needed to decrypt it.
