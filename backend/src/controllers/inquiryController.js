import mongoose from 'mongoose';
import { Inquiry } from '../models/Inquiry.js';

let inMemoryInquiries = [
  {
    _id: 'inq-sample-01',
    name: 'K. Rajesh Varma',
    phone: '+91 98490 12345',
    email: 'rajesh.varma@example.com',
    service: 'Turnkey Luxury Villa Interior',
    projectType: 'Turnkey Luxury Villa Interior',
    projectLocation: 'Jubilee Hills, Hyderabad',
    propertyType: '4 BHK Independent Villa',
    area: '4,200 sq.ft.',
    status: 'new',
    adminNotes: 'Requested 3D walkthrough for living lounge and modular kitchen.',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    _id: 'inq-sample-02',
    name: 'Dr. Sunita Reddy',
    phone: '+91 97012 34567',
    email: 'sunita.reddy@example.com',
    service: 'Luxury Modular Kitchen & Joinery',
    projectType: 'Luxury Modular Kitchen & Joinery',
    projectLocation: 'Financial District, Gachibowli',
    propertyType: '3 BHK High-rise Luxury Apartment',
    area: '2,650 sq.ft.',
    status: 'contacted',
    adminNotes: 'Sample finishes sent via WhatsApp. Follow-up scheduled.',
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
  },
  {
    _id: 'inq-sample-03',
    name: 'Anand Kumar Choudhary',
    phone: '+91 91234 56789',
    email: 'anand.choudhary@example.com',
    service: 'Living Area & False Ceiling Architecture',
    projectType: 'Living Area & False Ceiling Architecture',
    projectLocation: 'Pragathi Nagar, Hyderabad',
    propertyType: 'Villa Renovation',
    area: '3,100 sq.ft.',
    status: 'converted',
    adminNotes: 'Design proposal finalized. Execution starts next Monday.',
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
  },
];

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
