export default {
  lang: 'en',
  labels: {
    home: 'Home', privacy: 'Privacy policy', contact: 'Contact',
    skip: 'Skip to content', navigation: 'Main navigation', language: 'Language'
  },
  home: {
    description: 'Personal OS brings tasks, planning, and a private journal into one Obsidian workspace, with optional integrations for ChatGPT, GitHub, and Google Calendar.',
    eyebrow: 'An Obsidian plugin',
    title: ['A personal dashboard', 'for Obsidian.'],
    intro: 'Plan your day, keep a journal, and follow your projects from one workspace. Connect the services you use when you need them.',
    action: 'Explore features',
    featuresTitle: 'Plan and reflect in one place',
    features: [
      ['tasks', 'Tasks and planning', 'See what’s due, browse upcoming days, and keep recurring tasks in view.'],
      ['journal', 'Private journal', 'Write, revisit entries on a timeline, and see mood summaries generated locally.'],
      ['paper', 'Daily edition', 'Open a daily briefing in Obsidian alongside your plans, tasks, and notes.']
    ],
    integrationsTitle: 'Tools you can connect',
    integrations: [
      ['calendar', 'Google Calendar', 'Send tasks and selected items from Personal OS to a dedicated Google calendar after you connect an account.'],
      ['chat', 'ChatGPT', 'Queue requests and review results in Obsidian through an optional shared workspace.'],
      ['git', 'GitHub', 'Keep supported shared records in a configured private repository. Your private journal stays outside that exchange.']
    ],
    demo: {
      date: 'Tuesday, 8 September', title: 'Today', section: 'Tasks',
      rows: [['Review the week’s plan', '09:30'], ['Water the plants', '18:00'], ['Read a chapter', 'All day']],
      journal: 'Journal', journalNote: 'Make time to read',
      paper: 'Daily edition', paperNote: 'A look at the week ahead',
      caption: 'Illustrative dashboard with sample entries.'
    },
    privacyTitle: 'What gets shared',
    privacyCopy: 'Read what each integration can access, where credentials stay, and how to disconnect Google Calendar.'
  },
  privacy: {
    description: 'How Personal OS handles Google Calendar data, credentials, local records, and optional sharing with GitHub and ChatGPT.',
    title: 'Privacy policy',
    intro: 'This policy covers the Personal OS plugin for Obsidian, its optional integrations, and this website.',
    updated: 'Effective 22 December 2026',
    contents: 'On this page',
    sections: [
      ['workspace', 'Your Obsidian workspace', [
        'Personal OS stores tasks, plans, notes, and settings in your Obsidian vault. Journal entries, drafts, attachments, and personal reminders are kept in the vault’s private area. Any vault backup or sync you configure separately can make copies under that service’s settings.'
      ]],
      ['google-calendar', 'Google Calendar access and use', [
        'Calendar export is optional and starts after you connect a Google Account and enable the relevant export. Personal OS requests <code>openid</code> and <code>email</code> (the Google <code>userinfo.email</code> scope) to verify the account. It uses the verified email address and Google’s stable account identifier to identify and reconnect the account. It requests <code>calendar.app.created</code> to create a secondary Personal OS calendar and read, create, update, and delete events in calendars created by the app. It does not request access to your primary calendar or import your Google calendar into the vault.',
        'The export sends event titles, dates, start and end times where applicable, time zone, notification settings, and technical identifiers and version information. Events are created with private visibility. The integration checks existing events and versions to avoid duplicates and detect conflicts. It may show the Google-side title and date or time for a conflicting event. The export does not include descriptions, attachments, contacts, note links, or journal text. A title can itself contain personal information.',
        '<strong>Direct Windows connection.</strong> When you enable automatic task export, all active tasks with due dates are eligible, including overdue and newly added tasks. You can also select additional records for export. The plugin connects directly to Google over HTTPS. A temporary helper on your computer receives the sign-in callback on the loopback address.',
        '<strong>Self-hosted HTTPS connection.</strong> The plugin sends the tasks, events, workout plans, and reminders you select to the HTTPS service you configure. The service verifies the configured owner’s Google Account and sends the selected event data to Google over HTTPS. The server processes event titles and schedules during sync. Use a server you control or whose operator you trust.'
      ]],
      ['storage', 'Credentials, storage, and retention', [
        '<strong>Direct connection.</strong> Obsidian SecretStorage holds the Google refresh token, Desktop OAuth client credentials, account identifiers, and connection details on the device until the session is removed. The short-lived Google access token is kept in memory. Other installed Obsidian plugins may be able to access SecretStorage.',
        '<strong>Self-hosted connection.</strong> The server keeps the refresh token, Google account identifier, calendar and event identifiers, sync fingerprints and versions, and a hash of the device session in its encrypted state. The Google access token is kept in memory. The OAuth client secret and configured owner email are kept in the server configuration. The device keeps only its service session and related account and connection details in SecretStorage, or in memory until restart if SecretStorage is unavailable.',
        'Both modes keep export selections, event mappings, and a retry queue in the private area of the vault. The server clears its refresh token and active session on successful revocation and retains sync metadata for reconnecting. Local sync metadata, any backups, and events already written to Google can persist until you or the server operator remove them.'
      ]],
      ['sharing', 'Sharing and Google Limited Use', [
        'Google user data is used for account verification and the calendar features described above. In direct mode it passes between your device and Google. In self-hosted mode it also passes through the HTTPS service you configure. Personal OS does not send Google user data to ChatGPT or GitHub, sell it, or use it for advertising or AI model training.',
        'Personal OS’s use and transfer of information received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including its Limited Use requirements.',
        'The optional GitHub and ChatGPT exchange uses supported records from the shared area of the vault, such as tasks and requests, when you configure that exchange. The GitHub sync excludes the private area. If you manually copy journal text into a chat, the selected text is sent to that service under its terms and settings.'
      ]],
      ['disconnect', 'Disconnect, revoke, or delete', [
        'In Obsidian, open <strong>Personal OS → Settings → Google Calendar → Disconnect → Revoke access</strong>. A successful revocation stops export and clears the local connection. You can also remove access in your <a href="https://myaccount.google.com/connections">Google Account connections</a>, including if you lose access to the device or server.',
        'Choosing <strong>Forget this session on this device</strong> removes the local connection only. Use Google Account connections if you also want to revoke Google authorization. Previously exported events remain in Google and can be deleted there, individually or by deleting the Personal OS calendar. Before disconnecting a self-hosted connection, you can also deselect exported items and wait for sync to confirm removal.',
        'After disconnection, you can delete any remaining local export state from the vault. For a self-hosted service you control, you can also delete its stored state and backups when you no longer need them. Contact the operator if someone else hosts your service.'
      ]],
      ['website', 'This website and privacy questions', [
        'The public website does not sign you in to Google or receive calendar data. It has no analytics scripts, forms, or application cookies. GitHub Pages hosts the site and logs visitor IP addresses for security. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</a>.',
        'See the <a href="../contact/">contact page</a> for project and privacy questions. Please leave personal information and calendar records out of public reports.'
      ]]
    ]
  },
  contact: {
    description: 'Contact the Personal OS maintainer for support, project questions, and privacy enquiries.',
    title: 'Contact',
    intro: 'For help with Personal OS, questions about an integration, or feedback on the project, reach the maintainer on GitHub.',
    maintainer: 'Project maintainer',
    profile: 'View the DarKRs profile',
    support: 'Support and feedback',
    supportText: 'Report an issue with the site or ask a general question in the public website repository. For privacy questions, ask for a private contact method without sharing details.',
    issues: 'Open GitHub Issues',
    note: 'GitHub issues are public. Keep personal notes, calendar records, and credentials out of reports.'
  }
};
