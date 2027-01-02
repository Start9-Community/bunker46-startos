import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

// WebAuthn ties every passkey to one hostname (the relying party ID) and checks the origin the
// browser reports. Both come from the address chosen here; a passkey then works only there.
// Browsers allow passkeys only over HTTPS and never on a bare IP address, so only TLS hostnames
// are offered.
export const primaryUrl = sdk.setupPrimaryUrl({
  id: 'set-primary-url',
  hostId: 'ui-multi',
  interfaceId: 'ui',
  metadata: {
    name: i18n('Set Primary URL'),
    description: i18n(
      'Choose the address you open Bunker46 at. Passkeys are tied to it and work only there.',
    ),
    warning: i18n(
      'Passkeys registered at another address stop working. If Bunker46 is running, it restarts to apply the change.',
    ),
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  field: { name: i18n('URL'), description: null },
  ssl: true,
  filter: { exclude: { kind: 'ip' } },
  get: storeJson.read((s) => s.primaryUrl),
  set: (effects, url) => storeJson.merge(effects, { primaryUrl: url }),
})
