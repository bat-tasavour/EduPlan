import * as jose from 'jose';

const JWT_SECRET = process.env.JWT_SECRET;

export interface JWTPayload {
  userId: string;
  email: string;
}

function getSecret() {
  if (!JWT_SECRET) {
    console.error('JWT_SECRET is not defined in environment variables');
    return null;
  }
  return new TextEncoder().encode(JWT_SECRET);
}

export async function signToken(payload: JWTPayload): Promise<string> {
  const secret = getSecret();
  if (!secret) throw new Error('JWT_SECRET is missing');

  return await new jose.SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret);
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    if (!token) return null;
    const secret = getSecret();
    if (!secret) return null;

    const { payload } = await jose.jwtVerify(token, secret);
    return payload as unknown as JWTPayload;
  } catch (error) {
    return null;
  }
}
