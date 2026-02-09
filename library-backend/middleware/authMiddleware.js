const jwt = require('jsonwebtoken');

// Kontrollon nëse përdoruesi është i loguar
const protect = (req, res, next) => {
    const token = req.header('Authorization');
    if (!token) return res.status(401).json({ message: "Nuk ka token, qasja u mohua!" });

    try {
        const decoded = jwt.verify(token.split(" ")[1], process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ message: "Token i pavlefshëm!" });
    }
};

// Kontrollon nëse përdoruesi është Admin
const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ message: "Kjo vepër lejohet vetëm për Adminët!" });
    }
};

module.exports = { protect, admin };