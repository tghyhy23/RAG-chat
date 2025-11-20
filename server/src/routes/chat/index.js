const express = require("express");
const router = express.Router();
const chatController = require("../../controllers/chat.controller");
const { asyncHandler } = require("../../helpers/asyncHandler");

router.post("/groq", asyncHandler(chatController.chatWithDocument));

module.exports = router;
