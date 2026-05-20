// src/pages/JobDetail.jsx

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, MapPin, DollarSign, Briefcase, Calendar, Heart, ShieldAlert, Award, ChevronRight } from 'lucide-react';
import Skeleton from '../components/Skeleton';
import toast from 'react-hot-toast';

export const JobDetail = () => {
  const { id } = useParams();
  const { user, api } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    const fetchJobDetail = async () => {
      try {
        const [jobRes, savedRes] = await Promise.all([
          api.get(`/jobs/${id}`),
          user && user.role === 'student' ? api.get('/user/saved-jobs') : Promise.resolve({ data: [] }),
        ]);

        setJob(jobRes.data);
        
        if (user && user.role === 'student') {
          const savedIds = savedRes.data.map((sj) => sj.id);
          setIsSaved(savedIds.includes(parseInt(id)));
        }
      } catch (err) {
        toast.error('Failed to load job details');
        navigate('/jobs');
      } finally {
        setLoading(false);
      }
    };
    fetchJobDetail();
  }, [id, api, user, navigate]);

  const handleToggleSave = async () => {
    if (!user) {
      toast.error('Please log in to save jobs!');
      navigate('/login');
      return;
    }

    if (user.role !== 'student') {
      toast.error('Only students can save jobs!');
      return;
    }

    setSaving(true);
    try {
      if (isSaved) {
        await api.delete(`/jobs/${id}/save`);
        setIsSaved(false);
        toast.success('Job removed from saved list');
      } else {
        await api.post(`/jobs/${id}/save`);
        setIsSaved(true);
        toast.success('Job bookmarked for later');
      }
    } catch (err) {
      toast.error('Failed to update bookmark');
    } finally {
      setSaving(false);
    }
  };

  const handleApply = async () => {
    if (!user) {
      toast.error('Please log in to apply for jobs!');
      navigate('/login');
      return;
    }

    if (user.role !== 'student') {
      toast.error('Only students can apply for jobs!');
      return;
    }

    setApplying(true);
    try {
      await api.post('/applications', { job_posting_id: parseInt(id) });
      toast.success('Application submitted successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit application');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-[#F4F4F5]">
        <div className="flex flex-col gap-6">
          <Skeleton height="24px" width="100px" />
          <div className="bg-[#121218]/90 border border-white/5 rounded-3xl p-8 flex flex-col gap-4">
            <Skeleton height="36px" width="60%" />
            <Skeleton height="20px" width="30%" />
            <div className="flex gap-4 mt-2">
              <Skeleton height="28px" width="120px" />
              <Skeleton height="28px" width="120px" />
            </div>
            <div className="border-t border-white/5 pt-6 mt-4 flex flex-col gap-3">
              <Skeleton height="20px" width="100%" />
              <Skeleton height="20px" width="95%" />
              <Skeleton height="20px" width="80%" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!job) return null;

  return (
    <div className="relative min-h-screen bg-[#09090C] py-12 px-4 sm:px-6 lg:px-8 text-[#F4F4F5]">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 pointer-events-none w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 pointer-events-none w-96 h-96 bg-[#F97316]/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-8">
          <Link to="/jobs" className="hover:text-[#F4F4F5] transition-colors flex items-center gap-1.5">
            <ArrowLeft className="h-4 w-4" /> Opportunities
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-600" />
          <span className="text-[#F4F4F5] max-w-[150px] truncate">{job.title}</span>
        </div>

        {/* Content Box */}
        <div className="bg-[#121218]/90 backdrop-blur-xl border border-white/5 rounded-3xl p-6 sm:p-8 shadow-2xl">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-6 border-b border-white/5 mb-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F4F4F5] leading-tight">
                  {job.title}
                </h1>
                <span className="bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6] text-xs font-bold px-2.5 py-0.5 rounded-full uppercase">
                  {job.job_type || 'Full Time'}
                </span>
              </div>
              <p className="text-sm font-bold text-[#A1A1AA]">{job.company || 'SkillBridge Hiring Partner'}</p>
            </div>

            <div className="flex gap-3 w-full sm:w-auto">
              {/* Bookmark Toggle */}
              <button
                onClick={handleToggleSave}
                disabled={saving}
                className={`p-3 rounded-xl border transition-all ${
                  isSaved
                    ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                    : 'border-white/10 bg-white/5 text-[#A1A1AA] hover:text-rose-400 hover:border-rose-500/30'
                }`}
                title={isSaved ? 'Remove from saved' : 'Save Job'}
              >
                <Heart className={`h-5 w-5 ${isSaved ? 'fill-current' : ''}`} />
              </button>

              <button
                onClick={handleApply}
                disabled={applying}
                className="flex-1 sm:flex-none bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-3 px-8 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-1.5 text-sm"
              >
                {applying ? 'Submitting...' : 'Apply for Role'}
              </button>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 bg-[#1A1A24]/40 border border-white/5 rounded-2xl p-4">
            <div className="flex items-center gap-3 text-[#A1A1AA]">
              <MapPin className="h-5 w-5 text-gray-500 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Location</span>
                <span className="text-sm font-semibold text-[#F4F4F5]">{job.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-[#A1A1AA]">
              <DollarSign className="h-5 w-5 text-gray-500 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Compensation</span>
                <span className="text-sm font-semibold text-[#F4F4F5]">{job.salary}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-[#A1A1AA]">
              <Calendar className="h-5 w-5 text-gray-500 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Posted On</span>
                <span className="text-sm font-semibold text-[#F4F4F5]">
                  {job.created_at ? new Date(job.created_at).toLocaleDateString() : 'Active Opportunity'}
                </span>
              </div>
            </div>
          </div>

          {/* Required Skills Section */}
          <div className="mb-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-3">Required Technical Skills</h3>
            <div className="flex flex-wrap gap-2">
              {job.required_skills?.split(',').map((skill, idx) => (
                <span
                  key={idx}
                  className="bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6] text-xs font-bold px-3 py-1 rounded-full uppercase"
                >
                  {skill.trim()}
                </span>
              ))}
            </div>
          </div>

          {/* Description Section */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-3">Job Description & Scope</h3>
            <p className="text-sm text-[#A1A1AA] leading-relaxed whitespace-pre-wrap">
              {job.description}
            </p>
          </div>

          {/* Government Branding Note */}
          <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-[10px] text-gray-500 flex items-center gap-1">
              <Award className="h-4 w-4 text-[#F97316]" /> Skill India Initiative Partnered Employer
            </span>
            <span className="text-[10px] text-[#A1A1AA] font-bold">Ref Code: NCS-JOB-{job.id}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
