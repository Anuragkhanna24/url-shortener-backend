import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import urlRoutes from "./routes/urlRoutes.js";
import connectDB from "./config/db.js";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/", urlRoutes);

connectDB().then(() => {
  app.listen(process.env.PORT || 5000, () => {
    console.log(`Server running on port ${process.env.PORT || 5000}`);
  });
}).catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exit(1);
});