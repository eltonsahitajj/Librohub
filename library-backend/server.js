const express = require('express');
const mongoose = require('mongoose'); // Për MongoDB (Log-et)
const sequelize = require('./config/database'); // Për SQLite (Usera, Libra, Huazime)
const cors = require('cors');
const dotenv = require('dotenv');

// 1. Importo Rrugët (Routes)
const bookRoutes = require('./routes/bookRoutes');
const authRoutes = require('./routes/authRoutes');
const loanRoutes = require('./routes/loanRoutes');
const logRoutes = require('./routes/logRoutes'); 

dotenv.config();
const app = express();

// 2. Middlewares
app.use(cors());
app.use(express.json());

// 3. Lidhja me Database 1: MongoDB (Për Log-et dhe Mesazhet)
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ Lidhja me MongoDB u krye (NoSQL - Log-et)"))
    .catch(err => console.log("❌ Gabim MongoDB:", err));

// 4. Lidhja me Database 2: SQLite (Për Usera, Libra, Huazime - Relacionale)
sequelize.sync({ force: false })
    .then(() => console.log("✅ Lidhja me SQLite u krye (SQL - Relacionale)"))
    .catch(err => console.log("❌ Gabim SQLite:", err));

// 5. Regjistrimi i Rrugëve Kryesore (Endpoints)
app.use('/api/books', bookRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/logs', logRoutes); 

// 6. Logjika e Kategorive (In-Memory)
let categories = [
    { _id: "1", name: 'Programim' }, 
    { _id: "2", name: 'Art' },
    { _id: "3", name: 'Shkencë' },
    { _id: "4", name: 'Letërsi' }
];

app.get('/api/categories', (req, res) => {
    res.json(categories);
});

app.post('/api/categories', (req, res) => {
    const newCat = { 
        _id: Date.now().toString(), 
        name: req.body.name 
    };
    categories.push(newCat);
    res.status(201).json(newCat);
});

app.put('/api/categories/:id', (req, res) => {
    const index = categories.findIndex(c => c._id === req.params.id);
    if (index !== -1) {
        categories[index].name = req.body.name;
        res.json(categories[index]);
    } else {
        res.status(404).json({ message: "Kategoria nuk u gjet" });
    }
});

app.delete('/api/categories/:id', (req, res) => {
    categories = categories.filter(c => c._id !== req.params.id);
    res.json({ message: "Kategoria u fshi me sukses" });
});

// 7. Konfigurimi i Portës
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`------------------------------------------`);
    console.log(`🚀 Serveri HYBRID është hapur në portin: ${PORT}`);
    console.log(`📡 MongoDB (Logs) & SQLite (Business Logic)`);
    console.log(`------------------------------------------`);
});