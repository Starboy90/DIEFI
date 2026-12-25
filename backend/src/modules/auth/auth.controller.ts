import type { Request, Response } from "express";
import { authService } from "./auth.service";
import { env } from "../../config/env";
import { asyncHandler } from "../../utils/async-handler";
const cookieOptions = { httpOnly: true, secure: env.cookieSecure, sameSite: "lax" as const, path: "/api/v1/auth", maxAge: env.REFRESH_TOKEN_TTL_DAYS * 86400000 };
const setRefreshCookie = (res: Response, token: string) => res.cookie("diefi_refresh", token, cookieOptions);
export const authController = {
  register: asyncHandler(async (req: Request, res: Response) => { const result = await authService.register(req.body); setRefreshCookie(res, result.refreshToken); res.status(201).json({ success: true, data: { user: result.user, accessToken: result.accessToken } }); }),
  login: asyncHandler(async (req: Request, res: Response) => { const result = await authService.login(req.body); setRefreshCookie(res, result.refreshToken); res.json({ success: true, data: { user: result.user, accessToken: result.accessToken } }); }),
  refresh: asyncHandler(async (req: Request, res: Response) => { const token = req.cookies?.diefi_refresh as string | undefined; if (!token) return res.status(401).json({ success: false, message: "Refresh cookie is missing" }); const result = await authService.refresh(token); setRefreshCookie(res, result.refreshToken); res.json({ success: true, data: { user: result.user, accessToken: result.accessToken } }); }),
  logout: asyncHandler(async (req: Request, res: Response) => { await authService.logout(req.cookies?.diefi_refresh as string | undefined); res.clearCookie("diefi_refresh", { ...cookieOptions, maxAge: undefined }); res.json({ success: true, message: "Signed out successfully" }); }),
  me: asyncHandler(async (req: Request, res: Response) => { const user = await authService.me(req.auth!.userId); res.json({ success: true, data: { user } }); })
};
