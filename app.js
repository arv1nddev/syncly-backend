import express from "express";
import cors from "cors";
import errorMiddleware from "./middleware/errorMiddleware.js";
import userRouter from  "./routes/v1/userRoutes.js"
import chatRouter from "./routes/v1/chatRoutes.js"
import messageRouter from "./routes/v1/messageRoutes.js"

const app = express();

app.use(cors());
app.use(express.json());

app.get("/ping",async (req,res)=>{
    res.send("pong");
})

app.use("/api/v1/users",userRouter);
app.use("/api/v1/chats",chatRouter);
app.use("/api/v1/messages",messageRouter);

// app.use(errorMiddleware);

export default app;