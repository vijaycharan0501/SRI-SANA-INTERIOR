import { Project } from '../models/Project.js';

export async function getProjects(req, res) {
  try {
    const { category, status } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    if (status) filter.status = status;

    let projects = [];
    try {
      projects = await Project.find(filter).sort({ createdAt: -1 });
    } catch (e) {
      projects = [];
    }
    res.json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getProjectBySlug(req, res) {
  try {
    const project = await Project.findOne({ slug: req.params.slug });
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function createProject(req, res) {
  try {
    const { title, slug, category, location, area, year, description, descriptionTe, coverImage, galleryImages, materialsUsed, isFeatured, status } = req.body;
    
    const project = await Project.create({
      title,
      slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      category,
      location,
      area,
      year,
      description,
      descriptionTe,
      coverImage,
      galleryImages: Array.isArray(galleryImages) ? galleryImages : [],
      materialsUsed: Array.isArray(materialsUsed) ? materialsUsed : (materialsUsed ? materialsUsed.split(',').map(s => s.trim()) : []),
      isFeatured: !!isFeatured,
      status: status || 'published',
    });

    res.status(201).json({ success: true, data: project, message: 'Project created successfully.' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function updateProject(req, res) {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.json({ success: true, data: project, message: 'Project updated successfully.' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function deleteProject(req, res) {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.json({ success: true, message: 'Project removed successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
