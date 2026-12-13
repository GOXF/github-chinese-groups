import type { PageDictionary } from '../../../core/types'

/** 高级安全、机密保护、依赖项和代码质量策略。 */
export default {
  scoped: {
    Availability: '可用性',
    'Advanced Security policies': '高级安全策略',
    'Select which Advanced Security plan(s) organizations are allowed to use. Changing access doesn’t enable or disable Advanced Security features in repositories.':
      '选择各组织可以使用的高级安全计划。更改访问权限不会启用或禁用存储库中的高级安全功能。',
    'Enable Advanced Security with configurations': '通过配置启用高级安全',
    'Allow for all organizations': '允许所有组织使用',
    'All organizations may enable GitHub Advanced Security for their repositories.': '所有组织均可为其存储库启用 GitHub 高级安全。',
    'Allow for selected organizations': '仅允许选定的组织使用',
    'Only selected organizations may enable GitHub Advanced Security for their repositories.':
      '只有选定的组织可以为其存储库启用 GitHub 高级安全。',
    'No organization may enable GitHub Advanced Security for their repositories.': '所有组织均不能为其存储库启用 GitHub 高级安全。',
    'Repository admins can enable or disable Secret Protection': '存储库管理员可以启用或禁用机密保护',
    'By allowing this policy, repository admins can choose to enable or disable secret scanning, push protection, and validity checks on organization-owned repositories.':
      '允许此策略后，存储库管理员可以为组织的存储库启用或禁用机密扫描、推送保护和有效性检查。',
    'Secret scanning for Actions workflow logs': '扫描 Actions 工作流日志中的机密',
    'Scan GitHub Actions workflow logs for secrets in all repositories with secret scanning enabled.':
      '在所有已启用机密扫描的存储库中，扫描 GitHub Actions 工作流日志中的机密。',
    'Workflow logs are scanned for secrets.': '扫描工作流日志中的机密。',
    'Workflow logs are not scanned for secrets.': '不扫描工作流日志中的机密。',
    'AI detection in secret scanning': '机密扫描中的 AI 检测',
    'By allowing this policy, repository admins can choose to enable or disable AI detection to find additional patterns on organization-owned repositories. Changing this policy does not enable or disable AI detection.':
      '允许此策略后，存储库管理员可以在组织的存储库中启用或禁用 AI 检测，以识别更多模式。更改此策略不会启用或禁用 AI 检测。',
    'Repository admins can enable or disable GitHub Code Security': '存储库管理员可以启用或禁用 GitHub 代码安全',
    'By allowing this policy, repository admins can choose to enable or disable GitHub Code Security on organization-owned repositories.':
      '允许此策略后，存储库管理员可以为组织的存储库启用或禁用 GitHub 代码安全。',
    'By allowing this policy, organization and repository admins can choose to enable or disable Copilot Autofix to suggest AI-generated fixes for code scanning alerts found by CodeQL. Learn more about the':
      '允许此策略后，组织和存储库管理员可以启用或禁用 Copilot 自动修复，为 CodeQL 发现的代码扫描警报提供 AI 生成的修复建议。详细了解',
    'By allowing this policy, organization and repository admins can choose to enable or disable Agentic autofix in order to assign code scanning alerts to Copilot to create a fix and open a pull request. This feature consumes AI credits. Learn more about the':
      '允许此策略后，组织和存储库管理员可以启用或禁用智能体自动修复，将代码扫描警报分配给 Copilot，由其修复并发起拉取请求。此功能会消耗 AI 额度。详细了解',
    'If allowed, organization admins can enable or disable AI Scan features. If not allowed, organization admins cannot enable or disable any AI Scan features and AI Scan becomes disabled on all organizations and repositories.':
      '若允许，组织管理员可以启用或禁用 AI 扫描功能。若不允许，组织管理员无法更改这些功能，所有组织和存储库都将禁用 AI 扫描。',
    'Enable or disable Dependabot alerts by repository admins': '由存储库管理员启用或禁用 Dependabot 警报',
    'If allowed, repository admins can enable or disable Dependabot alerts. If not allowed, repository admins cannot enable or disable Dependabot alerts.':
      '若允许，存储库管理员可以启用或禁用 Dependabot 警报。若不允许，则无法更改此设置。',
    'Grant Dependabot access to repositories': '授予 Dependabot 存储库访问权限',
    'To update dependencies, Dependabot accesses all public and selected internal or private repositories. The contents of these repositories become visible to all users in your organization. If needed, use private registries for more restricted access.':
      '为更新依赖项，Dependabot 会访问所有公共存储库和选定的内部或专用存储库。组织中的所有用户都能看到这些存储库的内容。如需更严格地限制访问，请使用专用注册表。',
    'Default access:': '默认访问权限：',
    'Public + Internal': '公共和内部',
    'Dependabot Default Repository Access': 'Dependabot 默认存储库访问权限',
    'Dependabot can only access public repositories.': 'Dependabot 只能访问公共存储库。',
    'Dependabot can access public and internal repositories.': 'Dependabot 可以访问公共和内部存储库。',
    'Dependency Insights': '依赖项分析',
    'Dependency Insights provides a place to view all the packages that repositories depend on, including aggregated information about security advisories and licenses.':
      '依赖项分析集中展示存储库依赖的所有软件包，以及相关安全公告和许可证的汇总信息。',
    "our organizations' current settings are shown below. If you change this setting to": '下方显示组织当前设置。如果将此设置更改为',
    'Organization members can view dependency insights.': '组织成员可以查看依赖项分析。',
    'Organization members cannot view dependency insights.': '组织成员不能查看依赖项分析。',
    'Secret Protection custom patterns': '机密保护自定义模式',
    'Learn more about custom patterns': '详细了解自定义模式',
    'There are no custom patterns for this enterprise': '此企业没有自定义模式',
    'Create a new pattern to scan for potential secrets in your repository': '新建模式以扫描存储库中可能存在的机密',
    'The Code Quality policy does not turn off Code Quality where it is already enabled. See':
      '代码质量策略不会关闭已启用的代码质量功能。请参阅',
    'documentation on how to disable Code Quality at scale': '关于如何批量禁用代码质量的文档',
    'All organizations can enable Code Quality.': '所有组织均可启用代码质量。',
    'Only selected organizations can enable Code Quality.': '只有选定的组织可以启用代码质量。',
    'Code Quality is not available for any organizations.': '所有组织均无法使用代码质量。',
    'Repository admin policy': '存储库管理员策略',
    'Repository Admins can Enable or Disable GitHub Code Quality.': '存储库管理员可以启用或禁用 GitHub 代码质量。',
    'By allowing this policy, repository admins can choose to enable or disable GitHub Code Quality on organization-owned repositories.':
      '允许此策略后，存储库管理员可以为组织的存储库启用或禁用 GitHub 代码质量。',
    'All repositories:': '所有存储库：',
    'Repository admins can enable or disable GitHub Code Quality.': '存储库管理员可以启用或禁用 GitHub 代码质量。',
    'Repository admins cannot enable or disable GitHub Code Quality.': '存储库管理员不能启用或禁用 GitHub 代码质量。'
  },
  regexp: [
    [/^Repository admins can enable or disable ?secret scanning and push protection\.$/, '存储库管理员可以启用或禁用机密扫描和推送保护。'],
    [
      /^Repository admins cannot enable or disable ?secret scanning and push protection\.$/,
      '存储库管理员不能启用或禁用机密扫描和推送保护。'
    ],
    [/^Repository admins can enable or disable ?A[Il] ?detection\.$/, '存储库管理员可以启用或禁用 AI 检测。'],
    [/^Repository admins cannot enable or disable ?A[Il] ?detection\.$/, '存储库管理员不能启用或禁用 AI 检测。'],
    [/^Repository admins can enable or disable ?GitHub ?Code Security\.$/, '存储库管理员可以启用或禁用 GitHub 代码安全。'],
    [/^Repository admins cannot enable or disable ?GitHub ?Code Security\.$/, '存储库管理员不能启用或禁用 GitHub 代码安全。'],
    [
      /^Organization and repository admins can choose ?to enable or disable Copilot Autofix\.$/,
      '组织和存储库管理员可以启用或禁用 Copilot 自动修复。'
    ],
    [
      /^Organization and repository admins cannot ?enable or disable Copilot Autofix\.$/,
      '组织和存储库管理员不能启用或禁用 Copilot 自动修复。'
    ],
    [
      /^Organization and repository admins can choose ?to enable or disable Agentic autofix\.$/,
      '组织和存储库管理员可以启用或禁用智能体自动修复。'
    ],
    [/^Organization and repository admins cannot ?enable Agentic autofix\.$/, '组织和存储库管理员不能启用智能体自动修复。'],
    [/^Organization and repository admins can choose ?to enable or disable A[Il] Scan\.$/, '组织和存储库管理员可以启用或禁用 AI 扫描。'],
    [/^Organization and repository admins cannot ?enable or disable A[Il] Scan\.$/, '组织和存储库管理员不能启用或禁用 AI 扫描。'],
    [/^Repository admins can enable or disable ?Dependabot alerts\.$/, '存储库管理员可以启用或禁用 Dependabot 警报。'],
    [/^Repository admins cannot enable or disable ?Dependabot alerts\.$/, '存储库管理员不能启用或禁用 Dependabot 警报。'],
    [/^Organizations choose their own Dependabot ?default repository access level\.$/, '各组织自行选择 Dependabot 的默认存储库访问级别。'],
    [/^Organizations allow Dependabot to only access ?public repositories\.$/, '各组织仅允许 Dependabot 访问公共存储库。'],
    [/^Organizations allow Dependabot to access public ?and internal repositories\.$/, '各组织允许 Dependabot 访问公共和内部存储库。'],
    [/^Organizations choose whether to allow members ?to view dependency insights\.$/, '各组织自行决定是否允许成员查看依赖项分析。'],
    [/^Organizations always allow members to view ?dependency insights\.$/, '各组织始终允许成员查看依赖项分析。'],
    [/^Organizations never allow members to view ?dependency insights\.?$/, '各组织一律不允许成员查看依赖项分析'],
    [
      /^Any custom patterns you define for the enterprise will be used only for repositories with GitHub Secret Protection enabled\. You can define up to (\d[\d,]*) patterns?\.$/,
      '你为企业定义的自定义模式仅适用于已启用 GitHub 机密保护的存储库。最多可定义 $1 个模式。'
    ]
  ]
} satisfies PageDictionary
