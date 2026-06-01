const express = require("express");

const router = express.Router();

const Category = require("../models/Category");

const auth = require("../middleware/authMiddleware");

const role = require("../middleware/role");


// category list
router.get(
    "/categories",
    auth,
    role("superadmin", "admin"),

    async (req, res) => {

        const categories = await Category.find();

        res.render("categories/index", {
            categories
        });

    }
);

// create category page
router.get(
    "/categories/create",
    auth,
    role("superadmin"),

    (req, res) => {

        res.render("categories/create");

    }
);


// create category
router.post(
    "/categories/create",
    auth,
    role("superadmin", "admin"),

    async (req, res) => {

        const { name } = req.body;

        const slug = name
            .toLowerCase()
            .replace(/\s+/g, "-");

        await Category.create({
            name,
            slug
        });

        res.redirect("/categories");

    }
);


// edit category page
router.get(
    "/categories/edit/:id",
    auth,
    role("superadmin", "admin"),

    async (req, res) => {

        const category = await Category.findById(
            req.params.id
        );

        res.render("categories/edit", {
            category
        });

    }
);


// update category
router.post(
    "/categories/edit/:id",
    auth,
    role("superadmin", "admin"),

    async (req, res) => {

        const { name } = req.body;

        const slug = name
            .toLowerCase()
            .replace(/\s+/g, "-");

        await Category.findByIdAndUpdate(
            req.params.id,
            {
                name,
                slug
            }
        );

        res.redirect("/categories");

    }
);


// delete category
router.get(
    "/categories/delete/:id",
    auth,
    role("superadmin", "admin"),

    async (req, res) => {

        await Category.findByIdAndDelete(
            req.params.id
        );

        res.redirect("/categories");

    }
);


module.exports = router;