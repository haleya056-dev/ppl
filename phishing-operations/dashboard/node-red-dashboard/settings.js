// Node-RED Dashboard Settings
module.exports = {
    // Dashboard configuration
    ui: {
        port: 1880,
        path: "/dashboard",
        middleware: function(req, res, next) {
            // Authentication middleware
            if (req.session && req.session.authorized) {
                next();
            } else {
                res.redirect('/login');
            }
        }
    },
    
    // Dashboard theme settings
    theme: {
        name: "dark",
        custom: {
            background: "#1a1a1a",
            foreground: "#ffffff",
            primary: "#ff0000"
        }
    },
    
    // Layout configuration
    layout: {
        title: "PayPal Phishing Dashboard",
        tabs: [
            { name: "Live Victims", icon: "dashboard" },
            { name: "Analytics", icon: "assessment" },
            { name: "Credentials", icon: "vpn_key" }
        ]
    },
    
    // Security settings
    security: {
        httpNodeAuth: {
            user: process.env.DASHBOARD_USER,
            pass: process.env.DASHBOARD_PASS
        },
        sessionSecret: process.env.SESSION_SECRET
    }
};