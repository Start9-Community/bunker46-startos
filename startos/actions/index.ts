import { sdk } from '../sdk'
import { primaryUrl } from './primaryUrl'
import { registrations } from './registrations'
import { resetPassword } from './resetPassword'

export const actions = sdk.Actions.of()
  .addAction(resetPassword)
  .addAction(registrations)
  .addAction(primaryUrl.action)
