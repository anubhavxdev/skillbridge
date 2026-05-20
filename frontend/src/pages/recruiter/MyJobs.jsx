// src/pages/recruiter/MyJobs.jsx

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Briefcase, Power, Edit3, Trash2, X, Check, MapPin, DollarSign, Target } from 'lucide-react';
import toast from 'react-hot-toast';
import { SkeletonList } from '../../components/Skeleton';

export const MyJobs = () => {
  const { user, api } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit Job Modal states
  const [showEditModal, setShowEditModal] = useState(false);
  const [editJobId, setEditJobId] = useState(null);
  const [isSubmittingEdit, setIsSubmittingEdit] = useState(false);
  const [editFormData, setEditFormData] = useState({
    title: '',
    description: '',
    required_skills: '',
    location: '',
    salary: ''
  });

  // Delete confirm state
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const fetchJobs = async () => {
    try {
      const res = await api.get('/jobs');
      // Filter list to only show postings created by the current recruiter
      const myJobs = res.data.filter(job => job.recruiter_id === user.id);
      setJobs(myJobs);
    } catch (err) {
      toast.error('Failed to load your job postings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [api, user.id]);

  const handleToggleStatus = async (jobId) => {
    try {
      await api.put(`/jobs/${jobId}/toggle-status`);
      toast.success('Job listing status toggled successfully.');
      setJobs(jobs.map(job => 
        job.id === jobId 
          ? { ...job, status: job.status === 'open' ? 'closed' : 'open' } 
          : job
      ));
    } catch (err) {
      toast.error('Failed to toggle status.');
    }
  };

  const handleEditClick = (job) => {
    setEditJobId(job.id);
    setEditFormData({
      title: job.title || '',
      description: job.description || '',
      required_skills: job.required_skills || '',
      location: job.location || '',
      salary: job.salary || ''
    });
    setShowEditModal(true);
  };

  const handleUpdateJob = async (e) => {
    e.preventDefault();
    setIsSubmittingEdit(true);
    try {
      await api.put(`/jobs/${editJobId}`, editFormData);
      toast.success('Job details updated successfully!');
      setShowEditModal(false);
      setEditJobId(null);
      fetchJobs();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update job details.');
    } finally {
      setIsSubmittingEdit(false);
    }
  };

  const handleDeleteJob = async (jobId) => {
    try {
      await api.delete(`/jobs/${jobId}`);
      toast.success('Job posting permanently deleted.');
      setJobs(jobs.filter(job => job.id !== jobId));
      setDeleteConfirmId(null);
    } catch (err) {
      toast.error('Failed to delete job posting.');
    }
  };

  return (
    <div className="flex-1 bg-[#09090C] text-[#F4F4F5] py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading Pattern */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-[#3B82F6] to-[#6366F1] rounded-full" />
            <h2 className="text-2xl font-bold text-[#F4F4F5]">My Job Openings</h2>
          </div>
        </div>

        {/* Loading / Cards content */}
        {loading ? (
          <SkeletonList items={3} />
        ) : jobs.length === 0 ? (
          /* Empty State Pattern */
          <div className="bg-[#121218]/90 border border-white/5 rounded-3xl p-12 text-center flex flex-col items-center justify-center max-w-xl mx-auto my-8">
            <div className="bg-white/5 rounded-2xl p-4 inline-block mb-4">
              <Briefcase className="w-12 h-12 text-[#A1A1AA]" />
            </div>
            <h3 className="text-[#F4F4F5] font-semibold text-lg">No job postings yet</h3>
            <p className="text-[#A1A1AA] text-sm mt-2 max-w-sm">Publish new technical opportunities and reach qualified Skill India candidates instantly.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {jobs.map((job) => {
              const isOpen = job.status === 'open';

              return (
                <div 
                  key={job.id}
                  className="bg-[#121218]/90 border border-white/5 hover:border-white/10 hover:shadow-[#3B82F6]/5 p-6 rounded-2xl shadow-2xl transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h4 className="text-lg font-bold text-[#F4F4F5]">{job.title}</h4>
                      <span className={`text-2xs font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                        isOpen 
                          ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' 
                          : 'bg-white/5 border border-white/10 text-[#A1A1AA]'
                      }`}>
                        {job.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 mt-2.5 flex-wrap text-xs text-[#A1A1AA]">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" /> {job.location}
                      </span>
                      <span className="flex items-center gap-1 text-[#F97316] font-bold">
                        <DollarSign className="w-3.5 h-3.5" /> {job.salary}
                      </span>
                    </div>

                    {job.required_skills && (
                      <div className="mt-3 flex flex-wrap gap-1">
                        {job.required_skills.split(',').map((skill, idx) => (
                          <span key={idx} className="bg-white/5 border border-white/10 text-2xs px-2 py-0.5 rounded text-[#A1A1AA]">
                            {skill.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Actions column */}
                  <div className="flex items-center gap-3 w-full md:w-auto shrink-0 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6 justify-end">
                    
                    {/* Status Power switch */}
                    <button 
                      type="button"
                      onClick={() => handleToggleStatus(job.id)}
                      className={`p-2.5 rounded-xl border transition-all flex items-center justify-center ${
                        isOpen 
                          ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400 hover:bg-emerald-500/10' 
                          : 'border-white/10 bg-white/5 text-[#A1A1AA] hover:bg-white/10'
                      }`}
                      title={isOpen ? "Close Job Posting" : "Open Job Posting"}
                    >
                      <Power className="w-4 h-4" />
                    </button>

                    {/* Edit trigger */}
                    <button 
                      type="button"
                      onClick={() => handleEditClick(job)}
                      className="p-2.5 border border-white/10 bg-white/5 text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-white/10 rounded-xl transition-all flex items-center justify-center"
                      title="Edit Job Details"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>

                    {/* Delete Confirm inline workflow */}
                    {deleteConfirmId === job.id ? (
                      <div className="flex items-center gap-1.5 animate-in fade-in duration-200">
                        <button 
                          onClick={() => handleDeleteJob(job.id)}
                          className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white text-xs font-bold py-2 px-3 rounded-xl transition-all"
                        >
                          Confirm
                        </button>
                        <button 
                          onClick={() => setDeleteConfirmId(null)}
                          className="border border-white/10 bg-white/5 hover:bg-white/10 text-[#F4F4F5] text-xs font-semibold py-2 px-3 rounded-xl transition-all"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button 
                        type="button"
                        onClick={() => setDeleteConfirmId(job.id)}
                        className="p-2.5 border border-white/10 hover:border-red-500/30 hover:bg-red-500/5 text-rose-400 rounded-xl transition-all flex items-center justify-center"
                        title="Delete Job posting"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}

                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* EDIT MODAL PATTERN EXACTLY */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#121218] border border-white/10 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#F4F4F5] flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#3B82F6]" /> Edit Job Details
              </h3>
              <button 
                onClick={() => { setShowEditModal(false); setEditJobId(null); }}
                className="text-[#A1A1AA] hover:text-[#F4F4F5] p-1.5 rounded-lg hover:bg-white/5 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <form id="edit-job-form" className="px-6 py-5 overflow-y-auto space-y-4" onSubmit={handleUpdateJob}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="col-span-1 sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-2">Job Opening Title</label>
                  <input 
                    type="text" 
                    required 
                    value={editFormData.title} 
                    onChange={(e) => setEditFormData({...editFormData, title: e.target.value})} 
                    className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none" 
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-2">Location</label>
                  <input 
                    type="text" 
                    required 
                    value={editFormData.location} 
                    onChange={(e) => setEditFormData({...editFormData, location: e.target.value})} 
                    className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-2">Salary range</label>
                  <input 
                    type="text" 
                    required 
                    value={editFormData.salary} 
                    onChange={(e) => setEditFormData({...editFormData, salary: e.target.value})} 
                    className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none" 
                  />
                </div>

                <div className="col-span-1 sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-2">Required Skills (comma separated)</label>
                  <input 
                    type="text" 
                    required 
                    value={editFormData.required_skills} 
                    onChange={(e) => setEditFormData({...editFormData, required_skills: e.target.value})} 
                    className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none" 
                  />
                </div>

                <div className="col-span-1 sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-2">Job Description</label>
                  <textarea 
                    required 
                    rows="5" 
                    value={editFormData.description} 
                    onChange={(e) => setEditFormData({...editFormData, description: e.target.value})} 
                    className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none resize-none" 
                  />
                </div>
              </div>
            </form>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-white/5 flex justify-end gap-3 bg-[#0D0D12]">
              <button 
                type="button" 
                onClick={() => { setShowEditModal(false); setEditJobId(null); }}
                className="border border-white/10 bg-white/5 hover:bg-white/10 text-[#F4F4F5] py-2.5 px-6 rounded-xl font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                form="edit-job-form"
                disabled={isSubmittingEdit}
                className="bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98]"
              >
                {isSubmittingEdit ? 'Saving Changes...' : 'Save Job Details'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default MyJobs;
