const BASE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://furqan-shah-portfolio.vercel.app').replace(/\/$/, '');

export default function sitemap() {
  return [
    {
      url: BASE,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}