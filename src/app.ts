import express from "express";
import dotenv from "dotenv";
import cookieParser from 'cookie-parser';
 import connectDB from "./config/db.connect";
 import authRoutes from "./routes/Auth.routes";
import ticketRoutes from "./routes/Ticket.routes";
import ticketAdminRoutes from "./routes/Ticket.admin.routes";
dotenv.config();
export const app = express();
app.use(cookieParser());
app.use(express.json());
connectDB();
app.use("/api/auth", authRoutes);
 app.use("/api/tickets", ticketRoutes);
 app.use("/api/admin", ticketAdminRoutes);
app.get("/health", (_req, res) => {
   
     
    
  res.json({ status: "ok" });
});