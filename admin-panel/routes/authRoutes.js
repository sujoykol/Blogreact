const express = require("express");
const bcrypt = require("bcryptjs");
const auth = require("../middleware/authMiddleware");
const router = express.Router();

const User = require("../models/User");


// register page
router.get("/register", (req, res) => {

   
	res.render("auth/register", {
    layout: false
});

});


// register user
// register logic
router.post("/register", async (req, res) => {

    const {
        name,
        email,
        password
    } = req.body;

    // empty validation
    if (!name || !email || !password) {

        req.flash(
            "error",
            "All fields are required"
        );

        return res.redirect("/register");
    }

    // password validation
    if (password.length < 6) {

        req.flash(
            "error",
            "Password must be at least 6 characters"
        );

        return res.redirect("/register");
    }

    // email exists check
    const existingUser = await User.findOne({
        email
    });

    if (existingUser) {

        req.flash(
            "error",
            "Email already exists"
        );

        return res.redirect("/register");
    }

    // hash password
    const hashPassword = await bcrypt.hash(
        password,
        10
    );

    // create user
    await User.create({

        name,
        email,

        password: hashPassword,

        role: "editor"

    });

    req.flash(
        "success",
        "Registration Successful"
    );

    res.redirect("/login");

});


// login page
router.get("/login", (req, res) => {

   res.render("auth/login", {
    layout: false
});

});




// login user
// login logic
router.post("/login", async (req, res) => {

    const {
        email,
        password
    } = req.body;

    // empty validation
    if (!email || !password) {

        req.flash(
            "error",
            "Email and Password required"
        );

        return res.redirect("/login");
    }

    // check user
    const user = await User.findOne({
        email
    });

    if (!user) {

        req.flash(
            "error",
            "Invalid Email"
        );

        return res.redirect("/login");
    }
	
	if(user.role =="user"){
		
		req.flash(
            "error",
            "Invalid user"
        );

        return res.redirect("/login");
	}
	

    // password compare
    const isMatch = await bcrypt.compare(
        password,
        user.password
    );

    if (!isMatch) {

        req.flash(
            "error",
            "Invalid Password"
        );

        return res.redirect("/login");
    }

    // session
    req.session.user = {

        id: user._id,

        name: user.name,

        role: user.role

    };

    req.flash(
        "success",
        "Login Successful"
    );

    res.redirect("/dashboard");

});

// change password page
router.get("/change-password", auth, (req, res) => {

    res.render("auth/change-password");

});


// change password logic
router.post("/change-password", auth, async (req, res) => {

    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.session.user.id);

    // compare old password
    const isMatch = await bcrypt.compare(
        oldPassword,
        user.password
    );

    if (!isMatch) {

        return res.send("Old Password Incorrect");
    }

    // hash new password
    const hashPassword = await bcrypt.hash(newPassword, 10);

    // update password
    user.password = hashPassword;

    await user.save();

    res.send("Password Changed Successfully");

});


// logout
router.get("/logout", (req, res) => {

    req.session.destroy();

    res.redirect("/login");

});


module.exports = router;