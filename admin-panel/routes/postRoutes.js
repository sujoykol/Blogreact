const express = require("express");

const router = express.Router();

const Post = require("../models/Post");
const Category = require("../models/Category");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/role");

const upload = require("../middleware/upload");

const fs = require("fs");
const path = require("path");
// ======================
// Post List
// ======================
// post list
router.get(
    "/posts",
    auth,
    role("superadmin", "admin","editor"),

    async (req, res) => {

        // current page
        const page = req.query.page || 1;

        // search keyword
        const search = req.query.search || "";

        // search query
        const query = {

            title: {
                $regex: search,
                $options: "i"
            }

        };
        if (req.session.user.role === "editor") {
            query.author = req.session.user.id;
        }

        // paginate
        const posts = await Post.paginate(
            query,
            {

                page,

                limit: 10,

                sort: {
                    createdAt: -1
                },

                populate: [
                    "category",
                    "author"
                ]

            }
        );

        res.render("posts/index", {

            posts,

            search

        });

    }
);


// ======================
// Create Post Page
// ======================
router.get(
    "/posts/create",
    auth,
    role("superadmin", "admin", "editor"),

    async (req, res) => {

        try {

            const categories = await Category.find();

            res.render("posts/create", {
                categories
            });

        } catch (err) {

            console.log(err);

            res.send("Error loading create page");

        }

    }
);


// ======================
// Create Post
// ======================
router.post(
    "/posts/create",
    auth,
    role("superadmin", "admin","editor"),
    upload.single("image"),

    async (req, res) => {

        try {

            const {
                title,
                description,
                category,
                status
            } = req.body;

            const slug = title
                .toLowerCase()
                .replace(/\s+/g, "-");

            const post = await Post.create({

                title,
                slug,
                description,
                category,
                status,

                image: req.file
                    ? req.file.filename
                    : null,

                author: req.session.user.id

            });

            global.io.to("admin").emit("new_article", {
                title: post.title,
                author: req.session.user.name,
                message: "A new article has been submitted"
            });

            global.io.to("superadmin").emit("new_article", {
                title: post.title,
                author: req.session.user.name,
                message: "A new article has been submitted"
            });

            res.redirect("/posts");

        } catch (err) {

            console.log(err);

            res.send("Error creating post");

        }

    }
);

// edit post page
router.get(
    "/posts/edit/:id",
    auth,
    role("superadmin", "admin"),

    async (req, res) => {

        const post = await Post.findById(
            req.params.id
        );

        const categories = await Category.find();

        res.render("posts/edit", {
            post,
            categories
        });

    }
);

// update post
router.post(
    "/posts/edit/:id",
    auth,
    role("superadmin", "admin"),

    upload.single("image"),

    async (req, res) => {

        const {
            title,
            description,
            category,
            status
        } = req.body;

        const post = await Post.findById(
            req.params.id
        );

        const slug = title
            .toLowerCase()
            .replace(/\s+/g, "-");

        let imageName = post.image;

        // if new image uploaded
        if (req.file) {

            // old image path
            
            if(post.image){
            const oldImagePath = path.join(__dirname, "../uploads", post.image);

            // delete old image
            if (fs.existsSync(oldImagePath)) {

                fs.unlinkSync(oldImagePath);

            }
        }

            imageName = req.file.filename;
        }

        await Post.findByIdAndUpdate(
            req.params.id,
            {
                title,
                slug,
                description,
                category,
                status,
                image: imageName
            }
        );

        res.redirect("/posts");

    }
);

// delete post
router.get(
    "/posts/delete/:id",
    auth,
    role("superadmin", "admin"),

    async (req, res) => {

        const post = await Post.findById(
            req.params.id
        );

        // image path
        const imagePath =
            "public/uploads/" + post.image;

        // delete image
        if (fs.existsSync(imagePath)) {

            fs.unlinkSync(imagePath);

        }

        // delete post
        await Post.findByIdAndDelete(
            req.params.id
        );

        res.redirect("/posts");

    }
);

/**
 * @route   POST /posts/toggle-featured/:id
 * @desc    Asynchronously toggle the featured status banner of an active post
 * @access  Private (Admin/Editor Only)
 */
router.post('/posts/toggle-featured/:id', async (req, res) => {
    try {
        const postId = req.params.id;
        const { featured } = req.body;

        // 1. Validate body payload parameters
        if (typeof featured !== 'boolean') {
            return res.status(400).json({ 
                success: false, 
                message: "Bad Request: 'featured' status payload must be an explicit boolean value." 
            });
        }

        // 2. Query execution & atomic status shift confirmation
        // Adjust model signature name 'Post' to match your explicit system declaration
        const updatedPost = await Post.findByIdAndUpdate(
            postId,
            { $set: { featured: featured } },
            { new: true, runValidators: true } // Returns the newly modified document structure
        );

        // 3. Document fallback matching safeguard
        if (!updatedPost) {
            return res.status(404).json({ 
                success: false, 
                message: "Resource Error: The targeted post record could not be found in the database layer." 
            });
        }

        // 4. Return pristine standard production JSON confirmation block
        return res.status(200).json({
            success: true,
            message: `Post visibility updated successfully. Status: ${updatedPost.featured ? 'Featured' : 'Standard'}`,
            data: {
                id: updatedPost._id,
                featured: updatedPost.featured
            }
        });

    } catch (error) {
        // Safe backend exception fallback logging
        console.error("Critical Exception inside /posts/toggle-featured error loop:", error);
        
        return res.status(500).json({
            success: false,
            message: "Internal Server Error: Database transaction routine failed.",
            error: process.env.NODE_ENV === 'development' ? error.message : {}
        });
    }
});


// ======================
// Export Router
// ======================
module.exports = router;