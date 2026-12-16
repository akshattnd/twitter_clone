import mongoose from "mongoose";
const notificationSchema = new mongoose.Schema(
  {
    to: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    read: {
      type: Boolean,
      default: false,
    },
    type: {
      type: String,
      enum: ["follow", "like"],
      required: true,
    },
  },
  {
    timeStamps: true,
  },
);
const Notification = mongoose.model("Notification", notificationSchema);
export default Notification;