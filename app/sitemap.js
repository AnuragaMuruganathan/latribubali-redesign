const routes = ['', '/classes', '/schedule', '/workshops', '/packages', '/about', '/training', '/contact', '/book', '/legal'];

export default function sitemap() {
  return routes.map((route) => ({ url: `https://latribubali.id${route}`, changeFrequency: route === '/schedule' ? 'daily' : 'weekly', priority: route === '' ? 1 : 0.7 }));
}
