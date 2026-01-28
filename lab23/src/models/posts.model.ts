import mongoose, { Schema } from "mongoose";
import { IPostDocument } from "../types/posts";

const postSchema = new Schema<IPostDocument>(
  {
    title: { type: String, required: true, minlength: 3 },
    content: { type: String, required: true, minlength: 10 },
    author: { type: Schema.Types.ObjectId, ref: "users", required: true },
    tags: { type: [String], default: [] },
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Add indexes
postSchema.index({ author: 1 });
postSchema.index({ published: 1 });

const Post = mongoose.model<IPostDocument>("posts", postSchema);
export default Post;
