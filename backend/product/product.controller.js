import express from 'express';
const productRouter = express.Router();

import { getProducts } from "./product.service.js";

productRouter.get("/", getProducts);

export default productRouter;






