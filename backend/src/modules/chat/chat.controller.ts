import type { Request,Response } from "express";
import { asyncHandler } from "../../utils/async-handler";
import { chatService } from "./chat.service";
export const chatController={
 create:asyncHandler(async(req:Request,res:Response)=>{const data=await chatService.createSession(req.auth!.userId,req.body.title);res.status(201).json({success:true,data});}),
 messages:asyncHandler(async(req:Request,res:Response)=>{const data=await chatService.getMessages(req.auth!.userId,req.params.sessionId);res.json({success:true,data});}),
 send:asyncHandler(async(req:Request,res:Response)=>{const data=await chatService.sendMessage(req.auth!.userId,req.params.sessionId,req.body.content);res.status(201).json({success:true,data});})
};
