import cloudinary from "../config/cloudinary.js";
import Post from "../models/post.model.js";
import User from "../models/user.model.js";

export const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate({
        path: "User",
        select: "-password",
      })
      .populate({ path: "comment.user", select: "-password" });

    return res.status(200).json(posts);
  } catch (error) {
    console.error("Error in getAllPost", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    const user = req.user;
    const post = await Post.findById(id);
    if (!post) {
      return res.status(400).json({ error: "Post not found" });
    }
    if (user._id.toString() !== post.user.toString()) {
      return res.status(401).json({ error: "Unauthorized!" });
    }

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }
    if (post.img) {
      const url = post.img.split("/").pop().split(".")[0];
      const folderName = process.env.CLOUDINARY_FOLDER_NAME;
      await cloudinary.uploader.destroy(`${folderName}/${url}`);
    }
    const deletedPost = await Post.findByIdAndDelete(id);
    res.status(200).json({ message: "success" });
  } catch (error) {
    console.error("Error in deleting post", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const createPost = async (req, res) => {
  try {
    const file = req.file;
    const { text } = req.body;
    if (!text && !file) {
      return res
        .status(400)
        .json({ error: "Either image or text is required" });
    }
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: process.env.CLOUDINARY_FOLDER_NAME,
          },
          (error, result) => {
            if (error) reject(error);
            else {
              resolve(result);
            }
          },
        )
        .end(req.file.buffer);
    });
    const img = result.secure_url;
    const post = await Post.create({
      user: req.user._id,
      img: img,
      text: text,
    });

    return res.status(201).json(post);
  } catch (error) {
    console.error("error in creating post", error.message);
    return res.status(500).json({ error: "Internal server error" });
  }
};
