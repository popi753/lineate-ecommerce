import express from 'express';
import cors from "cors";
import "dotenv/config";

const app = express()
const port = 3000

import authRouter from "./auth/auth.controller.js";
import productRouter from "./product/product.controller.js";


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const origins = [process.env.frontend_url];

app.use(
  cors({
    origin: origins,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    credentials: true,
  })
);

app.get('/', (req, res) => {
  res.json({ success: true, message: "Server is running" })
})

app.use("/auth", authRouter);
app.use("/products", productRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})