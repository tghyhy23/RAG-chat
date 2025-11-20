const express = require("express");
const { asyncHandler } = require("../../helpers/asyncHandler");
const documentController = require("../../controllers/document.controller");
const {
  uploadDisk,
  uploadFields,
  uploadMemory,
} = require("../../configs/multer.config");

const router = express.Router();

router.post(
  "/uploadDocument",
  uploadDisk.single("file"),
  asyncHandler(documentController.uploadDocument)
);

router.get("/list", asyncHandler(documentController.list));
router.get("/readDocument/:docId", asyncHandler(documentController.readDocument));
router.get("/searchExtraction", asyncHandler(documentController.searchExtraction));

module.exports = router;
