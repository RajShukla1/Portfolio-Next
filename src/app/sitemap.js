import blogsData from "../data/blogs.json";

export default function sitemap() {
  const baseUrl = "https://rajshukla-portfolio.vercel.app";

  const staticRoutes = [
    "",
    "/about-me",
    "/skills",
    "/projects",
    "/contact",
    "/blogs",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === "" ? 1 : 0.8,
  }));

  const blogRoutes = blogsData.map((blog) => ({
    url: `${baseUrl}/blogs/${blog.slug}`,
    lastModified: new Date(blog.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
