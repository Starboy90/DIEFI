import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/async-handler";
import { dietService } from "./diet.service";
export const dietController = {
 profile: asyncHandler(async(req:Request,res:Response)=>{const data=await dietService.getProfile(req.auth!.userId);res.json({success:true,data});}),
 saveProfile: asyncHandler(async(req:Request,res:Response)=>{const data=await dietService.upsertProfile(req.auth!.userId,req.body);res.json({success:true,data});}),
 createPlan: asyncHandler(async(req:Request,res:Response)=>{const data=await dietService.createPlan(req.auth!.userId,req.body);res.status(201).json({success:true,data});}),
 getPlan: asyncHandler(async(req:Request,res:Response)=>{const data=await dietService.getPlan(req.auth!.userId,req.params.planId);res.json({success:true,data});})
};
