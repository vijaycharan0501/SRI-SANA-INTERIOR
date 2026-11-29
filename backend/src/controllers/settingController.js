import { Setting } from '../models/Setting.js';

export async function getSettings(req, res) {
  try {
    let settings = null;
    try {
      settings = await Setting.findOne();
      if (!settings) {
        settings = await Setting.create({});
      }
    } catch (e) {
      // Memory fallback defaults
      settings = {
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
    }
    res.json({ success: true, data: settings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateSettings(req, res) {
  try {
    let settings = await Setting.findOne();
    if (!settings) {
      settings = await Setting.create(req.body);
    } else {
      settings = await Setting.findByIdAndUpdate(settings._id, req.body, {
        new: true,
        runValidators: true,
      });
    }
    res.json({ success: true, data: settings, message: 'Settings saved successfully.' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}
