import type { PageDictionary } from '../../../core/types'

/** 企业的组织创建、管理员邀请、成员详情与团队访问范围。 */
export default {
  scoped: {
    'Clear current search query and filters': '清除当前搜索查询和筛选条件',
    'You added owners to your Enterprise': '你已为企业添加所有者',
    'Let them know they can explore Enterprise features with you.': '告诉他们，可以和你一起探索企业版功能。',
    'Create your first organization': '创建第一个组织',
    'Name your first organization': '为第一个组织命名',
    'You can': '你可以',
    'create new organizations': '创建新组织',
    'to manage within your enterprise. Your enterprise account will own those organizations, and members of your enterprise can collaborate across related projects within them.':
      '并在企业中管理这些组织。企业帐户将拥有这些组织，企业成员可以跨组织协作开发相关项目。',
    'There were problems creating your organization.': '创建组织时遇到问题。',
    'This will be your organization name on https://github.com/.': '这将是你在 https://github.com/ 上的组织名称。',
    'Creating organization...': '正在创建组织…',
    'No administrators': '没有管理员',
    'Back to organizations': '返回组织列表',
    "Organization name can't be blank": '组织名称不能为空',
    "Display login can't be blank": '显示的登录名不能为空',
    'Invite an existing organization': '邀请现有组织',
    'Search for an organization': '搜索组织',
    'Create a new organization instead': '改为创建新组织',
    'Invite an enterprise administrator': '邀请企业管理员',
    'available licenses.': '个可用许可证。',
    'available license.': '个可用许可证。',
    'Has full administrative rights to the enterprise but not to organizations.': '拥有企业的全部管理权限，但不拥有组织的管理权限。',
    'Billing Manager': '计费管理员',
    'Can only view and manage billing.': '只能查看和管理计费信息。',
    'Already an enterprise administrator': '已是企业管理员',
    'Two-factor security required': '需要双因素身份验证',
    'is required to enable two-factor authentication for their account by': '必须在以下日期前为其帐户启用双因素身份验证',
    'their access will be restricted': '其访问权限将受到限制',
    '2FA requirements for GitHub contributors.': 'GitHub 参与者的双因素身份验证要求。',
    'Retains membership.': '保留成员身份。',
    'You’ve been invited to become an owner of the': '你已获邀成为',
    "You've been invited to become an owner of the": '你已获邀成为',
    'enterprise!': '企业的所有者！',
    'Back to members': '返回成员列表',
    'Enterprise account owner': '企业帐户所有者',
    'Owners have full administrative rights to the enterprise account.': '所有者拥有企业帐户的全部管理权限。',
    "This user isn't a member of any enterprise organizations.": '此用户不属于企业中的任何组织。',
    Cloud: '云端',
    Server: '服务器',
    'Find an installation...': '查找安装实例…',
    'No installations found': '未找到安装实例',
    "This user isn't a member of any enterprise server installations.": '此用户不属于任何企业服务器安装实例。',
    "This user isn't a member of any teams.": '此用户不属于任何团队。',
    'Organization member': '组织成员',
    disabled: '已禁用',
    'All organizations': '所有组织',
    'Specific organizations': '特定组织',
    'Your team will not have any organizations access.': '你的团队将无法访问任何组织。',
    'Confirm access change': '确认更改访问权限',
    "You're about to change this team's access settings from": '你即将把此团队的访问权限设置从',
    'This will grant the team access to all current and future organizations automatically.':
      '此团队将自动获得对所有现有及未来组织的访问权限。',
    'Confirm change': '确认更改',
    'No organizations selected': '未选择组织',
    'Choose the organizations where your team members will be added.': '选择要将团队成员添加到的组织。',
    'Your team will have access to all organizations': '你的团队将有权访问所有组织',
    'This will remove all organizations access for this team.': '此团队将失去对所有组织的访问权限。',
    'Notification setting': '通知设置',
    'Choose whether team members receive notifications when this team is @mentioned.': '选择此团队被 @提及时是否通知团队成员。',
    'This will change the organization selection type for this team.': '这将更改此团队的组织选择方式。'
  },
  regexp: [
    [/^You are now an owner of (.+?)\.$/, '你现在是 $1 的所有者。'],
    [/^(\d[\d,]*) owners? in (.+)$/, '企业 $2：$1 位所有者'],
    [/^(\d[\d,]*) billing managers? in (.+)$/, '企业 $2：$1 位计费管理员'],
    [/^(\d[\d,]*) administrators? with membership in ([\w.-]+) in (.+)$/, '企业 $3 中有 $1 位管理员是 $2 的成员'],
    [/^There aren[’']t any administrators in this enterprise matching ['‘](.+)['’]\.$/, '此企业中没有符合“$1”的管理员。'],
    [/^There aren[’']t any members in this enterprise matching ['‘](.+)['’]\.$/, '此企业中没有符合“$1”的成员。'],
    [
      /^Organization name can['’]t be blank, Organization name is too short \(minimum is (\d[\d,]*) characters?\), Display login can['’]t be blank$/,
      '组织名称不能为空，且至少需要 $1 个字符。显示的登录名不能为空'
    ],
    [/^Organization name is too short \(minimum is (\d[\d,]*) characters?\)$/, '组织名称太短（至少需要 $1 个字符）'],
    [/^(.+?) has (\d[\d,]*) available licenses?\.$/, '$1 有 $2 个可用许可证。'],
    [
      /^You['’]ve invited (.+?) to become an administrator of (.+?)! They['’]ll be receiving an email shortly\. They can also visit (https:\/\/github\.com\/enterprises\/[\w.-]+\/owner_invitation) to accept the invitation\.$/,
      '你已邀请 $1 成为 $2 的管理员！对方很快就会收到电子邮件，也可以访问 $3 接受邀请。'
    ],
    [
      /^Once active after (\d{4}-\d{2}-\d{2}), they will have (\d[\d,]*) days? to enable two-factor authentication before$/,
      '在 $1 之后首次活动时，用户须在 $2 天内启用双因素身份验证，否则'
    ],
    [/^Change role for (@?[\w.-]+)$/, '更改 $1 的角色'],
    [/^(.+?) is now an owner of the enterprise account\.$/, '$1 现在是企业帐户所有者。'],
    [/^Invited by (.+)$/, '邀请人 $1'],
    [/^You['’]ve been invited to become an owner of the (.+?) enterprise!$/, '你已获邀成为 $1 企业的所有者！'],
    [/^(\d[\d,]*) teams?$/, '$1 个团队'],
    [/^(\d[\d,]*) installations?$/, '$1 个安装实例'],
    [/^(\d[\d,]*) servers?$/, '$1 台服务器'],
    [/^This person is a member of (\d[\d,]*) organizations? within the enterprise account\.$/, '此人是企业帐户内 $1 个组织的成员。'],
    [/^What is this team all about\? The maximum length is (\d[\d,]*) characters?$/, '这个团队的用途是什么？最多可输入 $1 个字符'],
    [/^Select at least one organization\. Max (\d[\d,]*) ?organizations?\.$/, '请至少选择一个组织，最多可选择 $1 个组织。'],
    [/^This applies to all current and future ?organizations\.$/, '此设置适用于所有现有及未来的组织。'],
    [/^(\d[\d,]*) Organizations?$/, '$1 个组织'],
    [
      /^Your team will have access to all (\d[\d,]*) organizations?\. You can change this access after creation in the team settings page\.$/,
      '你的团队将有权访问全部 $1 个组织。创建团队后，你可以在团队设置页更改访问权限。'
    ]
  ],
  inline: [
    ['You are now an owner of {}.', '你现在是 {} 的所有者。'],
    ['{} has {#} available licenses.', '{} 有 {#} 个可用许可证。'],
    ['{} has {#} available license.', '{} 有 {#} 个可用许可证。'],
    [
      /^You['’]ve invited\{\}to become an administrator of\{\}! They['’]ll be receiving an email shortly\. They can also visit\{\}to accept the invitation\.$/,
      '你已邀请 {} 成为 {} 的管理员！对方很快就会收到电子邮件，也可以访问 {} 接受邀请。'
    ],
    [/^You['’]ve been invited to become an owner of the\{\}enterprise!$/, '你已获邀成为 {} 企业的所有者！'],
    ['Invited by {}', '邀请人 {}'],
    ['{} is now an owner of the enterprise account.', '{} 现在是企业帐户所有者。'],
    [/^You['’]re about to change this team['’]s access settings from\{\}to\{\}\.?$/, '你即将把此团队的访问权限设置从{}改为{}']
  ],
  contextual: [['dialog, [role="dialog"], form[action*="/admins"], form[action*="/new_team"]', { has: '有', to: '改为' }]]
} satisfies PageDictionary
