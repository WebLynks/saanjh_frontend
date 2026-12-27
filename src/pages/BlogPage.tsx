import { useEffect, useState } from "react";
import { Link } from "react-router";
import usePageMeta from "../hooks/usePageMeta";
import { formatDate } from "../utils/formatDate";
import { BASE_URL } from "../config";
import BlogCard from "../components/BlogCard";

interface Blog {
  id: string;
  title: string;
  category: string;
  summary: string;
  reading_time: string;
  pinned: boolean;
  cover_image: string;
  published_at?: string;
  slug: string;
}

function BlogPage() {
  usePageMeta({
    title: "Blogs",
    description:
      "Articles by the Saanjh team on therapy, rest, queer experience, inclusion and mental health in India.",
  });

  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${BASE_URL}/api/blogposts/`)
      .then(res => res.json())
      .then(data => {
        setBlogs(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const pinnedBlog = blogs.find(blog => blog.pinned) || blogs[0];

  if (loading) return <div className="p-20">Loading...</div>;
  if (!blogs.length) return <div className="p-20">No blogs available.</div>;

  return (
    <div>
      <div className="flex flex-col gap-0 bg-pink-100 pt-20 md:flex-row md:items-center">
        <div className="w-full md:w-1/2 md:py-[5dvw] md:pl-[5dvw]">
          <img
            className="aspect-video w-full object-cover md:rounded-lg md:shadow-md"
            src={`${pinnedBlog.cover_image}`}
            alt={pinnedBlog.title}
          />
        </div>
        <div className="w-full md:w-1/2">
          <div className="flex flex-col p-[10dvw] sm:p-[5dvw]">
            <h3 className="font-sans-black text-lg tracking-tighter text-gray-900 opacity-90 2xl:text-xl">
              {pinnedBlog.category}
            </h3>
            <p className="pt-1 font-sans-regular text-lg 2xl:text-xl">
              {formatDate(pinnedBlog.published_at)}
            </p>
            <h1 className="pt-6 font-sans-black text-2xl tracking-tighter text-gray-900 opacity-90 2xl:text-3xl">
              {pinnedBlog.title}
            </h1>
            <p className="line-clamp-6 pt-4">{pinnedBlog.summary}</p>
            <Link to={`/blogs/${pinnedBlog.slug}`}>
              <div className="mt-6 w-32 cursor-pointer rounded-full bg-mango bg-opacity-50 p-2 text-center font-medium shadow-md">
                Read More
              </div>
            </Link>
            <p className="pt-12 font-sans-regular text-lg 2xl:text-xl">
              {`${pinnedBlog.reading_time || "1 min"} read`}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 justify-items-center divide-x-2 divide-y-2">
        {blogs
          .filter(blog => blog.slug !== pinnedBlog.slug)
          .map(blog => (
            <BlogCard key={blog.id} {...blog} slug={blog.slug} />
          ))}
      </div>
    </div>
  );
}

export default BlogPage;
