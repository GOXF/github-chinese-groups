import type { PageDictionary } from '../../../core/types'

/** 企业的组织创建、管理员邀请、成员详情与团队访问范围。 */
export default {
  scoped: {
    'Clear current search query and filters': '清除目前的搜尋查詢和篩選條件',
    'You added owners to your Enterprise': '你已為企業新增擁有者',
    'Let them know they can explore Enterprise features with you.': '讓他們知道可以和你一起探索企業版功能。',
    'Create your first organization': '建立第一個組織',
    'Name your first organization': '為第一個組織命名',
    'You can': '你可以',
    'create new organizations': '建立新組織',
    'to manage within your enterprise. Your enterprise account will own those organizations, and members of your enterprise can collaborate across related projects within them.':
      '並在企業中管理這些組織。企業帳號將擁有這些組織，企業成員可以跨組織共同處理相關專案。',
    'There were problems creating your organization.': '建立組織時發生問題。',
    'This will be your organization name on https://github.com/.': '這將是你在 https://github.com/ 上的組織名稱。',
    'Creating organization...': '正在建立組織…',
    'No administrators': '沒有管理員',
    'Back to organizations': '返回組織清單',
    "Organization name can't be blank": '組織名稱不能空白',
    "Display login can't be blank": '顯示的登入名稱不能空白',
    'Invite an existing organization': '邀請現有組織',
    'Search for an organization': '搜尋組織',
    'Create a new organization instead': '改為建立新組織',
    'Invite an enterprise administrator': '邀請企業管理員',
    'available licenses.': '個可用授權。',
    'available license.': '個可用授權。',
    'Has full administrative rights to the enterprise but not to organizations.': '擁有企業的完整管理權限，但沒有組織的管理權限。',
    'Billing Manager': '帳務管理員',
    'Can only view and manage billing.': '只能檢視及管理帳務資訊。',
    'Already an enterprise administrator': '已是企業管理員',
    'Two-factor security required': '必須使用雙因素驗證',
    'is required to enable two-factor authentication for their account by': '必須在下列日期前為其帳號啟用雙因素驗證',
    'their access will be restricted': '其存取權將受到限制',
    '2FA requirements for GitHub contributors.': 'GitHub 參與者的雙因素驗證要求。',
    'Retains membership.': '保留成員身分。',
    'You’ve been invited to become an owner of the': '你已受邀成為',
    "You've been invited to become an owner of the": '你已受邀成為',
    'enterprise!': '企業的擁有者！',
    'Back to members': '返回成員清單',
    'Enterprise account owner': '企業帳號擁有者',
    'Owners have full administrative rights to the enterprise account.': '擁有者具備企業帳號的完整管理權限。',
    "This user isn't a member of any enterprise organizations.": '這位使用者不屬於企業中的任何組織。',
    Cloud: '雲端',
    Server: '伺服器',
    'Find an installation...': '尋找安裝執行個體…',
    'No installations found': '找不到安裝執行個體',
    "This user isn't a member of any enterprise server installations.": '這位使用者不屬於任何企業伺服器安裝執行個體。',
    "This user isn't a member of any teams.": '這位使用者不屬於任何團隊。',
    'Organization member': '組織成員',
    disabled: '已停用',
    'All organizations': '所有組織',
    'Specific organizations': '特定組織',
    'Your team will not have any organizations access.': '你的團隊將無法存取任何組織。',
    'Confirm access change': '確認變更存取權',
    "You're about to change this team's access settings from": '你即將把此團隊的存取權設定從',
    'This will grant the team access to all current and future organizations automatically.':
      '此團隊將自動取得所有現有及未來組織的存取權。',
    'Confirm change': '確認變更',
    'No organizations selected': '未選取任何組織',
    'Choose the organizations where your team members will be added.': '選取要將團隊成員加入的組織。',
    'Your team will have access to all organizations': '你的團隊將可存取所有組織',
    'This will remove all organizations access for this team.': '此團隊將失去所有組織的存取權。',
    'Notification setting': '通知設定',
    'Choose whether team members receive notifications when this team is @mentioned.': '選擇是否在有人 @提及此團隊時通知團隊成員。',
    'This will change the organization selection type for this team.': '這會變更此團隊選取組織的方式。'
  },
  regexp: [
    [/^You are now an owner of (.+?)\.$/, '你現在是 $1 的擁有者。'],
    [/^(\d[\d,]*) owners? in (.+)$/, '企業 $2：$1 位擁有者'],
    [/^(\d[\d,]*) billing managers? in (.+)$/, '企業 $2：$1 位帳務管理員'],
    [/^(\d[\d,]*) administrators? with membership in ([\w.-]+) in (.+)$/, '企業 $3 中有 $1 位管理員是 $2 的成員'],
    [/^There aren[’']t any administrators in this enterprise matching ['‘](.+)['’]\.$/, '此企業中沒有符合「$1」的管理員。'],
    [/^There aren[’']t any members in this enterprise matching ['‘](.+)['’]\.$/, '此企業中沒有符合「$1」的成員。'],
    [
      /^Organization name can['’]t be blank, Organization name is too short \(minimum is (\d[\d,]*) characters?\), Display login can['’]t be blank$/,
      '組織名稱不能空白，且至少須有 $1 個字元。顯示的登入名稱不能空白'
    ],
    [/^Organization name is too short \(minimum is (\d[\d,]*) characters?\)$/, '組織名稱太短（至少須有 $1 個字元）'],
    [/^(.+?) has (\d[\d,]*) available licenses?\.$/, '$1 有 $2 個可用授權。'],
    [
      /^You['’]ve invited (.+?) to become an administrator of (.+?)! They['’]ll be receiving an email shortly\. They can also visit (https:\/\/github\.com\/enterprises\/[\w.-]+\/owner_invitation) to accept the invitation\.$/,
      '你已邀請 $1 成為 $2 的管理員！對方很快就會收到電子郵件，也可以前往 $3 接受邀請。'
    ],
    [
      /^Once active after (\d{4}-\d{2}-\d{2}), they will have (\d[\d,]*) days? to enable two-factor authentication before$/,
      '在 $1 之後首次活動時，使用者須在 $2 天內啟用雙因素驗證，否則'
    ],
    [/^Change role for (@?[\w.-]+)$/, '變更 $1 的角色'],
    [/^(.+?) is now an owner of the enterprise account\.$/, '$1 現在是企業帳號擁有者。'],
    [/^Invited by (.+)$/, '邀請人 $1'],
    [/^You['’]ve been invited to become an owner of the (.+?) enterprise!$/, '你已受邀成為 $1 企業的擁有者！'],
    [/^(\d[\d,]*) teams?$/, '$1 個團隊'],
    [/^(\d[\d,]*) installations?$/, '$1 個安裝執行個體'],
    [/^(\d[\d,]*) servers?$/, '$1 部伺服器'],
    [/^This person is a member of (\d[\d,]*) organizations? within the enterprise account\.$/, '此人是企業帳號內 $1 個組織的成員。'],
    [/^What is this team all about\? The maximum length is (\d[\d,]*) characters?$/, '這個團隊的用途是什麼？最多可輸入 $1 個字元'],
    [/^Select at least one organization\. Max (\d[\d,]*) ?organizations?\.$/, '請至少選取一個組織，最多可選取 $1 個組織。'],
    [/^This applies to all current and future ?organizations\.$/, '此設定適用於所有現有及未來的組織。'],
    [/^(\d[\d,]*) Organizations?$/, '$1 個組織'],
    [
      /^Your team will have access to all (\d[\d,]*) organizations?\. You can change this access after creation in the team settings page\.$/,
      '你的團隊將可存取全部 $1 個組織。建立團隊後，你可以在團隊設定頁面變更存取權。'
    ]
  ],
  inline: [
    ['You are now an owner of {}.', '你現在是 {} 的擁有者。'],
    ['{} has {#} available licenses.', '{} 有 {#} 個可用授權。'],
    ['{} has {#} available license.', '{} 有 {#} 個可用授權。'],
    [
      /^You['’]ve invited\{\}to become an administrator of\{\}! They['’]ll be receiving an email shortly\. They can also visit\{\}to accept the invitation\.$/,
      '你已邀請 {} 成為 {} 的管理員！對方很快就會收到電子郵件，也可以前往 {} 接受邀請。'
    ],
    [/^You['’]ve been invited to become an owner of the\{\}enterprise!$/, '你已受邀成為 {} 企業的擁有者！'],
    ['Invited by {}', '邀請人 {}'],
    ['{} is now an owner of the enterprise account.', '{} 現在是企業帳號擁有者。'],
    [/^You['’]re about to change this team['’]s access settings from\{\}to\{\}\.?$/, '你即將把此團隊的存取權設定從{}改為{}']
  ],
  contextual: [['dialog, [role="dialog"], form[action*="/admins"], form[action*="/new_team"]', { has: '有', to: '改為' }]]
} satisfies PageDictionary
