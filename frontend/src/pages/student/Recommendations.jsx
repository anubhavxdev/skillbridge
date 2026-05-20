// src/pages/student/Recommendations.jsx

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Briefcase, Target, Sparkles, CheckCircle, AlertCircle, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { SkeletonList } from '../../components/Skeleton';

export const Recommendations = () => {
  const { api } = useAuth();
  const [recommendations, setRecommendations] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applyingId, setApplyingId] = useState(null);

  const fetchData = async () => {
    try {
      const recsRes = await api.get('/jobs/recommend');
      setRecommendations(recsRes.data);

      const savedRes = await api.get('/user/saved-jobs');
      setSavedJobs(savedRes.data);
    } catch (err) {
      toast.error('Failed to load personalized recommendations.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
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

  const handleToggleSaveJob = async (job) => {
    const isSaved = savedJobs.some(sj => sj.id === job.id);
    try {
      if (isSaved) {
        await api.delete(`/jobs/${job.id}/save`);
        setSavedJobs(savedJobs.filter(sj => sj.id !== job.id));
        toast.success('Job removed from saved list.');
      } else {
        await api.post(`/jobs/${job.id}/save`);
        setSavedJobs([...savedJobs, job]);
        toast.success('Job saved successfully.');
      }
    } catch (err) {
      toast.error('Failed to toggle bookmark.');
    }
  };

  const getMatchColor = (pct) => {
    if (pct >= 85) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    if (pct >= 60) return 'text-indigo-400 border-[#6366F1]/30 bg-[#6366F1]/10';
    return 'text-[#F97316] border-[#F97316]/30 bg-[#F97316]/10';
  };

  return (
    <div className="flex-1 bg-[#09090C] text-[#F4F4F5] py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading Pattern */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-[#3B82F6] to-[#6366F1] rounded-full" />
            <h2 className="text-2xl font-bold text-[#F4F4F5]">Personalized Job Matches</h2>
          </div>
          <span className="bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Skill-Matching AI Engine
          </span>
        </div>

        {/* Loading state */}
        {loading ? (
          <SkeletonList items={3} />
        ) : recommendations.length === 0 ? (
          /* Empty State Pattern */
          <div className="bg-[#121218]/90 border border-white/5 rounded-3xl p-12 text-center flex flex-col items-center justify-center max-w-xl mx-auto my-8">
            <div className="bg-white/5 rounded-2xl p-4 inline-block mb-4">
              <Target className="w-12 h-12 text-[#A1A1AA]" />
            </div>
            <h3 className="text-[#F4F4F5] font-semibold text-lg">No recommended jobs</h3>
            <p className="text-[#A1A1AA] text-sm mt-2 max-w-sm">We couldn't compute job recommendations. Head over to the Skill Profile Builder and list your abilities to instantly get matched.</p>
            <Link 
              to="/student/skills"
              className="mt-6 bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98] inline-block"
            >
              Update Skills Now
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* Info bar on matches */}
            <div className="bg-[#1A1A24]/60 border border-white/5 p-4 rounded-2xl flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-[#6366F1] shrink-0" />
              <p className="text-xs text-[#A1A1AA]">
                Matches are compiled based on how closely your <Link to="/student/skills" className="text-[#3B82F6] underline font-bold">Skills Profile</Link> correlates with recruiters' listed requirements. Overcome gaps to boost scores!
              </p>
            </div>

            <div className="divide-y divide-white/5 bg-[#121218]/90 border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
              {recommendations.map((job) => {
                const isSaved = savedJobs.some(sj => sj.id === job.id);
                const pct = job.match_percentage || 0;
                
                return (
                  <div 
                    key={job.id} 
                    className="p-6 hover:bg-white/[0.01] transition-colors flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 flex-wrap">
                        <Link 
                          to={`/jobs/${job.id}`}
                          className="text-lg font-bold text-[#F4F4F5] hover:text-[#3B82F6] transition-colors truncate"
                        >
                          {job.title}
                        </Link>
                        <span className={`border text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shrink-0 ${getMatchColor(pct)}`}>
                          <CheckCircle className="w-3.5 h-3.5" /> {pct}% Match
                        </span>
                      </div>
                      
                      <p className="text-sm text-[#A1A1AA] mt-1.5 flex items-center gap-2 flex-wrap">
                        <span>{job.company_name || 'SkillBridge Partner'}</span>
                        <span className="text-white/10">&bull;</span>
                        <span>{job.location}</span>
                        <span className="text-white/10">&bull;</span>
                        <span className="text-[#F97316] font-bold">{job.salary}</span>
                      </p>

                      {/* Skill Gap Alert */}
                      {job.skill_gap && (
                        <div className="mt-4 flex items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/5 max-w-lg">
                          <AlertCircle className="w-4 h-4 text-[#F97316] shrink-0" />
                          <p className="text-2xs text-[#A1A1AA]">
                            <span className="font-bold text-[#F97316] uppercase">Skill Gap:</span> missing {job.skill_gap}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
                      {/* Heart Save Bookmark */}
                      <button 
                        type="button" 
                        onClick={() => handleToggleSaveJob(job)}
                        className={`p-3 border rounded-xl transition-all ${
                          isSaved 
                            ? 'bg-rose-500/10 border-rose-500/30 text-rose-400 hover:bg-rose-500/20' 
                            : 'bg-white/5 border-white/10 hover:border-rose-500/30 text-[#A1A1AA] hover:text-rose-400'
                        }`}
                        title={isSaved ? "Remove bookmark" : "Bookmark Job"}
                      >
                        <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>

                      {/* Apply trigger */}
                      <button 
                        type="button" 
                        onClick={() => handleApply(job.id)}
                        disabled={applyingId === job.id}
                        className="flex-1 md:flex-none bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl font-bold transition-all shadow-md shadow-[#3B82F6]/25 hover:scale-[1.02] flex items-center justify-center gap-2"
                      >
                        {applyingId === job.id ? 'Applying...' : <>Apply Now <ArrowRight className="w-4 h-4" /></>}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default Recommendations;
