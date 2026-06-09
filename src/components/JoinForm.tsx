import React, { useState } from 'react';
import { Sparkles, Calendar, Badge, ShieldCheck, Heart, Mail, Phone, User, Check, Send, Award, Download, Copy, RefreshCw } from 'lucide-react';
import { VolunteerSubmission } from '../types';

export default function JoinForm() {
  const [formData, setFormData] = useState<VolunteerSubmission>({
    fullName: '',
    email: '',
    phone: '',
    role: 'volunteer',
    interestArea: 'education',
    message: '',
    newsletter: true
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof VolunteerSubmission, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [submittedRole, setSubmittedRole] = useState('');
  const [certId, setCertId] = useState('');

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    // Clean exact field errors as they edit
    if (formErrors[name as keyof VolunteerSubmission]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof VolunteerSubmission, string>> = {};
    
    if (!formData.fullName.trim()) {
      errors.fullName = 'Please specify your full name.';
    } else if (formData.fullName.trim().length < 3) {
      errors.fullName = 'Name should be at least 3 letters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errors.email = 'E-mail address is required.';
    } else if (!emailRegex.test(formData.email)) {
      errors.email = 'Please input a valid email layout.';
    }

    const phoneRegex = /^[0-9+\s\-()]{10,15}$/;
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required.';
    } else if (!phoneRegex.test(formData.phone)) {
      errors.phone = 'Specify a valid 10-15 digit phone digit.';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate database write
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setSubmittedName(formData.fullName.trim());
      
      const roleMap = {
        volunteer: 'Grassroots Social Intern',
        intern: 'Structured Digital Intern',
        partner: 'Official Corporate Sponsor'
      };
      setSubmittedRole(roleMap[formData.role] || 'Ambassador');
      
      // Auto-generate random Certificate verification ID
      const randomId = `IAF-${Date.now().toString().slice(-4)}-${Math.floor(1000 + Math.random() * 9000)}`;
      setCertId(randomId);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      role: 'volunteer',
      interestArea: 'education',
      message: '',
      newsletter: true
    });
    setFormErrors({});
    setIsSuccess(false);
  };

  return (
    <section id="join" className="py-24 bg-slate-50 relative overflow-hidden">
      
      {/* Decorative patterns */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-emerald-100/20 rounded-full blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Column 1: Info Side */}
            <div className="lg:col-span-5 flex flex-col justify-between text-left space-y-8">
              
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-1.5 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-sans">
                  <Heart className="h-3.5 w-3.5 fill-emerald-600 text-emerald-600 animate-pulse" />
                  <span>Support InAmigos Foundation</span>
                </div>
                <h2 className="font-sans font-black text-3xl sm:text-4xl text-gray-900 leading-tight">
                  Start Your Journey Of Compassion Today
                </h2>
                <p className="text-gray-600 font-sans text-sm sm:text-base leading-relaxed">
                  Join a community of 500+ active youth interns and corporate partners who dedicate hours to afforest territory, tutor children, and cure street strays. 
                  Fill in your details, choose your interest lane, and we will issue your digital membership immediately!
                </p>
              </div>

              {/* Trust markers checklist */}
              <div className="space-y-4 pt-4 border-t border-slate-200">
                <div className="flex items-start space-x-3">
                  <div className="bg-emerald-50 text-emerald-600 p-1 rounded-lg shrink-0">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-sans font-extrabold text-gray-950">Official Certificate of Merit</h4>
                    <p className="text-[11px] text-gray-500 font-medium">Verify your voluntary service or digital content writing track instantly.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-emerald-50 text-emerald-600 p-1 rounded-lg shrink-0">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-sans font-extrabold text-gray-950">Flexible & Self-Paced Schedule</h4>
                    <p className="text-[11px] text-gray-500 font-medium font-sans">Contribute remotely through content, SMM, or hybrid offline drives.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-emerald-50 text-emerald-600 p-1 rounded-lg shrink-0">
                    <Badge className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-sans font-extrabold text-gray-950">Active Mentorship Channels</h4>
                    <p className="text-[11px] text-gray-500 font-medium">Coordinate directly with senior coordinators and marketing directors.</p>
                  </div>
                </div>
              </div>

              {/* Small hashtags block */}
              <div className="text-xs font-mono text-gray-500 bg-white p-3 rounded-xl border border-slate-200 font-semibold space-y-1">
                <p>⚡ Registered NGO Section-8 Registration ID:</p>
                <p className="text-emerald-700 font-extrabold select-all">U85300OR2023NPL041695</p>
              </div>

            </div>

            {/* Column 2: Interactive Form Side */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden min-h-[500px] flex flex-col justify-center">
                
                {/* STATE 1: Success Digital Certificate representation */}
                {isSuccess ? (
                  <div className="p-6 sm:p-10 text-center space-y-7 animate-in fade-in duration-300">
                    
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                      <Check className="h-8 w-8 stroke-[3]" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl sm:text-2xl font-sans font-black text-gray-900">
                        Application Logged Successfully!
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-md mx-auto">
                        InAmigos onboarding directors have logged your file. We will connect with you via email at <strong>{formData.email}</strong> within 24 hours.
                      </p>
                    </div>

                    {/* Printable Digital Certificate component */}
                    <div className="bg-gradient-to-br from-amber-50/80 via-white to-amber-50/40 border-4 border-amber-500/40 rounded-2xl p-5 sm:p-7 relative overflow-hidden shadow-inner text-left space-y-4 max-w-md mx-auto">
                      
                      {/* Artistic certificate seal absolute */}
                      <div className="absolute top-4 right-4 text-amber-500/10">
                        <Award className="h-28 w-28 stroke-[1.5]" />
                      </div>

                      <div className="text-center space-y-1">
                        <h4 className="text-[11px] uppercase font-bold tracking-widest text-amber-800">
                          Letter of Social Enrollment
                        </h4>
                        <div className="text-[9px] uppercase font-bold text-gray-400 font-mono tracking-wide">
                          InAmigos Foundation • Registered NGO
                        </div>
                      </div>

                      <p className="text-center text-xs text-gray-600 font-sans leading-relaxed pt-2">
                        This document verifies that
                      </p>

                      <div className="text-center py-2 border-b border-dashed border-amber-300">
                        <span className="text-sm font-sans font-black text-gray-900 tracking-tight block select-all">
                          {submittedName}
                        </span>
                      </div>

                      <p className="text-center text-[10px] text-gray-500 font-sans leading-relaxed">
                        has been officially registered as a <strong className="text-amber-900">{submittedRole}</strong> for local projects specializing in <span className="font-bold underline text-emerald-800">{formData.interestArea}</span> awareness campaigns.
                      </p>

                      <div className="flex items-center justify-between pt-3 text-[9px] font-mono font-bold text-gray-400">
                        <div>
                          <span>ID: <strong>{certId}</strong></span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <span className="text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded border border-emerald-100">✔ VERIFIED STATUS</span>
                        </div>
                      </div>
                    </div>

                    {/* Action button inside Certificate screen */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3 max-w-sm mx-auto">
                      <button
                        onClick={() => {
                          const originalText = `I just joined InAmigos Foundation under ID ${certId} to help underprivileged kids! Join us and get verified at: #InAmigos`;
                          navigator.clipboard.writeText(originalText);
                          alert('Onboarding message copied! Spread the awareness on LinkedIn/Instagram! #InAmigos');
                        }}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-xs font-bold py-3 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                      >
                        <Copy className="h-4 w-4" />
                        <span>Copy Verification Link</span>
                      </button>

                      <button
                        onClick={handleReset}
                        className="w-full bg-slate-100 hover:bg-slate-200 text-gray-600 font-sans text-xs font-bold py-3 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-1"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        <span>Submit Another Response</span>
                      </button>
                    </div>

                  </div>
                ) : (
                  
                  /* STATE 2: Actual Form Submission */
                  <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-5 text-left md:space-y-6">
                    
                    {/* Upper title */}
                    <div className="space-y-1">
                      <h3 className="text-lg font-sans font-black text-gray-905 flex items-center space-x-2">
                        <Sparkles className="h-5 w-5 text-emerald-600 shrink-0" />
                        <span>Join As Volunteer / Intern</span>
                      </h3>
                      <p className="text-xs text-gray-500 font-medium">
                        Fill in all information fields to acquire your verified membership card instantly.
                      </p>
                    </div>

                    <div className="space-y-4">
                      
                      {/* Name input */}
                      <div className="space-y-1 text-left">
                        <label className="text-xs font-bold font-sans text-gray-700 block">
                          Full Name <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-450">
                            <User className="h-4 w-4" />
                          </div>
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="e.g., Sonia Gupte"
                            className={`w-full text-xs sm:text-sm pl-10 pr-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 focus:bg-white rounded-xl border font-sans font-medium transition-all outline-none focus:ring-2 focus:ring-emerald-500/25 ${
                              formErrors.fullName ? 'border-rose-450 focus:border-rose-450' : 'border-slate-100 focus:border-emerald-500'
                            }`}
                          />
                        </div>
                        {formErrors.fullName && (
                          <p className="text-[10px] text-rose-500 font-sans font-semibold">{formErrors.fullName}</p>
                        )}
                      </div>

                      {/* Contact row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        
                        {/* E-mail Column */}
                        <div className="space-y-1 text-left">
                          <label className="text-xs font-bold font-sans text-gray-700 block">
                            E-mail Address <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-450">
                              <Mail className="h-4 w-4" />
                            </div>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              placeholder="e.g., sonia@gmail.com"
                              className={`w-full text-xs sm:text-sm pl-10 pr-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 focus:bg-white rounded-xl border font-sans font-medium transition-all outline-none focus:ring-2 focus:ring-emerald-500/25 ${
                                formErrors.email ? 'border-rose-450 focus:border-rose-450' : 'border-slate-100 focus:border-emerald-500'
                              }`}
                            />
                          </div>
                          {formErrors.email && (
                            <p className="text-[10px] text-rose-500 font-sans font-semibold">{formErrors.email}</p>
                          )}
                        </div>

                        {/* Phone Column */}
                        <div className="space-y-1 text-left">
                          <label className="text-xs font-bold font-sans text-gray-700 block">
                            Phone Number <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-450">
                              <Phone className="h-4 w-4" />
                            </div>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              placeholder="e.g., +91 98765 43210"
                              className={`w-full text-xs sm:text-sm pl-10 pr-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 focus:bg-white rounded-xl border font-sans font-medium transition-all outline-none focus:ring-2 focus:ring-emerald-500/25 ${
                                formErrors.phone ? 'border-rose-450 focus:border-rose-450' : 'border-slate-100 focus:border-emerald-500'
                              }`}
                            />
                          </div>
                          {formErrors.phone && (
                            <p className="text-[10px] text-rose-500 font-sans font-semibold">{formErrors.phone}</p>
                          )}
                        </div>

                      </div>

                      {/* Select tracks row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        
                        {/* Onboard role selection */}
                        <div className="space-y-1 text-left">
                          <label className="text-xs font-bold text-gray-700 font-sans block">
                            Preferred Role Track
                          </label>
                          <select
                            name="role"
                            value={formData.role}
                            onChange={handleInputChange}
                            className="w-full text-xs sm:text-sm bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-100 rounded-xl px-3 py-2.5 font-sans font-semibold text-gray-750 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/25 outline-none transition-all cursor-pointer"
                          >
                            <option value="volunteer">Become Ground Volunteer</option>
                            <option value="intern">Become Content / Digital Intern</option>
                            <option value="partner">Corporate Partner / Sponsor</option>
                          </select>
                        </div>

                        {/* Preferred Interest project area */}
                        <div className="space-y-1 text-left">
                          <label className="text-xs font-bold text-gray-700 font-sans block">
                            Primary Pillar Focus
                          </label>
                          <select
                            name="interestArea"
                            value={formData.interestArea}
                            onChange={handleInputChange}
                            className="w-full text-xs sm:text-sm bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-100 rounded-xl px-3 py-2.5 font-sans font-semibold text-gray-750 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/25 outline-none transition-all cursor-pointer"
                          >
                             <option value="education">BACHPANSHALA (Slum Education Support)</option>
                             <option value="hunger">SEVA (Zero Hunger & Feeding Support)</option>
                             <option value="environment">PRAKRITI (Environmental Conservation)</option>
                             <option value="animal">JEEV (Stray Compassion & Welfare)</option>
                             <option value="women">UDAAN (Women Training & Hygiene)</option>
                             <option value="capacity">VIKAS (Youth Capacity & Internship)</option>
                             <option value="content-writing">Content Writing Campaigns</option>
                             <option value="social-media">Social Media Awareness</option>
                          </select>
                        </div>

                      </div>

                      {/* Message details */}
                      <div className="space-y-1 text-left">
                        <label className="text-xs font-bold text-gray-700 font-sans block">
                          Brief message / Why do you want to join? (Optional)
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={3}
                          placeholder="Tell us about yourself or ask an onboarding question..."
                          className="w-full text-xs sm:text-sm px-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 focus:bg-white focus:border-emerald-500 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/25 transition-all font-sans font-medium resize-none"
                        />
                      </div>

                      {/* Newsletter toggle checkbox */}
                      <div className="flex items-start text-left space-x-2 pt-1.5">
                        <input
                          id="newsletter"
                          name="newsletter"
                          type="checkbox"
                          checked={formData.newsletter}
                          onChange={handleInputChange}
                          className="h-4 w-4 bg-slate-50 border-slate-200 text-emerald-600 rounded focus:ring-emerald-500 cursor-pointer text-emerald-600 focus:ring-opacity-25 mt-0.5"
                        />
                        <label htmlFor="newsletter" className="text-[11px] text-gray-500 font-medium leading-tight cursor-pointer">
                          I agree to receive monthly progress reports, green afforestation newsletters and stay safety highlights from InAmigos Foundation.
                        </label>
                      </div>

                    </div>

                    {/* Submit action button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-xs sm:text-sm font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-250/25 hover:shadow-emerald-300 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Processing Application...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Onboard Active Role & Get Membership</span>
                        </>
                      )}
                    </button>

                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
