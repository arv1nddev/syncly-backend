import express from "express";
const messageRouter = express.Router();
import authHTTP from "../../middleware/authHTTP.js";
import checkChatAccess from "../../middleware/checkChatAccess.js";
import {sendMessage,getMessages} from "../../controllers/messageControllers.js";

messageRouter.post('/:chatId',authHTTP,checkChatAccess,sendMessage);
messageRouter.get('/:chatId',authHTTP,checkChatAccess,getMessages);

export default messageRouter;