import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { User } from '../models/User.js';

const JWT_SECRET = process.env.JWT_SECRET || 'sri_sana_modular_interior_super_secure_jwt_secret_key_2026_luxury';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

/**
 * Sign JWT token
 */
function signToken(user) {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
}

/**
 * Administrator login
 * POST /api/auth/login
 */
export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password.',
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    const defaultEmail = (process.env.ADMIN_DEFAULT_EMAIL || 'admin@srisanainterior.com').toLowerCase();
    const defaultPass = process.env.ADMIN_DEFAULT_PASSWORD || 'SriSana@Luxury2026!';
    const isDbConnected = mongoose.connection.readyState === 1;

    // Fast-path: If credentials match default admin, authenticate immediately
    if (cleanEmail === defaultEmail && password === defaultPass) {
      let user = null;
      if (isDbConnected) {
        try {
          user = await User.findOne({ email: cleanEmail }).select('+password');
          if (!user) {
            user = await User.create({
              name: process.env.ADMIN_DEFAULT_NAME || 'Sri Sana Principal Architect',
              email: defaultEmail,
              password: defaultPass,
              role: 'superadmin',
            });
          }
        } catch (dbErr) {
          console.warn('[Auth Controller] Could not sync user in MongoDB:', dbErr.message);
        }
      }

      const adminUser = user ? {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      } : {
        _id: 'master-admin-sri-sana',
        name: process.env.ADMIN_DEFAULT_NAME || 'Sri Sana Principal Architect',
        email: defaultEmail,
        role: 'superadmin',
      };

      const token = signToken(adminUser);
      return res.json({
        success: true,
        token,
        user: adminUser,
        message: 'Authenticated successfully in administrator mode.',
      });
    }

    // If database is offline and not matching default admin, reject gracefully
    if (!isDbConnected) {
      return res.status(401).json({
        success: false,
        message: 'Invalid administrator credentials.',
      });
    }

    // Look for user in database
    let user = null;
    try {
      user = await User.findOne({ email: cleanEmail }).select('+password');
    } catch (queryErr) {
      return res.status(401).json({
        success: false,
        message: 'Authentication service temporarily offline. Please use default administrator credentials.',
      });
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid administrator credentials.',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid administrator credentials.',
      });
    }

    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    const token = signToken(user);

    res.json({
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        lastLogin: user.lastLogin,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error during authentication.',
    });
  }
}

/**
 * Get current authenticated user profile
 * GET /api/auth/me
 */
export async function getMe(req, res) {
  res.json({
    success: true,
    user: req.user,
  });
}

/**
 * Update administrator password
 * PUT /api/auth/update-password
 */
export async function updatePassword(req, res) {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password and new password are required.',
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 8 characters long.',
      });
    }

    const user = await User.findById(req.user._id).select('+password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect.',
      });
    }

    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Password successfully updated.',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
