const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // Këtu do të bëjmë lidhjen me SQLite

const User = sequelize.define('User', {
    // Në SQLite, ID krijohet automatikisht si Primary Key
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true // Siguron integritetin e të dhënave (Kërkesë e projektit)
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM('user', 'admin'),
        defaultValue: 'user'
    }
}, {
    timestamps: true // Kjo krijon automatikisht createdAt dhe updatedAt
});

module.exports = User;