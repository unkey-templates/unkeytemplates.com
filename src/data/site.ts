export const SITE_URL = 'https://unkeytemplates.com';
export const SITE_NAME = 'Unkey Templates';
export const UNKEY_URL = 'https://www.unkey.com';
export const DOCS_URL = 'https://www.unkey.com/docs';
export const GITHUB_URL = 'https://github.com/unkey-templates';
export const DASHBOARD_URL = 'https://app.unkey.com';
export const X_URL = 'https://x.com/unkeydev';

export const headerLinks = [
  { label: 'Docs', href: DOCS_URL },
  { label: 'GitHub', href: GITHUB_URL },
];

export const footerSections = [
  {
    title: 'Company',
    items: [
      { label: 'About', href: `${UNKEY_URL}/about` },
      { label: 'Careers', href: `${UNKEY_URL}/careers` },
      { label: 'Status Page', href: 'https://status.unkey.com' },
      { label: 'Roadmap', href: 'https://feedback.unkey.com/roadmap' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { label: 'Docs', href: DOCS_URL },
      { label: 'Pricing', href: `${UNKEY_URL}/pricing` },
      { label: 'Blog', href: `${UNKEY_URL}/blog` },
      { label: 'Case Studies', href: `${UNKEY_URL}/case-studies` },
      { label: 'Changelog', href: `${UNKEY_URL}/changelog` },
    ],
  },
  {
    title: 'Connect',
    items: [
      { label: 'GitHub', href: GITHUB_URL },
      { label: 'X (Twitter)', href: X_URL },
      { label: 'Discord', href: 'https://unkey.com/discord' },
    ],
  },
  {
    title: 'Legal',
    items: [
      { label: 'Terms of Service', href: `${UNKEY_URL}/policies/terms` },
      { label: 'Privacy Policy', href: `${UNKEY_URL}/policies/privacy` },
      { label: 'DPA', href: `${UNKEY_URL}/policies/dpa` },
      { label: 'Security', href: `${UNKEY_URL}/security` },
      { label: 'Trust Center', href: 'https://trust.inc/unkey' },
    ],
  },
];
