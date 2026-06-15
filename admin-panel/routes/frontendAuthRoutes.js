const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const auth = require("../middleware/auth");
const User = require("../models/User");
const Post = require("../models/Post");
const Category = require("../models/Category");
const Comment = require("../models/Comment");
const router = express.Router();

const multer = require("multer");

const storage = multer.diskStorage({
    destination: (
        req,
        file,
        cb
    ) => {
        cb(
            null,
            "uploads/"
        );
    },
    filename: (
        req,
        file,
        cb
    ) => {
        cb(
            null,
            Date.now() +
            "-" +
            file.originalname
        );
    },
});

const upload = multer({
    storage,
});


// REGISTER
router.post("/api/register", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        // Check existing user
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists",
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        // Generate token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(201).json({
            message: "Registration successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error",
        });
    }
});

// LOGIN
router.post("/api/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        // Check user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password",
            });
        }
		  // Check status
        if (user.status !== "active") {
            return res.status(403).json({
                message: "Your account is inactive"
            });
        }

        // Allow only normal users
        if (user.role !== "user") {
            return res.status(403).json({
                message: "Only users can login here"
            });
        }


        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid email or password",
            });
        }

        // Generate token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error",
        });
    }
});

// CHANGE PASSWORD
router.post(
    "/api/change-password",
    auth,
    async (req, res) => {

        try {

            const {
                currentPassword,
                newPassword,
            } = req.body;

            // Find user
            const user = await User.findById(
                req.user.id
            );

            if (!user) {
                return res.status(404).json({
                    message: "User not found",
                });
            }

            // Check old password
            const isMatch =
                await bcrypt.compare(
                    currentPassword,
                    user.password
                );

            if (!isMatch) {
                return res.status(400).json({
                    message:
                        "Current password is incorrect",
                });
            }

            // Hash new password
            const hashedPassword =
                await bcrypt.hash(
                    newPassword,
                    10
                );

            // Update password
            user.password = hashedPassword;

            await user.save();

            res.status(200).json({
                message:
                    "Password updated successfully",
            });

        } catch (error) {

            console.log(error);

            res.status(500).json({
                message: "Server error",
            });
        }
    }
);

router.get(
    "/api/profile",
    auth,
    async (req, res) => {

        try {

            const user = await User.findById(
                req.user.id
            ).select("-password");

            res.status(200).json({
                user,
            });

        } catch (error) {

            res.status(500).json({
                message: "Server error",
            });
        }
    }
);

router.put(
    "/api/profile",
    auth,
    async (req, res) => {

        try {

            const {
                name,
                bio,
                address,
                phone
            } = req.body;

            const user = await User.findById(
                req.user.id
            );

            if (!user) {
                return res.status(404).json({
                    message: "User not found",
                });
            }

            user.name = name || user.name;
            user.bio = bio || user.bio;
            user.address =
                address || user.address;
            user.phone =
                phone || user.phone;

            await user.save();

            res.status(200).json({

                message:
                    "Profile updated successfully",
					
					

                user: {
                    id: user._id,
					name: user.name,
					email: user.email,
					bio: user.bio,
					address: user.address,
					phone: user.phone,
					avatar: user.avatar,
					role: user.role,
                },
            });

        } catch (error) {

            console.log(error);

            res.status(500).json({
                message: "Server error",
            });
        }
    }
);

router.put(
    "/api/profile",
    auth,
    async (req, res) => {

        try {

            const {
                name,
                bio,
                address,
                phone
            } = req.body;

            const user = await User.findById(
                req.user.id
            );

            if (!user) {

                return res.status(404).json({
                    status: false,
                    message: "User not found",
                });
            }

            user.name = name;
            user.bio = bio;
            user.address = address;
            user.phone = phone;

            await user.save();

            return res.status(200).json({
                status: true,
                message:
                    "Profile updated successfully",

                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    bio: user.bio,
                    address: user.address,
                    phone: user.phone,
                    avatar: user.avatar,
                    role: user.role,
                },
            });

        } catch (error) {

            console.log(error);

            return res.status(500).json({
                status: false,
                message: "Server error",
            });
        }
    }
);

router.post(
    "/api/profile/avatar",
    auth,
    upload.single(
        "avatar"
    ),
    async (
        req,
        res
    ) => {

        try {

            const user =
                await User.findById(
                    req.user.id
                );

            user.avatar =
                req.file.filename;

            await user.save();

            res.json({
                status: true,
                avatar:
                    `http://localhost:3000/uploads/${req.file.filename}`,
            });

        } catch (error) {

            console.log(error);

            res.status(500).json({
                status: false,
                message:
                    "Upload failed",
            });
        }
    }
);

router.post("/api/posts", auth, async (req, res) => {
  try {
    const post = await Post.create({
      title: req.body.title,
      description: req.body.description,
      image: req.body.image,
      category: req.body.category,
      author: req.user.id,
      featured: req.body.featured || false,
      status: req.body.status || "draft",
    });

    res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.put("/api/posts/:id", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // ✅ FIXED HERE
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Post updated successfully",
      post: updatedPost,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/api/my-posts", auth, async (req, res) => {
  try {
    const posts = await Post.find({
      author: req.user.id,
    })
      .populate("category", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/api/my-posts/:id", auth, async (req, res) => {
  try {
    const post = await Post.findOne({
      _id: req.params.id,
      author: req.user.id,
    });

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    // Prevent deletion of published posts
    if (post.status === "published") {
      return res.status(400).json({
        message: "Published posts cannot be deleted",
      });
    }

    await post.deleteOne();

    res.status(200).json({
      message: "Post deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
});

router.get("/api/featured-posts", async (req, res) => {
  try {
    const posts = await Post.find({
      status: "published",
      featured: true,
    })
      .populate("category", "name")
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
});

router.get("/api/latest-posts", async (req, res) => {
  try {
    const posts = await Post.find({
      status: "published",
    })
      .populate("category", "name")
      .sort({ createdAt: -1 })
      .limit(9);

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
});

router.get("/api/categories", async (req, res) => {
  try {
    const categories = await Category.find()
      .sort({ name: 1 });

    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
});

router.get("/api/posts/category/:slug", async (req, res) => {
  try {

    const category = await Category.findOne({
      slug: req.params.slug
    });

    if (!category) {
      return res.status(404).json({
        message: "Category not found"
      });
    }

    const posts = await Post.find({
      category: category._id,
      status: "published"
    })
      .populate("author", "name")
      .populate("category", "name slug")
      .sort({ createdAt: -1 });

    res.status(200).json(posts);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }
});

router.get("/api/post/:slug", async (req, res) => {
  try {
    const post = await Post.findOne({
      slug: req.params.slug,
      status: "published",
    })
      .populate("author", "name")
      .populate("category", "name slug");

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    res.status(200).json(post);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

router.post(
  "/api/favorites/:postId",
  auth,
  async (req, res) => {
    try {

      const post = await Post.findById(
        req.params.postId
      );

      if (!post) {
        return res.status(404).json({
          message: "Post not found"
        });
      }

      // User cannot favorite own article
      if (
        post.author.toString() ===
        req.user.id
      ) {
        return res.status(400).json({
          message:
            "You cannot favorite your own article"
        });
      }

      const user = await User.findById(
        req.user.id
      );

      const alreadyFavorited =
        user.favorites.includes(
          req.params.postId
        );

      if (alreadyFavorited) {
        return res.status(400).json({
          message:
            "Already in favorites"
        });
      }

      user.favorites.push(
        req.params.postId
      );

      await user.save();

      res.status(200).json({
        message:
          "Added to favorites"
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message: "Server Error"
      });

    }
  }
);

router.delete(
  "/api/favorites/:postId",
  auth,
  async (req, res) => {
    try {

      const user = await User.findById(
        req.user.id
      );

      user.favorites =
        user.favorites.filter(
          item =>
            item.toString() !==
            req.params.postId
        );

      await user.save();

      res.status(200).json({
        message: "Removed"
      });

    } catch (error) {

      res.status(500).json({
        message: "Server Error"
      });

    }
  }
);

router.get(
  "/api/my-favorites",
  auth,
  async (req, res) => {

    try {

      const user = await User.findById(
        req.user.id
      ).populate({
        path: "favorites",
        populate: {
          path: "category",
          select: "name slug"
        }
      });

      res.status(200).json(
        user.favorites
      );

    } catch (error) {

      res.status(500).json({
        message: "Server Error"
      });

    }
  }
);


router.post(
  "/api/comments/:postId",
  auth,
  async (req, res) => {
    try {

      const { comment } = req.body;

      if (!comment?.trim()) {
        return res.status(400).json({
          message: "Comment is required",
        });
      }

      const post = await Post.findById(
        req.params.postId
      );

      if (!post) {
        return res.status(404).json({
          message: "Post not found",
        });
      }

      // Prevent self-commenting
      if (
        post.author.toString() ===
        req.user.id
      ) {
        return res.status(400).json({
          message:
            "You cannot comment on your own article",
        });
      }

      const newComment =
        await Comment.create({
          post: post._id,
          user: req.user.id,
          comment,
        });

      res.status(201).json({
        message: "Comment added",
        comment: newComment,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message: "Server error",
      });

    }
  }
);


router.get(
  "/api/comments/:postId",
  async (req, res) => {
    try {

      const comments =
        await Comment.find({
          post: req.params.postId,
          status: "active",
        })
          .populate(
            "user",
            "name image"
          )
          .sort({
            createdAt: -1,
          });

      res.status(200).json(
        comments
      );

    } catch (error) {

      res.status(500).json({
        message: "Server error",
      });

    }
  }
);
router.delete(
  "/api/comments/:id",
  auth,
  async (req, res) => {
    try {

      const comment =
        await Comment.findById(
          req.params.id
        );

      if (!comment) {
        return res.status(404).json({
          message:
            "Comment not found",
        });
      }

      if (
        comment.user.toString() !==
        req.user.id
      ) {
        return res.status(403).json({
          message:
            "Unauthorized",
        });
      }

      await comment.deleteOne();

      res.status(200).json({
        message:
          "Comment deleted",
      });

    } catch (error) {

      res.status(500).json({
        message:
          "Server error",
      });

    }
  }
);



module.exports = router;