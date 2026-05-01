import express from "express";
import { registerUser } from "../controller/authController.js";
    const authrouter = express.Router();

authrouter.post("/register", registerUser);

export default authrouter;