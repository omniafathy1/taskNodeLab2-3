import { z } from "zod";

const mongoIdRegex = /^[0-9a-fA-F]{24}$/;

export const createPostSchema = z.object({
  body: z.object({
    title: z.string().min(3, "Title must be at least 3 characters").max(200),
    content: z.string().min(10, "Content must be at least 10 characters"),
    author: z.string().regex(mongoIdRegex, "Invalid author ID"),
    tags: z.array(z.string()).optional(),
    published: z.boolean().optional().default(false),
  }),
});

export const updatePostSchema = z.object({
  params: z.object({
    id: z.string().regex(mongoIdRegex, "Invalid post ID"),
  }),
  body: z.object({
    title: z.string().min(3).max(200).optional(),
    content: z.string().min(10).optional(),
    author: z.string().regex(mongoIdRegex).optional(),
    tags: z.array(z.string()).optional(),
    published: z.boolean().optional(),
  }),
});

export const getPostByIdSchema = z.object({
  params: z.object({
    id: z.string().regex(mongoIdRegex, "Invalid post ID"),
  }),
});

export const deletePostSchema = z.object({
  params: z.object({
    id: z.string().regex(mongoIdRegex, "Invalid post ID"),
  }),
});
