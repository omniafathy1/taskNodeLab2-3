import { Request, Response } from "express";
import PostService from "../services/post.service";

class PostsController {
  // 1️⃣ جلب كل البوستات
  async getAllPosts(req: Request, res: Response) {
    const posts = await PostService.getAllPosts();
    res.status(200).json({ message: "Posts fetched successfully", data: posts });
  }

  // 2️⃣ جلب بوست واحد
  async getPostById(req: Request, res: Response) {
    const id = req.params.id as string;
    const post = await PostService.getPostById(id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.status(200).json({ message: "Post fetched successfully", data: post });
  }

  // 3️⃣ إنشاء بوست جديد
  async createPost(req: Request, res: Response) {
    const post = await PostService.createPost(req.body);
    res.status(201).json({ message: "Post created successfully", data: post });
  }

  // 4️⃣ تحديث بوست
  async updatePost(req: Request, res: Response) {
    const id = req.params.id as string;
    const updatedPost = await PostService.updatePost(id, req.body);
    if (!updatedPost) return res.status(404).json({ message: "Post not found" });
    res.status(200).json({ message: "Post updated successfully", data: updatedPost });
  }

  // 5️⃣ حذف بوست
  async deletePost(req: Request, res: Response) {
    const id = req.params.id as string;
    const deletedPost = await PostService.deletePost(id);
    if (!deletedPost) return res.status(404).json({ message: "Post not found" });
    res.status(200).json({ message: "Post deleted successfully" });
  }
}

export default new PostsController();
