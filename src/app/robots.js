export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/private/',
    },
    sitemap: 'https://rajshukla-portfolio.vercel.app/sitemap.xml',
  }
}
