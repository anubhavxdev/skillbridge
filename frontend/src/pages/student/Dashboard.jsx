// src/pages/student/Dashboard.jsx

import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  BookOpen, Briefcase, Award, Target, FileText, Heart, 
  ArrowRight, UploadCloud, Edit3, CheckCircle, ArrowUpRight, ShieldAlert 
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Skeleton from '../../components/Skeleton';

export const StudentDashboard = () => {
  const { user, api } = useAuth();
  const navigate = useNavigate();
  const [profileUser, setProfileUser] = useState(user);
  
  // Dashboard state aggregations
  const [recommendedCount, setRecommendedCount] = useState(0);
  const [coursesCount, setCoursesCount] = useState(0);
  const [activeCourses, setActiveCourses] = useState([]);
  const [applicationsCount, setApplicationsCount] = useState(0);
  const [recentApplications, setRecentApplications] = useState([]);
  const [savedCount, setSavedCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch fresh User profile to check onboarding requirement
        const profileRes = await api.get('/auth/user');
        setProfileUser(profileRes.data);

        // Redirect to onboarding if user has NO skills listed!
        if (!profileRes.data.skills) {
          toast('Let\'s complete your student setup first!', { icon: '🚀' });
          navigate('/student/onboarding');
          return;
        }

        // Fetch counts and previews
        const [recsRes, enrollRes, appsRes, savedRes] = await Promise.all([
          api.get('/jobs/recommend'),
          api.get('/user/enrollments'),
          api.get('/applications'),
          api.get('/user/saved-jobs')
        ]);

        setRecommendedCount(recsRes.data.length);
        setSavedCount(savedRes.data.length);
        
        // Courses mapping
        setCoursesCount(enrollRes.data.length);
        setActiveCourses(enrollRes.data.slice(0, 2).map(e => ({
          ...e.course,
          progress: e.progress_percentage || 0
        })));

        // Applications mapping
        setApplicationsCount(appsRes.data.length);
        setRecentApplications(appsRes.data.slice(0, 3));

      } catch (err) {
        console.error('Failed to aggregate student dashboard info', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [api, navigate]);

  const calculateProfileStrength = () => {
    let score = 0;
    if (profileUser?.name) score += 20;
    if (profileUser?.email) score += 20;
    if (profileUser?.skills && profileUser.skills.length > 0) score += 30;
    if (profileUser?.resume_url) score += 30;
    return score;
  };
  const profileStrength = calculateProfileStrength();

  if (loading) {
    return (
      <div className="flex-1 bg-[#09090C] text-[#F4F4F5] p-6 sm:p-12">
        <div className="max-w-7xl mx-auto space-y-8">
          <Skeleton height="80px" width="50%" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Skeleton height="100px" />
            <Skeleton height="100px" />
            <Skeleton height="100px" />
            <Skeleton height="100px" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <Skeleton height="200px" />
            </div>
            <Skeleton height="200px" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-[#09090C] text-[#F4F4F5] py-8 sm:py-12 relative overflow-hidden">
      
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#6366F1]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Welcome Section */}
        <div className="bg-[#121218]/90 border border-white/5 rounded-3xl p-6 sm:p-8 shadow-2xl mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-4.5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3B82F6] to-[#6366F1] text-white flex items-center justify-center text-2xl font-bold shrink-0 shadow-lg shadow-[#3B82F6]/20">
              {profileUser?.name?.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#F4F4F5]">Welcome, {profileUser?.name}!</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-[#A1A1AA]">Skills: </span>
                <p className="text-xs text-[#3B82F6] font-bold truncate max-w-xs sm:max-w-md">
                  {profileUser?.skills || 'No skills uploaded yet'}
                </p>
                <Link to="/student/skills" className="text-[#A1A1AA] hover:text-[#F4F4F5] p-1" title="Modify skills">
                  <Edit3 className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Profile strength widget */}
          <div className="w-full md:w-64">
            <div className="flex justify-between text-xs text-[#A1A1AA] mb-1.5 font-bold">
              <span>Profile Strength</span>
              <span>{profileStrength}%</span>
            </div>
            <div className="w-full bg-[#0D0D12] rounded-full h-2 overflow-hidden border border-white/5">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  profileStrength === 100 
                    ? 'bg-gradient-to-r from-emerald-400 to-green-500 shadow-[0_0_8px_rgba(34,197,94,0.3)]' 
                    : 'bg-gradient-to-r from-[#3B82F6] to-[#6366F1]'
                }`}
                style={{ width: `${profileStrength}%` }}
              />
            </div>
            {profileStrength < 100 && (
              <p className="text-2xs text-[#A1A1AA] mt-1.5 flex items-center gap-1.5">
                <ShieldAlert className="w-3 h-3 text-[#F97316]" /> Complete profile to maximize job invites.
              </p>
            )}
          </div>
        </div>

        {/* STAT CARD PATTERNS GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          
          {/* Enrolled Courses Stat */}
          <Link to="/student/enrollments" className="bg-[#121218]/90 border border-white/5 hover:border-white/10 hover:shadow-[#3B82F6]/5 rounded-2xl p-5 shadow-2xl transition-all group flex flex-col justify-between min-h-[140px]">
            <div className="flex justify-between items-start">
              <div className="bg-[#3B82F6]/10 p-3 rounded-xl text-[#3B82F6] group-hover:bg-[#3B82F6]/20 transition-colors">
                <BookOpen className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#52525B] group-hover:text-[#F4F4F5] transition-colors" />
            </div>
            <div className="mt-4">
              <p className="text-[#A1A1AA] text-xs font-semibold uppercase tracking-wider">Courses Enrolled</p>
              <p className="text-[#F4F4F5] text-2xl sm:text-3xl font-extrabold mt-1">{coursesCount}</p>
            </div>
          </Link>

          {/* AI Job Matches Stat */}
          <Link to="/student/recommendations" className="bg-[#121218]/90 border border-white/5 hover:border-white/10 hover:shadow-[#3B82F6]/5 rounded-2xl p-5 shadow-2xl transition-all group flex flex-col justify-between min-h-[140px]">
            <div className="flex justify-between items-start">
              <div className="bg-[#6366F1]/10 p-3 rounded-xl text-[#6366F1] group-hover:bg-[#6366F1]/20 transition-colors">
                <Target className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#52525B] group-hover:text-[#F4F4F5] transition-colors" />
            </div>
            <div className="mt-4">
              <p className="text-[#A1A1AA] text-xs font-semibold uppercase tracking-wider">AI Matches</p>
              <p className="text-[#F4F4F5] text-2xl sm:text-3xl font-extrabold mt-1">{recommendedCount}</p>
            </div>
          </Link>

          {/* Applications Sent Stat */}
          <Link to="/student/applications" className="bg-[#121218]/90 border border-white/5 hover:border-white/10 hover:shadow-[#3B82F6]/5 rounded-2xl p-5 shadow-2xl transition-all group flex flex-col justify-between min-h-[140px]">
            <div className="flex justify-between items-start">
              <div className="bg-emerald-500/10 p-3 rounded-xl text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">
                <Briefcase className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#52525B] group-hover:text-[#F4F4F5] transition-colors" />
            </div>
            <div className="mt-4">
              <p className="text-[#A1A1AA] text-xs font-semibold uppercase tracking-wider">Applied Roles</p>
              <p className="text-[#F4F4F5] text-2xl sm:text-3xl font-extrabold mt-1">{applicationsCount}</p>
            </div>
          </Link>

          {/* Saved Bookmarks Stat */}
          <Link to="/student/saved-jobs" className="bg-[#121218]/90 border border-white/5 hover:border-white/10 hover:shadow-[#3B82F6]/5 rounded-2xl p-5 shadow-2xl transition-all group flex flex-col justify-between min-h-[140px]">
            <div className="flex justify-between items-start">
              <div className="bg-[#F97316]/10 p-3 rounded-xl text-[#F97316] group-hover:bg-[#F97316]/20 transition-colors">
                <Heart className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#52525B] group-hover:text-[#F4F4F5] transition-colors" />
            </div>
            <div className="mt-4">
              <p className="text-[#A1A1AA] text-xs font-semibold uppercase tracking-wider">Bookmarked</p>
              <p className="text-[#F4F4F5] text-2xl sm:text-3xl font-extrabold mt-1">{savedCount}</p>
            </div>
          </Link>

        </div>

        {/* Dynamic content modules */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left panel: Active Programs & Applications Preview */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Active training modules preview */}
            <div className="bg-[#121218]/90 border border-white/5 rounded-3xl p-6 shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-6 bg-gradient-to-b from-[#3B82F6] to-[#6366F1] rounded-full" />
                  <h3 className="text-lg font-bold text-[#F4F4F5]">Active Learning Modules</h3>
                </div>
                <Link to="/student/enrollments" className="text-xs font-semibold text-[#3B82F6] hover:underline flex items-center gap-1">
                  All enrollments <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {activeCourses.length === 0 ? (
                <div className="text-center py-8 bg-[#0D0D12] border border-white/5 rounded-2xl">
                  <BookOpen className="w-10 h-10 text-[#52525B] mx-auto mb-2 opacity-50" />
                  <p className="text-sm text-[#A1A1AA]">No active course studies.</p>
                  <Link to="/courses" className="text-xs text-[#3B82F6] font-bold hover:underline mt-1 inline-block">
                    Explore courses catalog
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeCourses.map((c) => (
                    <div key={c.id} className="p-4 bg-[#0D0D12] border border-white/5 rounded-2xl flex items-center justify-between gap-4 group">
                      <div className="flex-1 min-w-0">
                        <span className="text-2xs font-extrabold text-[#F97316] uppercase tracking-wider">{c.category}</span>
                        <h4 className="text-sm font-bold text-[#F4F4F5] truncate mt-0.5 group-hover:text-[#3B82F6] transition-colors">{c.title}</h4>
                        <div className="mt-2.5 flex items-center gap-3 text-2xs text-[#A1A1AA]">
                          <div className="w-24 bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/5">
                            <div className="bg-[#3B82F6] h-full" style={{ width: `${c.progress}%` }} />
                          </div>
                          <span>{c.progress}% completed</span>
                        </div>
                      </div>
                      <Link 
                        to="/student/enrollments" 
                        className="bg-white/5 hover:bg-white/10 text-xs font-semibold text-[#F4F4F5] py-2 px-4 rounded-xl transition-all"
                      >
                        Resume Study
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent applications sent status */}
            <div className="bg-[#121218]/90 border border-white/5 rounded-3xl p-6 shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-6 bg-gradient-to-b from-[#6366F1] to-[#3B82F6] rounded-full" />
                  <h3 className="text-lg font-bold text-[#F4F4F5]">Recent Submissions</h3>
                </div>
                <Link to="/student/applications" className="text-xs font-semibold text-[#6366F1] hover:underline flex items-center gap-1">
                  View Tracker <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {recentApplications.length === 0 ? (
                <div className="text-center py-8 bg-[#0D0D12] border border-white/5 rounded-2xl">
                  <Briefcase className="w-10 h-10 text-[#52525B] mx-auto mb-2 opacity-50" />
                  <p className="text-sm text-[#A1A1AA]">No submitted applications.</p>
                  <Link to="/jobs" className="text-xs text-[#6366F1] font-bold hover:underline mt-1 inline-block">
                    Browse tech job board
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto w-full border border-white/5 rounded-2xl bg-[#0D0D12]">
                  <table className="w-full text-left border-collapse min-w-[500px]">
                    <thead>
                      <tr className="bg-[#1A1A24]/60 text-[#A1A1AA] text-2xs font-bold uppercase tracking-wider border-b border-white/5">
                        <th className="px-4 py-3.5">Position</th>
                        <th className="px-4 py-3.5">Company</th>
                        <th className="px-4 py-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {recentApplications.map((app) => (
                        <tr key={app.id} className="hover:bg-white/[0.01] transition-colors">
                          <td className="px-4 py-3.5 text-xs font-bold text-[#F4F4F5]">
                            {app.job_posting?.title || 'Unknown Job'}
                          </td>
                          <td className="px-4 py-3.5 text-xs text-[#A1A1AA]">
                            {app.job_posting?.company_name || 'SkillBridge Partner'}
                          </td>
                          <td className="px-4 py-3.5">
                            <span className={`px-2 py-0.5 rounded-full text-2xs font-extrabold uppercase tracking-wider ${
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

          {/* Right sidebar panel: Quick actions and widgets */}
          <div className="space-y-8">
            
            {/* Quick Actions Panel */}
            <div className="bg-[#121218]/90 border border-white/5 rounded-3xl p-6 shadow-2xl">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#A1A1AA] mb-4">Command Actions</h3>
              <div className="space-y-3.5">
                <Link to="/student/skills" className="p-3.5 bg-[#0D0D12] hover:bg-white/[0.02] border border-white/5 rounded-2xl flex items-center gap-3.5 transition-all group">
                  <div className="bg-[#3B82F6]/10 p-2.5 rounded-xl text-[#3B82F6]">
                    <Target className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#F4F4F5]">Update Skills Profile</p>
                    <p className="text-2xs text-[#A1A1AA] mt-0.5">Edit matching capabilities tags.</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#52525B] group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link to="/student/resume" className="p-3.5 bg-[#0D0D12] hover:bg-white/[0.02] border border-white/5 rounded-2xl flex items-center gap-3.5 transition-all group">
                  <div className="bg-[#6366F1]/10 p-2.5 rounded-xl text-[#6366F1]">
                    <UploadCloud className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#F4F4F5]">Upload PDF Resume</p>
                    <p className="text-2xs text-[#A1A1AA] mt-0.5">Keep documents visible to tech recruiters.</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#52525B] group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link to="/student/onboarding" className="p-3.5 bg-[#0D0D12] hover:bg-white/[0.02] border border-white/5 rounded-2xl flex items-center gap-3.5 transition-all group">
                  <div className="bg-[#F97316]/10 p-2.5 rounded-xl text-[#F97316]">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#F4F4F5]">Review Setup Guide</p>
                    <p className="text-2xs text-[#A1A1AA] mt-0.5">Re-run 3-step setup walkthrough.</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#52525B] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Profile documents info */}
            <div className="bg-[#121218]/90 border border-white/5 rounded-3xl p-6 shadow-2xl">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#A1A1AA] mb-4">Credentials & Verification</h3>
              <div className="p-4 bg-[#0D0D12] border border-white/5 rounded-2xl space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#F4F4F5]">Skill India NSDC Compliant</p>
                    <p className="text-2xs text-[#A1A1AA]">Profile is mapped directly with National Occupational Standards.</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 pt-3 border-t border-white/5">
                  <div className="p-2.5 bg-[#3B82F6]/10 text-[#3B82F6] rounded-xl">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#F4F4F5]">Resume status</p>
                    <p className="text-2xs text-[#A1A1AA] truncate">
                      {profileUser?.resume_url ? 'Connected & Verified' : 'No active resume attached'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default StudentDashboard;
