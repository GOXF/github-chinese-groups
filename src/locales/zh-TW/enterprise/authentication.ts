import type { PageDictionary } from '../../../core/types'

/** 企业身份验证、应用凭据和域名验证。 */
export default {
  scoped: {
    'Enabling two-factor authentication adds another level of security for your enterprise and organizations.':
      '啟用雙重驗證可為企業和組織多提供一層安全防護。',
    'Learn more about enforcing policies for security settings': '進一步瞭解如何強制執行安全性設定政策',
    'Enterprise administrators and organization members who do not have two-factor authentication enabled on their personal account will be asked to enable it when accessing the enterprise or any of its organizations.':
      '若企業管理員和組織成員的個人帳號尚未啟用雙重驗證，存取企業或旗下任何組織時，系統會要求他們啟用。',
    'Requiring two-factor authentication will not remove them from the enterprise account.': '要求使用雙重驗證不會將他們從企業帳號中移除。',
    'Outside collaborators who do not have 2FA will be removed and notified.': '未啟用雙重驗證的外部協作者會遭到移除並收到通知。',
    "View organizations' two-factor authentication policy": '查看組織的雙重驗證政策',
    'Users can only use secure two-factor methods: passkeys, security keys, authenticator apps, and the GitHub mobile app.':
      '使用者只能使用安全的雙重驗證方式，包含密碼金鑰、安全金鑰、驗證器應用程式和 GitHub 行動應用程式。',
    'Add another level of security to your enterprise with SAML single sign-on.': '使用 SAML 單一登入為企業多提供一層安全防護。',
    'Learn more about SAML single sign-on': '進一步瞭解 SAML 單一登入',
    'Require SAML authentication': '要求使用 SAML 驗證',
    "View organizations' SAML single sign-on policy": '查看組織的 SAML 單一登入政策',
    "Your current organizations' settings are shown below. If you enable SAML single sign-on for the enterprise, the enterprise setting will override these values.":
      '下方列出各組織目前的設定。若為企業啟用 SAML 單一登入，企業設定會覆寫這些值。',
    'Organizations with SAML single sign-on configured and enforced.': '已設定且強制使用 SAML 單一登入的組織。',
    Configured: '已設定',
    'Organizations with SAML single sign-on configured but not enforced.': '已設定但未強制使用 SAML 單一登入的組織。',
    'Organizations with SAML single sign-on unconfigured.': '未設定 SAML 單一登入的組織。',
    'New certificate authority': '新增憑證授權單位',
    'There are no SSH certificate authorities associated with this enterprise.': '沒有與此企業關聯的 SSH 憑證授權單位。',
    'An IP allow list lets your enterprise limit access based on the IP address a person is accessing from.':
      '企業可以透過 IP 允許清單，依使用者的來源 IP 位址限制存取。',
    'Learn more about restricting network traffic to your enterprise with an IP allow list':
      '進一步瞭解如何使用 IP 允許清單限制連入企業的網路流量',
    'Enabling will allow you to restrict access by IP address to resources owned by this enterprise.':
      '啟用後，你可以依 IP 位址限制企業資源的存取。',
    'Enabling will automatically set up IP allow list entries for GitHub Apps installed on organizations in this enterprise.':
      '啟用後，系統會自動為企業內各組織安裝的 GitHub 應用程式設定 IP 允許清單項目。',
    'Find IP allow list entries...': '尋找 IP 允許清單項目...',
    'App-delegated credential authorization': '委派給應用程式的認證授權',
    'Allow GitHub Apps to authorize credentials': '允許 GitHub 應用程式授予認證使用權',
    'Allow GitHub Apps owned by this enterprise or one of its organizations, with permission to manage enterprise credentials, to grant credential authorizations for organizations in this enterprise. Disabling this setting prevents new authorizations. Existing authorizations remain active and can still be revoked.':
      '允許企業或旗下組織擁有且有權管理企業認證的 GitHub 應用程式，為企業內的組織授予認證使用權。停用此設定會禁止新增授權。現有授權依然有效，也可以撤銷。',
    Disallowed: '不允許',
    'Define and apply security configurations to make sure your repositories are protected. Manage Advanced Security access for your organizations':
      '定義並套用安全性設定，確保儲存庫受到保護。你可以在下列位置管理各組織的進階安全性存取權',
    'under Policies.': '「政策」下方。',
    'under Policies': '政策中',
    'Public monitoring requires Secret Protection. Enable Secret Protection by applying a':
      '公開監控需要機密保護。若要啟用機密保護，請套用',
    'security configuration': '安全性設定',
    'Suggested settings for Secret Protection and Code Security, managed by GitHub.': '由 GitHub 管理的機密保護和程式碼安全性建議設定。',
    'Additional Settings': '其他設定',
    'These settings will only apply to repositories with Secret Protection enabled across all organizations in this enterprise.':
      '這些設定只會套用至此企業各組織中已啟用機密保護的儲存庫。',
    'Pattern configurations for push protection': '推送保護模式設定',
    'Select which patterns will be blocked by push protection.': '選取要由推送保護阻擋的模式。',
    'Resource link for push protection': '推送保護資源連結',
    'Public monitoring': '公開監控',
    'Resource link': '資源連結',
    'Detect secrets in public GitHub repositories that may belong to your enterprise.': '偵測 GitHub 公開儲存庫中可能屬於你企業的機密。',
    'Public monitoring requires Secret Protection. Enable Secret Protection by applying': '公開監控需要機密保護。若要啟用機密保護，請套用',
    'a security configuration.': '安全性設定。',
    "You can verify the domains controlled by your enterprise's organizations to confirm the identities of the organizations that belong to your enterprise on GitHub. A":
      '你可以驗證企業各組織控制的網域，以確認這些組織在 GitHub 上的身分。若組織資料中顯示的所有網域（例如公開電子郵件地址或網站網址中的網域）均已驗證，該組織的資料頁就會顯示',
    'badge will be added to the profile page of each organization within the enterprise, if all of the domains displayed on its profile (e.g. public email or website URL) are verified. You may also approve a domain by first adding it to the list of eligible domains. Approved domains may be used for email notification routing to users with verified emails that do not belong to a domain that you can verify.':
      '徽章。你也可以先將網域新增至符合資格的網域清單，再核准該網域。若使用者的電子郵件地址已通過驗證，但你無法驗證其網域，可透過已核准的網域傳送電子郵件通知。'
  },
  inline: [
    [
      'Define and apply security configurations to make sure your repositories are protected. Manage Advanced Security access for your organizations {}.',
      '定義並套用安全性設定，確保儲存庫受到保護。各組織的進階安全性存取權可在{}管理。'
    ]
  ],
  regexp: [
    [
      /^Require two-factor authentication for the (.+?) enterprise and all of its organizations\.$/,
      '要求企業 $1 及其所有組織使用雙重驗證。'
    ],
    [
      /^After you require SAML authentication, members of the (.+?) enterprise must authenticate with your SAML identity provider \(IdP\) to access any of the enterprise['’]s organizations\. Supported IdPs include Azure, Okta, OneLogin, Ping Identity, or a custom SAML 2\.0 provider\.$/,
      '要求使用 SAML 驗證後，企業 $1 的成員須向你的 SAML 身分識別提供者（IdP）驗證身分，才能存取企業旗下的任何組織。支援的 IdP 包括 Azure、Okta、OneLogin、Ping Identity 和自訂 SAML 2.0 提供者。'
    ],
    [
      /^Add a resource link in the CL[Il] and web U[Il] when a commit is blocked\. Link will be shown in addition to the message GitHub displays\.$/,
      '提交遭阻擋時，在命令列和網頁介面新增資源連結。該連結會與 GitHub 的提示訊息一起顯示。'
    ],
    [/^(\d[\d,]*) patterns? enabled$/, '已啟用 $1 個模式']
  ]
} satisfies PageDictionary
