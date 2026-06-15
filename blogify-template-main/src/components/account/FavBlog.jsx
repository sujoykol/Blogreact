import React, { useEffect, useState } from "react";
import Layout from "../common/Layout";
import Sidebar from "./Sidebar";
import { HeartIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getFavorites,
  removeFavorite,
} from "../../services/postApi";

const FavBlog = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const res = await getFavorites();

      setFavorites(res.data);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (
    e,
    postId
  ) => {
    e.preventDefault();

    try {

      await removeFavorite(postId);

      setFavorites((prev) =>
        prev.filter(
          (item) => item._id !== postId
        )
      );

       toast.success(
      "Removed from favorites"
    );

    } catch (error) {

      toast.error(
      error.response?.data?.message ||
      "Failed to remove favorite"
    );

    }
  };

  return (
    <Layout>
      <div className="py-8">
        <div className="container mx-auto px-4 max-w-[1440px]">

          <div className="flex flex-col md:flex-row gap-8">

            <Sidebar />

            <main className="flex-1">

              <div className="bg-white shadow rounded-lg p-6">

                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  Favorite Articles
                </h3>

                {loading ? (
                  <div>Loading...</div>
                ) : favorites.length === 0 ? (
                  <div className="text-gray-500">
                    No favorite articles found.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {favorites.map((blog) => (

                      <Link
                        key={blog._id}
                        to={`/blog/${blog.slug}`}
                      >
                        <article className="group cursor-pointer">

                          <div className="relative aspect-[16/10] overflow-hidden rounded-xl mb-4">

                            <img
                              src={`http://localhost:3000/uploads/${blog.image}`}
                              alt={blog.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />

                            <button
                              className="absolute top-4 right-4 p-2 rounded-full bg-white/80 backdrop-blur-sm"
                              onClick={(e) =>
                                handleRemoveFavorite(
                                  e,
                                  blog._id
                                )
                              }
                            >
                              <HeartIcon className="w-5 h-5 text-red-500" />
                            </button>

                          </div>

                          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">

                            <span>
                              {new Date(
                                blog.createdAt
                              ).toLocaleDateString()}
                            </span>

                            <span>•</span>

                            <span>
                              {blog.author?.name}
                            </span>

                          </div>

                          <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-gray-600">

                            {blog.title}

                          </h3>

                          <p className="text-gray-600 line-clamp-2">

                            {blog.description
                              ?.replace(/<[^>]+>/g, "")
                              ?.substring(0, 120)}
                            ...

                          </p>

                        </article>
                      </Link>

                    ))}

                  </div>
                )}

              </div>

            </main>

          </div>

        </div>
      </div>
    </Layout>
  );
};

export default FavBlog;