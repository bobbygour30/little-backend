import express from "express";
import {
  uploadImage,
  getImages,
  deleteImage,
} from "../controllers/galleryController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getImages);
router.post("/upload", protect, uploadImage);
router.delete("/:id", protect, deleteImage);

export default router;
