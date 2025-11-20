const multer = require("multer");

const MAX_FILE_SIZE = 15 * 1024 * 1024; 

const uploadDisk = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "./src/uploads/");
    },
    filename: function (req, file, cb) {
      cb(null, `${Date.now()}-${file.originalname}`);
    },
  }),
});

const uploadMemory = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE - 1, 
  },
});

const uploadFields = uploadMemory.fields([{ name: "files", maxCount: 5 }]);

module.exports = {
  uploadDisk,
  uploadFields,
  uploadMemory,
};
