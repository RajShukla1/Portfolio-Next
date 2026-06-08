import fs from "fs";
import path from "path";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import blogsData from "../../../data/blogs.json";
import "../../../Components/Blog/Blog.css";

// Dynamic metadata generation for SEO
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blogMeta = blogsData.find((b) => b.slug === slug);
  if (!blogMeta) {
    return { title: 'Post Not Found' };
  }
  return {
    title: `${blogMeta.title} | Raj Pawan Shukla`,
    description: blogMeta.excerpt,
    openGraph: {
      title: `${blogMeta.title} | Raj Pawan Shukla`,
      description: blogMeta.excerpt,
      type: "article",
      authors: ["Raj Pawan Shukla"]
    }
  };
}

// Generate static params for SSG
export async function generateStaticParams() {
  return blogsData.map((blog) => ({
    slug: blog.slug,
  }));
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const blogMeta = blogsData.find((b) => b.slug === slug);

  if (!blogMeta) {
    return (
      <div className="error-message" style={{ padding: '100px 20px', textAlign: 'center' }}>
        <h2>Article Not Found</h2>
        <p>Sorry, the blog post you're looking for doesn't exist.</p>
        <Link href="/blogs" className="back-link" style={{ marginTop: '20px', display: 'inline-flex' }}>
          <ArrowLeft size={16} /> Back to Blogs
        </Link>
      </div>
    );
  }

  // Read markdown file from the public directory
  const filePath = path.join(process.cwd(), "public/blogs", blogMeta.filename);
  const content = await fs.promises.readFile(filePath, "utf8");

  // Article JSON-LD Schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": blogMeta.title,
    "datePublished": new Date(blogMeta.date).toISOString(),
    "author": [{
        "@type": "Person",
        "name": "Raj Pawan Shukla",
        "url": "https://rajshukla-portfolio.vercel.app"
    }],
    "description": blogMeta.excerpt
  };

  return (
    <article className="blog-post-container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Link href="/blogs" className="back-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
        <ArrowLeft size={16} /> Back to Blogs
      </Link>
      
      <header className="post-header" style={{ marginTop: '30px', marginBottom: '40px' }}>
        <h1 className="post-title" style={{ fontSize: '2.5rem', marginBottom: '15px' }}>{blogMeta.title}</h1>
        <div className="post-meta" style={{ display: 'flex', gap: '20px', color: 'gray' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Calendar size={16} /> {blogMeta.date}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Clock size={16} /> {blogMeta.readTime}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>By Raj Pawan Shukla</span>
          </span>
        </div>
      </header>

      <div className="markdown-content">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {content}
        </ReactMarkdown>
      </div>
    </article>
  );
}
