const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const auth = require("../middleware/auth");
const User = require("../models/User");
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

module.exports = router;