// Authentification de l'espace /admin par cookie de session signé (HMAC-SHA256),
// sans table de sessions : le cookie contient sa propre expiration et sa signature,
// vérifiables à la volée avec le secret ADMIN_PASSWORD.

export const SESSION_COOKIE = 'admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12h

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function hmacKey(secret: string) {
  return crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
}

async function sign(payload: string, secret: string): Promise<string> {
  const key = await hmacKey(secret);
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
  return toBase64Url(new Uint8Array(signature));
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function createSessionToken(secret: string): Promise<string> {
  const expiresAt = String(Date.now() + SESSION_TTL_SECONDS * 1000);
  const signature = await sign(expiresAt, secret);
  return `${expiresAt}.${signature}`;
}

export async function verifySessionToken(token: string | undefined, secret: string): Promise<boolean> {
  if (!token || !secret) return false;
  const [expiresAt, signature] = token.split('.');
  if (!expiresAt || !signature) return false;

  const expectedSignature = await sign(expiresAt, secret);
  if (!timingSafeEqual(expectedSignature, signature)) return false;

  const expiryMs = Number(expiresAt);
  return Number.isFinite(expiryMs) && Date.now() < expiryMs;
}

function parseCookie(cookieHeader: string | null, name: string): string | undefined {
  if (!cookieHeader) return undefined;
  const found = cookieHeader
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${name}=`));
  return found ? decodeURIComponent(found.slice(name.length + 1)) : undefined;
}

export async function isAdminRequest(request: Request, adminPassword: string): Promise<boolean> {
  const token = parseCookie(request.headers.get('cookie'), SESSION_COOKIE);
  return verifySessionToken(token, adminPassword);
}

export function verifyPassword(submitted: string, adminPassword: string): boolean {
  if (!adminPassword) return false;
  return timingSafeEqual(submitted, adminPassword);
}

export function buildSessionCookie(token: string): string {
  return `${SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${SESSION_TTL_SECONDS}`;
}

export function buildClearCookie(): string {
  return `${SESSION_COOKIE}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`;
}
