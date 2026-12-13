import type { PageDictionary } from '../../../core/types'

/** 企业资料、页脚和成员显示选项。 */
export default {
  scoped: {
    'Your enterprise URL is': '企业网址为',
    'Enterprise display name': '企业显示名称',
    'Required name used to refer to your enterprise around GitHub.': 'GitHub 各处显示的企业名称，必填。',
    'Optional description of your enterprise.': '企业说明，选填。',
    'Website URL': '网站网址',
    'Optional URL of your enterprise website.': '企业网站网址，选填。',
    'Optional location of your enterprise.': '企业所在地，选填。',
    'Security contact email': '安全联系人邮箱',
    'Optional additional email address for security incident notifications. Notifications will also be sent to relevant technical stakeholders as determined by GitHub.':
      '用于接收安全事件通知的额外电子邮件地址，选填。GitHub 还会通知其确定的相关技术负责人。',
    'Update enterprise profile': '更新企业资料',
    'Member appearance': '成员显示方式',
    'Profile name visibility': '个人资料名称可见性',
    "If enabled, members' profile names will be visible with their handles in places like repositories, issues, pull requests, and discussions.":
      '启用后，存储库、议题、拉取请求和讨论等位置会同时显示成员的个人资料名称和用户名。',
    'Learn more about showing member profile names.': '详细了解如何显示成员的个人资料名称。',
    'Enable everywhere': '在所有组织中启用',
    'Disable everywhere': '在所有组织中禁用',
    'Let organizations decide': '让组织自行决定',
    'Owners can choose whether profile names are visible in their organization.': '组织所有者可以选择是否在组织中显示个人资料名称。',
    'Custom footer': '自定义页脚',
    'e.g., About Us': '例如，关于我们',
    'Update footer': '更新页脚',
    'Allow GitHub to use product usage data to provide members of your enterprise with personalized product guidance and recommendations.':
      '允许 GitHub 使用产品使用数据为企业成员提供个性化的产品指导和建议。',
    'Allow members in your enterprise to request access to products, budget, or features.': '允许企业成员申请产品访问权限、预算或功能。',
    'Show your enterprise members tips about enabled products and features.': '向企业成员显示已启用产品和功能的使用提示。',
    'Allow GitHub to contact members in your enterprise for research and feedback surveys.': '允许 GitHub 联系企业成员开展研究和反馈调查。',
    'Change enterprise URL slug': '更改企业网址标识',
    'Changing the enterprise URL slug can have unintended side effects.': '更改企业网址标识可能会产生意外影响。',
    'Cancel trial': '取消试用',
    'Once you cancel this trial there is no going back. Please be certain.': '取消试用后将无法恢复。请确认后再操作。'
  },
  regexp: [
    [
      /^Profile names are visible with handles in all organizations\. Cannot be disabled at ?the organization level\.$/,
      '所有组织均同时显示个人资料名称和用户名。组织无法单独禁用此设置。'
    ],
    [
      /^Profile names are not visible with handles\. Cannot be enabled at the ?organization layer\.$/,
      '用户名旁不显示个人资料名称。组织无法单独启用此设置。'
    ],
    [/^Link (\d+) title$/, '链接 $1 标题'],
    [/^Link (\d+) URL$/, '链接 $1 网址']
  ]
} satisfies PageDictionary
