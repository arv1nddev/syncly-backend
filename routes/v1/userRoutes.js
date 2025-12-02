import express from "express";
const userRouter = express.Router();
import authHTTP from "../../middleware/authHTTP.js";
import {signup,login,searchUsers} from "../../controllers/userControllers.js";

userRouter.post('/signup',signup);
userRouter.post('/login',login)
userRouter.get('/search',authHTTP,searchUsers);

export default userRouter;