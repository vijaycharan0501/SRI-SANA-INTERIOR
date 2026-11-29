import { Service } from '../models/Service.js';

export async function getServices(req, res) {
  try {
    let services = [];
    try {
      services = await Service.find().sort({ order: 1 });
    } catch (e) {
      services = [];
    }
    res.json({ success: true, count: services.length, data: services });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getServiceById(req, res) {
  try {
    const service = await Service.findOne({ serviceId: req.params.id });
    if (!service) return res.status(404).json({ success: false, message: 'Service not found' });
    res.json({ success: true, data: service });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateService(req, res) {
  try {
    const service = await Service.findOneAndUpdate(
      { serviceId: req.params.id },
      req.body,
      { new: true, runValidators: true, upsert: true }
    );
    res.json({ success: true, data: service, message: 'Service updated successfully.' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}
