import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'getting-started/welcome',
    {
      type: 'category',
      label: 'Getting Started',
      items: ['getting-started/quickstart'],
    },
    {
      type: 'category',
      label: 'Core Concepts',
      items: ['core-concepts/product-model', 'core-concepts/repository-relationships'],
    },
    {
      type: 'category',
      label: 'Dashboard Guide',
      items: ['dashboard/overview', 'dashboard/sections-reference'],
    },
    {
      type: 'category',
      label: 'Roles & Permissions',
      items: ['roles-permissions/roles-matrix'],
    },
    {
      type: 'category',
      label: 'Integrations',
      items: [
        'integrations/overview',
        'integrations/github',
        'integrations/google',
        'integrations/atlassian',
        'integrations/linear',
        'integrations/contentful',
        'integrations/netlify',
      ],
    },
    {
      type: 'category',
      label: 'Apps & Settings',
      items: ['apps-settings/apps', 'apps-settings/settings'],
    },
    {
      type: 'category',
      label: 'Channels',
      items: ['channels/overview', 'channels/slack', 'channels/channel-setup-checklist'],
    },
    {
      type: 'category',
      label: 'Team Management',
      items: ['team-management/overview'],
    },
    {
      type: 'category',
      label: 'Security & Compliance',
      items: ['security-compliance/controls'],
    },
    {
      type: 'category',
      label: 'Operations',
      items: [
        'operations/deployment-lifecycle',
        'operations/update-openclaw',
        'operations/troubleshooting',
      ],
    },
    {
      type: 'category',
      label: 'Versions',
      items: ['versions/version-matrix', 'versions/find-my-version'],
    },
    {
      type: 'category',
      label: 'Repo Integration',
      items: ['repo-integration/docs-impact-policy', 'repo-integration/agent-knowledge-sync'],
    },
    'faq',
  ],
};

export default sidebars;
