import type { PageDictionary } from '../../../core/types'

/** 企业身份验证、应用凭据和域名验证。 */
export default {
  scoped: {
    'Enabling two-factor authentication adds another level of security for your enterprise and organizations.':
      '启用双因素身份验证可为企业和组织增加一层安全保障。',
    'Learn more about enforcing policies for security settings': '详细了解如何强制执行安全设置策略',
    'Enterprise administrators and organization members who do not have two-factor authentication enabled on their personal account will be asked to enable it when accessing the enterprise or any of its organizations.':
      '如果企业管理员和组织成员尚未为个人帐户启用双因素身份验证，访问企业或其任何组织时，系统将要求他们启用。',
    'Requiring two-factor authentication will not remove them from the enterprise account.':
      '强制要求双因素身份验证不会将他们从企业帐户中移除。',
    'Outside collaborators who do not have 2FA will be removed and notified.': '未启用双因素身份验证的外部协作者将被移除并收到通知。',
    "View organizations' two-factor authentication policy": '查看组织的双因素身份验证策略',
    'Users can only use secure two-factor methods: passkeys, security keys, authenticator apps, and the GitHub mobile app.':
      '用户只能使用安全的双因素身份验证方式，包括通行密钥、安全密钥、身份验证器应用和 GitHub 移动应用。',
    'Add another level of security to your enterprise with SAML single sign-on.': '使用 SAML 单一登录为企业增加一层安全保障。',
    'Learn more about SAML single sign-on': '详细了解 SAML 单一登录',
    'Require SAML authentication': '要求进行 SAML 身份验证',
    "View organizations' SAML single sign-on policy": '查看组织的 SAML 单一登录策略',
    "Your current organizations' settings are shown below. If you enable SAML single sign-on for the enterprise, the enterprise setting will override these values.":
      '下方显示各组织当前的设置。如果为企业启用 SAML 单一登录，企业设置将覆盖这些值。',
    'Organizations with SAML single sign-on configured and enforced.': '已配置并强制使用 SAML 单一登录的组织。',
    Configured: '已配置',
    'Organizations with SAML single sign-on configured but not enforced.': '已配置但未强制使用 SAML 单一登录的组织。',
    'Organizations with SAML single sign-on unconfigured.': '未配置 SAML 单一登录的组织。',
    'New certificate authority': '新建证书颁发机构',
    'There are no SSH certificate authorities associated with this enterprise.': '没有与此企业关联的 SSH 证书颁发机构。',
    'An IP allow list lets your enterprise limit access based on the IP address a person is accessing from.':
      '企业可通过 IP 允许列表，根据用户的来源 IP 地址限制访问。',
    'Learn more about restricting network traffic to your enterprise with an IP allow list':
      '详细了解如何使用 IP 允许列表限制访问企业的网络流量',
    'Enabling will allow you to restrict access by IP address to resources owned by this enterprise.':
      '启用后，你可以按 IP 地址限制对企业资源的访问。',
    'Enabling will automatically set up IP allow list entries for GitHub Apps installed on organizations in this enterprise.':
      '启用后，系统会自动为企业内各组织安装的 GitHub 应用设置 IP 允许列表条目。',
    'Find IP allow list entries...': '查找 IP 允许列表条目...',
    'App-delegated credential authorization': '委派给应用的凭据授权',
    'Allow GitHub Apps to authorize credentials': '允许 GitHub 应用授予凭据使用权限',
    'Allow GitHub Apps owned by this enterprise or one of its organizations, with permission to manage enterprise credentials, to grant credential authorizations for organizations in this enterprise. Disabling this setting prevents new authorizations. Existing authorizations remain active and can still be revoked.':
      '允许归此企业或其组织所有、且有权管理企业凭据的 GitHub 应用为企业内的组织授予凭据使用权限。禁用此设置后将无法新增授权。现有授权仍然有效，且可以撤销。',
    Disallowed: '不允许',
    'Define and apply security configurations to make sure your repositories are protected. Manage Advanced Security access for your organizations':
      '定义并应用安全配置，确保你的存储库受到保护。管理各组织高级安全访问权限的位置在',
    'under Policies.': '“策略”下。',
    'under Policies': '策略中',
    'Public monitoring requires Secret Protection. Enable Secret Protection by applying a': '公共监控需要机密保护。要启用机密保护，请应用',
    'security configuration': '安全配置',
    'Suggested settings for Secret Protection and Code Security, managed by GitHub.': '由 GitHub 管理的机密保护和代码安全建议设置。',
    'Additional Settings': '其他设置',
    'These settings will only apply to repositories with Secret Protection enabled across all organizations in this enterprise.':
      '这些设置仅适用于此企业各组织中已启用机密保护的存储库。',
    'Pattern configurations for push protection': '推送保护模式配置',
    'Select which patterns will be blocked by push protection.': '选择推送保护要阻止的模式。',
    'Resource link for push protection': '推送保护资源链接',
    'Public monitoring': '公共监控',
    'Resource link': '资源链接',
    'Detect secrets in public GitHub repositories that may belong to your enterprise.': '检测 GitHub 公共存储库中可能属于你企业的机密。',
    'Public monitoring requires Secret Protection. Enable Secret Protection by applying': '公共监控需要机密保护。要启用机密保护，请应用',
    'a security configuration.': '安全配置。',
    "You can verify the domains controlled by your enterprise's organizations to confirm the identities of the organizations that belong to your enterprise on GitHub. A":
      '你可以验证企业中各组织控制的域名，确认这些组织在 GitHub 上的身份。如果组织资料中显示的所有域名（例如公开邮箱或网站网址中的域名）均已验证，该组织的资料页将显示',
    'badge will be added to the profile page of each organization within the enterprise, if all of the domains displayed on its profile (e.g. public email or website URL) are verified. You may also approve a domain by first adding it to the list of eligible domains. Approved domains may be used for email notification routing to users with verified emails that do not belong to a domain that you can verify.':
      '徽章。你也可以先将域名添加到符合条件的域名列表中，再批准该域名。如果用户的邮箱已经验证，但你无法验证其所属域名，可通过已批准的域名向其发送电子邮件通知。'
  },
  inline: [
    [
      'Define and apply security configurations to make sure your repositories are protected. Manage Advanced Security access for your organizations {}.',
      '定义并应用安全配置，确保你的存储库受到保护。各组织的高级安全访问权限可在{}管理。'
    ]
  ],
  regexp: [
    [
      /^Require two-factor authentication for the (.+?) enterprise and all of its organizations\.$/,
      '要求企业 $1 及其所有组织使用双因素身份验证。'
    ],
    [
      /^After you require SAML authentication, members of the (.+?) enterprise must authenticate with your SAML identity provider \(IdP\) to access any of the enterprise['’]s organizations\. Supported IdPs include Azure, Okta, OneLogin, Ping Identity, or a custom SAML 2\.0 provider\.$/,
      '强制要求 SAML 身份验证后，企业 $1 的成员必须通过你的 SAML 标识提供者（IdP）验证身份，才能访问企业中的任何组织。支持的 IdP 包括 Azure、Okta、OneLogin、Ping Identity 和自定义 SAML 2.0 提供者。'
    ],
    [
      /^Add a resource link in the CL[Il] and web U[Il] when a commit is blocked\. Link will be shown in addition to the message GitHub displays\.$/,
      '提交被阻止时，在命令行和网页界面添加资源链接。该链接将与 GitHub 的提示消息一同显示。'
    ],
    [/^(\d[\d,]*) patterns? enabled$/, '已启用 $1 个模式']
  ]
} satisfies PageDictionary
