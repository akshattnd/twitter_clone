import mongoose from "mongoose";
const userSchema = mongoose.Schema({
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true,
});
const postSchema = new mongoose.Schema({
  user: userSchema,
  text: {
    type: String,
  },
  img: {
    type: String,
  },
  likes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],
  comments: [
    {
      text: {
        type: String,
        required: true,
      },
      user: userSchema,
    },
  ],
},{timestamps:true});
const Post = mongoose.model("Post", postSchema);
export default Post;
