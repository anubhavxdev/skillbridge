// src/pages/student/SkillBuilder.jsx

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Target, Plus, X, ChevronRight, Sparkles, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import Skeleton from '../../components/Skeleton';

export const SkillBuilder = () => {
  const { user, api } = useAuth();
  const [skills, setSkills] = useState([]);
  const [inputSkill, setInputSkill] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Recommendations preview based on skills
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(false);

  // Suggested popular skills
  const popularSuggestions = [
    'React', 'Node.js', 'TypeScript', 'Python', 'Tailwind CSS', 
    'SQL', 'Git', 'Data Analysis', 'Docker', 'Machine Learning', 
    'REST APIs', 'UI/UX Design', 'Communication', 'Agile'
  ];

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await api.get('/auth/user');
        const userSkills = response.data.skills;
        if (userSkills) {
          setSkills(userSkills.split(',').map(s => s.trim()).filter(Boolean));
        }
      } catch (err) {
        toast.error('Failed to load skills.');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [api]);

  // When skills list changes, fetch a preview of matching jobs
  useEffect(() => {
    if (loading) return;
    const fetchJobPreview = async () => {
      setLoadingJobs(true);
      try {
        const jobsRes = await api.get('/jobs/recommend');
        setRecommendedJobs(jobsRes.data.slice(0, 3));
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingJobs(false);
      }
    };
    fetchJobPreview();
  }, [skills, loading, api]);

  const handleAddSkill = () => {
    const trimmed = inputSkill.trim();
    if (!trimmed) return;
    if (skills.includes(trimmed)) {
      toast.error('Skill already exists!');
      return;
    }
    setSkills([...skills, trimmed]);
    setInputSkill('');
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleSuggestClick = (suggested) => {
    if (skills.includes(suggested)) {
      toast.error('Skill already added!');
      return;
    }
    setSkills([...skills, suggested]);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const skillsStr = skills.join(', ');
      await api.put('/user/skills', { skills: skillsStr });
      if (user) {
        user.skills = skillsStr;
      }
      toast.success('Skills updated successfully!');
    } catch (err) {
      toast.error('Failed to update skills.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex-1 bg-[#09090C] text-[#F4F4F5] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading Pattern */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-8 bg-gradient-to-b from-[#3B82F6] to-[#6366F1] rounded-full" />
          <h2 className="text-2xl font-bold text-[#F4F4F5]">Skill Profile Builder</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Tag Editor (Span 2) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#121218]/90 border border-white/5 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#3B82F6]/5 rounded-full blur-3xl pointer-events-none" />
              
              <h3 className="text-lg font-bold text-[#F4F4F5] flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-[#3B82F6]" />
                Manage Your Core Skills
              </h3>
              <p className="text-sm text-[#A1A1AA] mb-6">Add tags matching your professional capabilities. We use these tags to match you with top job listings and recommend Skill India training programs.</p>

              {loading ? (
                <div className="space-y-4">
                  <Skeleton height="45px" width="100%" />
                  <div className="flex gap-2">
                    <Skeleton height="32px" width="80px" borderRadius="9999px" />
                    <Skeleton height="32px" width="100px" borderRadius="9999px" />
                    <Skeleton height="32px" width="60px" borderRadius="9999px" />
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Tag input group */}
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={inputSkill}
                      onChange={(e) => setInputSkill(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(); } }}
                      placeholder="Type a skill and press Enter (e.g., Python)"
                      className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none"
                    />
                    <button 
                      type="button" 
                      onClick={handleAddSkill}
                      className="bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6] hover:bg-[#3B82F6]/20 py-2.5 px-4 rounded-xl font-bold transition-all flex items-center justify-center shrink-0"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Active Skills area */}
                  <div className="min-h-[140px] p-5 bg-[#0D0D12] border border-white/5 rounded-2xl flex flex-wrap gap-2 items-start content-start">
                    {skills.length === 0 ? (
                      <div className="w-full text-center py-6 text-[#52525B] text-sm italic">
                        No skills listed in your profile. Add some above or click popular suggestions below.
                      </div>
                    ) : (
                      skills.map((skill, index) => (
                        <span 
                          key={index} 
                          className="bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6] text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all hover:border-[#3B82F6]/60"
                        >
                          {skill}
                          <button 
                            type="button" 
                            onClick={() => handleRemoveSkill(skill)}
                            className="hover:text-red-400 p-0.5 rounded-full transition-colors"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </span>
                      ))
                    )}
                  </div>

                  {/* Quick Save button */}
                  <div className="flex justify-end pt-4 border-t border-white/5">
                    <button 
                      type="button" 
                      onClick={handleSave}
                      disabled={saving}
                      className="bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      {saving ? 'Updating...' : 'Save Profile Skills'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Popular Suggestions component */}
            <div className="bg-[#121218]/90 border border-white/5 rounded-2xl p-6 shadow-2xl">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#A1A1AA] mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#6366F1]" />
                Suggested Popular Skills
              </h4>
              <div className="flex flex-wrap gap-2">
                {popularSuggestions.map((suggested, idx) => {
                  const isAdded = skills.includes(suggested);
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAdded}
                      onClick={() => handleSuggestClick(suggested)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-full transition-all border ${
                        isAdded 
                        ? 'bg-white/5 border-white/5 text-[#52525B] cursor-not-allowed' 
                        : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 text-[#A1A1AA] hover:text-[#F4F4F5]'
                      }`}
                    >
                      +{suggested}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Matches & Analytics Sidebar */}
          <div className="space-y-6">
            
            {/* Stat Card Pattern */}
            <div className="bg-[#121218]/90 border border-white/5 rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-[#6366F1]/10 p-3 rounded-xl">
                  <Target className="w-6 h-6 text-[#6366F1]" />
                </div>
                <div>
                  <p className="text-[#A1A1AA] text-xs font-semibold uppercase tracking-wider">Skill Count</p>
                  <p className="text-[#F4F4F5] text-3xl font-extrabold">{skills.length}</p>
                </div>
              </div>
              <div className="w-full bg-[#0D0D12] h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-[#6366F1] h-full transition-all duration-300"
                  style={{ width: `${Math.min((skills.length / 10) * 100, 100)}%` }}
                />
              </div>
              <p className="text-xs text-[#A1A1AA] mt-2">
                {skills.length < 5 
                  ? '🎯 Add at least 5 skills to get extremely high job matches.' 
                  : '🔥 Great list! You are well-positioned for matching.'}
              </p>
            </div>

            {/* Recommended preview */}
            <div className="bg-[#121218]/90 border border-white/5 rounded-2xl p-6 shadow-2xl">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#A1A1AA] mb-4 flex items-center justify-between">
                <span>Recommendations preview</span>
                <ChevronRight className="w-4 h-4 text-[#A1A1AA]" />
              </h4>

              {loadingJobs ? (
                <div className="space-y-3">
                  <Skeleton height="50px" width="100%" />
                  <Skeleton height="50px" width="100%" />
                </div>
              ) : recommendedJobs.length === 0 ? (
                <div className="text-center py-6 text-xs text-[#52525B] italic">
                  Save some skills to fetch matching openings immediately.
                </div>
              ) : (
                <div className="space-y-3">
                  {recommendedJobs.map((job) => (
                    <div 
                      key={job.id} 
                      className="p-3 bg-[#0D0D12] border border-white/5 rounded-xl flex items-center justify-between"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#F4F4F5] truncate">{job.title}</p>
                        <p className="text-[#52525B] text-2xs mt-0.5 truncate">{job.location} &bull; {job.salary}</p>
                      </div>
                      <span className="shrink-0 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-2xs font-extrabold px-2 py-0.5 rounded-full">
                        {job.match_percentage}%
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default SkillBuilder;
