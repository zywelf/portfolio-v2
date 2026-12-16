import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

const DEMO_PATH = '/projects/task-manager-app'

// One page in both languages, each version linked to the other. The path of the home is empty
function getPageEntries(path: string) {
  const it = `${SITE_URL}/it${path}`
  const en = `${SITE_URL}/en${path}`
  const alternates = { languages: { it, en } }

  return [
    { url: it, lastModified: new Date(), alternates },
    { url: en, lastModified: new Date(), alternates },
  ]
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [...getPageEntries(''), ...getPageEntries(DEMO_PATH)]
}
