import { primaryUrl } from './actions/primaryUrl'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { webPort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const preferredLauncherAddress = await primaryUrl.bestUsable(effects).const()
  const uiMulti = sdk.MultiHost.of(effects, 'ui-multi')
  const uiMultiOrigin = await uiMulti.bindPort(webPort, {
    protocol: 'http',
  })
  const ui = sdk.createInterface(effects, {
    name: i18n('Web UI'),
    id: 'ui',
    description: i18n('The Bunker46 web interface'),
    type: 'ui',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
    preferredLauncherAddress,
  })

  const uiReceipt = await uiMultiOrigin.export([ui])

  return [uiReceipt]
})
