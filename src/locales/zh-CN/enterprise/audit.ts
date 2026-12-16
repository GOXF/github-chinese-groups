import type { PageDictionary } from '../../../core/types'

/** 企业审核日志、流式传输和事件保留期限。 */
export default {
  scoped: {
    'Log streaming': '日志流式传输',
    'Configure audit log streaming': '配置审核日志流式传输',
    'Set up streaming of audit data from GitHub to an external database management system like Splunk or Azure Event Hubs.':
      '将 GitHub 审核数据以流式传输方式发送到 Splunk 或 Azure 事件中心等外部数据库管理系统。',
    'Configure stream': '配置数据流',
    'Azure Blob Storage': 'Azure Blob 存储',
    'Azure Event Hubs': 'Azure 事件中心',
    'Google Cloud Storage': 'Google 云存储',
    "Enabling will allow you to view IP addresses of current members for enterprise and organization audit log events. As this feature makes your users' IP addresses automatically available, you should review this change with your legal team to determine whether any user notification is required.":
      '启用后，你可以在企业和组织的审核日志事件中查看当前成员的 IP 地址。由于此功能会自动提供用户的 IP 地址，请与法务团队评估此更改，确定是否需要通知用户。',
    'API Requests': 'API 请求',
    'Enable API Request Events': '启用 API 请求事件'
  },
  contextual: [
    [
      '.audit-log-details-cont > .actor-and-action + div',
      {
        'Updated Advanced Security access policy to allow access for all child entities for':
          '已允许所有下级实体使用高级安全功能的企业为',
        'Updated Advanced Security access policy to allow access for selected child entities for':
          '已允许选定的下级实体使用高级安全功能的企业为',
        'Members can now create and use deploy keys to repositories in all the organizations in the':
          '成员现在可以为以下企业所有组织的存储库创建和使用部署密钥',
        'enterprise.': '企业。',
        'The trial period has started for the': '已开始试用',
        'Added the': '已将组织',
        'organization to the': '添加到企业',
        'enterprise through an organization to enterprise upgrade.': '，此次变更源于组织升级为企业。',
        'Created the': '创建了',
        enterprise: '企业',
        'Members can no longer create and use deploy keys to repositories in all the organizations in the':
          '成员不再能为以下企业所有组织的存储库创建和使用部署密钥'
      }
    ],
    [
      'form[action$="/settings/audit-log/streams"] button.select-menu-item',
      {
        'Amazon S3': 'Amazon S3 对象存储',
        Datadog: 'Datadog 监控平台',
        Splunk: 'Splunk 数据平台'
      }
    ],
    [
      '.entry-details-table th',
      {
        organization_upgrade: '组织升级'
      }
    ],
    [
      '.entry-details-table td',
      {
        read: '读取',
        write: '写入'
      }
    ]
  ],
  inline: [
    [
      'Updated Advanced Security access policy to allow access for all child entities for {}',
      '已将企业 {} 的高级安全访问范围设为所有下级实体'
    ],
    [
      'Updated Advanced Security access policy to allow access for selected child entities for {}',
      '已将企业 {} 的高级安全访问范围设为选定的下级实体'
    ],
    [
      'Members can now create and use deploy keys to repositories in all the organizations in the {} enterprise.',
      '成员现在可以为企业 {} 下所有组织的存储库创建和使用部署密钥。'
    ],
    [
      'Members can no longer create and use deploy keys to repositories in all the organizations in the {} enterprise.',
      '成员不再能为企业 {} 下各组织的存储库创建和使用部署密钥。'
    ],
    ['The trial period has started for the {} enterprise.', '企业 {} 的试用期已开始。'],
    [
      'Added the {} organization to the {} enterprise through an organization to enterprise upgrade.',
      '通过将组织升级为企业，已将组织 {} 添加到企业 {}。'
    ],
    ['Created the {} enterprise', '创建了企业 {}']
  ],
  regexp: [
    [
      /^Enable API request events to be streamed via audit log streaming\. These events have a retention period of (\d[\d,]*) hours?\.$/,
      '允许通过审核日志流式传输 API 请求事件。这些事件保留 $1 小时。'
    ]
  ]
} satisfies PageDictionary
