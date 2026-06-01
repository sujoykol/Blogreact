const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/role");


// user list
router.get(
    "/users",
    auth,
    role("superadmin"),

    async (req, res) => {

        const users = await User.find();

        res.render("users/index", {
            users
        });
    }
);

// create user page
router.get(
    "/users/create",
    auth,
    role("superadmin"),

    (req, res) => {

        res.render("users/create");

    }
);

// create user logic
router.post(
    "/users/create",
    auth,
    role("superadmin"),

    async (req, res) => {

        const { name, email, password, role: userRole } = req.body;

        const hashPassword = await bcrypt.hash(password, 10);

        await User.create({

            name,
            email,
            password: hashPassword,
            role: userRole

        });
			req.flash(
					"success",
					"User Created Successfully"
				);

        res.redirect("/users");

    }
);

// edit user page
router.get(
    "/users/edit/:id",
    auth,
    role("superadmin"),

    async (req, res) => {

        const user = await User.findById(req.params.id);

        res.render("users/edit", {
            user
        });

    }
);

// update user
router.post(
    "/users/edit/:id",
    auth,
    role("superadmin"),

    async (req, res) => {

        const { name, email, role: userRole } = req.body;

        await User.findByIdAndUpdate(
            req.params.id,
            {
                name,
                email,
                role: userRole
            }
        );
		req.flash(
					"success",
					"User Updated Successfully"
				);

        res.redirect("/users");

    }
);
// delete user
router.get(
    "/users/delete/:id",
    auth,
    role("superadmin"),

    async (req, res) => {

        await User.findByIdAndDelete(req.params.id);
		req.flash(
					"success",
					"User Deleted Successfully"
				);

        res.redirect("/users");

    }
);

module.exports = router;