// MusicDNA — Auth Utilities (JWT, Cookies, Session)
import jwt from 'jsonwebtoken';
import { serialize, parse } from 'cookie';
import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import prisma from './db';

const SESSION_COOKIE = 'musicdna_session';
const CSRF_COOKIE = 'musicdna_csrf';

interface TokenPayload {
  userId: string;
  sessionId: string;
  iat?: number;
  exp?: number;
}

// ─── Encryption helpers ──────────────────────────────────
function encrypt(text: string, secret: string): string {
  const iv = crypto.randomBytes(16);
  const key = crypto.scryptSync(secret, 'musicdna-salt', 32);
  const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return iv.toString('hex') + ':' + encrypted;
}

function decrypt(encryptedText: string, secret: string): string {
  const [ivHex, encrypted] = encryptedText.split(':');
  const iv = Buffer.from(ivHex, 'hex');
  const key = crypto.scryptSync(secret, 'musicdna-salt', 32);
  const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

// ─── JWT Token Management ────────────────────────────────
export function createToken(payload: Omit<TokenPayload, 'iat' | 'exp'>): string {
  const secret = process.env.JWT_SECRET!;
  const maxAge = parseInt(process.env.SESSION_MAX_AGE || '604800');
  return jwt.sign(payload, secret, { expiresIn: maxAge });
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, process.env.JWT_SECRET!) as TokenPayload;
  } catch {
    return null;
  }
}

// ─── Cookie Management ───────────────────────────────────
export function setSessionCookie(response: NextResponse, token: string): NextResponse {
  const maxAge = parseInt(process.env.SESSION_MAX_AGE || '604800');
  const isProd = process.env.NODE_ENV === 'production';

  response.headers.append(
    'Set-Cookie',
    serialize(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'lax',
      maxAge,
      path: '/',
    })
  );
  return response;
}

export function clearSessionCookie(response: NextResponse): NextResponse {
  response.headers.append(
    'Set-Cookie',
    serialize(SESSION_COOKIE, '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 0,
      path: '/',
    })
  );
  return response;
}

export function getSessionFromRequest(request: NextRequest): TokenPayload | null {
  const cookieHeader = request.headers.get('cookie');
  if (!cookieHeader) return null;

  const cookies = parse(cookieHeader);
  const token = cookies[SESSION_COOKIE];
  if (!token) return null;

  return verifyToken(token);
}

// ─── CSRF Protection ─────────────────────────────────────
export function generateCsrfToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

export function setCsrfCookie(response: NextResponse, token: string): NextResponse {
  response.headers.append(
    'Set-Cookie',
    serialize(CSRF_COOKIE, token, {
      httpOnly: false, // Must be readable by JS
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 3600,
      path: '/',
    })
  );
  return response;
}

// ─── Session Database Operations ─────────────────────────
export async function createSession(userId: string, request: NextRequest) {
  const session = await prisma.session.create({
    data: {
      userId,
      accessToken: encrypt(crypto.randomBytes(32).toString('hex'), process.env.APP_SECRET!),
      refreshToken: encrypt(crypto.randomBytes(32).toString('hex'), process.env.APP_SECRET!),
      expiresAt: new Date(Date.now() + parseInt(process.env.SESSION_MAX_AGE || '604800') * 1000),
      userAgent: request.headers.get('user-agent') || undefined,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || undefined,
    },
  });

  const token = createToken({ userId, sessionId: session.id });
  return { session, token };
}

export async function validateSession(request: NextRequest) {
  const payload = getSessionFromRequest(request);
  if (!payload) return null;

  const session = await prisma.session.findUnique({
    where: { id: payload.sessionId },
    include: { user: true },
  });

  if (!session || session.expiresAt < new Date()) {
    if (session) await prisma.session.delete({ where: { id: session.id } });
    return null;
  }

  return { session, user: session.user };
}

export async function destroySession(sessionId: string) {
  await prisma.session.delete({ where: { id: sessionId } }).catch(() => {});
}

// ─── Auth Guard Middleware ────────────────────────────────
export async function requireAuth(request: NextRequest) {
  const result = await validateSession(request);
  if (!result) {
    return { error: 'Unauthorized', status: 401 };
  }
  return { user: result.user, session: result.session };
}
