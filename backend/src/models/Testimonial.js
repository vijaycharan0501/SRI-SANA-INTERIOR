import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    author: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      default: 'Hyderabad',
    },
    projectType: {
      type: String,
      required: true,
    },
    quote: {
      type: String,
      required: true,
    },
    quoteTe: {
      type: String,
      default: '',
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 5,
    },
    highlight: {
      type: String,
      default: 'Exemplary Craftsmanship',
    },
    isApproved: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const Testimonial = mongoose.model('Testimonial', testimonialSchema);
