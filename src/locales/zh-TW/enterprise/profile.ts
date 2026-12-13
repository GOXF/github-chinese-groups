import type { PageDictionary } from '../../../core/types'

/** 企业资料、页脚和成员显示选项。 */
export default {
  scoped: {
    'Your enterprise URL is': '企業網址為',
    'Enterprise display name': '企業顯示名稱',
    'Required name used to refer to your enterprise around GitHub.': 'GitHub 各處用來代表企業的名稱，必填。',
    'Optional description of your enterprise.': '企業說明，選填。',
    'Website URL': '網站網址',
    'Optional URL of your enterprise website.': '企業網站網址，選填。',
    'Optional location of your enterprise.': '企業所在地，選填。',
    'Security contact email': '安全性聯絡人電子郵件地址',
    'Optional additional email address for security incident notifications. Notifications will also be sent to relevant technical stakeholders as determined by GitHub.':
      '用來接收安全性事件通知的額外電子郵件地址，選填。GitHub 也會通知其認定的相關技術人員。',
    'Update enterprise profile': '更新企業資料',
    'Member appearance': '成員顯示方式',
    'Profile name visibility': '個人檔案名稱顯示設定',
    "If enabled, members' profile names will be visible with their handles in places like repositories, issues, pull requests, and discussions.":
      '啟用後，儲存庫、議題、拉取請求及討論等處會同時顯示成員的個人檔案名稱和使用者名稱。',
    'Learn more about showing member profile names.': '進一步瞭解如何顯示成員的個人檔案名稱。',
    'Enable everywhere': '在所有組織中啟用',
    'Disable everywhere': '在所有組織中停用',
    'Let organizations decide': '由組織自行決定',
    'Owners can choose whether profile names are visible in their organization.': '組織擁有者可選擇是否在組織中顯示個人檔案名稱。',
    'Custom footer': '自訂頁尾',
    'e.g., About Us': '例如，關於我們',
    'Update footer': '更新頁尾',
    'Allow GitHub to use product usage data to provide members of your enterprise with personalized product guidance and recommendations.':
      '允許 GitHub 根據產品使用資料，為企業成員提供個人化的產品指引和建議。',
    'Allow members in your enterprise to request access to products, budget, or features.': '允許企業成員申請產品存取權、預算或功能。',
    'Show your enterprise members tips about enabled products and features.': '向企業成員顯示已啟用產品和功能的使用提示。',
    'Allow GitHub to contact members in your enterprise for research and feedback surveys.':
      '允許 GitHub 聯絡企業成員，邀請他們參與研究和意見調查。',
    'Change enterprise URL slug': '變更企業網址識別名稱',
    'Changing the enterprise URL slug can have unintended side effects.': '變更企業網址識別名稱可能會造成非預期的影響。',
    'Cancel trial': '取消試用',
    'Once you cancel this trial there is no going back. Please be certain.': '取消試用後將無法復原。請先確認。'
  },
  regexp: [
    [
      /^Profile names are visible with handles in all organizations\. Cannot be disabled at ?the organization level\.$/,
      '所有組織都會同時顯示個人檔案名稱和使用者名稱。組織無法個別停用此設定。'
    ],
    [
      /^Profile names are not visible with handles\. Cannot be enabled at the ?organization layer\.$/,
      '使用者名稱旁不會顯示個人檔案名稱。組織無法個別啟用此設定。'
    ],
    [/^Link (\d+) title$/, '連結 $1 標題'],
    [/^Link (\d+) URL$/, '連結 $1 網址']
  ]
} satisfies PageDictionary
