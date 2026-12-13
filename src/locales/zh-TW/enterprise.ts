import type { PageDictionary } from '../../core/types'
import { mergeDictionaries } from './helpers'
import pages from './enterprise/pages'
import policies from './enterprise/policies'
import roles from './enterprise/roles'

/** GitHub 企業帳號的首頁、成員、邀請、角色與全企業原則。 */
export default mergeDictionaries(pages, roles, policies) satisfies PageDictionary
