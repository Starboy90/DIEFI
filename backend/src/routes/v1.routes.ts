import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import dietRoutes from "../modules/diet/diet.routes";
import chatRoutes from "../modules/chat/chat.routes";
const router=Router();
router.use("/auth",authRoutes);
router.use("/diet",dietRoutes);
router.use("/chat",chatRoutes);
export default router;
