import fs from 'fs';
import jwt from 'jsonwebtoken';

import { AUTH_DB_PATH } from "../config/paths.js";
import { hashPassword } from './auth.helpers.js';

import "dotenv/config";

export const registerService = async (req, res) => {
    console.log("registerService called")
    try {
        const { username, password, email } = req.body;

        const authdb = fs.readFileSync(AUTH_DB_PATH, 'utf8');
        const parsedAuthdb = JSON.parse(authdb);

        let userId = parsedAuthdb.length + 1;

        while (parsedAuthdb.findIndex(user => user.id === userId) !== -1) {
            userId = parsedAuthdb.length + Math.floor(Math.random() * 1000);
        }

        const passwordHash = await hashPassword(password);

        const newUser = {
            id: userId,
            username,
            password: passwordHash,
            email
        };

        parsedAuthdb.push(newUser);

        const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET, { expiresIn: '24h' });
        fs.writeFileSync(AUTH_DB_PATH, JSON.stringify(parsedAuthdb, null, 2));

        res.status(201).json({ success: true, message: "User registered successfully", token, username: newUser.username, email: newUser.email });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Failed to register user" });
    }
};

export const loginService = async (req, res) => {
    try {
        const { id, username } = req.body;

        const token = jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '24h' });

        res.status(200).json({ success: true, message: "User logged in successfully", token, username: newUser.username, email: newUser.email });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Failed to log in user" });
    }
};

export const profileService = async (req, res) => {
    try {
        const id = req.userId;

        const authdb = fs.readFileSync(AUTH_DB_PATH, 'utf8');
        const parsedAuthdb = JSON.parse(authdb);

        const foundUser = parsedAuthdb.find(user => user.id === id);

        if (!foundUser) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({ success: true, message: "Profile data fetched successfully", username: foundUser.username, email: foundUser.email });

    } catch (error) {
        return res.status(500).json({ success: false, message: "Failed to fetch profile data" });
    }
}

