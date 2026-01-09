import cloudinary from "../config/cloudinary.js";
import GalleryImage from "../models/GalleryImage.js";

/* ================= UPLOAD IMAGE ================= */
export const uploadImage = async (req, res) => {
  try {
    const { image, title } = req.body;

    if (!image || !title) {
      return res.status(400).json({ message: "Image and title required" });
    }

    const result = await cloudinary.uploader.upload(image, {
      folder: "gallery",
    });

    const savedImage = await GalleryImage.create({
      url: result.secure_url,
      public_id: result.public_id,
      title,
    });

    res.json(savedImage);
  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({ message: "Image upload failed" });
  }
};

/* ================= GET IMAGES ================= */
export const getImages = async (req, res) => {
  try {
    const images = await GalleryImage.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch images" });
  }
};

/* ================= DELETE IMAGE ================= */
export const deleteImage = async (req, res) => {
  try {
    const image = await GalleryImage.findById(req.params.id);

    if (!image) {
      return res.status(404).json({ message: "Image not found" });
    }

    await cloudinary.uploader.destroy(image.public_id);
    await image.deleteOne();

    res.json({ message: "Image deleted successfully" });
  } catch (error) {
    console.error("Delete Error:", error);
    res.status(500).json({ message: "Failed to delete image" });
  }
};
