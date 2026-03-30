import { NextRequest } from 'next/server';
import { verifyToken } from './jwt';

export async function getUserIdFromRequest(req: NextRequest): Promise<string | null> {
  const token = req.cookies.get('token')?.value;
  if (!token) return null;

  const decoded = await verifyToken(token);
  return decoded ? decoded.userId : null;
}
