import fs from 'fs';
import jwt from 'jsonwebtoken';
import { registerValidation, loginValidation } from "./auth.validation.js";
import { verifyPassword } from "./auth.helpers.js";
import { AUTH_DB_PATH } from "../config/paths.js";

import "dotenv/config";

export const registerMiddleware = async (req, res, next) => {
    try {
        const { error, value } = registerValidation.validate(req.body || {}, { abortEarly: false, errors: { wrap: { label: '' } } },)

        if (error) {
            const errorObj = {}
            error.details.forEach(element => {
                errorObj[element.path[0]] = element.message[0].toUpperCase() + element.message.slice(1)
            });
            const passwordsDontMatch = value.password !== value.password_confirmation;
            if (passwordsDontMatch) {
                errorObj.password = "Passwords do not match";
                errorObj.password_confirmation = "Passwords do not match";
            }
            return res.status(400).json({ message: "Validation failed", errors: { ...errorObj } });
        };

        const customError = {};
        const authdb = fs.readFileSync(AUTH_DB_PATH, 'utf8');

        const parsedAuthdb = JSON.parse(authdb);

        const existName = parsedAuthdb.some(user => user.username === value.username);
        if (existName) {
            customError.username = "User with this Username already exists";
        }

        const existEmail = parsedAuthdb.some(user => user.email === value.email);
        if (existEmail) {
            customError.email = "User with this Email already exists";
        }

        if (Object.keys(customError).length) {
            return res.status(400).json({ message: "Validation failed", errors: customError });
        };

        req.body = value;
        //delete later
        console.log("validated for registration")
        next();
    } catch (error) {
        return res.status(500).json({ message: "Failed to validate registration data", errors: error });
    }
};

export const loginMiddleware = async (req, res, next) => {
    try {
        const { error, value } = loginValidation.validate(req.body || {}, { abortEarly: false, errors: { wrap: { label: '' } } },)

        if (error) {
            const errorObj = {}
            error.details.forEach(element => {
                errorObj[element.path[0]] = element.message[0].toUpperCase() + element.message.slice(1)
            });
            return res.status(400).json({ message: "Validation failed", errors: { ...errorObj } });
        };

        const authdb = fs.readFileSync(AUTH_DB_PATH, 'utf8');

        const parsedAuthdb = JSON.parse(authdb);

        const foundUser = parsedAuthdb.find(user => user.email === value.email);

        if (!foundUser) {
            return res.status(400).json({ message: "Validation failed", errors: { "email": "User with this Email does not exist" } });
        }

        if (foundUser && !(await verifyPassword(value.password, foundUser.password))) {
            return res.status(400).json({ message: "Validation failed", errors: { "password": "Invalid password" } });
        }

        req.body = foundUser;
        //delete later
        console.log("validated for login")
        next();
    } catch (error) {
        return res.status(500).json({ message: "Failed to validate login data", errors: error });
    }

};

export const checkProfileMiddleware = async (req, res, next) => {
    try {
        const header = req.headers["authorization"];
        if (!header) {
            return res.status(400).json({ message: "Token was not provided" });
        }

        const token = header.split(" ")[1];

        const payload = await jwt.verify(token, process.env.JWT_SECRET);

        if (!payload.id) {
            return res.status(400).json({ message: "Token was not verified" });
        }

        req.userId = payload.id;

        //delete later
        console.log("token validated")
        next();
    } catch (error) {
        return res.status(500).json({ message: "Failed to validate profile data", errors: error });
    }
}


