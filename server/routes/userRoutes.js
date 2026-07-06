import express from "express";

import {
  registerUser,
  loginUser,
  getUserData,
  getCars
} from "../controllers/userController.js";

import auth from "../middleware/auth.js";
import { useReducer } from "react";

const userRouter = express.Router();

userRouter.post("/register", registerUser);

userRouter.post("/login", loginUser);

userRouter.get("/data", auth, getUserData);

userRouter.get('/cars', getCars)

export default userRouter;