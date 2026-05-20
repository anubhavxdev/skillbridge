// src/pages/student/SavedJobs.jsx

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Heart, Briefcase, ArrowRight, Trash2, MapPin, DollarSign, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { SkeletonList } from '../../components/Skeleton';

export const SavedJobs = () => {
  const { api } = useAuth();
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applyingId, setApplyingId] = useState(null);

  const fetchSavedJobs = async () => {
    try {
      const res = await api.get('/user/saved-jobs');
      setSavedJobs(res.data);
    } catch (err) {
      toast.error('Failed to load saved jobs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSavedJobs();
  }, [api]);

  const handleApply = async (jobId) => {
    setApplyingId(jobId);
    try {
      await api.post('/applications', { job_posting_id: jobId });
      toast.success('Successfully applied for the job!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to apply.');
    } finally {
      setApplyingId(null);
    }
  };

  const handleRemoveSaved = async (jobId) => {
    try {
      await api.delete(`/jobs/${jobId}/save`);
      setSavedJobs(savedJobs.filter(j => j.id !== jobId));
      toast.success('Job removed from saved list.');
    } catch (err) {
      toast.error('Failed to remove job.');
    }
  };

  return (
    <div className="flex-1 bg-[#09090C] text-[#F4F4F5] py-8 sm:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading Pattern */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-[#3B82F6] to-[#6366F1] rounded-full" />
            <h2 className="text-2xl font-bold text-[#F4F4F5]">Bookmarked Jobs</h2>
          </div>
          <Link 
            to="/jobs"
            className="text-sm font-bold text-[#3B82F6] hover:text-[#2563EB] flex items-center gap-1.5 transition-colors"
          >
            Go to Job Board <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Loading / Cards rendering */}
        {loading ? (
          <SkeletonList items={3} />
        ) : savedJobs.length === 0 ? (
          /* Empty State Pattern */
          <div className="bg-[#121218]/90 border border-white/5 rounded-3xl p-12 text-center flex flex-col items-center justify-center max-w-xl mx-auto my-8">
            <div className="bg-white/5 rounded-2xl p-4 inline-block mb-4">
              <Heart className="w-12 h-12 text-[#A1A1AA] fill-none" />
            </div>
            <h3 className="text-[#F4F4F5] font-semibold text-lg">No bookmarked jobs</h3>
            <p className="text-[#A1A1AA] text-sm mt-2 max-w-sm">Keep track of openings that interest you. Click the heart icon on job detail views to save items here.</p>
            <Link 
              to="/jobs"
              className="mt-6 bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98] inline-block"
            >
              Browse Jobs
            </Link>
          </div>
        ) : (
          <div className="bg-[#121218]/90 border border-white/5 rounded-2xl overflow-hidden shadow-2xl divide-y divide-white/5">
            {savedJobs.map((job) => (
              <div 
                key={job.id} 
                className="p-6 hover:bg-white/[0.01] transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6"
              >
                <div className="flex-1 min-w-0">
                  <Link 
                    to={`/jobs/${job.id}`} 
                    className="text-lg font-bold text-[#F4F4F5] hover:text-[#3B82F6] transition-colors"
                  >
                    {job.title}
                  </Link>
                  <p className="text-sm text-[#A1A1AA] mt-1 font-medium">{job.company_name || 'SkillBridge Partner'}</p>
                  
                  <div className="flex items-center gap-4 mt-3 flex-wrap text-xs text-[#A1A1AA]">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1 text-[#F97316]">
                      <DollarSign className="w-3.5 h-3.5" /> <span className="font-semibold">{job.salary}</span>
                    </span>
                  </div>

                  {job.required_skills && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {job.required_skills.split(',').map((skill, index) => (
                        <span 
                          key={index}
                          className="bg-white/5 border border-white/10 text-[#A1A1AA] text-2xs font-bold px-2 py-0.5 rounded-full"
                        >
                          {skill.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Actions group */}
                <div className="flex items-center gap-3 w-full sm:w-auto shrink-0">
                  <button 
                    type="button"
                    onClick={() => handleRemoveSaved(job.id)}
                    className="p-3 border border-white/10 hover:border-rose-500/30 hover:bg-rose-500/5 text-[#A1A1AA] hover:text-rose-400 rounded-xl transition-all flex items-center justify-center"
                    title="Remove from saved"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <button 
                    type="button" 
                    onClick={() => handleApply(job.id)}
                    disabled={applyingId === job.id}
                    className="flex-1 sm:flex-none bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl font-bold transition-all shadow-md shadow-[#3B82F6]/25 hover:scale-[1.02] flex items-center justify-center gap-2"
                  >
                    {applyingId === job.id ? 'Applying...' : <>Apply <ArrowRight className="w-4 h-4" /></>}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default SavedJobs;
