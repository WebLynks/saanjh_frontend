import { useEffect, useState } from "react";
import { useParams } from "react-router";
import usePageMeta from "../hooks/usePageMeta";
import NotFoundPage from "./NotFoundPage";
import { BASE_URL } from "../config";
import "../styles/blog.css"; // Adjust path based on your folder structure

// you can also import this from your utils if you prefer
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

interface BlogPost {
  title: string;
  cover_image: string;
  body: string;
  published_at: string;
  category: string;
  reading_time: string;
  author: string;
  summary: string;
  seo_title: string;
  seo_description: string;
}

export default function IndividualBlogPage() {
  const { slug } = useParams<{ slug: string }>();
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`${BASE_URL}/api/blogposts/${slug}/`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: BlogPost | null) => {
        setBlog(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load blog:", err);
        setLoading(false);
      });
  }, [slug]);

  // Very short SEO texts such as "rest" say less than the summary does
  const seoDescription = blog?.seo_description ?? "";
  usePageMeta({
    title: blog?.title ?? (loading ? "Blog" : "Page not found"),
    noIndex: !loading && !blog,
    description:
      seoDescription.length >= 50
        ? seoDescription
        : blog?.summary?.slice(0, 160) || undefined,
    image: blog?.cover_image || undefined,
  });

  if (loading) return <div className="pt-24 text-center">Loading…</div>;
  if (!blog) return <NotFoundPage />;

  const date = formatDate(blog.published_at);

  return (
    <div className="pt-24">
      <div className="mx-auto max-w-6xl px-4 lg:px-0">
        {/* Hero image */}
        <img
          src={blog.cover_image}
          alt={blog.title}
          className="mb-8 h-[500px] w-full rounded-lg object-cover shadow-md"
        />

        {/* Title */}
        <h1 className="mx-auto mb-4 max-w-3xl font-sans-black text-4xl text-gray-900">
          {blog.title}
        </h1>

        {/* Meta line */}
        <div className="mx-auto mb-0 flex max-w-3xl flex-wrap items-center justify-between text-gray-500">
          <div className="text-md">
            {[date, blog.reading_time, blog.author].filter(Boolean).join(" · ")}
          </div>
          {blog.category && (
            <span className="rounded-full bg-mango bg-opacity-10 px-3 py-1 font-sans-black text-md text-mango">
              {blog.category}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="prose prose-lg prose-sans blog-content text-gray-800">
          <div dangerouslySetInnerHTML={{ __html: blog.body }} />
        </div>
      </div>
    </div>
  );
}
