import mongoose from 'mongoose';
import { Setting } from '../models/Setting.js';

const defaultSettings = {
  brandName: 'SRI SANA MODULAR INTERIOR',
  tagline: 'Modern Luxury Interior Design',
  location: 'Pragathi Nagar, Nizampet, Hyderabad, Telangana – 500090',
  phone: '+91 98765 43210',
  email: 'consult@srisanainterior.com',
  workingHours: 'Mon – Sat: 9:30 AM – 7:30 PM (Sunday by Appointment)',
  whatsappNumber: '919876543210',
  instagramUrl: 'https://instagram.com/srisanainterior',
  linkedinUrl: 'https://linkedin.com/company/srisanainterior',
  metaTitle: 'Sri Sana Modular Interior | Luxury Interior Architecture Hyderabad',
};

export async function getSettings(req, res) {
  try {
    let settings = null;
    if (mongoose.connection.readyState === 1) {
      try {
        settings = await Setting.findOne();
        if (!settings) {
          settings = await Setting.create(defaultSettings);
        }
      } catch (e) {
        settings = defaultSettings;
      }
    } else {
      settings = defaultSettings;
    }
    res.json({ success: true, data: settings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateSettings(req, res) {
  try {
    let settings = null;
    if (mongoose.connection.readyState === 1) {
      settings = await Setting.findOne();
      if (!settings) {
        settings = await Setting.create(req.body);
      } else {
        settings = await Setting.findByIdAndUpdate(settings._id, req.body, {
          new: true,
          runValidators: true,
        });
      }
    } else {
      settings = { ...defaultSettings, ...req.body };
    }
    res.json({ success: true, data: settings, message: 'Settings saved successfully.' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}
