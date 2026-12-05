const express = require("express")
const router = express.Router();
const {regiterUser, loginUser, verifyOtp} = require('../controllers/authController')

router.post('/register',regiterUser)
router.post('/login',loginUser)
router.post('/verify-otp',verifyOtp)

module.exports = router;