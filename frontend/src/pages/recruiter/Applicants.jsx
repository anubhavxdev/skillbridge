// src/pages/recruiter/Applicants.jsx

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Users, Filter, CheckCircle, XCircle, FileText, Download, Mail, Calendar, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { SkeletonTable } from '../../components/Skeleton';

export const Applicants = () => {
  const { api } = useAuth();
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState('all');
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  // Confirmation states
  const [confirmState, setConfirmState] = useState({ id: null, action: null });

  const fetchData = async () => {
    try {
      const [appRes, jobsRes] = await Promise.all([
        api.get('/applications'),
        api.get('/jobs')
      ]);
      setApplications(appRes.data);
      // Filter jobs to only those posted by this recruiter
      setJobs(jobsRes.data);
    } catch (err) {
      toast.error('Failed to load applicant data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [api]);

  const handleStatusChange = async (appId, newStatus) => {
    setUpdatingId(appId);
    try {
      await api.put(`/applications/${appId}`, { status: newStatus });
      toast.success(`Application successfully ${newStatus}!`);
      // Update local state
      setApplications(applications.map(app => 
        app.id === appId ? { ...app, status: newStatus } : app
      ));
      setConfirmState({ id: null, action: null });
    } catch (err) {
      toast.error('Failed to update application status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredApplications = selectedJobId === 'all'
    ? applications
    : applications.filter(app => app.job_posting_id === parseInt(selectedJobId));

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading Pattern */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-[#3B82F6] to-[#6366F1] rounded-full" />
            <h2 className="text-2xl font-bold text-[#F4F4F5]">Applicant Manager</h2>
          </div>

          {/* Job Filter Selector */}
          <div className="flex items-center gap-2 bg-[#121218]/90 border border-white/5 px-4 py-2 rounded-xl">
            <Filter className="w-4 h-4 text-[#A1A1AA]" />
            <select
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
              className="bg-transparent border-none text-[#F4F4F5] text-xs font-semibold focus:ring-0 outline-none cursor-pointer"
            >
              <option value="all" className="bg-[#121218]">All Job Postings</option>
              {jobs.map((job) => (
                <option key={job.id} value={job.id} className="bg-[#121218]">{job.title}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Loading / Data Table */}
        {loading ? (
          <SkeletonTable rows={5} />
        ) : filteredApplications.length === 0 ? (
          /* Empty State Pattern */
          <div className="bg-[#121218]/90 border border-white/5 rounded-3xl p-12 text-center flex flex-col items-center justify-center max-w-xl mx-auto my-8">
            <div className="bg-white/5 rounded-2xl p-4 inline-block mb-4">
              <Users className="w-12 h-12 text-[#A1A1AA]" />
            </div>
            <h3 className="text-[#F4F4F5] font-semibold text-lg">No applicants found</h3>
            <p className="text-[#A1A1AA] text-sm mt-2 max-w-sm">
              {selectedJobId === 'all' 
                ? 'No one has applied to your posted openings yet. Once they do, they will show up in this dashboard.'
                : 'No candidates have submitted applications for this specific job role yet.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto w-full border border-white/5 rounded-2xl bg-[#121218]/50">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-[#1A1A24]/60 text-[#A1A1AA] text-xs font-semibold uppercase tracking-wider">
                  <th className="px-6 py-4">Candidate Details</th>
                  <th className="px-6 py-4">Applied Opening</th>
                  <th className="px-6 py-4">Submitted Resume</th>
                  <th className="px-6 py-4">Current Status</th>
                  <th className="px-6 py-4 text-center">Shortlist / Reject Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredApplications.map((app) => {
                  const student = app.student;
                  const job = app.job_posting;
                  const isProcessing = updatingId === app.id;

                  return (
                    <tr 
                      key={app.id} 
                      className="border-b border-white/5 hover:bg-white/[0.01] transition-colors"
                    >
                      {/* Student Details */}
                      <td className="px-6 py-4">
                        <div className="font-bold text-[#F4F4F5] text-sm">{student?.name || 'Unknown Candidate'}</div>
                        <div className="text-2xs text-[#A1A1AA] mt-1 flex items-center gap-1.5 flex-wrap">
                          <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {student?.email}</span>
                        </div>
                        {student?.skills && (
                          <div className="mt-2.5 flex flex-wrap gap-1 max-w-[250px]">
                            {student.skills.split(',').map((skill, idx) => (
                              <span key={idx} className="bg-[#3B82F6]/5 border border-[#3B82F6]/20 text-[#3B82F6] text-3xs font-extrabold px-1.5 py-0.5 rounded">
                                {skill.trim()}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>

                      {/* Applied Opening */}
                      <td className="px-6 py-4 text-sm text-[#F4F4F5] font-semibold">
                        {job?.title || 'Unknown Job Posting'}
                        <div className="text-2xs text-[#A1A1AA] font-normal mt-0.5">{job?.location}</div>
                      </td>

                      {/* Resume PDF */}
                      <td className="px-6 py-4">
                        {app.resume_url ? (
                          <a 
                            href={`http://localhost:8000${app.resume_url}`} 
                            target="_blank" 
                            rel="noreferrer"
                            className="bg-white/5 border border-white/10 hover:border-white/20 text-[#F4F4F5] text-2xs font-semibold py-1.5 px-3 rounded-lg inline-flex items-center gap-1.5 transition-all"
                          >
                            <FileText className="w-3.5 h-3.5 text-[#3B82F6]" /> View Resume
                          </a>
                        ) : (
                          <span className="text-[#52525B] text-2xs italic">No resume attached</span>
                        )}
                      </td>

                      {/* Current Status */}
                      <td className="px-6 py-4">
                        {getStatusBadge(app.status)}
                      </td>

                      {/* Action buttons */}
                      <td className="px-6 py-4 text-center">
                        {confirmState.id === app.id ? (
                          <div className="flex gap-2 justify-center items-center">
                            <button 
                              onClick={() => handleStatusChange(app.id, confirmState.action)}
                              disabled={isProcessing}
                              className={`text-2xs font-extrabold px-3 py-1.5 rounded-lg text-white ${
                                confirmState.action === 'shortlisted' 
                                  ? 'bg-gradient-to-r from-emerald-500 to-green-600' 
                                  : 'bg-gradient-to-r from-red-500 to-rose-600'
                              }`}
                            >
                              Confirm
                            </button>
                            <button 
                              onClick={() => setConfirmState({ id: null, action: null })}
                              disabled={isProcessing}
                              className="text-2xs font-semibold px-2 py-1.5 border border-white/10 bg-white/5 text-[#F4F4F5] rounded-lg hover:bg-white/10"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => setConfirmState({ id: app.id, action: 'shortlisted' })}
                              disabled={app.status === 'shortlisted' || isProcessing}
                              className={`p-2 rounded-lg border transition-all ${
                                app.status === 'shortlisted'
                                  ? 'border-emerald-500/10 text-emerald-500/30 cursor-not-allowed bg-emerald-500/5'
                                  : 'border-white/10 hover:border-emerald-500/30 text-[#A1A1AA] hover:text-emerald-400 hover:bg-emerald-500/5'
                              }`}
                              title="Shortlist applicant"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => setConfirmState({ id: app.id, action: 'rejected' })}
                              disabled={app.status === 'rejected' || isProcessing}
                              className={`p-2 rounded-lg border transition-all ${
                                app.status === 'rejected'
                                  ? 'border-rose-500/10 text-rose-500/30 cursor-not-allowed bg-rose-500/5'
                                  : 'border-white/10 hover:border-rose-500/30 text-[#A1A1AA] hover:text-rose-400 hover:bg-rose-500/5'
                              }`}
                              title="Reject applicant"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          </div>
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

export default Applicants;
