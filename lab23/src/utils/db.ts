import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://omniafathy1:RN1fZRGqmySroLqL@cluster0.9omyvdy.mongodb.net/?appName=Cluster0");
    console.log("MongoDB connected ✅");
  } catch (error) {
    console.error("MongoDB connection failed ❌", error);
    process.exit(1);
  }
};

export default connectDB;
