import express from "express";
import connectDB from "./utils/db";
import usersRoutes from "./routes/users.routes";
import postsRoutes from "./routes/posts.routes";

const app = express();
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// connect Mongo
connectDB();

// register User routes
app.use("/api/v1/users", usersRoutes);

// register Post routes
app.use("/api/v1/posts", postsRoutes);

// start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
