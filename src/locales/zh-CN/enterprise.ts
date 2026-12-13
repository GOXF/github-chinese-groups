import type { PageDictionary } from '../../core/types'
import { mergeDictionaries } from './helpers'
import pages from './enterprise/pages'
import policies from './enterprise/policies'
import roles from './enterprise/roles'

/** GitHub 企业帐户的首页、成员、邀请、角色和全企业策略。 */
export default mergeDictionaries(pages, roles, policies) satisfies PageDictionary
