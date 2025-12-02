import Chat from "../models/chatModel.js"

export const accessChat = async (req,res)=>{
    try{
        const {userId} = req.body;
        const currentUserId = req.user._id;
        if(currentUserId.equals(userId)){
            return res.json({"message" : "cant message self"});
        }
        if(!userId){
            return res.json({"message" : "need userId to chat"});
        }
        let chat =await Chat.findOne({
            isGroup : false,
            participants : { $all : [currentUserId,userId]}
        })
        .populate("participants","-password")
        .populate("latestMessage");
        
        if(chat){
            return res.json(chat);
        }
        const newChat = await Chat.create({
            isGroup : false,
            participants : [
                currentUserId,
                userId
            ],
        })
        const fullchat = await Chat.findById(newChat._id).populate("participants","-password");
        res.json(fullchat);
    }catch(e){
        res.status(500).json({"message" : "unable to access or create chatr"});
    }
}

export const fetchChats = async (req,res) => {
    try {
        const currentUserId = req.user._id;
        const chats = await Chat.find({
            participants : currentUserId
        }).populate("participants","-password")
          .populate("groupAdmins","-password")
          .populate("latestMessage")
          .sort({updatedAt : -1});
        res.json(chats);
    }catch(e){
        console.log(e);
        res.status(500).json({"message" : "unable to fetch chats"});
    }
}

export const createGroupChat = async (req,res) =>{
    try{
        const {name,users,groupAdmins} = req.body;
    
        if(!users || !name || users.length<2){
            res.json({"message" : "need name and atleast 2 members"});
        }
    
        const groupChat = await Chat.create({
            isGroup : true,
            chatName : name,
            participants : [...users,req.user._id],
            groupAdmins : [...groupAdmins || [],req.user._id],
        });
        res.send(groupChat);
    }catch(e){
        console.log(e);
        res.status(500).json({"message" : "unable to create group"});
    }
}

export const addToGroup = async (req,res) =>{
    try{
        const {userIds} = req.body;
        const {chatId} = req.params;
        const currentUserId = req.user._id;

        const chat = await Chat.findById(chatId);
        if(!chat){
            res.json({"message" : "chat not fould"});
        }

        const isAdmin = chat.groupAdmins.some(
            id => id.toString() === currentUserId.toString()
        );

        if(!isAdmin){
            res.status(403).json({"message" : "only admin can add other members"});
        }
        const updatedChat = await Chat.findByIdAndUpdate(chatId,
            {
                $addToSet : { participants : {$each : userIds} },
                $set : {updatedAt : Date.now},
            },
            {new : true}
        ).populate("participants","-password");
        
        res.json(updatedChat);
    }catch(e){
        console.log(e);
        res.status(500).json({"message" : "unable to add user"});
    }
}

export const removeFromGroup = async (req,res) =>{
    try{
        const {userIds} = req.body;
        const {chatId} = req.params;
        const currentUserId = req.user._id;

        const chat = await Chat.findById(chatId);
        if(!chat){
            res.json({"message" : "chat not found"});
        }

        const isAdmin = chat.groupAdmins.some(
            id => id.toString() === currentUserId.toString()
        )

        //self removing allowed
        const selfRemove = userIds.includes(currentUserId.toString());

        if(!isAdmin || !selfRemove){
            res.status(403).json({"message" : "only admins can remove other members"});
        }

        const updatedChat = await Chat.findByIdAndUpdate(chatId,
            {
                $pull : { participants : { $in : userIds }},
                $set : { updatedAt : Date.now()}
           },
           {new : true}
        ).populate("participants","-password");

        res.json(updatedChat);
    }catch(e){
        console.log(e);
        res.status(500).json({"message" : "unable to add user"});
    }
}