const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
    user: { 
        type: String, 
        default: "Vizitor" 
    },
    action: { 
        type: String, 
        required: true 
    }, // psh: "HUAZIM", "BLERJE", "MESAZH"
    details: { 
        type: String, 
        required: true 
    }, // E ndryshova nga 'detail' në 'details' që të përputhet me Dashboard.js
    date: { 
        type: Date, 
        default: Date.now 
    } // E ndryshova nga 'time' në 'date' për konsistencë
});

module.exports = mongoose.model('Log', logSchema);