import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const signUp = async (req, res) => {
  try {
    // get values
    const { fullName, email, username, password } = req.body;

    //check email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const validEmail = emailRegex.test(email);
    if (!validEmail) {
      return res.status(400).json({ error: "Invalid Email!" });
    }
    // check existing user
    const existingUser = await User.findOne({
      username,
    });
    if (existingUser) {
      return res.status(400).json({ error: "Username is already taken!" });
    }
    //check existing email
    const existingEmail = await User.findOne({
      email,
    });
    if (existingEmail) {
      return res.status(400).json({ error: "Email is already taken!" });
    }
    // password length check
    if (password && password.length < 6) {
      return res
        .status(400)
        .json({ error: "Password length should be greater than 6" });
    }
    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);
    // create new user
    const user = new User({
      fullName,
      email,
      username,
      password: hashPassword,
    });
    if (!user) {
      res.status(400).json({ error: "Invalid user data" });
    }
    user.save();
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "15d",
    });
    // set cookies

    res.cookie("jwt", token, {
      maxAge: 15 * 24 * 60 * 60 * 1000, //MS
      httpOnly: true, // prevent XSS attacks cross-site scripting attacks
      sameSite: "strict", // CSRF attacks cross-site request forgery attacks
      secure: process.env.NODE_ENV !== "development",
    });
    // return user
    const newUser = await User.findById(user._id).select("-password");
    res.status(201).json(newUser);
  } catch (error) {
    console.error(error.message);
    res
      .status(error.statusCode || 500)
      .json({ error: error.message || "Internal server error" });
  }
};
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
  // console.log(username, password);
    // check existing user
    const existingUser = await User.findOne({ username });
    if (!existingUser) {
     return res.status(400).json({ error: "User not found" });
    }
    // compare password
    const validPassword = await bcrypt.compare(password, existingUser.password);
    if (!validPassword) {
       return res.status(400).json({ error: "Incorrect password" });
    }
    // generate token
    const token = jwt.sign(
      { userId: existingUser._id },
      process.env.JWT_SECRET,
      {
        expiresIn: "15d",
      },
    );
    // set cookies

    res.cookie("jwt", token, {
      maxAge: 15 * 24 * 60 * 60 * 1000, //MS
      httpOnly: true, // prevent XSS attacks cross-site scripting attacks
      sameSite: "strict", // CSRF attacks cross-site request forgery attacks
      secure: process.env.NODE_ENV !== "development",
    });
    // send user
    const user = await User.findById(existingUser._id).select("-password");
    res.status(200).json(user);
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ error: error.message || "Internal server error" });
  }
};
export const me = async (req, res) => {
  const user = req.user;
  return res.json(user);
};
export const logout = (req, res) => {
  try {
    res.clearCookie("jwt");
    res.status(200).json({ success: true });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ error: error.message || "Internal server error" });
  }
};
