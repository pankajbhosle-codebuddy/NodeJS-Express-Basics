import express from "express";
import dotenv from "dotenv";
import helloRoutes from "./routes/helloRoutes";

dotenv.config();

const app = express();

const PORT: number = Number(process.env.PORT) || 7777;

app.use(express.json());

app.use("/hello", helloRoutes);


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;