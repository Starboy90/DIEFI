import { Router } from "express";
import { authenticate } from "../../middleware/authenticate";
import { validate } from "../../middleware/validate";
import { dietController } from "./diet.controller";
import { createPlanSchema, planParamsSchema, upsertProfileSchema } from "./diet.validation";
const router=Router();router.use(authenticate);
router.get("/profile",dietController.profile);router.put("/profile",validate(upsertProfileSchema),dietController.saveProfile);
router.post("/plans",validate(createPlanSchema),dietController.createPlan);router.get("/plans/:planId",validate(planParamsSchema),dietController.getPlan);
export default router;
