// src/pages/recruiter/Dashboard.jsx

import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Users, Briefcase, PlusCircle, Check, FileText, ArrowRight, ArrowUpRight, CheckCircle, Clock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Skeleton from '../../components/Skeleton';

export const RecruiterDashboard = () => {
  const { user, api } = useAuth();
  const navigate = useNavigate();

  const [jobsCount, setJobsCount] = useState(0);
  const [activeJobsCount, setActiveJobsCount] = useState(0);
  const [applicantsCount, setApplicantsCount] = useState(0);
  const [recentApplicants, setRecentApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const [jobsRes, appsRes] = await Promise.all([
        api.get('/jobs'),
        api.get('/applications')
      ]);

      // Filter jobs posted by current recruiter
      const myJobs = jobsRes.data.filter(job => job.recruiter_id === user.id);
      setJobsCount(myJobs.length);
      setActiveJobsCount(myJobs.filter(j => j.status === 'open').length);

      // Filter applications for current recruiter's jobs
      const myApps = appsRes.data.filter(app => app.job_posting?.recruiter_id === user.id);
      setApplicantsCount(myApps.length);
      setRecentApplicants(myApps.slice(0, 4));

    } catch (err) {
      console.error('Failed to aggregate recruiter dashboard statistics', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [api, user.id]);

  if (loading) {
    return (
      <div className="flex-1 bg-[#09090C] text-[#F4F4F5] p-6 sm:p-12 animate-pulse">
        <div className="max-w-7xl mx-auto space-y-8">
          <Skeleton height="80px" width="40%" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <Skeleton height="120px" />
            <Skeleton height="120px" />
            <Skeleton height="120px" />
          </div>
          <Skeleton height="250px" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-[#09090C] text-[#F4F4F5] py-8 sm:py-12 relative overflow-hidden">
      
      {/* Background glow accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F97316]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top welcome panel */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F4F4F5]">Recruiter Command Center</h2>
            <p className="text-xs text-[#A1A1AA] mt-1">Hello {user?.name}, manage your listings and candidate pipelines in real time.</p>
          </div>

          <Link 
            to="/recruiter/post-job"
            className="flex items-center gap-2 bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98] shrink-0"
          >
            <PlusCircle className="w-4 h-4" /> Post a Job
          </Link>
        </div>

        {/* STAT CARDS PATTERN */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          
          {/* Total Jobs Stat */}
          <Link to="/recruiter/my-jobs" className="bg-[#121218]/90 border border-white/5 hover:border-white/10 hover:shadow-[#3B82F6]/5 rounded-2xl p-6 shadow-2xl transition-all group flex items-center gap-4.5">
            <div className="bg-[#3B82F6]/10 p-4 rounded-xl text-[#3B82F6] group-hover:bg-[#3B82F6]/20 transition-colors">
              <Briefcase className="w-8 h-8" />
            </div>
            <div>
              <p className="text-[#A1A1AA] text-xs font-semibold uppercase tracking-wider">Total Listings</p>
              <p className="text-[#F4F4F5] text-3xl font-extrabold mt-0.5">{jobsCount}</p>
              <span className="text-2xs text-[#A1A1AA] flex items-center gap-1 mt-1">
                <CheckCircle className="w-3 h-3 text-emerald-400" /> {activeJobsCount} Active
              </span>
            </div>
          </Link>

          {/* Total Applicants Stat */}
          <Link to="/recruiter/applicants" className="bg-[#121218]/90 border border-white/5 hover:border-white/10 hover:shadow-emerald-500/5 rounded-2xl p-6 shadow-2xl transition-all group flex items-center gap-4.5">
            <div className="bg-emerald-500/10 p-4 rounded-xl text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <p className="text-[#A1A1AA] text-xs font-semibold uppercase tracking-wider">Total Candidates</p>
              <p className="text-[#F4F4F5] text-3xl font-extrabold mt-0.5">{applicantsCount}</p>
              <span className="text-2xs text-[#A1A1AA] flex items-center gap-1 mt-1">
                <Clock className="w-3 h-3 text-[#6366F1]" /> pipeline review
              </span>
            </div>
          </Link>

          {/* Skill Bridge Match Banner */}
          <div className="bg-[#121218]/90 border border-white/5 rounded-2xl p-6 shadow-2xl flex items-center gap-4.5">
            <div className="bg-[#F97316]/10 p-4 rounded-xl text-[#F97316]">
              <Target className="w-8 h-8" />
            </div>
            <div>
              <p className="text-[#F97316] text-xs font-bold uppercase tracking-wider">Skill Bridge AI</p>
              <p className="text-[#F4F4F5] text-lg font-bold mt-0.5">Aligned Matching</p>
              <p className="text-2xs text-[#A1A1AA] mt-0.5">Automated screening matching student tags.</p>
            </div>
          </div>

        </div>

        {/* Recent Applicants Submissions Section */}
        <div className="bg-[#121218]/90 border border-white/5 rounded-3xl p-6 shadow-2xl">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="w-1 h-6 bg-gradient-to-b from-[#3B82F6] to-[#6366F1] rounded-full" />
              <h3 className="text-lg font-bold text-[#F4F4F5]">Recent Candidate Submissions</h3>
            </div>
            <Link to="/recruiter/applicants" className="text-xs font-semibold text-[#3B82F6] hover:underline flex items-center gap-1">
              All submissions <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentApplicants.length === 0 ? (
            /* Empty State Pattern */
            <div className="p-12 text-center bg-[#0D0D12] border border-white/5 rounded-2xl flex flex-col items-center justify-center">
              <Users className="w-10 h-10 text-[#52525B] mb-2 opacity-50" />
              <p className="text-[#A1A1AA] text-sm">No applications received yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto w-full border border-white/5 rounded-2xl bg-[#0D0D12]">
              <table className="w-full text-left border-collapse min-w-[650px]">
                <thead>
                  <tr className="bg-[#1A1A24]/60 text-[#A1A1AA] text-xs font-semibold uppercase tracking-wider border-b border-white/5">
                    <th className="px-5 py-3">Applicant Name</th>
                    <th className="px-5 py-3">Applied Position</th>
                    <th className="px-5 py-3">Resume</th>
                    <th className="px-5 py-3 text-right">Review Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {recentApplicants.map((app) => (
                    <tr key={app.id} className="hover:bg-white/[0.01] transition-colors">
                      <td className="px-5 py-3.5 text-sm font-bold text-[#F4F4F5]">
                        {app.student?.name || 'Unknown Candidate'}
                      </td>
                      <td className="px-5 py-3.5 text-xs text-[#A1A1AA]">
                        {app.job_posting?.title || 'Job Opening'}
                      </td>
                      <td className="px-5 py-3.5">
                        {app.resume_url ? (
                          <a 
                            href={`http://localhost:8000${app.resume_url}`} 
                            target="_blank" 
                            rel="noreferrer"
                            className="text-[#3B82F6] hover:text-[#2563EB] text-xs font-semibold flex items-center gap-1 hover:underline"
                          >
                            <FileText className="w-3.5 h-3.5" /> View PDF
                          </a>
                        ) : (
                          <span className="text-[#52525B] text-xs italic">Not uploaded</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <span className={`px-2.5 py-0.5 rounded-full text-2xs font-extrabold uppercase tracking-wider ${
                          app.status === 'shortlisted' ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' :
                          app.status === 'rejected' ? 'bg-rose-500/10 border border-rose-500/30 text-rose-400' :
                          'bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6]'
                        }`}>
                          {app.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default RecruiterDashboard;
