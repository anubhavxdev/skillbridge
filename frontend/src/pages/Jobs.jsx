// src/pages/Jobs.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, MapPin, DollarSign, Briefcase, Heart, Filter, CheckSquare, Square, X, Award } from 'lucide-react';
import { SkeletonList } from '../components/Skeleton';
import toast from 'react-hot-toast';

export const Jobs = () => {
  const { user, api } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Search and filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [maxSalary, setMaxSalary] = useState(25); // In Lakhs (LPA)
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Dynamic filter lists derived from jobs
  const [locations, setLocations] = useState(['All']);
  const [skillsList, setSkillsList] = useState([]);
  const [savingId, setSavingId] = useState(null);
  const [applyingId, setApplyingId] = useState(null);

  const fetchJobsData = async () => {
    try {
      const jobsRes = await api.get('/jobs');
      setJobs(jobsRes.data);

      // Derive unique locations
      const uniqueLocations = ['All', ...new Set(jobsRes.data.map((j) => j.location).filter(Boolean))];
      setLocations(uniqueLocations);

      // Derive unique skills list
      const allSkills = new Set();
      jobsRes.data.forEach((j) => {
        if (j.required_skills) {
          j.required_skills.split(',').forEach((s) => allSkills.add(s.trim()));
        }
      });
      setSkillsList(Array.from(allSkills));

      // Fetch saved jobs if logged in as student
      if (user && user.role === 'student') {
        const savedRes = await api.get('/user/saved-jobs');
        setSavedJobs(savedRes.data.map((sj) => sj.id));
      }
    } catch (err) {
      toast.error('Failed to load job listings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobsData();
  }, [api, user]);

  const handleToggleSave = async (jobId) => {
    if (!user) {
      toast.error('Please log in as a student to save jobs!');
      navigate('/login');
      return;
    }

    if (user.role !== 'student') {
      toast.error('Only students can save jobs!');
      return;
    }

    setSavingId(jobId);
    const isSaved = savedJobs.includes(jobId);

    try {
      if (isSaved) {
        await api.delete(`/jobs/${jobId}/save`);
        setSavedJobs((prev) => prev.filter((id) => id !== jobId));
        toast.success('Removed from saved list');
      } else {
        await api.post(`/jobs/${jobId}/save`);
        setSavedJobs((prev) => [...prev, jobId]);
        toast.success('Job saved successfully!');
      }
    } catch (err) {
      toast.error('Failed to update job status');
    } finally {
      setSavingId(null);
    }
  };

  const handleApply = async (jobId) => {
    if (!user) {
      toast.error('Please log in as a student to apply!');
      navigate('/login');
      return;
    }

    if (user.role !== 'student') {
      toast.error('Only students can apply for jobs!');
      return;
    }

    setApplyingId(jobId);
    try {
      await api.post('/applications', { job_posting_id: jobId });
      toast.success('Application submitted successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit application');
    } finally {
      setApplyingId(null);
    }
  };

  const handleSkillCheckbox = (skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  // Filtration logic
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.company && job.company.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesLocation = selectedLocation === 'All' || job.location === selectedLocation;

    // Skill filter check (matches if selected skills list is empty OR has overlap)
    const jobSkills = job.required_skills ? job.required_skills.split(',').map((s) => s.trim()) : [];
    const matchesSkills =
      selectedSkills.length === 0 ||
      selectedSkills.some((s) => jobSkills.includes(s));

    // Simple salary parser (estimates Lakhs)
    let salaryValue = 5; // fallback
    if (job.salary) {
      const match = job.salary.match(/(\d+)/);
      if (match) salaryValue = parseInt(match[0]);
    }
    const matchesSalary = salaryValue <= maxSalary;

    return matchesSearch && matchesLocation && matchesSkills && matchesSalary;
  });

  return (
    <div className="relative min-h-screen bg-[#09090C] py-12 px-4 sm:px-6 lg:px-8 text-[#F4F4F5]">
      {/* Background Glow */}
      <div className="absolute top-1/4 right-1/4 pointer-events-none w-96 h-96 bg-[#F97316]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 pointer-events-none w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-8 bg-gradient-to-b from-[#F97316] to-[#EA580C] rounded-full" />
          <h2 className="text-2xl font-bold text-[#F4F4F5]">National Opportunity Board</h2>
        </div>

        {/* Search header panel */}
        <div className="bg-[#121218]/90 border border-white/5 rounded-3xl p-6 mb-8 shadow-2xl flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
              <Search className="h-4.5 w-4.5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl pl-11 pr-4 py-2.5 w-full outline-none text-sm"
              placeholder="Search by title or company..."
            />
          </div>

          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="md:hidden w-full flex items-center justify-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-[#F4F4F5] py-2.5 px-6 rounded-xl text-sm font-semibold transition-all"
          >
            <Filter className="h-4 w-4" /> Filters
          </button>
        </div>

        {/* Layout Grid */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar Filter (Desktop) */}
          <aside className={`w-full lg:w-72 bg-[#121218]/90 border border-white/5 rounded-3xl p-6 shadow-2xl h-fit lg:sticky lg:top-24 ${
            showMobileFilters ? 'block' : 'hidden lg:block'
          }`}>
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm font-bold text-[#F4F4F5] uppercase tracking-wider">Refine Options</span>
              <button
                onClick={() => {
                  setSelectedLocation('All');
                  setSelectedSkills([]);
                  setMaxSalary(25);
                  setShowMobileFilters(false);
                }}
                className="text-[10px] font-bold text-[#3B82F6] hover:text-[#6366F1] uppercase"
              >
                Clear All
              </button>
            </div>

            <div className="space-y-6">
              {/* Location Filter */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider">Location</label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none text-sm cursor-pointer"
                >
                  {locations.map((loc) => (
                    <option key={loc} value={loc} className="bg-[#121218]">
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              {/* Salary Range (LPA Slider) */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                  <span>Max Salary</span>
                  <span className="text-[#F97316] font-bold">{maxSalary} LPA</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="40"
                  value={maxSalary}
                  onChange={(e) => setMaxSalary(parseInt(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#F97316]"
                />
              </div>

              {/* Skills Checkboxes */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider">Skills Required</label>
                <div className="flex flex-col gap-2 max-h-48 overflow-y-auto custom-scrollbar pr-1">
                  {skillsList.map((skill) => {
                    const checked = selectedSkills.includes(skill);
                    return (
                      <button
                        key={skill}
                        onClick={() => handleSkillCheckbox(skill)}
                        className="flex items-center gap-2.5 text-left text-xs font-semibold text-[#A1A1AA] hover:text-[#F4F4F5] transition-all"
                      >
                        {checked ? (
                          <CheckSquare className="h-4 w-4 text-[#3B82F6]" />
                        ) : (
                          <Square className="h-4 w-4 text-gray-600" />
                        )}
                        <span>{skill}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* Right Listings Feed */}
          <main className="flex-1">
            {loading ? (
              <SkeletonList items={4} />
            ) : filteredJobs.length === 0 ? (
              /* Empty State */
              <div className="text-center py-16 bg-[#121218]/50 border border-white/5 rounded-3xl p-8 max-w-lg mx-auto">
                <div className="bg-white/5 rounded-2xl p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-8 w-8 text-[#A1A1AA]" />
                </div>
                <h3 className="text-[#F4F4F5] font-semibold text-lg">No matches found</h3>
                <p className="text-[#A1A1AA] text-sm mt-2">
                  No active openings match your current search constraints or skill criteria. Try adjusting the salary slider or check a different location.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {filteredJobs.map((job) => {
                  const isSaved = savedJobs.includes(job.id);
                  return (
                    <div
                      key={job.id}
                      className="bg-[#121218]/90 backdrop-blur-xl border border-white/5 rounded-2xl p-6 shadow-2xl hover:border-white/10 hover:shadow-[#3B82F6]/5 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2.5 mb-2.5">
                          <h3 className="text-lg font-bold text-[#F4F4F5] group-hover:text-[#3B82F6] transition-colors">
                            <Link to={`/jobs/${job.id}`}>{job.title}</Link>
                          </h3>
                          <span className="bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                            {job.job_type || 'Full Time'}
                          </span>
                        </div>
                        <p className="text-xs text-[#A1A1AA] font-semibold mb-4">{job.company || 'Skill India Partner'}</p>

                        <div className="flex flex-wrap gap-4 text-xs text-[#A1A1AA] mb-4">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-gray-500" />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-3.5 w-3.5 text-gray-500" />
                            <span>{job.salary}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {job.required_skills?.split(',').map((skill, idx) => (
                            <span
                              key={idx}
                              className="bg-white/5 border border-white/10 text-[#A1A1AA] text-[10px] font-bold px-2 py-0.5 rounded-md uppercase"
                            >
                              {skill.trim()}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-3 w-full md:w-auto shrink-0 border-t border-white/5 pt-4 md:pt-0 md:border-t-0">
                        {/* Save Toggle */}
                        <button
                          onClick={() => handleToggleSave(job.id)}
                          disabled={savingId === job.id}
                          className={`p-2.5 rounded-xl border transition-all ${
                            isSaved
                              ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                              : 'border-white/10 bg-white/5 text-[#A1A1AA] hover:text-rose-400 hover:border-rose-500/30'
                          }`}
                          title={isSaved ? 'Remove from saved' : 'Save Job'}
                        >
                          <Heart className={`h-4.5 w-4.5 ${isSaved ? 'fill-current' : ''}`} />
                        </button>

                        <button
                          onClick={() => handleApply(job.id)}
                          disabled={applyingId === job.id}
                          className="flex-1 md:flex-none bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5"
                        >
                          {applyingId === job.id ? 'Applying...' : 'Apply Now'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Jobs;
