const express = require("express");
const multer = require("multer");
const router = express.Router();

const upload = require("../middleware/upload");
const {
  uploadImages,
  getAllUploadedImages,
} = require("../controllers/imageController.js");

router.post(
  "/upload",
  upload.array("images", 10),
  uploadImages
);
router.get(
  "/uploads",
  getAllUploadedImages
);
// router.post(
//   "/upload",
//   (req, res, next) => {
//     upload.array("images", 10)(req, res, function (err) {
//       if (err instanceof multer.MulterError) {
//         return res.status(400).json({ message: err.message });
//       } else if (err) {
//         return res.status(400).json({ message: err.message });
//       }
//       next();
//     });
//   },
//   uploadImages
// );
module.exports = router;