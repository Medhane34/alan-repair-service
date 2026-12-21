import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://alanrepairservice.com'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',       // Prevents crawling of internal API routes
        '/admin/',     // Prevents crawling of any private admin dashboards
        '/private/',   // Prevents crawling of staging or private folders
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}