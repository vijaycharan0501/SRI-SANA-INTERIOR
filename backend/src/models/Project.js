import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Residential',
        'Commercial',
        'Stone Design',
        'Stucco & Finishes',
        'Brick Design',
        'Window Design',
        'Lighting Design',
      ],
      default: 'Residential',
    },
    location: {
      type: String,
      default: 'Hyderabad, Telangana',
    },
    area: {
      type: String,
      default: '3,800 sq ft',
    },
    year: {
      type: String,
      default: '2024',
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    descriptionTe: {
      type: String,
      default: '',
    },
    coverImage: {
      type: String,
      required: [true, 'Cover image is required'],
    },
    galleryImages: [
      {
        type: String,
      },
    ],
    materialsUsed: [
      {
        type: String,
      },
    ],
    isFeatured: {
      type: Boolean,
      default: false,
    },
    designToReality: {
      enabled: {
        type: Boolean,
        default: false,
      },
      originalSiteImages: [
        {
          type: String,
        },
      ],
      threeDDesignImages: [
        {
          type: String,
        },
      ],
      completedInteriorImages: [
        {
          type: String,
        },
      ],
      comparisonNotes: {
        type: String,
        default: '',
      },
    },
    status: {
      type: String,
      enum: ['published', 'draft', 'archived'],
      default: 'published',
    },
  },
  {
    timestamps: true,
  }
);

export const Project = mongoose.model('Project', projectSchema);
