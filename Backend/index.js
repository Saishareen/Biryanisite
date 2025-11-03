import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'; 
import connectDB from './db/config.js';
import userRoutes from "./routes/userRouter.js";
import businessRoutes from './routes/businessRouter.js';
import sendRoutes from "./routes/sendmailRouter.js";
import reserveRoutes from "./routes/reserveRouter.js";
import contactRoutes from "./routes/contactRouter.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
connectDB();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api", userRoutes);
app.use("/api", businessRoutes);
app.use("/api", sendRoutes);
app.use("/api", reserveRoutes);
app.use("/api", contactRoutes)

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
