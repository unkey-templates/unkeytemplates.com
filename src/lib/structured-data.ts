import { SITE_NAME, SITE_URL, UNKEY_URL, X_URL } from '@/data/site';
import { templates, type Runtime } from '@/data/templates';

const organizationId = `${SITE_URL}/#organization`;
const websiteId = `${SITE_URL}/#website`;
const notLanguages = new Set<Runtime>(['Bun', 'Dockerfile']);

export const structuredData = (title: string, description: string) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: 'Unkey',
      url: UNKEY_URL,
      logo: `${SITE_URL}/favicon/favicon-512x512.png`,
      sameAs: [X_URL],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { '@id': organizationId },
    },
    {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/#webpage`,
      name: title,
      description,
      url: SITE_URL,
      isPartOf: { '@id': websiteId },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: templates.map((template, index) => {
          const languages = template.runtimes.filter((runtime) => !notLanguages.has(runtime));
          return {
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'SoftwareSourceCode',
              name: template.name,
              description: template.summary,
              url: `${SITE_URL}/#${template.slug}`,
              codeRepository: template.repoUrl,
              programmingLanguage: languages.length > 0 ? languages : undefined,
              license: 'https://opensource.org/license/mit',
            },
          };
        }),
      },
    },
  ],
});
