// src/pages/student/Applications.jsx

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FileText, ArrowRight, CheckCircle, ExternalLink, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { SkeletonTable } from '../../components/Skeleton';

export const Applications = () => {
  const { api } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    try {
      const res = await api.get('/applications');
      setApplications(res.data);
    } catch (err) {
      toast.error('Failed to load application history.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [api]);

  const getStatusBadge = (status) => {
    const term = status ? status.toLowerCase() : 'applied';
    if (term === 'shortlisted') {
      return (
        <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
          <CheckCircle className="w-3 h-3" /> Shortlisted
        </span>
      );
    }
    if (term === 'rejected') {
      return (
        <span className="bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
          Rejected
        </span>
      );
    }
    return (
      <span className="bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6] text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
        Applied
      </span>
    );
  };

  return (
    <div className="flex-1 bg-[#09090C] text-[#F4F4F5] py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading Pattern */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-[#3B82F6] to-[#6366F1] rounded-full" />
            <h2 className="text-2xl font-bold text-[#F4F4F5]">Application Tracker</h2>
          </div>
          <Link 
            to="/jobs"
            className="text-sm font-bold text-[#3B82F6] hover:text-[#2563EB] flex items-center gap-1.5 transition-colors"
          >
            Find More Openings <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Loading / Table view */}
        {loading ? (
          <SkeletonTable rows={4} />
        ) : applications.length === 0 ? (
          /* Empty State Pattern */
          <div className="bg-[#121218]/90 border border-white/5 rounded-3xl p-12 text-center flex flex-col items-center justify-center max-w-xl mx-auto my-8">
            <div className="bg-white/5 rounded-2xl p-4 inline-block mb-4">
              <FileText className="w-12 h-12 text-[#A1A1AA]" />
            </div>
            <h3 className="text-[#F4F4F5] font-semibold text-lg">No active applications</h3>
            <p className="text-[#A1A1AA] text-sm mt-2 max-w-sm">Track your tech job search in one dashboard. Apply to matching job openings and their statuses will load here.</p>
            <Link 
              to="/jobs"
              className="mt-6 bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98] inline-block"
            >
              Search Job Board
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto w-full border border-white/5 rounded-2xl bg-[#121218]/50">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-[#1A1A24]/60 text-[#A1A1AA] text-xs font-semibold uppercase tracking-wider">
                  <th className="px-6 py-4">Job Details</th>
                  <th className="px-6 py-4">Company</th>
                  <th className="px-6 py-4">Submission Date</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {applications.map((app) => {
                  const job = app.job_posting;
                  const dateStr = app.created_at 
                    ? new Date(app.created_at).toLocaleDateString(undefined, { 
                        year: 'numeric', month: 'short', day: 'numeric' 
                      })
                    : 'N/A';

                  return (
                    <tr 
                      key={app.id} 
                      className="border-b border-white/5 hover:bg-white/[0.01] transition-colors"
                    >
                      <td className="px-6 py-4.5">
                        {job ? (
                          <Link 
                            to={`/jobs/${job.id}`} 
                            className="font-bold text-[#F4F4F5] hover:text-[#3B82F6] transition-colors text-sm flex items-center gap-1.5 group"
                          >
                            {job.title}
                            <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#3B82F6]" />
                          </Link>
                        ) : (
                          <span className="text-[#A1A1AA] text-sm">Unknown / Deleted Job</span>
                        )}
                        {job?.salary && (
                          <p className="text-2xs text-[#F97316] font-extrabold mt-0.5">{job.salary}</p>
                        )}
                      </td>
                      <td className="px-6 py-4.5 text-sm text-[#F4F4F5]">
                        {job?.company_name || 'SkillBridge Partner'}
                      </td>
                      <td className="px-6 py-4.5 text-sm text-[#A1A1AA]">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#6366F1]" /> {dateStr}
                        </span>
                      </td>
                      <td className="px-6 py-4.5 text-sm text-[#A1A1AA]">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" /> {job?.location || 'Remote'}
                        </span>
                      </td>
                      <td className="px-6 py-4.5">
                        {getStatusBadge(app.status)}
                      </td>
                      <td className="px-6 py-4.5 text-right">
                        {job ? (
                          <Link 
                            to={`/jobs/${job.id}`}
                            className="text-xs font-semibold text-[#3B82F6] hover:text-[#2563EB] hover:underline"
                          >
                            View Post
                          </Link>
                        ) : (
                          <span className="text-[#52525B] text-xs font-semibold cursor-not-allowed">N/A</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
};

export default Applications;
