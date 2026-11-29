import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { getWhatsAppUrl } from '@constants/brand';
import { api } from '@services/api';

export default function InquiryForm({ defaultService = '', lightTheme = false }) {
  const today = new Date().toISOString().split('T')[0];

  const projectTypes = [
    'Home Interior',
    'Modular Kitchen',
    'Bedroom',
    'Office Interior',
    'Renovation',
    'Other',
  ];

  const timeSlots = [
    'Morning (10:00 AM - 1:00 PM)',
    'Afternoon (1:00 PM - 5:00 PM)',
    'Evening (5:00 PM - 7:30 PM)',
  ];

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: defaultService || 'Home Interior',
    preferredDate: '',
    preferredTime: timeSlots[0],
    projectLocation: '',
    additionalRequirements: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  const [submitError, setSubmitError] = useState(null);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) {
      errs.name = 'Full name is required.';
    }

    if (!form.phone.trim()) {
      errs.phone = 'Phone number is required.';
    } else if (!/^[0-9+\s-]{10,15}$/.test(form.phone.replace(/[\s-]/g, ''))) {
      errs.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (form.email.trim() && !/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = 'Please enter a valid email address.';
    }

    if (!form.projectType) {
      errs.projectType = 'Please select a project type.';
    }

    if (!form.projectLocation.trim()) {
      errs.projectLocation = 'Property location / locality is required.';
    }

    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    
    // Ensure form values are synced from inputs or state
    const formElement = e.currentTarget;
    const nameVal = form.name.trim() || formElement.elements['name']?.value?.trim() || '';
    const phoneVal = form.phone.trim() || formElement.elements['phone']?.value?.trim() || '';
    const emailVal = form.email.trim() || formElement.elements['email']?.value?.trim() || '';
    const projectTypeVal = form.projectType || formElement.elements['projectType']?.value || 'Home Interior';
    const preferredDateVal = form.preferredDate || formElement.elements['preferredDate']?.value || today;
    const preferredTimeVal = form.preferredTime || formElement.elements['preferredTime']?.value || timeSlots[0];
    const projectLocationVal = form.projectLocation.trim() || formElement.elements['projectLocation']?.value?.trim() || '';
    const additionalReqsVal = form.additionalRequirements.trim() || formElement.elements['additionalRequirements']?.value?.trim() || '';

    const errs = {};
    if (!nameVal) errs.name = 'Full name is required.';
    if (!phoneVal) {
      errs.phone = 'Phone number is required.';
    } else if (!/^[0-9+\s-]{10,15}$/.test(phoneVal.replace(/[\s-]/g, ''))) {
      errs.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (emailVal && !/\S+@\S+\.\S+/.test(emailVal)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!projectTypeVal) errs.projectType = 'Please select a project type.';
    if (!projectLocationVal) errs.projectLocation = 'Property location / locality is required.';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        name: nameVal,
        phone: phoneVal,
        email: emailVal,
        projectType: projectTypeVal,
        service: projectTypeVal,
        preferredDate: preferredDateVal,
        preferredTime: preferredTimeVal,
        projectLocation: projectLocationVal,
        additionalRequirements: additionalReqsVal,
        notes: additionalReqsVal,
      };

      const res = await api.submitInquiry(payload);
      if (res && (res.success || res._id || res.id || res.status === 'success')) {
        setSubmissionResult(res);
        setForm(prev => ({
          ...prev,
          name: nameVal,
          phone: phoneVal,
          projectType: projectTypeVal,
          preferredDate: preferredDateVal,
          preferredTime: preferredTimeVal,
          projectLocation: projectLocationVal,
        }));
        setSubmitted(true);
      } else {
        throw new Error(res?.message || 'Server did not acknowledge inquiry.');
      }
    } catch (err) {
      console.error('Inquiry submission error:', err.message);
      setSubmitError('Unable to connect to the inquiry service at this moment. Please call or WhatsApp us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const baseInputClass = `w-full px-4 py-3.5 sm:py-3 text-base sm:text-sm transition-colors duration-200 border focus:outline-none ${
    lightTheme
      ? 'bg-white border-[#E8E0D6] text-[#242424] focus:border-[#C2A477]'
      : 'bg-[#292724] border-[#3E3830] text-[#F5F1E9] focus:border-[#C2A477]'
  }`;

  const labelClass = `block text-[0.68rem] font-semibold tracking-wider uppercase mb-1.5 ${
    lightTheme ? 'text-[#786957]' : 'text-[#C4BBB0]'
  }`;

  if (submitted) {
    const whatsappMsg = `Hello Sri Sana Interiors, I have requested a consultation for ${form.projectType} at ${form.projectLocation} on ${form.preferredDate} (${form.preferredTime}). Name: ${form.name}, Phone: ${form.phone}.`;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`p-8 sm:p-10 text-center border shadow-xl ${
          lightTheme ? 'bg-white border-[#E8E0D6]' : 'bg-[#24211D] border-[#3E3830]'
        }`}
      >
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#C2A477]/20 border border-[#C2A477]/40 flex items-center justify-center text-[#C2A477] text-3xl font-serif">
          ✓
        </div>
        <h3 className={`font-serif text-2xl sm:text-3xl font-medium mb-3 ${lightTheme ? 'text-[#292724]' : 'text-[#F5F1E9]'}`}>
          Consultation Request Received
        </h3>
        <p className={`text-sm leading-relaxed max-w-lg mx-auto mb-6 ${lightTheme ? 'text-[#786957]' : 'text-[#C4BBB0]'}`}>
          Thank you, <strong className="text-[#C2A477]">{form.name}</strong>. Your consultation details for{' '}
          <strong>{form.projectType}</strong> ({form.projectLocation}) have been registered. Our senior design team will contact you shortly at{' '}
          <strong className="text-[#C2A477]">{form.phone}</strong> to confirm your slot.
        </p>

        {/* Structured summary */}
        <div className={`p-4 mb-8 text-left text-xs max-w-md mx-auto border ${lightTheme ? 'bg-[#FBF9F5] border-[#E8E2D7]' : 'bg-[#1C1A17] border-[#3E3830]'}`}>
          <div className="grid grid-cols-2 gap-2 text-[#786957]">
            <div><span className="font-semibold text-[#292724] dark:text-white">Date:</span> {form.preferredDate}</div>
            <div><span className="font-semibold text-[#292724] dark:text-white">Time:</span> {form.preferredTime.split(' ')[0]}</div>
            <div><span className="font-semibold text-[#292724] dark:text-white">Location:</span> {form.projectLocation}</div>
            <div><span className="font-semibold text-[#292724] dark:text-white">Type:</span> {form.projectType}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={getWhatsAppUrl(whatsappMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white text-xs font-semibold tracking-wider uppercase py-3.5 px-6 hover:bg-[#1EBE5D] transition-colors shadow-md"
          >
            <span>Confirm Via WhatsApp</span>
            <span>💬</span>
          </a>
          <button
            onClick={() => {
              setSubmitted(false);
              setForm({
                name: '',
                phone: '',
                email: '',
                projectType: 'Home Interior',
                preferredDate: '',
                preferredTime: timeSlots[0],
                projectLocation: '',
                additionalRequirements: '',
              });
            }}
            className="text-xs uppercase tracking-widest text-[#C2A477] hover:underline px-4 py-2 cursor-pointer font-medium"
          >
            Book Another Consultation
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Initial Discussion & Site Visit Transparency Note */}
      <div className={`p-3.5 mb-5 border rounded-xs text-xs leading-relaxed ${
        lightTheme ? 'bg-[#FAF7F2] border-[#E8E2D7] text-[#5C5549]' : 'bg-[#1F1C18] border-[#3E3830] text-[#C4BBB0]'
      }`}>
        <p className="flex items-start gap-2">
          <span className="text-[#193B80] dark:text-[#D5B45B] font-bold text-sm leading-none">ℹ</span>
          <span>
            <strong>How It Works:</strong> We first connect for an initial discussion to understand your requirements, preferences, and project scope. When you are interested in moving forward, our team arranges the property site visit and 3D design modeling.
          </span>
        </p>
      </div>

      {submitError && (
        <div className="p-3 mb-5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xs flex items-center justify-between">
          <span>{submitError}</span>
          <button
            type="button"
            onClick={() => setSubmitError(null)}
            className="text-red-700 font-bold ml-2 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div>
          <label className={labelClass}>
            Full Name <span className="text-[#C2A477]">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Sravan Kumar"
            className={`${baseInputClass} ${errors.name ? 'border-red-500' : ''}`}
          />
          {errors.name && <p className="text-[0.65rem] text-red-500 mt-1">{errors.name}</p>}
        </div>

        {/* Phone Number */}
        <div>
          <label className={labelClass}>
            Phone Number <span className="text-[#C2A477]">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="e.g. +91 98765 43210"
            className={`${baseInputClass} ${errors.phone ? 'border-red-500' : ''}`}
          />
          {errors.phone && <p className="text-[0.65rem] text-red-500 mt-1">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Email Address (optional) */}
        <div>
          <label className={labelClass}>
            Email Address <span className="text-[#A69B8D] font-normal">(optional)</span>
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="e.g. sravan@example.com"
            className={`${baseInputClass} ${errors.email ? 'border-red-500' : ''}`}
          />
          {errors.email && <p className="text-[0.65rem] text-red-500 mt-1">{errors.email}</p>}
        </div>

        {/* Project Type */}
        <div>
          <label className={labelClass}>
            Project Type <span className="text-[#C2A477]">*</span>
          </label>
          <select
            name="projectType"
            value={form.projectType}
            onChange={handleChange}
            className={`${baseInputClass} ${errors.projectType ? 'border-red-500' : ''}`}
          >
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.projectType && <p className="text-[0.65rem] text-red-500 mt-1">{errors.projectType}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Preferred Consultation Date */}
        <div>
          <label className={labelClass}>
            Preferred Consultation Date <span className="text-[#C2A477]">*</span>
          </label>
          <input
            type="date"
            name="preferredDate"
            min={today}
            value={form.preferredDate}
            onChange={handleChange}
            className={`${baseInputClass} ${errors.preferredDate ? 'border-red-500' : ''}`}
          />
          {errors.preferredDate && <p className="text-[0.65rem] text-red-500 mt-1">{errors.preferredDate}</p>}
        </div>

        {/* Preferred Time */}
        <div>
          <label className={labelClass}>
            Preferred Time <span className="text-[#C2A477]">*</span>
          </label>
          <select
            name="preferredTime"
            value={form.preferredTime}
            onChange={handleChange}
            className={baseInputClass}
          >
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Project Location */}
      <div>
        <label className={labelClass}>
          Project Location <span className="text-[#C2A477]">*</span>
        </label>
        <input
          type="text"
          name="projectLocation"
          value={form.projectLocation}
          onChange={handleChange}
          placeholder="e.g. Pragathi Nagar, Bachupally, Miyapur, Gachibowli"
          className={`${baseInputClass} ${errors.projectLocation ? 'border-red-500' : ''}`}
        />
        {errors.projectLocation && (
          <p className="text-[0.65rem] text-red-500 mt-1">{errors.projectLocation}</p>
        )}
      </div>

      {/* Additional Requirements */}
      <div>
        <label className={labelClass}>
          Additional Requirements <span className="text-[#A69B8D] font-normal">(optional)</span>
        </label>
        <textarea
          name="additionalRequirements"
          rows={3}
          value={form.additionalRequirements}
          onChange={handleChange}
          placeholder="Tell us about your space, dimensions, design preferences or specific expectations..."
          className={baseInputClass}
        />
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 bg-[#26313D] hover:bg-[#D5B45B] text-white hover:text-[#26313D] transition-all duration-300 text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-60"
        >
          <span>{isSubmitting ? 'Registering Your Inquiry...' : 'START YOUR INTERIOR PROJECT →'}</span>
        </button>
      </div>

      <p className="text-center text-[0.68rem] text-[#786957] font-normal">
        No obligations. Our design team will connect with you to understand your requirements before arranging any site visits.
      </p>
    </form>
  );
}
