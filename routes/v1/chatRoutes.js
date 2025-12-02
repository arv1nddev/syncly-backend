import express from "express";
const chatRouter = express.Router();
import authHTTP from "../../middleware/authHTTP.js";
import {accessChat,fetchChats,createGroupChat,addToGroup,removeFromGroup} from "../../controllers/chatControllers.js";

chatRouter.post("/personal",authHTTP,accessChat);
chatRouter.get("/",authHTTP,fetchChats);
chatRouter.post("/group",authHTTP,createGroupChat);
chatRouter.put("/group/add",authHTTP,removeFromGroup);
chatRouter.put("/group/remove",authHTTP,addToGroup);

export default chatRouter;