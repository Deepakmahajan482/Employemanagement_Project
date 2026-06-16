import dotenv from "dotenv";
import express from "express";
import authRoutes from "./routes/authRoutes.js";
import employeeRoutes from "./routes/employeeRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import officeRoutes from "./routes/officeRoutes.js";
import connectDB  from "./config/connectMongos.js"
import cors from "cors";
const app = express();
connectDB()
app.use(express.json());
app.use(cors());
dotenv.config();
// routes connect
app.use("/api/auth", authRoutes);
app.use("/Employee",employeeRoutes);
app.use("/admin",adminRoutes);
app.use("/office",officeRoutes);
app.listen(3000, () => {
  console.log("Server running on port 3000");
});