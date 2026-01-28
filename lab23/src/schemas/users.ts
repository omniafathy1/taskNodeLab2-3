import { z } from "zod";

const mongoIdRegex = /^[0-9a-fA-F]{24}$/;

export const createUserSchema = z.object({
  body: z.object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    email: z.string().email("Invalid email address"),
    age: z.number().min(18, "Age must be at least 18"),
  }),
});

export const updateUserSchema = z.object({
  params: z.object({
    id: z.string().regex(mongoIdRegex, "Invalid user ID"),
  }),
  body: z.object({
    name: z.string().min(3).optional(),
    email: z.string().email().optional(),
    age: z.number().min(18).optional(),
  }),
});

export const getUserByIdSchema = z.object({
  params: z.object({
    id: z.string().regex(mongoIdRegex, "Invalid user ID"),
  }),
});

export const deleteUserSchema = z.object({
  params: z.object({
    id: z.string().regex(mongoIdRegex, "Invalid user ID"),
  }),
});
