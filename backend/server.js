require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const imageRoutes = require("./routes/imageRoutes");

const app = express();

app.use(cors());
app.use(express.json());
// console.log(process.env.MONGO_URI)
// console.log(process.env.CLOUDINARY_CLOUD_NAME)
// console.log(process.env.CLOUDINARY_API_KEY)
// console.log(process.env.CLOUDINARY_API_SECRET)
app.get("/api/image-upload", (req, res) => {
  return res.send("Upload Image");
});
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"));

app.use("/api/images", imageRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running ${process.env.PORT}`);
});