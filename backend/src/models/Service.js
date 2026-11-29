import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    serviceId: {
      type: String,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: true,
    },
    titleTelugu: {
      type: String,
      default: '',
    },
    shortDesc: {
      type: String,
      required: true,
    },
    fullDesc: {
      type: String,
      required: true,
    },
    icon: {
      type: String,
      default: '◻',
    },
    image: {
      type: String,
      required: true,
    },
    deliverables: [
      {
        type: String,
      },
    ],
    materials: [
      {
        type: String,
      },
    ],
    timeline: {
      type: String,
      default: '2–4 Weeks Planning',
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Service = mongoose.model('Service', serviceSchema);
