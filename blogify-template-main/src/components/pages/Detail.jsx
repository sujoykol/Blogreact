import React, { useEffect, useState } from "react";
import Layout from "../common/Layout";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  HeartIcon,
  ShareIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";

import { HeartIcon as HeartIconSolid } from "@heroicons/react/24/solid";

import {
  getPostDetails,
  addFavorite,
  removeFavorite,
} from "../../services/postApi";

import CommentForm from "../comments/CommentForm";
import CommentList from "../comments/CommentList";
import { getComments } from "../../services/commentApi";



const Detail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [comments, setComments] =useState([]);
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    loadBlog();
  }, [slug]);

  const toggleFavorite = async () => {
  try {

    if (isFavorite) {

      await removeFavorite(blog._id);

      setIsFavorite(false);
      toast.success(
        "Removed from favorites"
      );

    } else {

      await addFavorite(blog._id);

      setIsFavorite(true);
      toast.success(
        "Added to favorites"
      );

    }

  } catch (error) {

    toast.error(
      error.response?.data?.message ||
      "Something went wrong"
    );

  }
};
 
  const loadBlog = async () => {
    try {
      const res = await getPostDetails(slug);

      setBlog(res.data);
      setIsFavorite(
      res.data.isFavorite
    );
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const loadComments =
  async () => {
    try {

      const res =
        await getComments(
          blog._id
        );

      setComments(
        res.data
      );

    } catch (error) {

      console.log(error);

    }
  };
  useEffect(() => {
  if (blog?._id) {
    loadComments();
  }
}, [blog]);
  

 

  if (loading) {
    return (
      <Layout>
        <div className="container mx-auto py-20 text-center">
          Loading...
        </div>
      </Layout>
    );
  }

  if (!blog) {
    return (
      <Layout>
        <div className="container mx-auto py-20 text-center">
          Blog not found
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">

          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-6 group"
          >
            <ArrowLeftIcon className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            <span>Back to articles</span>
          </button>

          {/* Header */}
          <header className="mb-8">

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {blog.title}
            </h1>

            <div className="flex items-center justify-between">

              <div className="flex items-center space-x-4">

                <div>
                  <h3 className="font-medium text-gray-900">
                    {blog.author?.name || "Admin"}
                  </h3>

                  <div className="text-sm text-gray-500">

                    <span>
                      {new Date(
                        blog.createdAt
                      ).toLocaleDateString()}
                    </span>

                    <span className="mx-2">•</span>

                    <span>
                      {blog.category?.name}
                    </span>

                  </div>
                </div>

              </div>

              <div className="flex items-center space-x-4">

                <button
                  onClick={toggleFavorite}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  {isFavorite ? (
                    <HeartIconSolid className="w-6 h-6 text-red-500" />
                  ) : (
                    <HeartIcon className="w-6 h-6 text-gray-600" />
                  )}
                </button>

                <button className="p-2 hover:bg-gray-100 rounded-full">
                  <ShareIcon className="w-6 h-6 text-gray-600" />
                </button>

              </div>

            </div>
          </header>

          {/* Featured Image */}

          {blog.image && (
            <div className="relative aspect-[16/9] mb-8">
              <img
                src={`http://localhost:3000/uploads/${blog.image}`}
                alt={blog.title}
                className="rounded-xl w-full h-full object-cover"
              />
            </div>
          )}

          {/* Blog Content */}

          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{
              __html: blog.description,
            }}
          />

          {/* Comments Section */}

        <section className="border-t border-gray-200 pt-12">

          <h2 className="text-2xl font-semibold mb-8">
            Comments ({comments.length})
          </h2>

          <CommentForm
            postId={blog._id}
            onCommentAdded={
              loadComments
            }
          />

          <CommentList
            comments={comments}
            onDelete={
              loadComments
            }
          />

</section>

        </div>
      </article>
    </Layout>
  );
};

export default Detail;