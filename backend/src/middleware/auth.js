import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { User } from '../models/User.js';

/**
 * Protect routes by verifying JWT in Authorization Bearer header.
 */
export async function authenticate(req, res, next) {
  try {
    let token = null;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer ')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No authentication token provided.',
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'sri_sana_modular_interior_super_secure_jwt_secret_key_2026_luxury'
    );

    // Attach user information
    let user = null;
    if (mongoose.connection.readyState === 1) {
      try {
        user = await User.findById(decoded.id).select('-password');
      } catch (dbErr) {
        // Fallback to token payload
      }
    }

    if (!user) {
      // In offline/mock fallback mode, construct standard admin object
      req.user = {
        _id: decoded.id,
        email: decoded.email,
        role: decoded.role || 'admin',
        name: decoded.name || 'Sri Sana Admin',
      };
      return next();
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired authorization token.',
    });
  }
}

/**
 * Restrict to specific roles (e.g. superadmin, admin)
 */
export function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden. You do not have permission for this resource.',
      });
    }
    next();
  };
}
