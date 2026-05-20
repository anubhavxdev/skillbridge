// src/pages/recruiter/PostJob.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Briefcase, ArrowRight, ArrowLeft, Check, Sparkles, MapPin, DollarSign, Target } from 'lucide-react';
import toast from 'react-hot-toast';

export const PostJob = () => {
  const { api } = useAuth();
  const navigate = useNavigate();
  
  // Step tracking: 1 = Details, 2 = Requirements, 3 = Review & Publish
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    required_skills: '',
    location: '',
    salary: ''
  });

  const handleNextStep = () => {
    if (step === 1) {
      if (!formData.title.trim() || !formData.description.trim()) {
        toast.error('Please fill in the Job Title and Description.');
        return;
      }
    } else if (step === 2) {
      if (!formData.location.trim() || !formData.salary.trim() || !formData.required_skills.trim()) {
        toast.error('Please input Location, Salary, and Required Skills.');
        return;
      }
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const handlePublish = async () => {
    setIsSubmitting(true);
    try {
      await api.post('/jobs', formData);
      toast.success('Job posting published successfully!');
      navigate('/recruiter/my-jobs');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to publish job.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 bg-[#09090C] text-[#F4F4F5] py-8 sm:py-12 relative overflow-hidden flex items-center justify-center p-4">
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#F97316]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-2xl bg-[#121218]/90 backdrop-blur-xl border border-white/5 shadow-2xl rounded-3xl p-6 sm:p-10 relative z-10 my-8">
        
        {/* Header section */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="h-12 w-12 rounded-2xl bg-[#F97316]/10 flex items-center justify-center border border-[#F97316]/20 mb-4">
            <Briefcase className="w-6 h-6 text-[#F97316]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F4F4F5]">Post a Job Opening</h2>
          <p className="text-[#A1A1AA] text-sm mt-2 max-w-sm">Publish new technical opportunities and reach qualified Skill India candidates instantly.</p>
        </div>

        {/* Wizard Progress bar */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">Creation Wizard Progress</span>
            <span className="text-xs font-bold text-[#F97316]">Step {step} of 3</span>
          </div>
          <div className="w-full bg-[#0D0D12] border border-white/5 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-[#F97316] to-[#3B82F6] h-full transition-all duration-500" 
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
          <div className="flex justify-between mt-3 text-xs text-[#52525B]">
            <span className={step >= 1 ? "text-[#F97316] font-bold" : ""}>1. Basic details</span>
            <span className={step >= 2 ? "text-[#3B82F6] font-bold" : ""}>2. Skills & compensation</span>
            <span className={step >= 3 ? "text-emerald-400 font-bold" : ""}>3. Review & publish</span>
          </div>
        </div>

        {/* Wizard Steps Form */}
        {step === 1 && (
          <div className="space-y-5 animate-in fade-in duration-300">
            <div>
              <label className="block text-sm font-semibold text-[#A1A1AA] mb-2">Job Opening Title</label>
              <input 
                type="text" 
                required 
                value={formData.title} 
                onChange={(e) => setFormData({...formData, title: e.target.value})} 
                placeholder="e.g. Senior Frontend Architect (React / TypeScript)" 
                className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#A1A1AA] mb-2">Detailed Role Description</label>
              <textarea 
                required 
                rows="6" 
                value={formData.description} 
                onChange={(e) => setFormData({...formData, description: e.target.value})} 
                placeholder="Detail core duties, requirements, expectations, and culture..." 
                className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none resize-none"
              />
            </div>

            <div className="pt-4 flex justify-end">
              <button 
                type="button" 
                onClick={handleNextStep}
                className="bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] flex items-center gap-2"
              >
                Next: Requirements <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5 animate-in fade-in duration-300">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-[#A1A1AA] mb-2">Location</label>
                <input 
                  type="text" 
                  required 
                  value={formData.location} 
                  onChange={(e) => setFormData({...formData, location: e.target.value})} 
                  placeholder="e.g. Remote, Bangalore" 
                  className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#A1A1AA] mb-2">Salary range / compensation</label>
                <input 
                  type="text" 
                  required 
                  value={formData.salary} 
                  onChange={(e) => setFormData({...formData, salary: e.target.value})} 
                  placeholder="e.g. ₹12LPA - ₹16LPA" 
                  className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#A1A1AA] mb-2">Required Skills (comma separated)</label>
              <input 
                type="text" 
                required 
                value={formData.required_skills} 
                onChange={(e) => setFormData({...formData, required_skills: e.target.value})} 
                placeholder="e.g. React, Node.js, TypeScript, SQL" 
                className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none"
              />
              <p className="text-2xs text-[#52525B] mt-2">Separate skills strictly with commas. Our search matching engine checks these exact tags.</p>
            </div>

            <div className="pt-4 flex justify-between">
              <button 
                type="button" 
                onClick={handlePrevStep}
                className="border border-white/10 bg-white/5 hover:bg-white/10 text-[#F4F4F5] py-2.5 px-6 rounded-xl font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button 
                type="button" 
                onClick={handleNextStep}
                className="bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] flex items-center gap-2"
              >
                Preview Posting <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            
            <div className="bg-[#0D0D12] border border-white/5 rounded-2xl p-5 space-y-4 max-h-[350px] overflow-y-auto scrollbar-thin">
              <span className="bg-[#F97316]/10 border border-[#F97316]/30 text-[#F97316] text-2xs font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                Preview Mode
              </span>

              <h4 className="text-lg font-bold text-[#F4F4F5]">{formData.title}</h4>
              
              <div className="flex items-center gap-4 flex-wrap text-xs text-[#A1A1AA]">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#3B82F6]" /> {formData.location}</span>
                <span className="flex items-center gap-1 text-[#F97316] font-bold"><DollarSign className="w-3.5 h-3.5" /> {formData.salary}</span>
              </div>

              <div className="space-y-1">
                <span className="text-2xs text-[#A1A1AA] uppercase tracking-wider font-bold">Skills chips</span>
                <div className="flex flex-wrap gap-1.5">
                  {formData.required_skills.split(',').map((skill, idx) => (
                    <span key={idx} className="bg-white/5 border border-white/10 text-xs px-2.5 py-0.5 rounded-full text-[#A1A1AA]">
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/5">
                <span className="text-2xs text-[#A1A1AA] uppercase tracking-wider font-bold">Details description</span>
                <p className="text-xs text-[#A1A1AA] mt-1.5 whitespace-pre-wrap leading-relaxed">
                  {formData.description}
                </p>
              </div>
            </div>

            <div className="pt-4 flex justify-between items-center">
              <button 
                type="button" 
                onClick={handlePrevStep}
                className="border border-white/10 bg-white/5 hover:bg-white/10 text-[#F4F4F5] py-2.5 px-6 rounded-xl font-semibold transition-all hover:scale-[1.02] flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>

              <button 
                type="button" 
                onClick={handlePublish}
                disabled={isSubmitting}
                className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white py-2.5 px-8 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/25 hover:scale-[1.02] flex items-center gap-2"
              >
                {isSubmitting ? 'Publishing...' : <><Check className="w-4 h-4" /> Publish to Job Board</>}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default PostJob;
