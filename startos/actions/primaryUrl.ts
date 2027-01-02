import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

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
      'Passkeys for a different hostname stop working. If Bunker46 is running, it restarts to apply the change.',
    ),
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  field: { name: i18n('URL'), description: null },
  ssl: true,
  filter: { exclude: { kind: 'ip' } },
  // Only an explicit choice can select a passkey hostname.
  fallback: false,
  get: storeJson.read((s) => s.primaryUrl),
  set: (effects, url) => storeJson.merge(effects, { primaryUrl: url }),
})
