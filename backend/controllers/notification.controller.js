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

    res.status(200).json({ message: "Notifiction deleted" });
  } catch (error) {
    console.error("Delete notification error", error.message);
    res.status(500).json({
      error: "Internal server error",
    });
  }
};

export const deleteSingalNotification = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user;
    const notification = await Notification.findById(id);
    if (!notification) {
      return res.status(404).json({ error: "Notification not found" });
    }
    if (notification.to.toString() !== userId.toString()) {
      return res.status(401).json({
        error: "You don't have permission to delete this notification.",
      });
    }
    await Notification.findByIdAndDelete(id);
    return res.json({ message: "success" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};
