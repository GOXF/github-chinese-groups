import type { PageDictionary } from '../../../core/types'

/** 企业审核日志、流式传输和事件保留期限。 */
export default {
  scoped: {
    'Log streaming': '記錄串流',
    'Configure audit log streaming': '設定稽核記錄串流',
    'Set up streaming of audit data from GitHub to an external database management system like Splunk or Azure Event Hubs.':
      '將 GitHub 稽核資料以串流方式傳送至 Splunk 或 Azure 事件中樞等外部資料庫管理系統。',
    'Configure stream': '設定串流',
    'Azure Blob Storage': 'Azure Blob 儲存體',
    'Azure Event Hubs': 'Azure 事件中樞',
    'Google Cloud Storage': 'Google 雲端儲存空間',
    "Enabling will allow you to view IP addresses of current members for enterprise and organization audit log events. As this feature makes your users' IP addresses automatically available, you should review this change with your legal team to determine whether any user notification is required.":
      '啟用後，你可以在企業和組織的稽核記錄事件中查看目前成員的 IP 位址。由於此功能會自動提供使用者的 IP 位址，請與法務團隊評估這項變更，確認是否需要通知使用者。',
    'API Requests': 'API 要求',
    'Enable API Request Events': '啟用 API 要求事件'
  },
  contextual: [
    [
      '.audit-log-details-cont > .actor-and-action + div',
      {
        'Updated Advanced Security access policy to allow access for all child entities for':
          '已允許所有子實體使用進階安全性功能的企業為',
        'Updated Advanced Security access policy to allow access for selected child entities for':
          '已允許選取的子實體使用進階安全性功能的企業為',
        'Members can now create and use deploy keys to repositories in all the organizations in the':
          '成員現在可為下列企業所有組織的儲存庫建立和使用部署金鑰',
        'enterprise.': '企業。',
        'The trial period has started for the': '已開始試用',
        'Added the': '已將組織',
        'organization to the': '新增至企業',
        'enterprise through an organization to enterprise upgrade.': '，此次變更是因為組織升級為企業。',
        'Created the': '建立了',
        enterprise: '企業',
        'Members can no longer create and use deploy keys to repositories in all the organizations in the':
          '成員已無法為下列企業所有組織的儲存庫建立和使用部署金鑰'
      }
    ],
    [
      'form[action$="/settings/audit-log/streams"] button.select-menu-item',
      {
        'Amazon S3': 'Amazon S3 物件儲存',
        Datadog: 'Datadog 監控平台',
        Splunk: 'Splunk 資料平台'
      }
    ],
    [
      '.entry-details-table th',
      {
        organization_upgrade: '組織升級'
      }
    ],
    [
      '.entry-details-table td',
      {
        read: '讀取',
        write: '寫入'
      }
    ]
  ],
  inline: [
    [
      'Updated Advanced Security access policy to allow access for all child entities for {}',
      '已將企業 {} 的進階安全性存取範圍設為所有子實體'
    ],
    [
      'Updated Advanced Security access policy to allow access for selected child entities for {}',
      '已將企業 {} 的進階安全性存取範圍設為選取的子實體'
    ],
    [
      'Members can now create and use deploy keys to repositories in all the organizations in the {} enterprise.',
      '成員現在可以為企業 {} 旗下所有組織的儲存庫建立和使用部署金鑰。'
    ],
    [
      'Members can no longer create and use deploy keys to repositories in all the organizations in the {} enterprise.',
      '成員已無法為企業 {} 旗下各組織的儲存庫建立和使用部署金鑰。'
    ],
    ['The trial period has started for the {} enterprise.', '企業 {} 的試用期已開始。'],
    [
      'Added the {} organization to the {} enterprise through an organization to enterprise upgrade.',
      '透過將組織升級為企業，已將組織 {} 新增至企業 {}。'
    ],
    ['Created the {} enterprise', '建立了企業 {}']
  ],
  regexp: [
    [
      /^Enable API request events to be streamed via audit log streaming\. These events have a retention period of (\d[\d,]*) hours?\.$/,
      '允許透過稽核記錄串流傳送 API 要求事件。這些事件會保留 $1 小時。'
    ]
  ]
} satisfies PageDictionary
