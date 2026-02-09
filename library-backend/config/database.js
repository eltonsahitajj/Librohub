const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite' // Këtu do të ruhen të dhënat e tua
});

module.exports = sequelize;