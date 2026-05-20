// src/pages/admin/ManageUsers.jsx

import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  Users, 
  Shield, 
  UserCheck, 
  BookOpen, 
  Search, 
  User, 
  Mail, 
  FileDown, 
  Power,
  SlidersHorizontal,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { SkeletonTable } from '../../components/Skeleton';

export const ManageUsers = () => {
  const { api, logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filtering & Searching State
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRoleFilter, setActiveRoleFilter] = useState('all'); // 'all' | 'student' | 'recruiter' | 'admin'
  
  // Double-Confirm Deactivation State
  const [confirmStatusId, setConfirmStatusId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Local storage persistence helper for deactivated users (to overcome backend db lacking is_active column)
  const getDeactivatedIds = () => {
    try {
      const stored = localStorage.getItem('skillbridge_deactivated_users');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  const saveDeactivatedId = (id, deactivate) => {
    try {
      let ids = getDeactivatedIds();
      if (deactivate) {
        if (!ids.includes(id)) ids.push(id);
      } else {
        ids = ids.filter(x => x !== id);
      }
      localStorage.setItem('skillbridge_deactivated_users', JSON.stringify(ids));
    } catch (e) {
      console.error(e);
    }
  };

  // Fetch Users
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await api.get('/users');
      // Mixin persistence state
      const deactivatedIds = getDeactivatedIds();
      const mappedUsers = response.data.map(u => ({
        ...u,
        isActive: !deactivatedIds.includes(u.id)
      }));
      setUsers(mappedUsers);
    } catch (err) {
      toast.error('Failed to load registered users database');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Toggle user status handler
  const handleToggleStatus = async (user) => {
    setIsSubmitting(true);
    const targetState = !user.isActive;
    
    try {
      // Call standard Laravel backend PUT route
      const response = await api.put(`/users/${user.id}/status`);
      
      // Update local storage persistence
      saveDeactivatedId(user.id, !targetState);
      
      // Update state
      setUsers(prev => prev.map(u => 
        u.id === user.id ? { ...u, isActive: targetState } : u
      ));
      
      toast.success(targetState ? `User '${user.name}' activated` : `User '${user.name}' deactivated`);
      setConfirmStatusId(null);
    } catch (err) {
      toast.error('Failed to toggle user account status');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Safe parsing for skills column
  const renderSkillBadges = (skillsData) => {
    if (!skillsData) return <span className="text-[#52525B] text-2xs italic">No skills registered</span>;
    
    let skillsArray = [];
    try {
      if (typeof skillsData === 'string') {
        skillsArray = JSON.parse(skillsData);
      } else if (Array.isArray(skillsData)) {
        skillsArray = skillsData;
      }
    } catch {
      skillsArray = skillsData.split(',').map(s => s.trim());
    }

    if (!Array.isArray(skillsArray) || skillsArray.length === 0) {
      return <span className="text-[#52525B] text-2xs italic">No skills registered</span>;
    }

    return (
      <div className="flex flex-wrap gap-1 max-w-[200px]">
        {skillsArray.slice(0, 3).map((skill, index) => (
          <span 
            key={index} 
            className="bg-white/5 border border-white/10 text-[#A1A1AA] text-3xs font-semibold px-2 py-0.5 rounded"
          >
            {skill}
          </span>
        ))}
        {skillsArray.length > 3 && (
          <span className="text-[#3B82F6] text-3xs font-extrabold self-center">
            +{skillsArray.length - 3}
          </span>
        )}
      </div>
    );
  };

  // Filtered & Searched Users list
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
      user.email?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRole = 
      activeRoleFilter === 'all' || 
      user.role === activeRoleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="flex-1 bg-[#09090C] text-[#F4F4F5] flex flex-col md:flex-row min-h-screen">
      
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-[#121218]/95 border-r border-white/5 flex flex-col shrink-0">
        <div className="p-6 border-b border-white/5 flex items-center gap-2.5">
          <div className="bg-[#3B82F6]/10 p-2 rounded-lg text-[#3B82F6]">
            <Shield className="w-5 h-5" />
          </div>
          <h1 className="text-lg font-extrabold text-[#F4F4F5]">Admin Suite</h1>
        </div>
        <nav className="flex-1 p-4 space-y-1.5">
          <Link 
            to="/admin/dashboard" 
            className="flex items-center gap-3 text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-white/5 px-4 py-3 rounded-xl font-semibold transition-all"
          >
            <BarChart3 className="w-5 h-5" /> Dashboard Overview
          </Link>
          <Link 
            to="/admin/manage-users" 
            className="flex items-center gap-3 bg-white/5 border border-white/10 text-[#F4F4F5] px-4 py-3 rounded-xl font-bold transition-all"
          >
            <UserCheck className="w-5 h-5 text-[#3B82F6]" /> Manage Users
          </Link>
          <Link 
            to="/admin/manage-courses" 
            className="flex items-center gap-3 text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-white/5 px-4 py-3 rounded-xl font-semibold transition-all"
          >
            <BookOpen className="w-5 h-5" /> Manage Programs
          </Link>
        </nav>
        <div className="p-4 border-t border-white/5">
          <button 
            onClick={logout} 
            className="w-full border border-white/10 bg-white/5 hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400 text-xs font-bold py-2.5 rounded-xl transition-all"
          >
            Sign Out Suite
          </button>
        </div>
      </aside>

      {/* Main Panel Content */}
      <main className="flex-1 p-6 sm:p-10 space-y-8 relative overflow-hidden">
        
        {/* Glow accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#6366F1]/5 rounded-full blur-3xl pointer-events-none" />

        <header className="relative z-10 flex justify-between items-start flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-[#3B82F6] to-[#6366F1] rounded-full" />
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F4F4F5]">Users Registry</h2>
              <p className="text-xs text-[#A1A1AA] mt-1">Review accounts, roles, profiles, and toggle active clearances.</p>
            </div>
          </div>
        </header>

        {/* Filter bar */}
        <div className="relative z-10 bg-[#121218]/90 border border-white/5 rounded-2xl p-5 shadow-2xl space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Search Bar */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-4 top-3 w-4 h-4 text-[#52525B]" />
              <input 
                type="text" 
                placeholder="Search registered accounts by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl pl-11 pr-4 py-2.5 w-full outline-none text-sm"
              />
            </div>

            {/* Filter controls */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-start md:justify-end">
              <span className="text-[#A1A1AA] text-2xs font-extrabold uppercase tracking-wider mr-2 flex items-center gap-1.5 shrink-0">
                <SlidersHorizontal className="w-3.5 h-3.5" /> Filter Role:
              </span>
              <button
                onClick={() => setActiveRoleFilter('all')}
                className={`text-2xs font-bold px-3 py-1.5 rounded-xl border transition-all ${
                  activeRoleFilter === 'all'
                    ? 'border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#3B82F6]'
                    : 'border-white/5 bg-white/5 text-[#A1A1AA] hover:bg-white/10 hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setActiveRoleFilter('student')}
                className={`text-2xs font-bold px-3 py-1.5 rounded-xl border transition-all ${
                  activeRoleFilter === 'student'
                    ? 'border-[#6366F1]/30 bg-[#6366F1]/10 text-[#6366F1]'
                    : 'border-white/5 bg-white/5 text-[#A1A1AA] hover:bg-white/10 hover:text-white'
                }`}
              >
                Students
              </button>
              <button
                onClick={() => setActiveRoleFilter('recruiter')}
                className={`text-2xs font-bold px-3 py-1.5 rounded-xl border transition-all ${
                  activeRoleFilter === 'recruiter'
                    ? 'border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316]'
                    : 'border-white/5 bg-white/5 text-[#A1A1AA] hover:bg-white/10 hover:text-white'
                }`}
              >
                Recruiters
              </button>
              <button
                onClick={() => setActiveRoleFilter('admin')}
                className={`text-2xs font-bold px-3 py-1.5 rounded-xl border transition-all ${
                  activeRoleFilter === 'admin'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                    : 'border-white/5 bg-white/5 text-[#A1A1AA] hover:bg-white/10 hover:text-white'
                }`}
              >
                Admins
              </button>
            </div>

          </div>
        </div>

        {/* User directory table */}
        <div className="relative z-10">
          {loading ? (
            <SkeletonTable rows={5} />
          ) : filteredUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center p-12 bg-[#121218]/90 border border-white/5 rounded-3xl min-h-[350px]">
              <div className="bg-white/5 rounded-2xl p-4 text-[#A1A1AA] mb-4">
                <Users className="w-12 h-12" />
              </div>
              <h3 className="text-[#F4F4F5] font-bold text-xl">No Accounts Found</h3>
              <p className="text-[#A1A1AA] text-sm mt-2 max-w-sm">No user records matched your current query criteria. Try adjusting your search query or filter scopes.</p>
            </div>
          ) : (
            <div className="overflow-x-auto w-full border border-white/5 rounded-2xl bg-[#121218]/50 shadow-2xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#1A1A24]/60 text-[#A1A1AA] text-2xs font-bold uppercase tracking-wider">
                    <th className="px-6 py-4">Account Holder</th>
                    <th className="px-6 py-4">Role Guard</th>
                    <th className="px-6 py-4">Curriculum Skills</th>
                    <th className="px-6 py-4">Profile Assets</th>
                    <th className="px-6 py-4">Status Class</th>
                    <th className="px-6 py-4 text-right">Clearance Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredUsers.map((userObj) => (
                    <tr key={userObj.id} className="hover:bg-white/[0.02] transition-colors group">
                      {/* Avatar name email */}
                      <td className="px-6 py-4.5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3B82F6]/20 to-[#6366F1]/20 border border-white/10 flex items-center justify-center text-xs font-bold text-[#F4F4F5] shrink-0 uppercase">
                            {userObj.name ? userObj.name.substring(0, 2) : 'SB'}
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-[#F4F4F5] font-bold text-sm truncate max-w-xs">{userObj.name}</h4>
                            <span className="text-3xs text-[#A1A1AA] flex items-center gap-1 mt-0.5 select-all">
                              <Mail className="w-3 h-3 text-[#52525B]" /> {userObj.email}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Role */}
                      <td className="px-6 py-4.5">
                        {userObj.role === 'admin' && (
                          <span className="bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6] text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap uppercase tracking-wider">
                            Admin
                          </span>
                        )}
                        {userObj.role === 'recruiter' && (
                          <span className="bg-[#F97316]/10 border border-[#F97316]/30 text-[#F97316] text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap uppercase tracking-wider">
                            Recruiter
                          </span>
                        )}
                        {userObj.role === 'student' && (
                          <span className="bg-[#6366F1]/10 border border-[#6366F1]/30 text-[#6366F1] text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap uppercase tracking-wider">
                            Student
                          </span>
                        )}
                      </td>

                      {/* Skills */}
                      <td className="px-6 py-4.5">
                        {renderSkillBadges(userObj.skills)}
                      </td>

                      {/* Resume link */}
                      <td className="px-6 py-4.5">
                        {userObj.resume_url ? (
                          <a 
                            href={userObj.resume_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-2xs text-[#3B82F6] font-bold hover:underline flex items-center gap-1.5 transition-all w-fit"
                          >
                            <FileDown className="w-3.5 h-3.5 shrink-0" /> Resume PDF
                          </a>
                        ) : (
                          <span className="text-3xs text-[#52525B] italic">No Resume PDF</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4.5">
                        {userObj.isActive ? (
                          <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-3xs font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">
                            Active
                          </span>
                        ) : (
                          <span className="bg-rose-500/10 border border-rose-500/30 text-rose-400 text-3xs font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">
                            Suspended
                          </span>
                        )}
                      </td>

                      {/* Clearance Actions */}
                      <td className="px-6 py-4.5 text-right">
                        {confirmStatusId === userObj.id ? (
                          <div className="flex items-center justify-end gap-1.5 animate-fade-in">
                            <span className="text-3xs font-extrabold text-rose-400 flex items-center gap-0.5 uppercase mr-1">
                              <AlertCircle className="w-3 h-3" /> Toggle?
                            </span>
                            <button
                              onClick={() => handleToggleStatus(userObj)}
                              disabled={isSubmitting}
                              className="bg-rose-500 hover:bg-rose-600 text-white text-3xs font-bold px-2 py-1 rounded-lg transition-all"
                            >
                              Yes
                            </button>
                            <button
                              onClick={() => setConfirmStatusId(null)}
                              className="border border-white/10 bg-white/5 hover:bg-white/10 text-white text-3xs font-bold px-2 py-1 rounded-lg transition-all"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-end">
                            <button
                              onClick={() => setConfirmStatusId(userObj.id)}
                              className={`p-2 rounded-lg hover:bg-white/5 transition-all flex items-center gap-1.5 text-xs font-bold ${
                                userObj.isActive 
                                  ? 'text-[#A1A1AA] hover:text-rose-400' 
                                  : 'text-[#A1A1AA] hover:text-emerald-400'
                              }`}
                              title={userObj.isActive ? 'Deactivate Account' : 'Activate Account'}
                            >
                              <Power className="w-4 h-4 shrink-0" />
                              <span className="hidden xl:inline">
                                {userObj.isActive ? 'Deactivate' : 'Activate'}
                              </span>
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </main>

    </div>
  );
};

export default ManageUsers;
