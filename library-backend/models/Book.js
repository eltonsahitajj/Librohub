const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    isbn: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    description: { type: String, default: "" },
    price: { type: Number, default: 0},
    imageUrl: { type: String, default: "https://via.placeholder.com/150" }, // Fotoja
    publishedYear: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model('Book', BookSchema);