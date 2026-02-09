const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Rrugët ekzistuese që i ke ti
router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/users', authController.getAllUsers);
router.post('/users', authController.register); // Përdorim të njëjtin funksion register për shtim
router.put('/users/:id', authController.updateUser); // Kjo duhet krijuar te controlleri
router.delete('/users/:id', authController.deleteUser); // Edhe kjo për fshirje

module.exports = router;