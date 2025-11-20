const express = require("express");
const documentRoute = require("./document");
const chatRoute = require("./chat");

const router = express.Router();

router.use("/v1/api/document", documentRoute);
router.use("/v1/api/chat", chatRoute);


module.exports = router;
