import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: false,
      trim: true,
      lowercase: true,
      default: '',
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    service: {
      type: String,
      default: 'Home Interior',
    },
    projectType: {
      type: String,
      default: 'Home Interior',
    },
    preferredDate: {
      type: String,
      default: '',
    },
    preferredTime: {
      type: String,
      default: '',
    },
    projectLocation: {
      type: String,
      default: '',
    },
    additionalRequirements: {
      type: String,
      default: '',
    },
    propertyType: {
      type: String,
      default: 'Luxury Apartment',
    },
    area: {
      type: String,
      default: '',
    },
    notes: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: [
        'New',
        'Contacted',
        'In Discussion',
        'Site Visit Scheduled',
        'Design in Progress',
        'Awaiting Approval',
        'Approved',
        'In Execution',
        'Completed',
        'Cancelled',
        'new',
        'contacted',
        'consultation_scheduled',
        'closed',
        'archived',
      ],
      default: 'New',
    },
    adminNotes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

export const Inquiry = mongoose.model('Inquiry', inquirySchema);
