import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "../common/Layout";
import {
  getPostsByCategory,
  getCategories,
} from "../../services/categoryApi";

const Blog = () => {
  const { slug } = useParams();

  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [slug]);

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchPosts = async () => {
    try {
      setLoading(true);

      const res = await getPostsByCategory(slug);

      setBlogs(res.data);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <section className="latest-blogs py-12">
        <div className="container mx-auto px-4 max-w-[1440px]">

          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 capitalize">
              {slug} Articles
            </h2>
          </div>

          <div className="lg:grid lg:grid-cols-12 lg:gap-8">

            {/* Sidebar */}
            <div className="hidden lg:block lg:col-span-3">
              <div className="sticky top-24 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Categories
                  </h3>

                  <nav className="space-y-2">
                    {categories.map((category) => (
                      <a
                        key={category._id}
                        href={`/category/${category.slug}`}
                        className={`block px-3 py-2 rounded-lg text-sm ${
                          slug === category.slug
                            ? "bg-gray-100 font-semibold"
                            : "hover:bg-gray-50"
                        }`}
                      >
                        {category.name}
                      </a>
                    ))}
                  </nav>
                </div>
              </div>
            </div>

            {/* Posts */}
            <main className="lg:col-span-9">

              {loading ? (
                <div>Loading...</div>
              ) : blogs.length === 0 ? (
                <div>No posts found.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                  {blogs.map((blog) => (
                    <article
                      key={blog._id}
                      className="group cursor-pointer"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden rounded-xl mb-4">
                        <Link to={`/blog/${blog.slug}`}><img
                          src={`http://localhost:3000/uploads/${blog.image}`}
                          alt={blog.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        /></Link>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                        <span>
                          {new Date(
                            blog.createdAt
                          ).toLocaleDateString()}
                        </span>

                        <span className="text-gray-300">•</span>

                        <span>
                          {blog.author?.name}
                        </span>
                      </div>

                      <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                        {blog.title}
                      </h3>

                      <p className="text-gray-600 line-clamp-2">
                        {blog.description}
                      </p>
                    </article>
                  ))}

                </div>
              )}

            </main>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;