import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "lujain_admin_session";
export const ADMIN_SESSION_TTL_MS = 1000 * 60 * 20; // 20 minutes of inactivity
const SESSION_TTL_MS = ADMIN_SESSION_TTL_MS;

function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "";
}

function signPayload(payload: string, secret: string): string {
  return crypto
    .createHmac("sha256", `${secret}:lujain-admin-v1`)
    .update(payload)
    .digest("hex");
}

export function verifyAdminPassword(candidate: string): boolean {
  const configured = getAdminPassword();
  if (!configured || !candidate) return false;

  const expectedDigest = crypto.createHash("sha256").update(configured).digest();
  const candidateDigest = crypto.createHash("sha256").update(candidate).digest();
  return crypto.timingSafeEqual(expectedDigest, candidateDigest);
}

export function createAdminSessionToken(): string {
  const secret = getAdminPassword();
  if (!secret) {
    throw new Error("ADMIN_PASSWORD is not configured in environment.");
  }
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = String(expiresAt);
  const sig = signPayload(payload, secret);
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  const secret = getAdminPassword();
  if (!secret || !token) return false;

  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;

  const expiresAt = Number(payload);
  if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) {
    return false;
  }

  const expectedSig = signPayload(payload, secret);
  if (sig.length !== expectedSig.length) return false;

  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig));
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}
