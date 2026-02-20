import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'AlphaAgent Docs',
  tagline: 'Public documentation for AlphaAgent, AlphaClaw deployment flows, and OpenClaw operations.',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://docs.alpha-agent',
  baseUrl: '/',

  organizationName: 'last-rev-llc',
  projectName: 'alphaagent-docs',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/last-rev-llc/alphaagent-docs/tree/main/',
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
        },
        blog: false,
        pages: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    navbar: {
      title: 'AlphaAgent Docs',
      logo: {
        alt: 'AlphaAgent Docs',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          type: 'docsVersionDropdown',
          position: 'right',
          dropdownActiveClassDisabled: true,
        },
        {
          href: 'https://github.com/last-rev-llc/alphaagent',
          label: 'AlphaAgent',
          position: 'right',
        },
        {
          href: 'https://github.com/last-rev-llc/alphaclaw',
          label: 'AlphaClaw',
          position: 'right',
        },
        {
          href: 'https://github.com/openclaw/openclaw',
          label: 'OpenClaw',
          position: 'right',
        },
      ],
    },
    announcementBar: {
      id: 'source-of-truth',
      content:
        'Need self-hosting details? See the <a href="https://github.com/last-rev-llc/alphaclaw">AlphaClaw repository</a>.',
      backgroundColor: '#10304d',
      textColor: '#ffffff',
      isCloseable: true,
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Getting Started',
              to: '/',
            },
            {
              label: 'Dashboard Guide',
              to: '/dashboard/overview',
            },
            {
              label: 'Version Matrix',
              to: '/versions/version-matrix',
            },
          ],
        },
        {
          title: 'Repositories',
          items: [
            {
              label: 'AlphaAgent',
              href: 'https://github.com/last-rev-llc/alphaagent',
            },
            {
              label: 'AlphaClaw',
              href: 'https://github.com/last-rev-llc/alphaclaw',
            },
            {
              label: 'OpenClaw',
              href: 'https://github.com/openclaw/openclaw',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Last Rev.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
