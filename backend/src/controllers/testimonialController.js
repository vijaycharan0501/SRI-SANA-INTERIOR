import { Testimonial } from '../models/Testimonial.js';

export async function getTestimonials(req, res) {
  try {
    let testimonials = [];
    try {
      testimonials = await Testimonial.find().sort({ order: 1, createdAt: -1 });
    } catch (e) {
      testimonials = [];
    }
    res.json({ success: true, count: testimonials.length, data: testimonials });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function createTestimonial(req, res) {
  try {
    const testimonial = await Testimonial.create(req.body);
    res.status(201).json({ success: true, data: testimonial, message: 'Testimonial created successfully.' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function updateTestimonial(req, res) {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!testimonial) {
      return res.status(404).json({ success: false, message: 'Testimonial not found' });
    }
    res.json({ success: true, data: testimonial, message: 'Testimonial updated.' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function deleteTestimonial(req, res) {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ success: false, message: 'Testimonial not found' });
    }
    res.json({ success: true, message: 'Testimonial removed successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
