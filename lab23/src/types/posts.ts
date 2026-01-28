import { ObjectId } from "mongoose";

export interface IPost {
  title: string;
  content: string;
  author: ObjectId; // reference to User
  tags?: string[];
  published?: boolean;
}

export interface IPostDocument extends IPost {
  _id: ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
