import { Router } from "express";
import PostsController from "../controllers/posts.controller";
import validateSchema from "../middlewares/validator";
import { createPostSchema, updatePostSchema, getPostByIdSchema, deletePostSchema } from "../schemas/posts";

const router = Router();

// GET /api/v1/posts → كل البوستات
router.get("/", PostsController.getAllPosts);

// GET /api/v1/posts/:id → بوست واحد
router.get("/:id", validateSchema(getPostByIdSchema), PostsController.getPostById);

// POST /api/v1/posts → إنشاء بوست
router.post("/", validateSchema(createPostSchema), PostsController.createPost);

// PATCH /api/v1/posts/:id → تحديث بوست
router.patch("/:id", validateSchema(updatePostSchema), PostsController.updatePost);

// DELETE /api/v1/posts/:id → حذف بوست
router.delete("/:id", validateSchema(deletePostSchema), PostsController.deletePost);

export default router;
