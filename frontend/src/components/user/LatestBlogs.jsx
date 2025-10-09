import { useEffect, useState } from "react";
import { getBlogs, deleteBlog } from "@/services/blogServices";
import AdBanner from "@/components/ads/AdBanner";
import blogAltImg from "../../assets/cat_doughing_explosion.jpg";
import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import BlogMenuBtn from "./BlogMenuBtn";

export default function LatestBlogs() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tagFilter, setTagFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // 🔹 Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  // 🔹 Fetch blogs
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const res = await getBlogs({
          tag: tagFilter !== "all" ? tagFilter : undefined,
          search: debouncedSearch || undefined,
        });
        setPosts(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("❌ Failed to fetch blogs", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [tagFilter, debouncedSearch]);

  // 🔹 Collect unique tags
  const tags = Array.from(new Set((posts || []).flatMap((p) => p.tags || [])));

  // 🔹 Delete blog handler
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    try {
      setDeletingId(id);
      await deleteBlog(id);
      setPosts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error("❌ Failed to delete blog", err);
      alert("Failed to delete blog. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-muted-foreground">
        Loading blogs...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="w-full max-w-7xl">
        <h1 className="text-4xl font-bold mb-8 tracking-tight text-chart-2 text-center">
          Latest Blogs
        </h1>

        {/* 🔹 Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center items-center">
          <input
            type="search"
            placeholder="Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg w-full sm:w-1/2 focus:ring-2 focus:ring-chart-3 focus:outline-none transition"
          />
          <select
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg w-full sm:w-1/4 focus:ring-2 focus:ring-chart-3 focus:outline-none transition"
          >
            <option value="all">All Tags</option>
            {tags.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* 🔹 Top Ad Banner */}
        <div className="mb-8">
          <AdBanner slot="top-banner" />
        </div>

        {/* 🔹 Blog Cards */}
        {posts.length === 0 ? (
          <p className="text-center text-muted-foreground text-lg">
            No blogs found. Try another search.
          </p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <div key={post._id} className="flex flex-col gap-4 relative group">

                {/* 🔹 Delete Button */}
  
                <BlogMenuBtn
                post={post}
                onEdit={(id) => console.log("Edit blog:", id)}
                onDelete={handleDelete}
                onTogglePublish={(id) => console.log("Toggle publish:", id)}
                deletingId={deletingId}
                />


                {/* 🔹 Entire card clickable */}
                <Link
                  to={`/blogRead/${post._id}`}
                  className="no-underline group"
                >
                  <article className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden border border-gray-200">
                    <img
                      src={
                        post.image
                          ? `${import.meta.env.VITE_API_URL}${post.image}`
                          : blogAltImg
                      }
                      alt={post.title}
                      className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="p-5 flex flex-col justify-between h-full">
                      <div>
                        <h2 className="text-xl font-semibold line-clamp-1 mb-2 text-gray-900">
                          {post.title}
                        </h2>
                        <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                          {post.excerpt}
                        </p>

                        {/* 🔹 Tags */}
                        {post.tags?.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {post.tags.map((t) => (
                              <span
                                key={t}
                                className="text-xs bg-chart-3/20 text-chart-3 px-2 py-1 rounded-full font-medium"
                              >
                                #{t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* 🔹 Bottom info */}
                      <div className="mt-4 flex justify-between items-center">
                        <span className="text-sm text-gray-500">
                          👍 {post.likes?.length || 0} Likes
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>

                {/* 🔹 Ad after every 2 blogs */}
                {(i + 1) % 2 === 0 && <AdBanner slot={`banner-${i}`} />}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
