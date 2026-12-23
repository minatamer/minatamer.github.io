import type { MetadataRoute } from 'next'
import { profile } from '@/content/site'
import projects from '@/content/projects.json'
export const dynamic = 'force-static'
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...projects.map(p => '/work/'+p.slug+'/')].map(path => ({url:profile.origin+path}))
}
