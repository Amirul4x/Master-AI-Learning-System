import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

const JWT_SECRET = process.env.JWT_SECRET || 'default_secret_change_this';
const JWT_EXPIRE = process.env.JWT_EXPIRE || '7d';

export interface JWTPayload {
  userId: string;
  email: string;
}

/**
 * Generate JWT token
 */
export const generateToken = (payload: JWTPayload): string => {
  const options: jwt.SignOptions = {
    expiresIn: JWT_EXPIRE as string | number
  };
  return jwt.sign(payload, JWT_SECRET, options);
};

/**
 * Verify JWT token
 */
export const verifyToken = (token: string): JWTPayload | null => {
  try {
    return jwt.verify(token, JWT_SECRET as string) as JWTPayload;
  } catch (error) {
    return null;
  }
};

/**
 * Middleware to authenticate requests
 */
export const authenticateToken = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    // Get token from Authorization header or cookies
    let token = req.headers.authorization?.split(' ')[1];
    
    if (!token && req.cookies) {
      token = req.cookies.token;
    }

    if (!token) {
      res.status(401).json({ error: 'Access token required' });
      return;
    }

    const decoded = verifyToken(token);
    
    if (!decoded) {
      res.status(403).json({ error: 'Invalid or expired token' });
      return;
    }

    // Attach user info to request
    (req as any).user = decoded;
    next();
  } catch (error) {
    res.status(500).json({ error: 'Authentication error' });
  }
};

/**
 * Middleware to check if user is admin (placeholder for future implementation)
 */
export const isAdmin = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // TODO: Implement admin role check
  // For now, just check if user is authenticated
  const user = (req as any).user;
  
  if (!user) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  
  // Add admin check logic here when roles are implemented
  next();
};
