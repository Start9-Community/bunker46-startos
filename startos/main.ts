import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { ensureSecrets } from './init/seedFiles'
import { primaryUrl } from './actions/primaryUrl'
import { sdk } from './sdk'
import {
  apiPort,
  postgresDatabase,
  postgresPort,
  postgresUser,
  redisPort,
  webPort,
} from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting Bunker46'))

  const secrets = await ensureSecrets(effects)
  const allowRegistration =
    (await storeJson.read((s) => s.allowRegistration).const(effects)) ?? false

  // The StartOS proxy that forwards web traffic with the client in X-Forwarded-For. Trust only
  // this address: other service containers may share its network, and its range can change.
  const osIp = (await effects.getOsIp()).trim()
  if (!/^[0-9a-fA-F.:]+$/.test(osIp))
    throw new Error(`Unexpected StartOS address: ${osIp}`)
  console.info(`Trusting X-Forwarded-For only from StartOS at ${osIp}`)

  // Passkeys are tied to one hostname (WebAuthn relying party ID) and checked against the origin
  // the browser reports, so both come from the chosen primary URL. Without one (no HTTPS address
  // yet), passkeys stay on localhost, where the browser refuses them; passwords still work.
  const webauthnUrl = await primaryUrl.bestUsable(effects).const()
  const webauthn = webauthnUrl ? new URL(webauthnUrl) : null
  const webauthnRpId = webauthn?.hostname ?? 'localhost'
  const webauthnOrigin = webauthn?.origin ?? `http://localhost:${webPort}`
  console.info(`Passkeys are tied to ${webauthnOrigin}`)

  const databaseUrl = `postgresql://${postgresUser}:${secrets.POSTGRES_PASSWORD}@127.0.0.1:${postgresPort}/${postgresDatabase}`

  const dbSubcontainer = sdk.SubContainer.of(
    effects,
    { imageId: 'db' },
    sdk.Mounts.of().mountVolume({
      volume: sdk.volumes.db,
      subpath: null,
      mountpoint: '/var/lib/postgresql',
      readonly: false,
    }),
    'bunker46-db',
  )
  const valkeySubcontainer = sdk.SubContainer.of(
    effects,
    { imageId: 'valkey' },
    null,
    'bunker46-valkey',
  )
  const serverSubcontainer = sdk.SubContainer.of(
    effects,
    { imageId: 'server' },
    null,
    'bunker46-server',
  )
  const webSubcontainer = sdk.SubContainer.of(
    effects,
    { imageId: 'web' },
    null,
    'bunker46-web',
  )

  return sdk.Daemons.of(effects)
    .addDaemon('postgres', {
      subcontainer: dbSubcontainer,
      exec: {
        command: sdk.useEntrypoint(['-c', 'listen_addresses=127.0.0.1']),
        env: {
          POSTGRES_USER: postgresUser,
          POSTGRES_PASSWORD: secrets.POSTGRES_PASSWORD,
          POSTGRES_DB: postgresDatabase,
        },
      },
      ready: {
        display: null,
        fn: async () => {
          const { exitCode } = await dbSubcontainer.exec([
            'pg_isready',
            '-U',
            postgresUser,
            '-d',
            postgresDatabase,
            '-h',
            '127.0.0.1',
          ])
          return exitCode === 0
            ? { result: 'success', message: null }
            : { result: 'starting', message: null }
        },
        gracePeriod: 30_000,
      },
      requires: [],
    })
    .addDaemon('valkey', {
      subcontainer: valkeySubcontainer,
      exec: {
        command: [
          'valkey-server',
          '--save',
          '',
          '--appendonly',
          'no',
          '--bind',
          '127.0.0.1',
          '-::1',
          '--protected-mode',
          'yes',
        ],
      },
      ready: {
        display: null,
        fn: async () => {
          const res = await valkeySubcontainer.exec(['valkey-cli', 'ping'])
          return res.stdout.toString().trim() === 'PONG'
            ? { result: 'success', message: null }
            : { result: 'failure', message: res.stdout.toString().trim() }
        },
      },
      requires: [],
    })
    .addDaemon('server', {
      subcontainer: serverSubcontainer,
      exec: {
        command: sdk.useEntrypoint(),
        env: {
          NODE_ENV: 'production',
          PORT: String(apiPort),
          // Only Caddy in this container talks to the API.
          HOST: '127.0.0.1',
          DATABASE_URL: databaseUrl,
          JWT_SECRET: secrets.JWT_SECRET,
          JWT_EXPIRES_IN: '15m',
          JWT_REFRESH_SECRET: secrets.JWT_REFRESH_SECRET,
          JWT_REFRESH_EXPIRES_IN: '7d',
          ENCRYPTION_KEY: secrets.ENCRYPTION_KEY,
          CORS_ORIGINS: `http://localhost:${webPort}`,
          REDIS_URL: `redis://127.0.0.1:${redisPort}`,
          WEBAUTHN_RP_NAME: 'Bunker46',
          WEBAUTHN_RP_ID: webauthnRpId,
          WEBAUTHN_ORIGIN: webauthnOrigin,
          LOG_LEVEL: 'info',
          ALLOW_REGISTRATION: String(allowRegistration),
          COOKIE_SECURE: 'false',
          // Caddy on loopback and the StartOS proxy; the client is the next address in
          // X-Forwarded-For. 'true' or a whole subnet would let others pick their address.
          TRUST_PROXY: `loopback,${osIp}`,
        },
      },
      ready: {
        display: i18n('API Server'),
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, apiPort, {
            successMessage: i18n('The API server is ready'),
            errorMessage: i18n('The API server is not ready'),
          }),
        gracePeriod: 60_000,
      },
      requires: ['postgres', 'valkey'],
    })
    .addDaemon('web', {
      subcontainer: webSubcontainer,
      exec: { command: sdk.useEntrypoint(), env: { STARTOS_IP: osIp } },
      ready: {
        display: i18n('Web Interface'),
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, webPort, {
            successMessage: i18n('The web interface is ready'),
            errorMessage: i18n('The web interface is not ready'),
          }),
      },
      requires: ['server'],
    })
})
