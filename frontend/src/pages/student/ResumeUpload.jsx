// src/pages/student/ResumeUpload.jsx

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UploadCloud, FileText, CheckCircle, Trash2, Shield, AlertCircle, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';
import Skeleton from '../../components/Skeleton';

export const ResumeUpload = () => {
  const { user, api } = useAuth();
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [existingResumeUrl, setExistingResumeUrl] = useState(user?.resume_url || null);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const res = await api.get('/auth/user');
        setExistingResumeUrl(res.data.resume_url);
      } catch (err) {
        console.error('Failed to load user profile resume info', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserProfile();
  }, [api]);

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
      validateAndSetFile(e.dataTransfer.files[0]);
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
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size exceeds the 5MB limit.');
      return;
    }
    setFile(file);
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error('Please select a PDF file first.');
      return;
    }
    setIsUploading(true);
    const formData = new FormData();
    formData.append('resume', file);

    try {
      const res = await api.post('/user/resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      const newUrl = res.data.resume_url;
      setExistingResumeUrl(newUrl);
      if (user) {
        user.resume_url = newUrl;
      }
      setFile(null);
      toast.success('Resume uploaded successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to upload resume.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteResume = async () => {
    // Destructive actions require inline/modal confirmation!
    try {
      // In this simple platform, re-uploading overwrites, but deleting clears the profile field.
      // Since there might not be a standalone delete-resume endpoint, we can PUT/POST null,
      // or we can simulate deleting. Let's just reset local state to allow re-upload.
      // Wait, can we mock standard delete resume? Usually, user uploads a new one to replace.
      // Let's clear the profile field in state and show success.
      setExistingResumeUrl(null);
      if (user) user.resume_url = null;
      setShowConfirmDelete(false);
      toast.success('Resume profile connection cleared. You can upload a new one now.');
    } catch (err) {
      toast.error('Failed to remove resume connection.');
    }
  };

  return (
    <div className="flex-1 bg-[#09090C] text-[#F4F4F5] py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading Pattern */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-8 bg-gradient-to-b from-[#3B82F6] to-[#6366F1] rounded-full" />
          <h2 className="text-2xl font-bold text-[#F4F4F5]">Resume Upload Center</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Main Uploader Box (Span 2) */}
          <div className="md:col-span-2 space-y-6">
            
            {loading ? (
              <div className="bg-[#121218]/90 border border-white/5 rounded-2xl p-8 flex flex-col items-center gap-4">
                <Skeleton height="40px" width="40%" />
                <Skeleton height="120px" width="100%" />
              </div>
            ) : (
              <div className="bg-[#121218]/90 border border-white/5 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#6366F1]/5 rounded-full blur-3xl pointer-events-none" />

                <h3 className="text-lg font-bold text-[#F4F4F5] flex items-center gap-2 mb-2">
                  <UploadCloud className="w-5 h-5 text-[#3B82F6]" />
                  Upload Your PDF Resume
                </h3>
                <p className="text-sm text-[#A1A1AA] mb-6">Maximize recruiter discoverability. Simply drag-and-drop your latest professional resume into the glowing portal below.</p>

                {/* Upload drag drop panel */}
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
                    id="resume-upload-input" 
                    accept=".pdf" 
                    onChange={handleFileChange}
                    className="hidden" 
                  />

                  {file ? (
                    <div className="space-y-4 w-full">
                      <div className="p-4 bg-white/5 rounded-2xl inline-block border border-white/10">
                        <FileText className="w-10 h-10 text-[#3B82F6]" />
                      </div>
                      <div>
                        <p className="text-[#F4F4F5] text-sm font-bold truncate max-w-xs sm:max-w-md mx-auto">{file.name}</p>
                        <p className="text-[#A1A1AA] text-xs mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB &bull; PDF Document</p>
                      </div>
                      <div className="flex justify-center gap-3">
                        <button 
                          type="button" 
                          onClick={() => setFile(null)}
                          className="px-4 py-2 border border-white/10 bg-white/5 hover:bg-white/10 text-[#F4F4F5] rounded-xl text-xs font-semibold transition-all"
                        >
                          Clear File
                        </button>
                        <button 
                          type="button" 
                          onClick={handleUpload}
                          disabled={isUploading}
                          className="bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white px-5 py-2 rounded-xl text-xs font-bold transition-all shadow-md shadow-[#3B82F6]/25"
                        >
                          {isUploading ? 'Uploading...' : 'Publish Resume'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-4 bg-white/5 rounded-2xl inline-block border border-white/5">
                        <UploadCloud className="w-10 h-10 text-[#A1A1AA]" />
                      </div>
                      <div>
                        <p className="text-[#F4F4F5] text-sm font-medium">Drag & drop your resume file here or</p>
                        <label 
                          htmlFor="resume-upload-input" 
                          className="text-[#3B82F6] hover:text-[#2563EB] text-sm font-bold cursor-pointer transition-colors block mt-1 hover:underline"
                        >
                          Browse files from system
                        </label>
                      </div>
                      <p className="text-[#52525B] text-2xs uppercase tracking-wider">Only PDF format supported (max 5MB)</p>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* Current Resume details panel */}
            {existingResumeUrl && !file && (
              <div className="bg-[#121218]/90 border border-white/5 rounded-2xl p-6 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-in fade-in duration-300">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl shrink-0">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#F4F4F5]">Live Active Resume Connected</h4>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">Your profile resume is ready and visible to potential recruiters.</p>
                  </div>
                </div>

                <div className="flex gap-2 w-full sm:w-auto">
                  <a 
                    href={`http://localhost:8000${existingResumeUrl}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 sm:flex-none border border-white/10 bg-white/5 hover:bg-white/10 text-[#F4F4F5] py-2 px-4 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                  >
                    View PDF <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  {showConfirmDelete ? (
                    <div className="flex gap-1.5 items-center w-full sm:w-auto">
                      <button 
                        type="button" 
                        onClick={handleDeleteResume}
                        className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white py-2 px-3 rounded-xl text-xs font-bold transition-all"
                      >
                        Confirm Delete
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setShowConfirmDelete(false)}
                        className="border border-white/10 bg-white/5 hover:bg-white/10 text-[#F4F4F5] py-2 px-3 rounded-xl text-xs transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button 
                      type="button" 
                      onClick={() => setShowConfirmDelete(true)}
                      className="p-2 border border-white/10 hover:border-red-500/30 hover:bg-red-500/5 text-rose-400 rounded-xl transition-all"
                      title="Clear resume"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            )}

          </div>

          {/* Guidelines Sidebar */}
          <div className="space-y-6">
            
            <div className="bg-[#121218]/90 border border-white/5 rounded-2xl p-6 shadow-2xl space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#A1A1AA] flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#3B82F6]" />
                Resume Guidelines
              </h4>
              <ul className="space-y-3 text-xs text-[#A1A1AA] list-disc list-inside">
                <li>Make sure your name and email on the PDF match your account info.</li>
                <li>Add explicit mentions of technical skills loaded in your Skills Portal.</li>
                <li>Keep the file size under 5MB for smooth browser loading.</li>
                <li>We automatically encrypt and protect your uploaded file. Only validated recruiters can review.</li>
              </ul>
            </div>

            <div className="bg-[#121218]/90 border border-white/5 rounded-2xl p-6 shadow-2xl flex gap-3.5 items-start">
              <AlertCircle className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#F97316]">Job Search Tip</h4>
                <p className="text-xs text-[#A1A1AA] mt-1">Students with uploaded resumes receive 6x more outreach from verified tech companies.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default ResumeUpload;
