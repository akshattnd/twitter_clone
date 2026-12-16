import User from "../models/user.model";

export const getUserProfile = async (req, res) => {
  try {
    const { username } = req.params;
    const user = (await User.find({ username })).select("-password");
    if (!user) {
      res.status(400).json({ error: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    console.error("Error in getUserProfile", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
