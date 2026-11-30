import mongoose from 'mongoose';
import { Inquiry } from '../models/Inquiry.js';

// In-memory inquiries store (cleared of all trial inquiries; real customer consultations appear here)
let inMemoryInquiries = [];

export async function getInquiries(req, res) {
  try {
    const { status } = req.query;
    const filter = {};
    if (status && status !== 'all') filter.status = status;

    let inquiries = [];
    if (mongoose.connection.readyState === 1) {
      try {
        inquiries = await Inquiry.find(filter).sort({ createdAt: -1 });
      } catch (e) {
        inquiries = inMemoryInquiries;
      }
    } else {
      inquiries = status && status !== 'all'
        ? inMemoryInquiries.filter(i => i.status === status)
        : inMemoryInquiries;
    }
    res.json({ success: true, count: inquiries.length, data: inquiries });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function createInquiry(req, res) {
  try {
    const {
      name,
      phone,
      email,
      projectType,
      service,
      preferredDate,
      preferredTime,
      projectLocation,
      additionalRequirements,
      notes,
      propertyType,
      area,
    } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Full Name is required.',
      });
    }

    if (!phone || !phone.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Phone number is required.',
      });
    }

    let inquiry = null;
    if (mongoose.connection.readyState === 1) {
      try {
        inquiry = await Inquiry.create({
          name: name.trim(),
          phone: phone.trim(),
          email: email ? email.trim() : '',
          service: projectType || service || 'Home Interior',
          projectType: projectType || service || 'Home Interior',
          preferredDate: preferredDate || '',
          preferredTime: preferredTime || '',
          projectLocation: projectLocation || '',
          additionalRequirements: additionalRequirements || notes || '',
          propertyType: propertyType || 'Luxury Apartment',
          area: area || '',
          notes: additionalRequirements || notes || '',
        });
      } catch (dbErr) {
        console.warn('[Inquiry Controller] Mongo write failed, responding with in-memory confirmation:', dbErr.message);
      }
    }

    if (!inquiry) {
      inquiry = {
        _id: 'inq_' + Date.now(),
        name: name.trim(),
        phone: phone.trim(),
        email: email ? email.trim() : '',
        projectType: projectType || service || 'Home Interior',
        service: projectType || service || 'Home Interior',
        preferredDate: preferredDate || '',
        preferredTime: preferredTime || '',
        projectLocation: projectLocation || '',
        propertyType: propertyType || 'Luxury Apartment',
        area: area || '',
        status: 'new',
        notes: additionalRequirements || notes || '',
        createdAt: new Date().toISOString(),
      };
      inMemoryInquiries.unshift(inquiry);
    }

    res.status(201).json({
      success: true,
      data: inquiry,
      message: 'Consultation request received successfully. Our team will contact you shortly.',
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function updateInquiryStatus(req, res) {
  try {
    const { status, adminNotes } = req.body;
    let inquiry = null;

    if (mongoose.connection.readyState === 1) {
      try {
        inquiry = await Inquiry.findByIdAndUpdate(
          req.params.id,
          { ...(status && { status }), ...(adminNotes !== undefined && { adminNotes }) },
          { new: true }
        );
      } catch (e) {}
    }

    if (!inquiry) {
      const idx = inMemoryInquiries.findIndex(i => i._id === req.params.id);
      if (idx !== -1) {
        if (status) inMemoryInquiries[idx].status = status;
        if (adminNotes !== undefined) inMemoryInquiries[idx].adminNotes = adminNotes;
        inquiry = inMemoryInquiries[idx];
      } else {
        inquiry = { _id: req.params.id, status, adminNotes };
      }
    }

    res.json({ success: true, data: inquiry, message: 'Inquiry updated successfully.' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function deleteInquiry(req, res) {
  try {
    if (mongoose.connection.readyState === 1) {
      try {
        await Inquiry.findByIdAndDelete(req.params.id);
      } catch (e) {}
    }
    inMemoryInquiries = inMemoryInquiries.filter(i => i._id !== req.params.id);
    res.json({ success: true, message: 'Inquiry deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
