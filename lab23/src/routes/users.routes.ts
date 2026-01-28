import { Router } from "express";
import UsersController from "../controllers/user.controller";
import validateSchema from "../middlewares/validator";
import { createUserSchema, updateUserSchema, getUserByIdSchema, deleteUserSchema } from "../schemas/users";


const router = Router();

router.post("/", validateSchema(createUserSchema), UsersController.createUser);

// GET user by id
router.get("/:id", validateSchema(getUserByIdSchema), UsersController.getUserById);

// PATCH → تحديث user
router.patch("/:id", validateSchema(updateUserSchema), UsersController.updateUser);

// DELETE → حذف user
router.delete("/:id", validateSchema(deleteUserSchema), UsersController.deleteUser);

export default router;
