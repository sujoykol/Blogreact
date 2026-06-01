const role = (...roles) => {
    return (req, res, next) => {
        // Safety check: Ensure session and user exist
        if (!req.session || !req.session.user) {
            if (req.xhr || req.headers.accept?.includes('json')) {
                return res.status(401).json({ error: "Unauthorized" });
            }
            return res.redirect('/login');
        }

        const userRole = req.session.user.role;

        // Check if the user's role is allowed
        if (!roles.includes(userRole)) {
            // 1. Handle API/AJAX requests with clean JSON
            if (req.xhr || req.headers.accept?.includes('json')) {
                return res.status(403).json({
                    error: "Forbidden",
                    message: "Access Denied: Insufficient permissions."
                });
            }

            // 2. Handle standard web requests using your Flash system
            // Set a professional, descriptive error message
            req.flash('error', `Access Denied: Your role (${userRole.toUpperCase()}) does not have permission to do that.`);

            // Redirect back to the page they came from, or fallback to the dashboard
            const backURL = req.header('Referer') || '/dashboard';
            return res.redirect(backURL);
        }

        next();
    };
};

module.exports = role;