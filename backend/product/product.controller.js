import express from 'express';
const productRouter = express.Router();

import { getProducts, getProductById } from "./product.service.js";

productRouter.get("/", getProducts);

productRouter.get("/:id", getProductById);

export default productRouter;






