import type { PageDictionary } from '../../../core/types'
import { DATE_SOURCE, translateDate } from '../helpers'

/** 企业计费、用量、席位和成本中心。 */
export default {
  scoped: {
    'Payment History': '付款記錄',
    'Cost Centers': '成本中心',
    'New Cost Center': '新增成本中心',
    'Estimated next payment': '預估下次付款金額',
    'Actions custom image storage': 'Actions 自訂映像儲存空間',
    'Open organization usage options': '開啟組織用量選項',
    '查看全部 repository usage': '查看所有儲存庫的用量',
    '查看全部 组织 usage': '查看所有組織的用量',
    'View all repository usage': '查看所有儲存庫的用量',
    'View all organization usage': '查看所有組織的用量',
    'View all organizations usage': '查看所有組織的用量',
    'Al usage': 'AI 用量',
    'Includes amounts spent for organizations and repositories across all services.': '包含組織和儲存庫在所有服務上的支出。',
    'View current and past pricing information.': '查看目前與過去的定價資訊。',
    'Timeframe:': '時間範圍：',
    'Filter by user, model, organization or cost center': '依使用者、模型、組織或成本中心篩選',
    'About Enterprise Cloud consumed licenses': '關於企業雲端版已使用的授權',
    'Organization members and outside collaborators consume enterprise licenses.': '組織成員及外部協作者會佔用企業授權。',
    "You don't have any server licenses or instances. Download a new license in the Enterprise Server license keys section.":
      '你還沒有伺服器授權或執行個體。請在企業伺服器版授權金鑰區段下載新的授權。',
    'View Al usage': '查看 AI 用量',
    'View AI usage': '查看 AI 用量',
    'Cost centers allow enterprises to logically group metered usage and optionally to charge that usage to specific Azure subscriptions.':
      '企業可使用成本中心將計量用量分組，並選擇是否將費用計入特定的 Azure 訂用帳戶。',
    'No cost centers created': '尚未建立成本中心',
    'Create cost centers to track spending and bill separately for a group of organizations and repositories within your enterprise.':
      '建立成本中心，即可追蹤企業內一組組織和儲存庫的支出並分開計費。',
    'New cost center': '新增成本中心',
    '新建 cost center': '新增成本中心',
    '新增 cost center': '新增成本中心',
    'Cost center name': '成本中心名稱',
    'Provide a unique identifier for the cost center.': '請提供成本中心的唯一識別碼。',
    'enterprise teams': '企業團隊',
    'Select enterprise teams': '選取企業團隊',
    'Select the enterprise teams to include in this cost center. You can only add/remove the enterprise teams that you have access to.':
      '選取要納入此成本中心的企業團隊。你只能新增或移除有權存取的企業團隊。',
    'Search enterprise teams': '搜尋企業團隊',
    'No enterprise teams match this search': '沒有符合搜尋條件的企業團隊',
    'Set caps on each cost center so usage stops at the included credits your licenses already cover.':
      '為每個成本中心設定上限，用完授權內含的額度後即停止使用。',
    'AI credit included usage cap': '內含 AI 額度用量上限',
    'Caps included usage at the total AI credits that come with the Copilot licenses attributed to this cost center.':
      '將內含用量上限設為歸屬此成本中心的 Copilot 授權所含的 AI 額度總和。',
    'Create cost center': '建立成本中心',
    'Unable to save cost center with no name': '無法儲存未命名的成本中心',
    'Track spending using budgets': '使用預算追蹤支出',
    'You can create budgets to track your spending on products like Actions and Copilot for an organization, repository, cost center or the entire enterprise.':
      '你可以為組織、儲存庫、成本中心或整個企業建立預算，追蹤 Actions 和 Copilot 等產品的支出。',
    'This is a paid feature and is not included as part of your trial.': '這是付費功能，不包含在試用版中。',
    'Learn more about budgets': '進一步瞭解預算',
    'Billing Cycle': '計費週期',
    'This enterprise is': '此企業',
    'billed monthly': '按月計費',
    'To complete your purchase of GitHub Enterprise, enter your payment information below and click':
      '若要完成 GitHub 企業版購買程序，請在下方輸入付款資訊，然後按一下',
    'Add billing information for your account in order to add shipping information.': '請先為帳戶新增帳單資訊，再新增配送資訊。',
    'Add billing and shipping information for your account in order to add a payment method.':
      '請先為帳戶新增帳單和配送資訊，再新增付款方式。',
    'You are about to remove the billing information for this account.': '你即將移除此帳戶的帳單資訊。',
    'Add an email address to receive billing notifications regarding payments and budget threshold alerts.':
      '新增電子郵件地址以接收付款通知和預算閾值警示。',
    'Email contacts': '電子郵件聯絡人',
    'No marketplace apps installed by any organization yet': '尚無組織安裝市集應用程式',
    'No sponsorships created by any organization yet': '尚無組織建立贊助'
  },
  regexp: [
    [/^(\d[\d,]*(?:\.\d+)?) GiB used \/ (\d[\d,]*(?:\.\d+)?) GiB included$/, '已使用 $1 GiB / 內含 $2 GiB'],
    [
      /^Set the resources that will be a part of this cost center\. A maximum of (\d[\d,]*) resources? can be added or removed at a time\.$/,
      '設定此成本中心包含的資源。每次最多可以新增或移除 $1 項資源。'
    ],
    [/^\. ?If you require invoices,$/, '。若需要發票，'],
    [
      /^Primary contacts can['’]t be removed\. Set ?another email contact as primary ?instead\.$/,
      '無法移除主要聯絡人。請先將其他電子郵件聯絡人設為主要聯絡人。'
    ],
    [/^(.+?) \| Cost Centers$/, '$1 | 成本中心'],
    [
      new RegExp(`^Estimated next payment due for the (${DATE_SOURCE}) [-–] (${DATE_SOURCE}) billing cycle\\.$`),
      (_, start: string, end: string) => {
        const from = translateDate(start),
          to = translateDate(end)
        if (!from || !to) return undefined
        const sameYear = !from.includes('年') && to.includes('年')
        return `${sameYear ? to.slice(0, 5) : ''}${from}至${sameYear ? to.slice(5) : to}計費週期的預估下次付款金額。`
      }
    ],
    [new RegExp(`^The next billing date is (${DATE_SOURCE})\\.$`), (_, date: string) => `下次計費日期為 ${translateDate(date)}。`]
  ]
} satisfies PageDictionary
