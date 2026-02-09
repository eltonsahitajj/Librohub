const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Schema për Logs
const LogSchema = new mongoose.Schema({
    action: String,
    details: String,
    date: { type: Date, default: Date.now }
});
const Log = mongoose.model('Log', LogSchema);

router.post('/', async (req, res) => {
    const newLog = new Log(req.body);
    await newLog.save();
    res.status(201).json(newLog);
});

router.get('/', async (req, res) => {
    const logs = await Log.find().sort({ date: -1 });
    res.json(logs);
});

module.exports = router;