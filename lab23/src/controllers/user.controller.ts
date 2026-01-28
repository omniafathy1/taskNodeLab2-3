import { Request, Response } from "express";
import UserService from "../services/user.service";

class UserController {
  // 1️⃣ جلب كل الـ Users
  async getAllUsers(req: Request, res: Response) {
    const users = await UserService.getAllUsers();
    res.status(200).json({ message: "Users fetched successfully", data: users });
  }

  // 2️⃣ جلب User واحد
  async getUserById(req: Request, res: Response) {
    const  id  = req.params.id as string;
    const user = await UserService.getUserById(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "User fetched successfully", data: user });
  }

  // 3️⃣ إنشاء User جديد
  async createUser(req: Request, res: Response) {
    const user = await UserService.createUser(req.body);
    res.status(201).json({ message: "User created successfully", data: user });
  }

  // 4️⃣ تحديث User
  async updateUser(req: Request, res: Response) {
    const  id  = req.params.id as string;
    const updatedUser = await UserService.updateUser(id, req.body);
    if (!updatedUser) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "User updated successfully", data: updatedUser });
  }

  // 5️⃣ حذف User
  async deleteUser(req: Request, res: Response) {
    const  id  = req.params.id as string;
    const deletedUser = await UserService.deleteUser(id);
    if (!deletedUser) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "User deleted successfully" });
  }
}

export default new UserController();
