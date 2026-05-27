import cloudinary from "../config/cloudinary.js";
import Image from "../models/Image.js";

const uploadImages = async (req, res) => {
  try {


    const files = req.files;

    let uploadedImages = [];

    for (let file of files) {
      const result = await cloudinary.uploader.upload(file.path);
      uploadedImages.push({
        url: result.secure_url,
        public_id: result.public_id,
      });
    }
    console.log(uploadedImages);

    const savedImages = await Image.create({
      images: uploadedImages,
    });

    res.status(200).json(savedImages, {
      message: "Images uploaded successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
//! Get All Images
const getAllUploadedImages = async (req, res) => {
  try {
    const images = await Image.find({});
      if(!images) {
        return res.status(404).json({
        success: false,
        message: "No images found",
      });
    };
    res.status(200).json({
      success: true,
      message: "Images fetched successfully",
      data: images,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export { uploadImages ,getAllUploadedImages}