import React, { useEffect, useState } from "react";

import Sidebar from "./Sidebar";
import Layout from "../common/Layout";

import {
  getPosts,
  createPost,
  updatePost,
  deletePost,
} from "../../services/postApi";

const MyBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    status: "draft",
  });

  // 📌 LOAD BLOGS
  const loadBlogs = async () => {
    try {
      const res = await getPosts();
      setBlogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  // ➕ OPEN ADD MODAL
  const openAddModal = () => {
    setFormData({
      title: "",
      description: "",
      image: "",
      status: "draft",
    });
    setEditId(null);
    setIsModalOpen(true);
  };

  // ✏️ OPEN EDIT MODAL
  const openEditModal = (blog) => {
    setFormData({
      title: blog.title,
      description: blog.description,
      image: blog.image,
      status: blog.status,
    });
    setEditId(blog._id);
    setIsModalOpen(true);
  };

  // 💾 SUBMIT (CREATE / UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title: formData.title,
      description: formData.description,
      image: formData.image,
      status: formData.status,
    };

    try {
      if (editId) {
        await updatePost(editId, payload);
      } else {
        await createPost(payload);
      }

      setIsModalOpen(false);
      loadBlogs();
    } catch (err) {
      console.log(err);
    }
  };

  // ❌ DELETE
  const handleDelete = async (id) => {
    try {
      await deletePost(id);
      loadBlogs();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Layout>
      <div className="py-8">
        <div className="container mx-auto px-4 max-w-[1440px]">
          <div className="flex flex-col md:flex-row gap-8">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="flex-1">
              <div className="bg-white shadow rounded-lg p-6">

                {/* HEADER */}
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-medium text-gray-900">
                    My Blogs
                  </h3>

                  <button
                    onClick={openAddModal}
                    className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-white bg-black hover:bg-gray-800"
                  >
                    + Add New Blog
                  </button>
                </div>

                {/* BLOG LIST */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {blogs.map((blog) => (
                    <article key={blog._id} className="group">

                      <div className="relative aspect-[16/10] overflow-hidden rounded-xl mb-4">
                        <img
                            src={`http://localhost:3000/uploads/${blog.image}`}
                            className="w-full h-full object-cover"
                            alt="blog"
                            />

                        <span
                          className={`absolute top-4 right-4 px-2 py-1 text-xs rounded-full ${
                            blog.status === "published"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {blog.status}
                        </span>
                      </div>

                      <h3 className="text-lg font-semibold mb-2">
                        {blog.title}
                      </h3>

                      <p className="text-gray-600 line-clamp-2 mb-3">
                        {blog.description}
                      </p>

                      {/* ACTIONS */}
                      <div className="flex gap-4">
                        <button
                          onClick={() => openEditModal(blog)}
                          className="text-blue-600 text-sm"
                        >
                          Edit
                        </button>

                <button
                    disabled={blog.status === "published"}
                    onClick={() => handleDelete(blog._id)}
                    className={`text-sm font-medium ${
                        blog.status === "published"
                        ? "text-gray-400 cursor-not-allowed"
                        : "text-red-600 hover:text-red-700"
                    }`}
                    >
                    Delete
            </button>
                      </div>

                    </article>
                  ))}
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
          <div className="bg-white p-6 w-[400px] rounded-lg">

            <h2 className="text-xl font-semibold mb-4">
              {editId ? "Edit Blog" : "Add Blog"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">

              <input
                type="text"
                placeholder="Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full border p-2"
              />

              <input
                type="text"
                placeholder="Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full border p-2"
              />

              <input
                type="text"
                placeholder="Image URL"
                value={formData.image}
                onChange={(e) =>
                  setFormData({ ...formData, image: e.target.value })
                }
                className="w-full border p-2"
              />

              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
                className="w-full border p-2"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>

              <div className="flex justify-end gap-2 pt-2">

                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3 py-1 border"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-3 py-1 bg-black text-white"
                >
                  {editId ? "Update" : "Save"}
                </button>

              </div>

            </form>

          </div>
        </div>
      )}
    </Layout>
  );
};

export default MyBlogs;