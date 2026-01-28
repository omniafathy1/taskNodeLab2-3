import mongoose, { Schema } from "mongoose";
import { IUser } from "../types/user";

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      minlength: 3,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    age: {
      type: Number,
      required: true,
      min: 18,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model<IUser>("users", userSchema);

export default User;
