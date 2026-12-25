import { createHash, randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../../config/prisma";
import { env } from "../../config/env";
import { HttpError } from "../../utils/http-error";

type SafeUser = { id: string; name: string; email: string };
const safeUser = (user: { id: string; name: string; email: string }): SafeUser => ({ id: user.id, name: user.name, email: user.email });
const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");
function createTokens(userId: string) {
  const accessToken = jwt.sign({ sub: userId, type: "access" }, env.JWT_ACCESS_SECRET, { expiresIn: env.ACCESS_TOKEN_TTL_SECONDS });
  const refreshToken = jwt.sign({ sub: userId, jti: randomUUID(), type: "refresh" }, env.JWT_REFRESH_SECRET, { expiresIn: env.REFRESH_TOKEN_TTL_DAYS * 86400 });
  return { accessToken, refreshToken };
}
async function persistRefresh(userId: string, refreshToken: string) {
  await prisma.refreshToken.create({ data: { userId, tokenHash: hashToken(refreshToken), expiresAt: new Date(Date.now() + env.REFRESH_TOKEN_TTL_DAYS * 86400000) } });
}
export const authService = {
  async register(input: { name: string; email: string; password: string }) {
    const existing = await prisma.user.findUnique({ where: { email: input.email } });
    if (existing) throw new HttpError(409, "An account with this email already exists", "EMAIL_EXISTS");
    const passwordHash = await bcrypt.hash(input.password, 12);
    const user = await prisma.user.create({ data: { name: input.name, email: input.email, passwordHash } });
    const tokens = createTokens(user.id); await persistRefresh(user.id, tokens.refreshToken);
    return { user: safeUser(user), ...tokens };
  },
  async login(input: { email: string; password: string }) {
    const user = await prisma.user.findUnique({ where: { email: input.email } });
    if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) throw new HttpError(401, "Email or password is incorrect", "INVALID_CREDENTIALS");
    const tokens = createTokens(user.id); await persistRefresh(user.id, tokens.refreshToken);
    return { user: safeUser(user), ...tokens };
  },
  async refresh(token: string) {
    let userId: string;
    try {
      const payload = jwt.verify(token, env.JWT_REFRESH_SECRET) as jwt.JwtPayload;
      if (payload.type !== "refresh" || typeof payload.sub !== "string") throw new Error("Invalid refresh token");
      userId = payload.sub;
    } catch { throw new HttpError(401, "Refresh token is invalid or expired", "INVALID_REFRESH_TOKEN"); }
    const tokenHash = hashToken(token);
    const saved = await prisma.refreshToken.findFirst({ where: { tokenHash, userId, revokedAt: null, expiresAt: { gt: new Date() } } });
    if (!saved) throw new HttpError(401, "Refresh token has already been used or revoked", "REFRESH_REVOKED");
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new HttpError(401, "Account no longer exists", "ACCOUNT_MISSING");
    const tokens = createTokens(userId);
    await prisma.$transaction([
      prisma.refreshToken.update({ where: { id: saved.id }, data: { revokedAt: new Date() } }),
      prisma.refreshToken.create({ data: { userId, tokenHash: hashToken(tokens.refreshToken), expiresAt: new Date(Date.now() + env.REFRESH_TOKEN_TTL_DAYS * 86400000) } })
    ]);
    return { user: safeUser(user), ...tokens };
  },
  async logout(token?: string) {
    if (!token) return;
    await prisma.refreshToken.updateMany({ where: { tokenHash: hashToken(token), revokedAt: null }, data: { revokedAt: new Date() } });
  },
  async me(userId: string) {
    const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, name: true, email: true } });
    if (!user) throw new HttpError(404, "Account not found", "USER_NOT_FOUND");
    return user;
  }
};
