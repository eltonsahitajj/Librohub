const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateAccessToken = (user) => {
    return jwt.sign(
        { id: user.id, role: user.role }, 
        process.env.JWT_SECRET, 
        { expiresIn: '1h' }
    );
};

const generateRefreshToken = (user) => {
    return jwt.sign(
        { id: user.id }, 
        process.env.REFRESH_TOKEN_SECRET, 
        { expiresIn: '7d' }
    );
};

exports.register = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Nese admini po shton dike, perdor role-in qe vjen nga req.body, perndryshe 'user'
        let assignedRole = role || 'user';
        
        if (email.toLowerCase() === 'admin@librohub.com') {
            assignedRole = 'admin';
        }

        const newUser = await User.create({ 
            username, 
            email: email.toLowerCase(), 
            password: hashedPassword,
            role: assignedRole 
        });

        res.status(201).json({ 
            message: "Përdoruesi u regjistrua me sukses!", 
            user: { id: newUser.id, role: newUser.role } 
        });
    } catch (error) {
        res.status(400).json({ message: "Gabim regjistrimi", error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email: email.toLowerCase() } });

        if (user && (await bcrypt.compare(password, user.password))) {
            if (user.email === 'admin@librohub.com' && user.role !== 'admin') {
                await user.update({ role: 'admin' });
            }

            const accessToken = generateAccessToken(user);
            const refreshToken = generateRefreshToken(user);

            res.json({
                token: accessToken,
                refreshToken: refreshToken,
                user: { 
                    id: user.id, 
                    username: user.username, 
                    email: user.email,
                    role: user.role 
                }
            });
        } else {
            res.status(401).json({ message: "Email ose Password i gabuar" });
        }
    } catch (error) {
        res.status(500).json({ message: "Gabim në server", error: error.message });
    }
};

// MERR KREJT USERAT
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({ attributes: { exclude: ['password'] } });
        res.json(users);
    } catch (err) { res.status(500).json({ message: "Gabim" }); }
};

// EDITO USERIN (E shtuar)
exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { username, email, role } = req.body;
        const user = await User.findByPk(id);
        
        if (!user) return res.status(404).json({ message: "Useri nuk u gjet" });

        await user.update({ username, email, role });
        res.json({ message: "Përdoruesi u përditësua!", user });
    } catch (error) {
        res.status(500).json({ message: "Gabim gjatë editimit" });
    }
};

// FSHIJ USERIN (E shtuar)
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByPk(id);
        
        if (!user) return res.status(404).json({ message: "Useri nuk u gjet" });

        await user.destroy();
        res.json({ message: "Përdoruesi u fshi me sukses!" });
    } catch (error) {
        res.status(500).json({ message: "Gabim gjatë fshirjes" });
    }
};