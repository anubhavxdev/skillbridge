// src/pages/student/Onboarding.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Sparkles, ArrowRight, ArrowLeft, Plus, X, UploadCloud, FileText, CheckCircle, BookOpen } from 'lucide-react';
import toast from 'react-hot-toast';

export const Onboarding = () => {
  const { user, api } = useAuth();
  const navigate = useNavigate();

  // Onboarding step tracking: 1 = Skills, 2 = Resume, 3 = Complete
  const [step, setStep] = useState(1);
  const [skillsList, setSkillsList] = useState(user?.skills ? user.skills.split(',').map(s => s.trim()).filter(Boolean) : []);
  const [currentSkill, setCurrentSkill] = useState('');
  const [isSubmittingSkills, setIsSubmittingSkills] = useState(false);

  // Resume Upload states
  const [dragActive, setDragActive] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [isUploadingResume, setIsUploadingResume] = useState(false);
  const [resumeUploaded, setResumeUploaded] = useState(!!user?.resume_url);

  const handleAddSkill = () => {
    const trimmed = currentSkill.trim();
    if (!trimmed) return;
    if (skillsList.includes(trimmed)) {
      toast.error('Skill already added!');
      return;
    }
    setSkillsList([...skillsList, trimmed]);
    setCurrentSkill('');
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkillsList(skillsList.filter(s => s !== skillToRemove));
  };

  const handleSaveSkills = async () => {
    if (skillsList.length === 0) {
      toast.error('Please add at least one skill to match you with jobs!');
      return;
    }
    setIsSubmittingSkills(true);
    try {
      // Send comma-separated or array. Let's send the string/array as required by backend.
      // Based on API spec: { skills: ["React", "Node", ...] }
      await api.put('/user/skills', { skills: skillsList.join(', ') });
      if (user) user.skills = skillsList.join(', ');
      toast.success('Skills saved successfully!');
      setStep(2);
    } catch (err) {
      toast.error('Failed to save skills.');
    } finally {
      setIsSubmittingSkills(false);
    }
  };

  // Drag & drop resume handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      validateAndSetFile(file);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (file) => {
    if (file.type !== 'application/pdf') {
      toast.error('Only PDF files are supported.');
      return;
    }
    setResumeFile(file);
  };

  const handleUploadResume = async () => {
    if (!resumeFile) {
      toast.error('Please select a PDF file first.');
      return;
    }
    setIsUploadingResume(true);
    const formData = new FormData();
    formData.append('resume', resumeFile);

    try {
      const res = await api.post('/user/resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (user && res.data.resume_url) {
        user.resume_url = res.data.resume_url;
      }
      setResumeUploaded(true);
      toast.success('Resume uploaded successfully!');
      setStep(3);
    } catch (err) {
      toast.error('Resume upload failed.');
    } finally {
      setIsUploadingResume(false);
    }
  };

  return (
    <div className="flex-1 bg-[#09090C] relative flex items-center justify-center p-4 overflow-hidden">
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-[#6366F1]/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="w-full max-w-2xl bg-[#121218]/90 backdrop-blur-xl border border-white/5 shadow-2xl rounded-3xl p-6 sm:p-10 relative z-10 my-8">
        
        {/* Header section */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="h-12 w-12 rounded-2xl bg-[#3B82F6]/10 flex items-center justify-center border border-[#3B82F6]/20 mb-4">
            <Sparkles className="w-6 h-6 text-[#3B82F6]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F4F4F5]">Welcome to SkillBridge!</h2>
          <p className="text-[#A1A1AA] text-sm mt-2 max-w-md">Let's set up your profile in a few quick steps to unlock personalized courses and recommended jobs.</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">Onboarding progress</span>
            <span className="text-xs font-bold text-[#3B82F6]">Step {step} of 3</span>
          </div>
          <div className="w-full bg-[#0D0D12] border border-white/5 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-[#3B82F6] to-[#6366F1] h-full transition-all duration-500" 
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
          <div className="flex justify-between mt-3 text-xs text-[#52525B]">
            <span className={step >= 1 ? "text-[#3B82F6] font-bold" : ""}>1. Core Skills</span>
            <span className={step >= 2 ? "text-[#6366F1] font-bold" : ""}>2. Resume Upload</span>
            <span className={step >= 3 ? "text-emerald-400 font-bold" : ""}>3. Start Matching</span>
          </div>
        </div>

        {/* Step Content */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-6 bg-gradient-to-b from-[#3B82F6] to-[#6366F1] rounded-full" />
                <h3 className="text-lg font-bold text-[#F4F4F5]">Tell us what you're good at</h3>
              </div>
              <p className="text-xs text-[#A1A1AA] mb-4">Add your core technical skills, frameworks, or soft skills. This helps recruiters find you and matches you with correct pathways.</p>
            </div>

            <div className="flex gap-2">
              <input 
                type="text" 
                value={currentSkill}
                onChange={(e) => setCurrentSkill(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(); } }}
                placeholder="e.g. React, Python, UI Design, Communication"
                className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none"
              />
              <button 
                type="button" 
                onClick={handleAddSkill}
                className="bg-white/5 border border-white/10 hover:bg-white/10 text-[#F4F4F5] p-3 rounded-xl transition-all"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            {/* Skills chip field */}
            <div className="min-h-[100px] p-4 bg-[#0D0D12] border border-white/5 rounded-2xl flex flex-wrap gap-2 items-start content-start">
              {skillsList.length === 0 ? (
                <span className="text-[#52525B] text-sm italic">No skills added yet. Add some above to start.</span>
              ) : (
                skillsList.map((skill, index) => (
                  <span 
                    key={index} 
                    className="bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6] text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all hover:border-[#3B82F6]/60"
                  >
                    {skill}
                    <button 
                      type="button" 
                      onClick={() => handleRemoveSkill(skill)}
                      className="hover:text-red-400 p-0.5 rounded-full"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))
              )}
            </div>

            <div className="pt-4 flex justify-end">
              <button 
                type="button" 
                onClick={handleSaveSkills}
                disabled={isSubmittingSkills || skillsList.length === 0}
                className="bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 disabled:opacity-50 disabled:scale-100 disabled:pointer-events-none"
              >
                {isSubmittingSkills ? 'Saving...' : <>Continue to Resume <ArrowRight className="w-4 h-4" /></>}
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-6 bg-gradient-to-b from-[#6366F1] to-[#3B82F6] rounded-full" />
                <h3 className="text-lg font-bold text-[#F4F4F5]">Upload your Resume</h3>
              </div>
              <p className="text-xs text-[#A1A1AA] mb-4">Recruiters on SkillBridge review PDF resumes when shortlisting applicants. Drop your document here.</p>
            </div>

            {/* Drag and Drop Zone */}
            <div 
              onDragEnter={handleDrag} 
              onDragOver={handleDrag} 
              onDragLeave={handleDrag} 
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all ${
                dragActive ? 'border-[#3B82F6] bg-[#3B82F6]/5' : 'border-white/10 hover:border-white/20 bg-[#0D0D12]'
              }`}
            >
              <input 
                type="file" 
                id="resume-file-input" 
                accept=".pdf" 
                onChange={handleFileChange}
                className="hidden" 
              />
              
              {resumeFile ? (
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-2xl inline-block border border-white/10">
                    <FileText className="w-10 h-10 text-[#3B82F6]" />
                  </div>
                  <div>
                    <p className="text-[#F4F4F5] text-sm font-bold truncate max-w-xs sm:max-w-md">{resumeFile.name}</p>
                    <p className="text-[#A1A1AA] text-xs mt-1">{(resumeFile.size / 1024 / 1024).toFixed(2)} MB &bull; PDF Document</p>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setResumeFile(null)}
                    className="text-rose-400 hover:text-rose-300 text-xs font-semibold"
                  >
                    Remove and choose another
                  </button>
                </div>
              ) : resumeUploaded ? (
                <div className="space-y-4">
                  <div className="p-4 bg-emerald-500/10 rounded-2xl inline-block border border-emerald-500/20">
                    <CheckCircle className="w-10 h-10 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-emerald-400 text-sm font-bold">Resume Already Uploaded!</p>
                    <p className="text-[#A1A1AA] text-xs mt-1">You're good to go, or you can drop a new file below to overwrite.</p>
                  </div>
                  <label 
                    htmlFor="resume-file-input"
                    className="text-[#3B82F6] hover:text-[#2563EB] text-xs font-semibold cursor-pointer"
                  >
                    Upload a new PDF
                  </label>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="p-4 bg-white/5 rounded-2xl inline-block border border-white/5">
                    <UploadCloud className="w-10 h-10 text-[#A1A1AA]" />
                  </div>
                  <div>
                    <p className="text-[#F4F4F5] text-sm font-medium">Drag & drop your resume file here or</p>
                    <label 
                      htmlFor="resume-file-input" 
                      className="text-[#3B82F6] hover:text-[#2563EB] text-sm font-bold cursor-pointer transition-colors block mt-1"
                    >
                      Browse PDF
                    </label>
                  </div>
                  <p className="text-[#52525B] text-2xs uppercase tracking-wider">Only PDF format supported (max 5MB)</p>
                </div>
              )}
            </div>

            <div className="pt-4 flex justify-between items-center gap-3">
              <button 
                type="button" 
                onClick={() => setStep(1)}
                className="border border-white/10 bg-white/5 hover:bg-white/10 text-[#F4F4F5] py-2.5 px-6 rounded-xl font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>

              <div className="flex gap-3">
                {/* Skip option */}
                <button 
                  type="button" 
                  onClick={() => setStep(3)}
                  className="px-4 py-2.5 text-[#A1A1AA] hover:text-[#F4F4F5] text-sm font-semibold transition-colors"
                >
                  Skip for now
                </button>
                <button 
                  type="button" 
                  onClick={handleUploadResume}
                  disabled={isUploadingResume || !resumeFile}
                  className="bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:scale-100 disabled:pointer-events-none"
                >
                  {isUploadingResume ? 'Uploading...' : 'Save & Continue'}
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 text-center animate-in fade-in duration-300 py-4">
            <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#F4F4F5]">You are all set!</h3>
              <p className="text-[#A1A1AA] text-sm mt-3 max-w-md mx-auto">Your profile is complete. The matching engine has processed your data and generated real-time recommendations.</p>
            </div>

            <div className="p-4 bg-[#0D0D12] border border-white/5 rounded-2xl max-w-md mx-auto flex items-center gap-4 text-left">
              <div className="p-3 bg-[#F97316]/10 text-[#F97316] rounded-xl shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[#F4F4F5] text-xs font-bold uppercase tracking-wider text-[#F97316]">Skill India Alignment</p>
                <p className="text-[#A1A1AA] text-xs mt-0.5">Access courses and jobs aligned directly with NSDC standards.</p>
              </div>
            </div>

            <div className="pt-6 flex justify-center gap-4 flex-col sm:flex-row">
              <button 
                type="button" 
                onClick={() => navigate('/courses')}
                className="border border-white/10 bg-white/5 hover:bg-white/10 text-[#F4F4F5] py-2.5 px-6 rounded-xl font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Browse Programs
              </button>
              <button 
                type="button" 
                onClick={() => navigate('/student/dashboard')}
                className="bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                Go to Dashboard <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
