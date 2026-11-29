import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema(
  {
    brandName: {
      type: String,
      default: 'SRI SANA MODULAR INTERIOR',
    },
    tagline: {
      type: String,
      default: 'Modern Luxury Interior Design',
    },
    location: {
      type: String,
      default: 'Pragathi Nagar, Nizampet, Hyderabad, Telangana – 500090',
    },
    phone: {
      type: String,
      default: '+91 98765 43210',
    },
    email: {
      type: String,
      default: 'consult@srisanainterior.com',
    },
    workingHours: {
      type: String,
      default: 'Mon – Sat: 9:30 AM – 7:30 PM (Sunday by Appointment)',
    },
    whatsappNumber: {
      type: String,
      default: '919876543210',
    },
    instagramUrl: {
      type: String,
      default: 'https://instagram.com/srisanainterior',
    },
    linkedinUrl: {
      type: String,
      default: 'https://linkedin.com/company/srisanainterior',
    },
    metaTitle: {
      type: String,
      default: 'Sri Sana Modular Interior | Luxury Interior Architecture Hyderabad',
    },
    metaDescription: {
      type: String,
      default: 'Modern luxury interior design in Pragathi Nagar, Nizampet, Hyderabad. Architectural planning, bespoke stone, stucco, modular kitchens, and turnkey villas.',
    },
    bannerNotice: {
      type: String,
      default: '',
    },
    isMaintenanceMode: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const Setting = mongoose.model('Setting', settingSchema);
