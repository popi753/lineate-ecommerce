import path from "node:path";
import { fileURLToPath } from "node:url";

const configDirectory = path.dirname(fileURLToPath(import.meta.url));

export const AUTH_DB_PATH = path.join(configDirectory, "..", "db", "auth.json");
export const PRODUCT_DB_PATH = path.join(configDirectory, "..", "db", "products.json");
