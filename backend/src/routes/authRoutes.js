const express = require('express');
const { login, logout, me, changePassword } = require('../controllers/authController');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.post('/login', login);
router.post('/logout', logout);
router.get('/me', requireAdmin, me);
router.put('/password', requireAdmin, changePassword);

module.exports = router;
