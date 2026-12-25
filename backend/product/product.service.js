import fs from "fs";

import { PRODUCT_DB_PATH } from "../config/paths.js";

export const getProducts = async (req, res) => {
    try {
        const per_page = 10;
        const page = parseInt(req.query.page) || 1;
        const priceFrom = parseFloat(req.query["filter[price_from]"]) || 0;
        const priceTo = parseFloat(req.query["filter[price_to]"]) || Infinity;
        const sort = req.query.sort;

        const productsdb = fs.readFileSync(PRODUCT_DB_PATH, "utf8");
        const parsedProducts = JSON.parse(productsdb);

        let products = parsedProducts;

        if (priceFrom || priceTo !== Infinity) {
            products = parsedProducts.filter((product) => product.price >= priceFrom && product.price <= priceTo);
        }

        const productsLength = products.length;

        if (["created_at", "-price", "price"].includes(sort)) {
            products.sort((a, b) => {
                if (sort === "created_at") {
                    return new Date(b.created_at) - new Date(a.created_at);
                } else if (sort === "-price") {
                    return b.price - a.price;
                } else if (sort === "price") {
                    return a.price - b.price;
                }
            });
        }

        if ((per_page * (page - 1)) > products.length) {
            return res.status(404).json({ message: "Page not found" });
        }

        products = products.slice((page - 1) * per_page, page * per_page);

        const meta = {
            current_page: page,
            last_page: Math.ceil(productsLength / per_page),
            from: page === 1 ? Math.min(productsLength, 1) : (page - 1) * per_page + 1,
            to: page === 1 ? Math.min(productsLength, per_page) : Math.min(page * per_page, productsLength),
            total: productsLength,
            per_page,
        };

        return res
            .status(200)
            .json({
                products,
                meta
            });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Could not fetch products" });
    }
};

export const getProductById = async (req, res) => {
    try {

        const id = req.params.id;
        const productsdb = fs.readFileSync(PRODUCT_DB_PATH, "utf8");
        const parsedProducts = JSON.parse(productsdb);

        const product = parsedProducts.find(product => product.id === parseInt(id));

        if (!product) {
            return res.status(404).json({ message: "Product not found" })
        }

        return res.status(200).json({ product });
    } catch (error) {
        return res.status(500).json({ message: "Could not fetch product" })
    }
};
