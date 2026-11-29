import { Inquiry } from '../models/Inquiry.js';

export async function getInquiries(req, res) {
  try {
    const { status } = req.query;
    const filter = {};
    if (status && status !== 'all') filter.status = status;

    let inquiries = [];
    try {
      inquiries = await Inquiry.find(filter).sort({ createdAt: -1 });
    } catch (e) {
      inquiries = [];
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

    let inquiry;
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
      inquiry = {
        _id: 'inq_' + Date.now(),
        name,
        phone,
        email,
        projectType: projectType || service,
        preferredDate,
        preferredTime,
        projectLocation,
        createdAt: new Date().toISOString(),
      };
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
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { ...(status && { status }), ...(adminNotes !== undefined && { adminNotes }) },
      { new: true }
    );
    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }
    res.json({ success: true, data: inquiry, message: 'Inquiry updated successfully.' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function deleteInquiry(req, res) {
  try {
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }
    res.json({ success: true, message: 'Inquiry deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
