const express = require("express");

const router = express.Router();

const Comment = require("../models/Comment");

const auth = require("../middleware/authMiddleware");

const role = require("../middleware/role");

// comment list
router.get(
    "/comments",
    auth,
    role("superadmin", "admin"),

    async (req, res) => {

        const comments = await Comment.find()

        .populate("post")

        .populate("user");

        res.render("comments/index", {

            comments

        });

    }
);

// approve comment
router.get(
    "/comments/approve/:id",
    auth,
    role("superadmin", "admin"),

    async (req, res) => {

        await Comment.findByIdAndUpdate(

            req.params.id,

            {
                status: "approved"
            }

        );

        req.flash(
            "success",
            "Comment Approved"
        );

        res.redirect("/comments");

    }
);

// delete comment
router.get(
    "/comments/delete/:id",
    auth,
    role("superadmin", "admin"),

    async (req, res) => {

        await Comment.findByIdAndDelete(
            req.params.id
        );

        req.flash(
            "success",
            "Comment Deleted"
        );

        res.redirect("/comments");

    }
);
module.exports = router;