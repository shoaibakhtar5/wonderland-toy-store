const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) return res.status(401).json({ error: 'Access denied, token missing' });

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Invalid token' });
        req.user = user;
        next();
    });
};

const isAdmin = (req, res, next) => {
    // Both full_admin and partial_admin are considered admins for general access
    if (req.user && (req.user.role === 'full_admin' || req.user.role === 'partial_admin')) {
        next();
    } else {
        res.status(403).json({ error: 'Access denied. Admins only.' });
    }
};

const isFullAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'full_admin') {
        next();
    } else {
        res.status(403).json({ error: 'Access denied. Full Admin privileges required.' });
    }
};

module.exports = { authenticateToken, isAdmin, isFullAdmin };
