import { SignJWT, jwtVerify } from "jose";

import { env } from "@/lib/env";
import type { SessionUser } from "@/lib/types";

export const SESSION_COOKIE_NAME = "nf_session";

const SESSION_DURATION = "7d";
const secret = new TextEncoder().encode(env.SESSION_SECRET);

export async function createSessionToken(user: SessionUser): Promise<string> {
  return new SignJWT({ user })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(SESSION_DURATION)
    .sign(secret);
}

export async function verifySessionToken(token: string): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    if (typeof payload !== "object" || !payload?.user) {
      return null;
    }

    const user = payload.user as SessionUser;
    if (!user.id || !user.email || !user.fullName) {
      return null;
    }

    return user;
  } catch {
    return null;
  }
}
