import React, { useEffect, useState } from "react";
import Layout from "../common/Layout";
import { Link } from "react-router-dom";
import {
  getFeaturedPosts,
  getLatestPosts,
} from "../../services/postApi";

const Home = () => {
  const [mainFeatured, setMainFeatured] = useState(null);
  const [featuredBlogs, setFeaturedBlogs] = useState([]);
  const [latestBlogs, setLatestBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      const [featuredRes, latestRes] = await Promise.all([
        getFeaturedPosts(),
        getLatestPosts(),
      ]);

      const featuredPosts = featuredRes.data || [];

      if (featuredPosts.length > 0) {
        setMainFeatured(featuredPosts[0]);
        setFeaturedBlogs(featuredPosts.slice(1));
      }

      setLatestBlogs(latestRes.data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          Loading...
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Featured Articles */}
      <section className="featured-blogs py-12">
        <div className="container mx-auto px-4 max-w-[1440px]">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900">
              Featured Articles
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Main Featured */}
            {mainFeatured && (
              <article className="group cursor-pointer">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl mb-6">
                  <img
                    src={`http://localhost:3000/uploads/${mainFeatured.image}`}
                    alt={mainFeatured.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                  <span>
                    {new Date(
                      mainFeatured.createdAt
                    ).toLocaleDateString()}
                  </span>

                  <span className="text-gray-300">•</span>

                  <span>
                    {mainFeatured.author?.name || "Admin"}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  {mainFeatured.title}
                </h3>

                <p className="text-gray-600 line-clamp-3">
                  {mainFeatured.description}
                </p>
              </article>
            )}

            {/* Side Featured */}
            <div className="space-y-6">
              {featuredBlogs.map((blog) => (
                <article
                  key={blog._id}
                  className="group flex gap-6 cursor-pointer"
                >
                  <div className="flex-shrink-0">
                    <div className="relative w-24 h-24 overflow-hidden rounded-lg">
                     <Link to={`/blog/${blog.slug}`}> <img
                        src={`http://localhost:3000/uploads/${blog.image}`}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      /></Link>
                    </div>
                  </div>

                  <div className="flex-grow">
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                      <span>
                        {new Date(
                          blog.createdAt
                        ).toLocaleDateString()}
                      </span>

                      <span className="text-gray-300">•</span>

                      <span>
                        {blog.author?.name || "Admin"}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-gray-900 line-clamp-2">
                      {blog.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="latest-blogs bg-light py-12">
        <div className="container mx-auto px-4 max-w-[1440px]">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900">
              Latest Articles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestBlogs.map((blog) => (
              <article
                key={blog._id}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl mb-4">
                  <Link to={`/blog/${blog.slug}`}>  <img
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
                    {blog.author?.name || "Admin"}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                  {blog.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-2">
                  {blog.description}
                </p>

                {blog.category && (
                  <span className="inline-block px-3 py-1 text-xs bg-gray-100 rounded-full">
                    {blog.category.name}
                  </span>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;