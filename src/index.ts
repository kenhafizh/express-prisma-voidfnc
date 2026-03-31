import { configDotenv } from "dotenv";
configDotenv(); // harus paling atas sebelum import yang pakai process.env

import express, { Request, Response } from "express";
import { getAllProducts } from "./product/product.service";

const app = express();
const port = process.env.PORT;

app.use(express.json());

const productController = require("./product/product.controller");

app.use("/products", productController);

app.get("/", async (req: Request, res: Response) => {
  const products = await getAllProducts();

  res.send(products);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
