import Notification from "../models/notification.model.js";

export const getNotification = async (req, res) => {
  try {
    const user = req.user;
    const notifications = await Notification.find({ to: user._id }).populate({
      path: "from",
      select: "username profileImg",
    });
    await Notification.updateMany(
      { to: user._id },
      {
        read: true,
      },
    );
    res.status(200).json({ notifications });
  } catch (error) {
    console.error("GetNotification error", error.message);
    res.status(500).json({
      error: "Internal server error",
    });
  }
};
export const deleteNotification = async (req, res) => {
  const user = req.user;
  try {
    await Notification.deleteMany({ to: user._id });
  } catch (error) {
    console.error("Delete notification error", error.message);
    res.status(500).json({
      error: "Internal server error",
    });
  }
};
