const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");


// protected dashboard
router.get("/dashboard", auth, (req, res) => {

    res.render("admin/dashboard", {
        user: req.session.user
    });

});

module.exports = router;