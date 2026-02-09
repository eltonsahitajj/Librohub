const express = require('express');
const router = express.Router();
const Loan = require('../models/Loan');

router.get('/', async (req, res) => {
    try {
        const loans = await Loan.findAll();
        res.json(loans);
    } catch (err) { res.status(500).json({ message: "Gabim te huazimet" }); }
});

router.post('/', async (req, res) => {
    try {
        const { bookTitle, username, days } = req.body;
        const rDate = new Date();
        rDate.setDate(rDate.getDate() + parseInt(days));
        const newLoan = await Loan.create({ bookTitle, username, returnDate: rDate });
        res.status(201).json(newLoan);
    } catch (err) { res.status(400).json({ message: "Gabim në krijim" }); }
});

router.delete('/:id', async (req, res) => {
    try {
        await Loan.destroy({ where: { id: req.params.id } });
        res.json({ message: "U fshi" });
    } catch (err) { res.status(500).json(err); }
});

module.exports = router;