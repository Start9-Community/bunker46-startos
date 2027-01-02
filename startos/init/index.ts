import { sdk } from '../sdk'
import { dependencies } from '../dependencies'
import { setInterfaces } from '../interfaces'
import { versionGraph } from '../versions'
import { actions } from '../actions'
import { primaryUrl } from '../actions/primaryUrl'
import { i18n } from '../i18n'
import { restoreInit } from '../backups'
import { seedFiles } from './seedFiles'

export const init = sdk.setupInit(
  restoreInit,
  versionGraph,
  seedFiles,
  setInterfaces,
  actions,
  primaryUrl.setupTask('optional', {
    reason: i18n('Choose the address passkeys are tied to'),
  }),
  dependencies,
)

export const uninit = sdk.setupUninit(versionGraph)
