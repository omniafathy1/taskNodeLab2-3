import User from "../models/user.model";
import { IUser } from "../types/user";

class UserService {
  // 1️⃣ جلب كل الـ Users
  async getAllUsers() {
    return await User.find();
  }

  // 2️⃣ جلب User واحد بالـ ID
  async getUserById(id: string) {
    return await User.findById(id);
  }

  // 3️⃣ إنشاء User جديد
  async createUser(userData: IUser) {
    const user = new User(userData);
    return await user.save();
  }

  // 4️⃣ تحديث User
  async updateUser(id: string, userData: Partial<IUser>) {
    return await User.findByIdAndUpdate(id, userData, { new: true });
  }

  // 5️⃣ حذف User
  async deleteUser(id: string) {
    return await User.findByIdAndDelete(id);
  }
}

export default new UserService();
