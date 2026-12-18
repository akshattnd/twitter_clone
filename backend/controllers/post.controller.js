import { forEachTrailingCommentRange } from "typescript";
import cloudinary from "../config/cloudinary.js";
import Notification from "../models/notification.model.js";
import Post from "../models/post.model.js";
import User from "../models/user.model.js";

export const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate({
        path: "user",
        select: "-password",
      })
      .populate({ path: "comments.user", select: "-password" });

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
export const getLikeposts = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const likedPosts = await Post.find({ _id: { $in: user.likes } });
    res.status(200).json(likedPosts);
  } catch (error) {
    console.error("Error in like posts", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const likeUnLikePost = async (req, res) => {
  const { id: postId } = req.params;
  const userId = req.user._id;
  try {
    const post = await Post.findById(postId);

    const isLiked = post.likes.includes(userId);
    if (isLiked) {
      await Post.findByIdAndUpdate(postId, {
        $pull: { likes: userId },
      });
      await User.findByIdAndUpdate(userId, {
        $pull: {
          likedPosts: postId,
        },
      });
      const updatedLikes = post.likes.filter(
        (id) => id.toString() !== userId.toString(),
      );
      res.status(200).json(updatedLikes);
    } else {
      await User.findByIdAndUpdate(userId, {
        $push: {
          likedPosts: postId,
        },
      });
      post.likes.push(userId);
      await post.save();
      const notification = new Notification({
        type: "like",
        from: userId,
        to: post.user,
      });
      await notification.save();
      const updatedLikes = +post.likes();
      res.status(200).json(updatedLikes);
    }
  } catch (error) {
    console.error("error while liking post", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const getUserPosts = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.find({ username });
    if (!user) {
      return res.status(400).json({
        error: "User not found",
      });
    }
    const post = await Post.find({ user: user._id })
      .sort({ createdAt: -1 })
      .populate({ path: "user", select: "-password" })
      .populate({ path: "comment.user", select: "-password" });
    res.status(200).json(post);
  } catch (error) {
    console.log("error in getUserPosts", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const commentOnPost = async (req, res) => {
  const { id: postId } = req.params;
  const userId = req.user._id;
  const { text } = req.body;
  try {
    if (!text) {
      res.status(400).json({ error: "Text is required" });
    }
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }
    const comment = { text, user: userId };
    post.comments.push(comment);
    await post.save();
    
    return res.status(200).json(post);
  } catch (error) {
    console.error("Error on comment post", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
