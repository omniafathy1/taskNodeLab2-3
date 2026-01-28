import Post from "../models/posts.model";
import { IPost, IPostDocument } from "../types/posts";
import User from "../models/user.model";

class PostService {
  // 1️⃣ جلب كل البوستات
  async getAllPosts(): Promise<IPostDocument[]> {
    return await Post.find().populate("author", "-__v -age"); // ممكن نستثني بعض الحقول
  }

  // 2️⃣ جلب بوست واحد
  async getPostById(id: string): Promise<IPostDocument | null> {
    return await Post.findById(id).populate("author", "-__v -age");
  }

  // 3️⃣ إنشاء بوست
  async createPost(postData: IPost): Promise<IPostDocument> {
    const post = new Post(postData);
    return await post.save();
  }

  // 4️⃣ تحديث بوست
  async updatePost(id: string, postData: Partial<IPost>): Promise<IPostDocument | null> {
    return await Post.findByIdAndUpdate(id, postData, { new: true });
  }

  // 5️⃣ حذف بوست
  async deletePost(id: string): Promise<IPostDocument | null> {
    return await Post.findByIdAndDelete(id);
  }
}

export default new PostService();
