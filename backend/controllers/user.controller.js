import { collapseTextChangeRangesAcrossMultipleVersions } from "typescript";
import cloudinary from "../config/cloudinary.js";
import Notification from "../models/notification.model.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
export const getUserProfile = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.find({ username }).select("-password");
    if (!user) {
      res.status(400).json({ error: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    console.error("Error in getUserProfile", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const followUnFollowUser = async (req, res) => {
  try {
    const { id } = req.params;
    const currentUser = req.user;
    const userToModify = await User.findById(id);
    if (!userToModify) {
      res.status(400).json({ error: "User not found" });
    }
    if (currentUser._id.toString() == id) {
      return res
        .status(400)
        .json({ error: "you can't follow/unfollow yourself" });
    }
    const isFollowing = currentUser.following.includes(id);
    if (isFollowing) {
      //unfollow case
      await User.findByIdAndUpdate(id, {
        $pull: {
          followers: currentUser._id,
        },
      });
      await User.findByIdAndUpdate(currentUser._id, {
        $pull: { following: id },
      });
      res.status(200).json({
        message: "User unfollowed successfully",
      });
    } else {
      //follow case
      await User.findByIdAndUpdate(id, {
        $push: {
          followers: currentUser._id,
        },
      });
      await User.findByIdAndUpdate(currentUser._id, {
        $push: { following: id },
      });

      await Notification.create({
        type: "follow",
        from: currentUser._id,
        to: id,
      });
      res.status(200).json({ message: "User followed successfully" });
    }
  } catch (error) {
    console.error("Error occured in follow unfollow user", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const updateProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image provided" });
    }
    const user = req.user;
    const profileImg = user.profileImg;

    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: "twitter_clone" }, (error, result) => {
          if (error) reject(error);
          else resolve(result);
        })
        .end(req.file.buffer);
    });
    if (profileImg) {
      // destory it
      const imgUrl = `twitter_clone/${profileImg.split("/").pop().split(".")[0]}`;

      await cloudinary.uploader.destroy(imgUrl);
    }
    user.profileImg = result.secure_url;
    await user.save();
    return res.status(200).json({
      message: "Image uploaded",
      profileImg: user.profileImg,
    });
  } catch (error) {
    console.error("Error in updating Profile image", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const updateCoverImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image provided" });
    }
    const user = req.user;
    const coverImg = user.coverImg;

    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: "twitter_clone" }, (error, result) => {
          if (error) reject(error);
          else resolve(result);
        })
        .end(req.file.buffer);
    });
    if (coverImg) {
      // destory it
      const imgUrl = `twitter_clone/${coverImg.split("/").pop().split(".")[0]}`;

      await cloudinary.uploader.destroy(imgUrl);
    }
    user.coverImg = result.secure_url;
    await user.save();
    return res.status(200).json({
      message: "Image uploaded",
      coverImg: user.coverImg,
    });
  } catch (error) {
    console.error("Error in updating coverImage image", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const updateUser = async (req, res) => {
  try {
    const userId = req.user._id;
    const {
      fullname,
      email,
      username,
      link,
      bio,
      currentPassword,
      newPassword,
    } = req.body;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(400).json({ error: "User not found." });
    }

    const validPassword = await bcrypt.compare(currentPassword, user.password);
    if (!validPassword) {
      return res.status(400).json({ error: "Incorrect Password" });
    }
    if (newPassword) {
      const hash = await bcrypt.hash(newPassword, 10);
      user.password = hash;
    }
    user.bio = bio || user.bio;
    user.email = email || user.email;
    user.link = link || user.link;
    user.fullname = fullname || user.fullName;
    user.username = username || user.username;
    await user.save();
    user.password = null;
    res.status(200).json(user);
  } catch (error) {
    console.error("error in update user", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getSuggestedUser = async (req, res) => {
  try {
    const userId = req.user._id;
    const userFollowedByme = await User.findById(userId).select("following");
    const users = await User.aggregate([
      {
        $match: {
          _id: { $ne: userId },
        },
      },
      {
        $sample: { size: 10 },
      },
    ]);
    const suggestedUser = users
      .filter((user) => !userFollowedByme.following.includes(user._id))
      .slice(0, 4);
      suggestedUser.forEach((user)=>user.password = null)
      
    return res.status(200).json(suggestedUser);
  } catch (error) {
    console.error("error in suggested users", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
