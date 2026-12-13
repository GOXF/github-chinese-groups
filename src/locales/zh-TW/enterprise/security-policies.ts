import type { PageDictionary } from '../../../core/types'

/** 高级安全、机密保护、依赖项和代码质量策略。 */
export default {
  scoped: {
    Availability: '可用性',
    'Advanced Security policies': '進階安全性政策',
    'Select which Advanced Security plan(s) organizations are allowed to use. Changing access doesn’t enable or disable Advanced Security features in repositories.':
      '選擇組織可以使用的進階安全性方案。變更存取權限不會開啟或關閉儲存庫中的進階安全性功能。',
    'Enable Advanced Security with configurations': '透過設定啟用進階安全性',
    'Allow for all organizations': '允許所有組織使用',
    'All organizations may enable GitHub Advanced Security for their repositories.': '所有組織都能為其儲存庫啟用 GitHub 進階安全性。',
    'Allow for selected organizations': '僅允許選取的組織使用',
    'Only selected organizations may enable GitHub Advanced Security for their repositories.':
      '只有選取的組織能為其儲存庫啟用 GitHub 進階安全性。',
    'No organization may enable GitHub Advanced Security for their repositories.': '所有組織都無法為其儲存庫啟用 GitHub 進階安全性。',
    'Repository admins can enable or disable Secret Protection': '儲存庫管理員可以啟用或停用機密保護',
    'By allowing this policy, repository admins can choose to enable or disable secret scanning, push protection, and validity checks on organization-owned repositories.':
      '允許這項政策後，儲存庫管理員可為組織擁有的儲存庫啟用或停用機密掃描、推送保護和有效性檢查。',
    'Secret scanning for Actions workflow logs': '掃描 Actions 工作流程記錄中的機密',
    'Scan GitHub Actions workflow logs for secrets in all repositories with secret scanning enabled.':
      '在所有已啟用機密掃描的儲存庫中，掃描 GitHub Actions 工作流程記錄中的機密。',
    'Workflow logs are scanned for secrets.': '掃描工作流程記錄中的機密。',
    'Workflow logs are not scanned for secrets.': '不掃描工作流程記錄中的機密。',
    'AI detection in secret scanning': '機密掃描中的 AI 偵測',
    'By allowing this policy, repository admins can choose to enable or disable AI detection to find additional patterns on organization-owned repositories. Changing this policy does not enable or disable AI detection.':
      '允許這項政策後，儲存庫管理員可在組織的儲存庫啟用或停用 AI 偵測，以找出更多模式。變更這項政策不會啟用或停用 AI 偵測。',
    'Repository admins can enable or disable GitHub Code Security': '儲存庫管理員可以啟用或停用 GitHub 程式碼安全性',
    'By allowing this policy, repository admins can choose to enable or disable GitHub Code Security on organization-owned repositories.':
      '允許這項政策後，儲存庫管理員可為組織的儲存庫啟用或停用 GitHub 程式碼安全性。',
    'By allowing this policy, organization and repository admins can choose to enable or disable Copilot Autofix to suggest AI-generated fixes for code scanning alerts found by CodeQL. Learn more about the':
      '允許這項政策後，組織和儲存庫管理員可啟用或停用 Copilot 自動修正，為 CodeQL 找出的程式碼掃描警示提供 AI 產生的修正建議。進一步瞭解',
    'By allowing this policy, organization and repository admins can choose to enable or disable Agentic autofix in order to assign code scanning alerts to Copilot to create a fix and open a pull request. This feature consumes AI credits. Learn more about the':
      '允許這項政策後，組織和儲存庫管理員可啟用或停用代理程式自動修正，將程式碼掃描警示指派給 Copilot，由它修正並開啟拉取請求。此功能會消耗 AI 額度。進一步瞭解',
    'If allowed, organization admins can enable or disable AI Scan features. If not allowed, organization admins cannot enable or disable any AI Scan features and AI Scan becomes disabled on all organizations and repositories.':
      '若允許，組織管理員可啟用或停用 AI 掃描功能。若不允許，組織管理員將無法變更這些功能，所有組織和儲存庫都會停用 AI 掃描。',
    'Enable or disable Dependabot alerts by repository admins': '由儲存庫管理員啟用或停用 Dependabot 警示',
    'If allowed, repository admins can enable or disable Dependabot alerts. If not allowed, repository admins cannot enable or disable Dependabot alerts.':
      '若允許，儲存庫管理員可啟用或停用 Dependabot 警示。若不允許，則無法變更此設定。',
    'Grant Dependabot access to repositories': '授予 Dependabot 儲存庫存取權',
    'To update dependencies, Dependabot accesses all public and selected internal or private repositories. The contents of these repositories become visible to all users in your organization. If needed, use private registries for more restricted access.':
      '為了更新相依性，Dependabot 會存取所有公開儲存庫和選取的內部或私人儲存庫。組織中的所有使用者都能看到這些儲存庫的內容。如需更嚴格的存取限制，請使用私人套件庫。',
    'Default access:': '預設存取權：',
    'Public + Internal': '公開和內部',
    'Dependabot Default Repository Access': 'Dependabot 預設儲存庫存取權',
    'Dependabot can only access public repositories.': 'Dependabot 只能存取公開儲存庫。',
    'Dependabot can access public and internal repositories.': 'Dependabot 可存取公開和內部儲存庫。',
    'Dependency Insights': '相依性分析',
    'Dependency Insights provides a place to view all the packages that repositories depend on, including aggregated information about security advisories and licenses.':
      '相依性分析可讓你集中查看儲存庫相依的所有套件，以及安全性公告與授權條款的彙整資訊。',
    "our organizations' current settings are shown below. If you change this setting to": '下方顯示組織目前的設定。如果將這項設定變更為',
    'Organization members can view dependency insights.': '組織成員可查看相依性分析。',
    'Organization members cannot view dependency insights.': '組織成員無法查看相依性分析。',
    'Secret Protection custom patterns': '機密保護自訂模式',
    'Learn more about custom patterns': '進一步瞭解自訂模式',
    'There are no custom patterns for this enterprise': '此企業沒有自訂模式',
    'Create a new pattern to scan for potential secrets in your repository': '建立模式以掃描儲存庫中可能存在的機密',
    'The Code Quality policy does not turn off Code Quality where it is already enabled. See':
      '程式碼品質政策不會關閉已啟用的程式碼品質功能。請參閱',
    'documentation on how to disable Code Quality at scale': '如何大量停用程式碼品質的說明文件',
    'All organizations can enable Code Quality.': '所有組織皆可啟用程式碼品質。',
    'Only selected organizations can enable Code Quality.': '只有選取的組織能啟用程式碼品質。',
    'Code Quality is not available for any organizations.': '所有組織皆無法使用程式碼品質。',
    'Repository admin policy': '儲存庫管理員政策',
    'Repository Admins can Enable or Disable GitHub Code Quality.': '儲存庫管理員可啟用或停用 GitHub 程式碼品質。',
    'By allowing this policy, repository admins can choose to enable or disable GitHub Code Quality on organization-owned repositories.':
      '允許這項政策後，儲存庫管理員可為組織的儲存庫啟用或停用 GitHub 程式碼品質。',
    'All repositories:': '所有儲存庫：',
    'Repository admins can enable or disable GitHub Code Quality.': '儲存庫管理員可啟用或停用 GitHub 程式碼品質。',
    'Repository admins cannot enable or disable GitHub Code Quality.': '儲存庫管理員無法啟用或停用 GitHub 程式碼品質。'
  },
  regexp: [
    [/^Repository admins can enable or disable ?secret scanning and push protection\.$/, '儲存庫管理員可以啟用或停用機密掃描和推送保護。'],
    [
      /^Repository admins cannot enable or disable ?secret scanning and push protection\.$/,
      '儲存庫管理員無法啟用或停用機密掃描和推送保護。'
    ],
    [/^Repository admins can enable or disable ?A[Il] ?detection\.$/, '儲存庫管理員可以啟用或停用 AI 偵測。'],
    [/^Repository admins cannot enable or disable ?A[Il] ?detection\.$/, '儲存庫管理員無法啟用或停用 AI 偵測。'],
    [/^Repository admins can enable or disable ?GitHub ?Code Security\.$/, '儲存庫管理員可以啟用或停用 GitHub 程式碼安全性。'],
    [/^Repository admins cannot enable or disable ?GitHub ?Code Security\.$/, '儲存庫管理員無法啟用或停用 GitHub 程式碼安全性。'],
    [
      /^Organization and repository admins can choose ?to enable or disable Copilot Autofix\.$/,
      '組織和儲存庫管理員可啟用或停用 Copilot 自動修正。'
    ],
    [
      /^Organization and repository admins cannot ?enable or disable Copilot Autofix\.$/,
      '組織和儲存庫管理員無法啟用或停用 Copilot 自動修正。'
    ],
    [
      /^Organization and repository admins can choose ?to enable or disable Agentic autofix\.$/,
      '組織和儲存庫管理員可啟用或停用代理程式自動修正。'
    ],
    [/^Organization and repository admins cannot ?enable Agentic autofix\.$/, '組織和儲存庫管理員無法啟用代理程式自動修正。'],
    [/^Organization and repository admins can choose ?to enable or disable A[Il] Scan\.$/, '組織和儲存庫管理員可啟用或停用 AI 掃描。'],
    [/^Organization and repository admins cannot ?enable or disable A[Il] Scan\.$/, '組織和儲存庫管理員無法啟用或停用 AI 掃描。'],
    [/^Repository admins can enable or disable ?Dependabot alerts\.$/, '儲存庫管理員可以啟用或停用 Dependabot 警示。'],
    [/^Repository admins cannot enable or disable ?Dependabot alerts\.$/, '儲存庫管理員無法啟用或停用 Dependabot 警示。'],
    [/^Organizations choose their own Dependabot ?default repository access level\.$/, '各組織自行選擇 Dependabot 的預設儲存庫存取層級。'],
    [/^Organizations allow Dependabot to only access ?public repositories\.$/, '各組織僅允許 Dependabot 存取公開儲存庫。'],
    [/^Organizations allow Dependabot to access public ?and internal repositories\.$/, '各組織允許 Dependabot 存取公開和內部儲存庫。'],
    [/^Organizations choose whether to allow members ?to view dependency insights\.$/, '各組織自行決定是否允許成員查看相依性分析。'],
    [/^Organizations always allow members to view ?dependency insights\.$/, '各組織一律允許成員查看相依性分析。'],
    [/^Organizations never allow members to view ?dependency insights\.?$/, '各組織一律不允許成員查看相依性分析'],
    [
      /^Any custom patterns you define for the enterprise will be used only for repositories with GitHub Secret Protection enabled\. You can define up to (\d[\d,]*) patterns?\.$/,
      '為企業定義的自訂模式只會套用至已啟用 GitHub 機密保護的儲存庫。最多可定義 $1 個模式。'
    ]
  ]
} satisfies PageDictionary
