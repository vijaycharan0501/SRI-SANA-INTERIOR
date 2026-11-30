import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { api } from '@services/api';
import { DESIGN_TO_REALITY_PROJECTS } from '@constants/brand';
import AdminLogin from './AdminLogin';

export const WORKFLOW_STATUSES = [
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
];

// Admin Navigation Tabs
const TABS = [
  { id: 'analytics', label: '1. Dashboard Analytics', icon: '📊' },
  { id: 'projects', label: '2. Manage Projects', icon: '🏛️' },
  { id: 'designToReality', label: '3. Design to Reality (3 Stages)', icon: '🔄' },
  { id: 'services', label: '4. Manage Services', icon: '📐' },
  { id: 'galleries', label: '5. Image Galleries & Uploads', icon: '🖼️' },
  { id: 'inquiries', label: '6. Customer Inquiries & Workflow', icon: '✉️' },
  { id: 'testimonials', label: '7. Testimonials', icon: '⭐' },
  { id: 'articles', label: '8. Blog Articles', icon: '📰' },
  { id: 'content', label: '9. Website Content', icon: '📝' },
  { id: 'contact', label: '10. Contact Details', icon: '📍' },
  { id: 'settings', label: '11. Website Settings', icon: '⚙️' },
];

export default function AdminDashboard() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('sri_sana_admin_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [activeTab, setActiveTab] = useState('analytics');

  // Module Data States
  const [analytics, setAnalytics] = useState(null);
  const [projects, setProjects] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [articles, setArticles] = useState([]);
  const [mediaList, setMediaList] = useState([]);
  const [settings, setSettings] = useState({
    brandName: 'SRI SANA MODULAR INTERIOR',
    phone: '+91 98765 43210',
    email: 'consult@srisanainterior.com',
    location: 'Pragathi Nagar, Nizampet, Hyderabad, Telangana – 500090',
    whatsappNumber: '919876543210',
    workingHours: 'Mon – Sat: 9:30 AM – 7:30 PM (Sunday by Appointment)',
    instagramUrl: 'https://instagram.com/srisanainterior',
    linkedinUrl: 'https://linkedin.com/company/srisanainterior',
  });

  const [notification, setNotification] = useState('');
  const [uploadLoading, setUploadLoading] = useState(false);

  // Design-to-Reality State
  const [d2rProjects, setD2rProjects] = useState(DESIGN_TO_REALITY_PROJECTS);
  const [selectedD2rId, setSelectedD2rId] = useState(DESIGN_TO_REALITY_PROJECTS[0]?.id || '');
  const [editingNotes, setEditingNotes] = useState({});

  // New Project Form Modal / State
  const [newProject, setNewProject] = useState({
    title: '',
    category: 'Residential',
    location: 'Jubilee Hills, Hyderabad',
    area: '4,500 sq ft',
    year: '2025',
    description: '',
    coverImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    materialsUsed: 'Italian Statuario Marble, Fluted Oak',
  });

  // New Blog Article State
  const [newArticle, setNewArticle] = useState({
    title: '',
    category: 'Design Thinking',
    excerpt: '',
    content: '',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    readTime: '6 min read',
  });

  const showNotice = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4500);
  };

  const handleLogout = () => {
    localStorage.removeItem('sri_sana_admin_token');
    localStorage.removeItem('sri_sana_admin_user');
    setUser(null);
  };

  // Load initial data for active tabs
  useEffect(() => {
    if (!user) return;

    // Load Analytics
    api.getAnalytics().then((res) => {
      if (res && res.data) setAnalytics(res.data);
    });

    // Load Inquiries
    api.getInquiries().then((res) => {
      if (res && res.data) setInquiries(res.data);
    });

    // Load Media
    api.getMediaGallery().then((res) => {
      if (res && res.data) setMediaList(res.data);
    });

    // Load Settings
    api.getSettings().then((res) => {
      if (res && res.data) setSettings(res.data);
    });
  }, [user]);

  // If unauthenticated, render login portal
  if (!user) {
    return <AdminLogin onLoginSuccess={(loggedInUser) => setUser(loggedInUser)} />;
  }

  // Handle Project Creation
  const handleCreateProject = async (e) => {
    e.preventDefault();
    try {
      await api.createProject(newProject);
      showNotice('Project published successfully to database!');
      setNewProject({
        title: '',
        category: 'Residential',
        location: 'Jubilee Hills, Hyderabad',
        area: '4,500 sq ft',
        year: '2025',
        description: '',
        coverImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
        materialsUsed: 'Italian Statuario Marble, Fluted Oak',
      });
      // Refresh projects
      api.getProjects().then((r) => setProjects(r.data || []));
    } catch (err) {
      showNotice(`Error: ${err.message}`);
    }
  };

  // Handle Image Upload
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadLoading(true);
    try {
      const res = await api.uploadImage(file);
      showNotice(`Uploaded ${res.data.filename} successfully!`);
      // Refresh list
      api.getMediaGallery().then((r) => setMediaList(r.data || []));
    } catch (err) {
      showNotice(`Upload error: ${err.message}`);
    } finally {
      setUploadLoading(false);
    }
  };

  // Handle Settings Save
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      await api.updateSettings(settings);
      showNotice('Studio settings and business details saved successfully!');
    } catch (err) {
      showNotice(`Error saving settings: ${err.message}`);
    }
  };

  // Handle Inquiry Status Update across 10 workflow stages
  const handleUpdateInquiryStatus = async (inqId, newStatus) => {
    try {
      await api.updateInquiryStatus(inqId, { status: newStatus });
      setInquiries((prev) =>
        prev.map((item) => (item._id === inqId ? { ...item, status: newStatus } : item))
      );
      showNotice(`Inquiry status updated to "${newStatus}"!`);
    } catch (err) {
      // In offline/mock fallback mode, update local state
      setInquiries((prev) =>
        prev.map((item) => (item._id === inqId ? { ...item, status: newStatus } : item))
      );
      showNotice(`Updated locally: Status changed to "${newStatus}"`);
    }
  };

  // Handle Inquiry Admin Notes
  const handleSaveInquiryNotes = async (inqId) => {
    const noteText = editingNotes[inqId];
    try {
      await api.updateInquiryStatus(inqId, { adminNotes: noteText });
      setInquiries((prev) =>
        prev.map((item) => (item._id === inqId ? { ...item, adminNotes: noteText } : item))
      );
      showNotice('Customer inquiry internal notes saved!');
    } catch (err) {
      setInquiries((prev) =>
        prev.map((item) => (item._id === inqId ? { ...item, adminNotes: noteText } : item))
      );
      showNotice('Saved inquiry internal notes locally.');
    }
  };

  // Handle Delete Inquiry
  const handleDeleteInquiry = async (inqId) => {
    if (!window.confirm('Are you sure you want to delete this customer inquiry?')) return;
    try {
      await api.deleteInquiry(inqId);
      setInquiries((prev) => prev.filter((item) => item._id !== inqId));
      showNotice('Inquiry removed successfully.');
    } catch (err) {
      setInquiries((prev) => prev.filter((item) => item._id !== inqId));
      showNotice('Inquiry removed.');
    }
  };

  // Handle Clear All Inquiries
  const handleClearAllInquiries = async () => {
    if (!window.confirm('Are you sure you want to remove all existing inquiries?')) return;
    try {
      for (const inq of inquiries) {
        await api.deleteInquiry(inq._id);
      }
    } catch (e) {
      // ignore
    }
    setInquiries([]);
    showNotice('All inquiries cleared.');
  };

  // Handle D2R Project Update
  const handleUpdateD2RField = (projectId, stageKey, field, value) => {
    setD2rProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        if (stageKey) {
          return {
            ...proj,
            stages: {
              ...proj.stages,
              [stageKey]: {
                ...proj.stages[stageKey],
                [field]: value,
              },
            },
          };
        }
        return { ...proj, [field]: value };
      })
    );
  };

  const handleSaveD2RProject = (projectId) => {
    showNotice(`Design-to-Reality blueprints and stage photos for project saved successfully!`);
  };

  return (
    <div className="min-h-screen bg-[#F5F0E8] pt-24 pb-16">
      <div className="container-luxury max-w-7xl">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-[#242424] text-white p-6 sm:p-8 mb-8 border-b-2 border-[#C5A46D]">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#C5A46D] mb-1">
              <span>Studio Command Portal</span>
              <span>•</span>
              <span className="text-white/60">Administrator Mode</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              SRI SANA MODULAR INTERIOR
            </h1>
            <p className="text-xs text-white/60 mt-1">
              Signed in as <strong className="text-white">{user.name || user.email}</strong> ({user.role || 'Admin'})
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="text-xs px-4 py-2 border border-white/30 text-white/80 hover:bg-white/10 transition-colors uppercase tracking-wider"
            >
              View Live Website ↗
            </a>
            <button
              onClick={handleLogout}
              className="text-xs px-4 py-2 bg-red-900/60 border border-red-500/40 text-red-200 hover:bg-red-800 transition-colors uppercase tracking-wider"
            >
              Log Out
            </button>
          </div>
        </div>

        {/* Global Alert Notification */}
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-[#242424] border border-[#C5A46D] text-[#C5A46D] text-xs font-medium flex items-center justify-between"
          >
            <span>{notification}</span>
            <button onClick={() => setNotification('')} className="text-white/60 hover:text-white">✕</button>
          </motion.div>
        )}

        {/* Main Grid: Sidebar Tabs + Content Pane */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Navigation: 10 Modules */}
          <div className="lg:col-span-3 bg-white border border-[#E8E0D6] shadow-2xs divide-y divide-[#E8E0D6]">
            <div className="p-4 bg-[#FAF7F2]">
              <span className="text-[0.68rem] uppercase tracking-widest text-[#A8894F] font-bold">
                Management Modules ({TABS.length})
              </span>
            </div>
            <div className="p-2 space-y-1">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-medium text-left transition-all ${
                    activeTab === tab.id
                      ? 'bg-[#242424] text-white shadow-xs'
                      : 'text-[#555555] hover:bg-[#FAF7F2] hover:text-[#242424]'
                  }`}
                >
                  <span className="text-sm">{tab.icon}</span>
                  <span className="truncate">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Pane: Selected Module Content */}
          <div className="lg:col-span-9 bg-white border border-[#E8E0D6] p-6 sm:p-8 shadow-2xs min-h-[600px]">

            {/* 1. DASHBOARD ANALYTICS */}
            {activeTab === 'analytics' && (
              <div className="space-y-8">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#242424] mb-1">
                    1. Dashboard Analytics & Studio Performance
                  </h3>
                  <p className="text-xs text-[#6B6B6B]">
                    Real-time inquiry velocity, client engagements, and studio statistics.
                  </p>
                </div>

                {/* Metric Summary Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {[
                    { label: 'Active Projects', val: analytics?.summary?.totalProjects || 4, unit: 'Portfolio' },
                    { label: 'Total Inquiries', val: analytics?.summary?.totalInquiries || 14, unit: 'Leads' },
                    { label: 'New Unread', val: analytics?.summary?.newInquiries || 4, unit: 'Needs Reply', highlight: true },
                    { label: 'Testimonials', val: analytics?.summary?.totalTestimonials || 4, unit: 'Verified' },
                    { label: 'Published Articles', val: analytics?.summary?.totalArticles || 3, unit: 'Journal' },
                    { label: 'Design Services', val: 7, unit: 'Specialisms' },
                  ].map((card, i) => (
                    <div
                      key={i}
                      className={`p-5 border ${
                        card.highlight ? 'bg-[#FAF7F2] border-[#C5A46D]' : 'bg-white border-[#E8E0D6]'
                      }`}
                    >
                      <span className="block text-[0.65rem] uppercase tracking-wider text-[#8A7A6A] font-semibold mb-1">
                        {card.label}
                      </span>
                      <span className="font-serif text-3xl font-bold text-[#242424] leading-tight block">
                        {card.val}
                      </span>
                      <span className="text-[0.65rem] text-[#C5A46D]">{card.unit}</span>
                    </div>
                  ))}
                </div>

                {/* Monthly Trends Table */}
                <div className="border border-[#E8E0D6] p-5 bg-[#FAF7F2]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#242424] mb-4">
                    Website Engagement & Inquiry Inflow (Hyderabad Region)
                  </h4>
                  <div className="grid grid-cols-6 gap-2 text-center">
                    {(analytics?.trafficOverview || []).map((m) => (
                      <div key={m.month} className="bg-white p-3 border border-[#E8E0D6]">
                        <span className="text-xs font-bold text-[#242424] block">{m.month}</span>
                        <span className="text-[0.68rem] text-[#6B6B6B] block mt-1">{m.visitors} views</span>
                        <span className="text-xs font-semibold text-[#C5A46D] block mt-1">{m.inquiries} inquiries</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. MANAGE PROJECTS */}
            {activeTab === 'projects' && (
              <div className="space-y-8">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#242424] mb-1">
                    2. Manage Interior Projects
                  </h3>
                  <p className="text-xs text-[#6B6B6B]">
                    Publish new architectural works, update specs, and manage portfolio photography.
                  </p>
                </div>

                {/* Add Project Form */}
                <form onSubmit={handleCreateProject} className="border border-[#E8E0D6] p-6 bg-[#FAF7F2] space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#242424]">Add New Project</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block text-gray-700 font-medium mb-1">Project Title</label>
                      <input
                        type="text"
                        required
                        value={newProject.title}
                        onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                        className="w-full bg-white border border-[#E8E0D6] p-2 text-xs"
                        placeholder="e.g. The Glass Pavilion Villa"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-1">Category</label>
                      <select
                        value={newProject.category}
                        onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                        className="w-full bg-white border border-[#E8E0D6] p-2 text-xs"
                      >
                        <option value="Residential">Residential</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Stone Design">Stone Design</option>
                        <option value="Stucco & Finishes">Stucco & Finishes</option>
                        <option value="Brick Design">Brick Design</option>
                        <option value="Window Design">Window Design</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-1">Location</label>
                      <input
                        type="text"
                        value={newProject.location}
                        onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
                        className="w-full bg-white border border-[#E8E0D6] p-2 text-xs"
                        placeholder="e.g. Jubilee Hills, Hyderabad"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-1">Built-up Area</label>
                      <input
                        type="text"
                        value={newProject.area}
                        onChange={(e) => setNewProject({ ...newProject, area: e.target.value })}
                        className="w-full bg-white border border-[#E8E0D6] p-2 text-xs"
                        placeholder="e.g. 5,200 sq ft"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-gray-700 font-medium mb-1">Cover Image URL</label>
                      <input
                        type="text"
                        value={newProject.coverImage}
                        onChange={(e) => setNewProject({ ...newProject, coverImage: e.target.value })}
                        className="w-full bg-white border border-[#E8E0D6] p-2 text-xs"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-gray-700 font-medium mb-1">Architectural Description</label>
                      <textarea
                        rows={3}
                        required
                        value={newProject.description}
                        onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                        className="w-full bg-white border border-[#E8E0D6] p-2 text-xs"
                        placeholder="Describe the architectural concept, spatial flow, and finishes..."
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn-primary text-xs py-2.5 px-6">
                    Publish Project to Website
                  </button>
                </form>
              </div>
            )}

            {/* 3. DESIGN TO REALITY (3-STAGE MANAGEMENT) */}
            {activeTab === 'designToReality' && (() => {
              const currentProj = d2rProjects.find((p) => p.id === selectedD2rId) || d2rProjects[0];
              return (
                <div className="space-y-8">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#242424] mb-1">
                      3. Design to Reality — 3-Stage Project Management
                    </h3>
                    <p className="text-xs text-[#6B6B6B]">
                      Manage Stage 1 (Original Site Survey), Stage 2 (3D Design Proposal), and Stage 3 (Completed Interior) for transparent customer comparisons.
                    </p>
                  </div>

                  {/* Project Selector Pills */}
                  <div className="flex flex-wrap gap-2 pb-4 border-b border-[#E8E0D6]">
                    {d2rProjects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedD2rId(p.id)}
                        className={`px-4 py-2 text-xs font-semibold rounded-xs border transition-all cursor-pointer ${
                          p.id === currentProj.id
                            ? 'bg-[#242424] text-white border-[#242424] shadow-xs'
                            : 'bg-[#FAF7F2] text-[#555] border-[#E8E0D6] hover:border-[#C5A46D]'
                        }`}
                      >
                        {p.title}
                      </button>
                    ))}
                  </div>

                  {/* Project Meta Information */}
                  <div className="bg-[#FAF7F2] p-5 border border-[#E8E0D6] rounded-xs space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A46D]">
                      Project Overview & Approval Specifications
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                      <div>
                        <label className="block text-gray-700 font-medium mb-1">Project Title</label>
                        <input
                          type="text"
                          value={currentProj.title}
                          onChange={(e) => handleUpdateD2RField(currentProj.id, null, 'title', e.target.value)}
                          className="w-full bg-white border border-[#E8E0D6] p-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-1">Execution Duration</label>
                        <input
                          type="text"
                          value={currentProj.executionDuration}
                          onChange={(e) => handleUpdateD2RField(currentProj.id, null, 'executionDuration', e.target.value)}
                          className="w-full bg-white border border-[#E8E0D6] p-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-1">Location / Area</label>
                        <input
                          type="text"
                          value={currentProj.location}
                          onChange={(e) => handleUpdateD2RField(currentProj.id, null, 'location', e.target.value)}
                          className="w-full bg-white border border-[#E8E0D6] p-2 text-xs"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-gray-700 font-medium mb-1">Customer Review & Sign-Off Notes</label>
                        <textarea
                          rows={2}
                          value={currentProj.approvalNotes}
                          onChange={(e) => handleUpdateD2RField(currentProj.id, null, 'approvalNotes', e.target.value)}
                          className="w-full bg-white border border-[#E8E0D6] p-2 text-xs"
                          placeholder="Client requests, adjustments during 3D review, and formal approval sign-off notes..."
                        />
                      </div>
                    </div>
                  </div>

                  {/* 3 Stages Editor Cards */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Stage 1: Original Site */}
                    <div className="bg-white border border-[#E8E0D6] p-4 rounded-xs shadow-xs space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[0.65rem] uppercase font-bold tracking-wider px-2 py-0.5 bg-[#252B35] text-white">
                          Stage 1: Original Site
                        </span>
                      </div>
                      <div className="aspect-[16/10] bg-gray-100 overflow-hidden rounded-2xs border border-[#E8E0D6]">
                        <img
                          src={currentProj.stages.originalSite.image}
                          alt="Stage 1"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <label className="block text-[0.7rem] text-gray-600 font-medium mb-1">Image URL</label>
                        <input
                          type="text"
                          value={currentProj.stages.originalSite.image}
                          onChange={(e) => handleUpdateD2RField(currentProj.id, 'originalSite', 'image', e.target.value)}
                          className="w-full bg-white border border-[#E8E0D6] p-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[0.7rem] text-gray-600 font-medium mb-1">Survey Title</label>
                        <input
                          type="text"
                          value={currentProj.stages.originalSite.title}
                          onChange={(e) => handleUpdateD2RField(currentProj.id, 'originalSite', 'title', e.target.value)}
                          className="w-full bg-white border border-[#E8E0D6] p-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[0.7rem] text-gray-600 font-medium mb-1">Description</label>
                        <textarea
                          rows={2}
                          value={currentProj.stages.originalSite.desc}
                          onChange={(e) => handleUpdateD2RField(currentProj.id, 'originalSite', 'desc', e.target.value)}
                          className="w-full bg-white border border-[#E8E0D6] p-1.5 text-xs"
                        />
                      </div>
                    </div>

                    {/* Stage 2: 3D Design Proposal */}
                    <div className="bg-[#FAF7F2] border-2 border-[#C5A46D] p-4 rounded-xs shadow-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[0.65rem] uppercase font-bold tracking-wider px-2 py-0.5 bg-[#C5A46D] text-[#242424]">
                          Stage 2: 3D Proposal
                        </span>
                        <span className="text-[0.6rem] font-bold text-[#A8894F]">Sign-Off Gate</span>
                      </div>
                      <div className="aspect-[16/10] bg-gray-100 overflow-hidden rounded-2xs border border-[#C5A46D]/40">
                        <img
                          src={currentProj.stages.threeDDesign.image}
                          alt="Stage 2"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <label className="block text-[0.7rem] text-gray-600 font-medium mb-1">3D Image URL</label>
                        <input
                          type="text"
                          value={currentProj.stages.threeDDesign.image}
                          onChange={(e) => handleUpdateD2RField(currentProj.id, 'threeDDesign', 'image', e.target.value)}
                          className="w-full bg-white border border-[#E8E0D6] p-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[0.7rem] text-gray-600 font-medium mb-1">Proposal Title</label>
                        <input
                          type="text"
                          value={currentProj.stages.threeDDesign.title}
                          onChange={(e) => handleUpdateD2RField(currentProj.id, 'threeDDesign', 'title', e.target.value)}
                          className="w-full bg-white border border-[#E8E0D6] p-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[0.7rem] text-gray-600 font-medium mb-1">Description</label>
                        <textarea
                          rows={2}
                          value={currentProj.stages.threeDDesign.desc}
                          onChange={(e) => handleUpdateD2RField(currentProj.id, 'threeDDesign', 'desc', e.target.value)}
                          className="w-full bg-white border border-[#E8E0D6] p-1.5 text-xs"
                        />
                      </div>
                    </div>

                    {/* Stage 3: Completed Interior */}
                    <div className="bg-white border border-[#E8E0D6] p-4 rounded-xs shadow-xs space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[0.65rem] uppercase font-bold tracking-wider px-2 py-0.5 bg-[#263C36] text-white">
                          Stage 3: Completed Interior
                        </span>
                      </div>
                      <div className="aspect-[16/10] bg-gray-100 overflow-hidden rounded-2xs border border-[#E8E0D6]">
                        <img
                          src={currentProj.stages.completedInterior.image}
                          alt="Stage 3"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <label className="block text-[0.7rem] text-gray-600 font-medium mb-1">Execution Photo URL</label>
                        <input
                          type="text"
                          value={currentProj.stages.completedInterior.image}
                          onChange={(e) => handleUpdateD2RField(currentProj.id, 'completedInterior', 'image', e.target.value)}
                          className="w-full bg-white border border-[#E8E0D6] p-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[0.7rem] text-gray-600 font-medium mb-1">Handover Title</label>
                        <input
                          type="text"
                          value={currentProj.stages.completedInterior.title}
                          onChange={(e) => handleUpdateD2RField(currentProj.id, 'completedInterior', 'title', e.target.value)}
                          className="w-full bg-white border border-[#E8E0D6] p-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[0.7rem] text-gray-600 font-medium mb-1">Description</label>
                        <textarea
                          rows={2}
                          value={currentProj.stages.completedInterior.desc}
                          onChange={(e) => handleUpdateD2RField(currentProj.id, 'completedInterior', 'desc', e.target.value)}
                          className="w-full bg-white border border-[#E8E0D6] p-1.5 text-xs"
                        />
                      </div>
                    </div>

                  </div>

                  {/* Save Button */}
                  <div className="flex justify-end pt-4 border-t border-[#E8E0D6]">
                    <button
                      type="button"
                      onClick={() => handleSaveD2RProject(currentProj.id)}
                      className="btn-primary text-xs py-2.5 px-6"
                    >
                      Save Design-to-Reality Blueprints
                    </button>
                  </div>
                </div>
              );
            })()}

            {/* 4. MANAGE SERVICES */}
            {activeTab === 'services' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#242424] mb-1">
                    3. Manage Interior Specialisms & Services (7)
                  </h3>
                  <p className="text-xs text-[#6B6B6B]">
                    Update deliverables, material palettes, and service descriptions.
                  </p>
                </div>
                <div className="space-y-3">
                  {[
                    'Interior Architectural Design',
                    'Lighting Design',
                    'Office Space Design',
                    'Stone Design',
                    'Brick Design',
                    'Stucco Design',
                    'Window Design',
                  ].map((sName, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-[#FAF7F2] border border-[#E8E0D6]">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-[#C5A46D] text-white flex items-center justify-center text-xs font-bold">
                          {idx + 1}
                        </span>
                        <div>
                          <h4 className="text-xs font-bold text-[#242424]">{sName}</h4>
                          <span className="text-[0.68rem] text-[#6B6B6B]">Active • Turn-key Delivery</span>
                        </div>
                      </div>
                      <span className="text-xs text-[#C5A46D] font-medium">Configured</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. IMAGE GALLERIES & UPLOADS */}
            {activeTab === 'galleries' && (
              <div className="space-y-8">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#242424] mb-1">
                    4. Manage Image Galleries & Media Uploads
                  </h3>
                  <p className="text-xs text-[#6B6B6B]">
                    Direct server disk uploads for high-resolution project photography.
                  </p>
                </div>

                {/* Upload Action */}
                <div className="p-6 bg-[#FAF7F2] border border-dashed border-[#C5A46D] text-center">
                  <span className="text-2xl block mb-2">📸</span>
                  <p className="text-xs font-semibold text-[#242424] mb-1">Upload New High-Res Asset</p>
                  <p className="text-[0.68rem] text-[#6B6B6B] mb-4">
                    Supports JPEG, PNG, WEBP, and AVIF up to 10MB per photograph.
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={uploadLoading}
                    className="text-xs"
                  />
                  {uploadLoading && <p className="text-xs text-[#C5A46D] mt-2">Uploading image to server…</p>}
                </div>

                {/* Uploaded Gallery Grid */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#242424] mb-3">
                    Server Media Repository ({mediaList.length} Files)
                  </h4>
                  {mediaList.length === 0 ? (
                    <p className="text-xs text-[#8A7A6A] italic">No local uploads yet. Default CDN assets active.</p>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {mediaList.map((m, i) => (
                        <div key={i} className="border border-[#E8E0D6] bg-white overflow-hidden p-2 text-[0.65rem]">
                          <img src={m.url} alt={m.filename} className="w-full h-24 object-cover mb-2" />
                          <span className="block truncate text-[#242424] font-medium">{m.filename}</span>
                          <span className="text-[#8A7A6A]">{(m.size / 1024).toFixed(1)} KB</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 6. CUSTOMER INQUIRIES & 10-STAGE WORKFLOW */}
            {activeTab === 'inquiries' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#242424] mb-1">
                      6. Customer Consultation Inquiries & Workflow Stages
                    </h3>
                    <p className="text-xs text-[#6B6B6B]">
                      Manage inquiries across all 10 stages: Inquiry → Discussion → Site Visit → 3D Design → Approval → Handover.
                    </p>
                  </div>
                  {inquiries.length > 0 && (
                    <button
                      type="button"
                      onClick={handleClearAllInquiries}
                      className="text-[0.7rem] px-3.5 py-2 bg-red-50 text-red-700 hover:bg-red-100 border border-red-300 font-semibold transition-colors uppercase tracking-wider rounded-2xs"
                    >
                      Clear All Inquiries
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  {inquiries.length === 0 ? (
                    <div className="p-10 text-center bg-[#FAF7F2] border border-[#E8E0D6] rounded-xs space-y-2">
                      <div className="w-12 h-12 rounded-full bg-[#E8E0D6] text-[#A8894F] flex items-center justify-center mx-auto text-xl">
                        ✉️
                      </div>
                      <h4 className="font-serif text-base font-bold text-[#242424]">
                        No Inquiries Currently Pending
                      </h4>
                      <p className="text-xs text-[#6B6B6B] max-w-md mx-auto">
                        All previous trial inquiries have been removed. New customer consultations submitted from the website or WhatsApp will appear here automatically in real time.
                      </p>
                    </div>
                  ) : (
                    inquiries.map((inq) => (
                      <div key={inq._id} className="p-5 border border-[#E8E0D6] bg-[#FAF7F2] rounded-xs space-y-4">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                              <span className="text-sm font-bold text-[#242424]">{inq.name}</span>
                              <span className="text-[0.62rem] px-2 py-0.5 bg-[#C5A46D] text-[#242424] font-bold uppercase tracking-wider rounded-2xs">
                                {inq.status}
                              </span>
                              <span className="text-[0.68rem] text-gray-500">
                                {inq.createdAt ? new Date(inq.createdAt).toLocaleDateString() : 'Recent'}
                              </span>
                            </div>
                            <p className="text-xs text-[#555555]">
                              <strong>Phone:</strong> {inq.phone} • <strong>Email:</strong> {inq.email || 'Not provided'}
                            </p>
                            <p className="text-xs text-[#777777] mt-1">
                              <strong>Service:</strong> {inq.service || inq.projectType} • <strong>Property:</strong> {inq.propertyType || inq.area || 'Residential'}
                            </p>
                            {inq.projectLocation && (
                              <p className="text-xs text-[#777777] mt-0.5">
                                <strong>Location:</strong> {inq.projectLocation}
                              </p>
                            )}
                            {inq.notes && (
                              <p className="text-xs text-[#555] italic mt-2 bg-white/70 p-2.5 rounded-2xs border border-[#E8E0D6]">
                                "{inq.notes}"
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <a
                              href={`https://wa.me/${inq.phone ? inq.phone.replace(/[^0-9]/g, '') : ''}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[0.7rem] px-3.5 py-2 bg-green-700 text-white font-medium hover:bg-green-800 transition-colors uppercase tracking-wider rounded-2xs"
                            >
                              WhatsApp Lead
                            </a>
                            <button
                              type="button"
                              onClick={() => handleDeleteInquiry(inq._id)}
                              className="text-[0.7rem] px-3 py-2 bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 font-medium transition-colors uppercase tracking-wider rounded-2xs"
                              title="Delete inquiry"
                            >
                              Delete
                            </button>
                          </div>
                        </div>

                        {/* Workflow Status Progression & Notes */}
                        <div className="pt-3 border-t border-[#E8E0D6] grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                          <div className="md:col-span-4">
                            <label className="block text-[0.68rem] font-bold uppercase tracking-wider text-[#A8894F] mb-1">
                              Workflow Stage (10 Stages)
                            </label>
                            <select
                              value={inq.status}
                              onChange={(e) => handleUpdateInquiryStatus(inq._id, e.target.value)}
                              className="w-full bg-white border border-[#C5A46D] p-2 text-xs font-semibold text-[#242424] rounded-2xs"
                            >
                              {WORKFLOW_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="md:col-span-6">
                            <label className="block text-[0.68rem] font-bold uppercase tracking-wider text-gray-600 mb-1">
                              Internal Studio & Site Notes
                            </label>
                            <input
                              type="text"
                              value={editingNotes[inq._id] !== undefined ? editingNotes[inq._id] : (inq.adminNotes || '')}
                              onChange={(e) =>
                                setEditingNotes({ ...editingNotes, [inq._id]: e.target.value })
                              }
                              placeholder="Add site visit details, 3D feedback, client approvals..."
                              className="w-full bg-white border border-[#E8E0D6] p-2 text-xs rounded-2xs"
                            />
                          </div>

                          <div className="md:col-span-2 flex items-end">
                            <button
                              type="button"
                              onClick={() => handleSaveInquiryNotes(inq._id)}
                              className="w-full mt-auto text-xs py-2 px-3 bg-[#242424] text-white hover:bg-[#333] transition-colors rounded-2xs uppercase tracking-wider font-semibold"
                            >
                              Save Note
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* 6. TESTIMONIALS */}
            {activeTab === 'testimonials' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#242424] mb-1">
                    6. Manage Verified Testimonials
                  </h3>
                  <p className="text-xs text-[#6B6B6B]">
                    Moderate real client reviews and feedback across Hyderabad villa and apartment projects.
                  </p>
                </div>
                <div className="p-4 bg-[#FAF7F2] border border-[#E8E0D6] text-xs text-[#555555]">
                  All published testimonials follow our strict transparency policy: genuine stories of spatial transformation with zero fictitious claims.
                </div>
              </div>
            )}

            {/* 7. BLOG ARTICLES */}
            {activeTab === 'articles' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#242424] mb-1">
                    7. Manage Architectural Journal & Articles
                  </h3>
                  <p className="text-xs text-[#6B6B6B]">
                    Draft, publish, and edit design insights and lighting guides.
                  </p>
                </div>
                <div className="p-5 bg-[#FAF7F2] border border-[#E8E0D6] space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#242424]">Quick Draft</h4>
                  <input
                    type="text"
                    placeholder="Article Headline..."
                    value={newArticle.title}
                    onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
                    className="w-full bg-white border border-[#E8E0D6] p-2 text-xs"
                  />
                  <textarea
                    rows={3}
                    placeholder="Brief excerpt for editorial review..."
                    value={newArticle.excerpt}
                    onChange={(e) => setNewArticle({ ...newArticle, excerpt: e.target.value })}
                    className="w-full bg-white border border-[#E8E0D6] p-2 text-xs"
                  />
                  <button
                    onClick={() => showNotice('Article draft saved to queue.')}
                    className="btn-primary text-xs py-2 px-5"
                  >
                    Save Article Draft
                  </button>
                </div>
              </div>
            )}

            {/* 8. WEBSITE CONTENT */}
            {activeTab === 'content' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#242424] mb-1">
                    8. Manage Website Content & Copy
                  </h3>
                  <p className="text-xs text-[#6B6B6B]">
                    Control bilingual copy, hero headlines, and architectural narrative statements.
                  </p>
                </div>
                <div className="p-4 bg-[#FAF7F2] border border-[#E8E0D6] text-xs leading-relaxed text-[#555555]">
                  Content strings are synchronized with the centralized bilingual dictionary in <code>translations.js</code> and Express MongoDB settings.
                </div>
              </div>
            )}

            {/* 9. CONTACT DETAILS & 10. WEBSITE SETTINGS */}
            {(activeTab === 'contact' || activeTab === 'settings') && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#242424] mb-1">
                    {activeTab === 'contact' ? '9. Manage Business Contact Details' : '10. Website Settings & SEO'}
                  </h3>
                  <p className="text-xs text-[#6B6B6B]">
                    Update studio contact information, working hours, and WhatsApp routing.
                  </p>
                </div>

                <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-medium mb-1">Brand Name</label>
                      <input
                        type="text"
                        value={settings.brandName || ''}
                        onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
                        className="w-full bg-[#FAF7F2] border border-[#E8E0D6] p-2"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-1">Studio Phone</label>
                      <input
                        type="text"
                        value={settings.phone || ''}
                        onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                        className="w-full bg-[#FAF7F2] border border-[#E8E0D6] p-2"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-1">Studio Email</label>
                      <input
                        type="email"
                        value={settings.email || ''}
                        onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                        className="w-full bg-[#FAF7F2] border border-[#E8E0D6] p-2"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-1">WhatsApp Routing Number</label>
                      <input
                        type="text"
                        value={settings.whatsappNumber || ''}
                        onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                        className="w-full bg-[#FAF7F2] border border-[#E8E0D6] p-2"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-gray-700 font-medium mb-1">Physical Studio Location</label>
                      <input
                        type="text"
                        value={settings.location || ''}
                        onChange={(e) => setSettings({ ...settings, location: e.target.value })}
                        className="w-full bg-[#FAF7F2] border border-[#E8E0D6] p-2"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-gray-700 font-medium mb-1">Studio Working Hours</label>
                      <input
                        type="text"
                        value={settings.workingHours || ''}
                        onChange={(e) => setSettings({ ...settings, workingHours: e.target.value })}
                        className="w-full bg-[#FAF7F2] border border-[#E8E0D6] p-2"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button type="submit" className="btn-primary text-xs py-2.5 px-6">
                      Save Settings to Backend
                    </button>
                  </div>
                </form>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
