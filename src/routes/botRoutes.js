const express = require("express");
const router = express.Router();
const botController = require("../controllers/botController");

router.post('/chat', botController.handleChat);
router.get('/conversation', botController.getConversation);
router.get('/test', (req, res) => {
    res.json({ message: "API is working!" });
});

module.exports = router;