// src/components/Navbar.jsx

import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Bell, LogOut, Menu, X, Award, Briefcase, LayoutDashboard, User, CheckCircle, Info, Star } from 'lucide-react';
import toast from 'react-hot-toast';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);

  // Local notifications simulation to deliver high interactivity without custom db table
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Welcome to SkillBridge!',
      description: 'Start by uploading your resume and listing your skills.',
      time: 'Just now',
      read: false,
      type: 'info',
    },
    {
      id: 2,
      title: 'New courses added',
      description: 'Check out the new Cloud Computing and AI courses.',
      time: '2 hours ago',
      read: false,
      type: 'course',
    },
    {
      id: 3,
      title: 'Skill India Initiative',
      description: 'Gain government-aligned certifications to unlock priority hiring.',
      time: '1 day ago',
      read: true,
      type: 'info',
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Successfully logged out');
      navigate('/login');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  // Determine active path helper
  const isActive = (path) => location.pathname === path;

  // Build role-based links
  const getNavLinks = () => {
    if (!user) {
      return [
        { label: 'Home', path: '/' },
        { label: 'Courses', path: '/courses' },
        { label: 'Jobs', path: '/jobs' },
      ];
    }

    if (user.role === 'student') {
      return [
        { label: 'Dashboard', path: '/student/dashboard' },
        { label: 'Skills', path: '/student/skills' },
        { label: 'Resume', path: '/student/resume' },
        { label: 'Enrollments', path: '/student/enrollments' },
        { label: 'Matches', path: '/student/recommendations' },
        { label: 'Saved Jobs', path: '/student/saved-jobs' },
        { label: 'Applications', path: '/student/applications' },
        { label: 'Courses Hub', path: '/courses' },
        { label: 'Jobs Hub', path: '/jobs' },
      ];
    }

    if (user.role === 'recruiter') {
      return [
        { label: 'Dashboard', path: '/recruiter/dashboard' },
        { label: 'Post Job', path: '/recruiter/post-job' },
        { label: 'Applicants', path: '/recruiter/applicants' },
        { label: 'My Posted Jobs', path: '/recruiter/my-jobs' },
        { label: 'All Courses', path: '/courses' },
      ];
    }

    if (user.role === 'admin') {
      return [
        { label: 'Dashboard', path: '/admin/dashboard' },
        { label: 'Manage Courses', path: '/admin/manage-courses' },
        { label: 'Manage Users', path: '/admin/manage-users' },
      ];
    }

    return [];
  };

  const navLinks = getNavLinks();

  const getRoleBadge = (role) => {
    switch (role) {
      case 'admin':
        return 'bg-[#F97316]/10 border border-[#F97316]/30 text-[#F97316]';
      case 'recruiter':
        return 'bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6]';
      default:
        return 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400';
    }
  };

  return (
    <nav className="sticky top-0 z-40 bg-[#121218]/90 backdrop-blur-xl border-b border-white/5 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo & Branding */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-gradient-to-br from-[#3B82F6] to-[#6366F1] p-2 rounded-xl group-hover:scale-105 transition-transform duration-300">
                <Award className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#F4F4F5] via-[#E4E4E7] to-[#F97316] bg-clip-text text-transparent tracking-wide">
                SkillBridge <span className="text-sm font-semibold text-[#F97316] px-1 bg-[#F97316]/10 border border-[#F97316]/25 rounded ml-1 uppercase">Digital</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-1 overflow-x-auto py-1 max-w-[55%] custom-scrollbar">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm font-medium rounded-xl transition-all whitespace-nowrap ${
                  isActive(link.path)
                    ? 'bg-white/10 text-[#F4F4F5]'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-4">
            {user ? (
              <>
                {/* Role Badge */}
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${getRoleBadge(user.role)}`}>
                  {user.role}
                </span>

                {/* Notification Bell Trigger */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-2 rounded-xl hover:bg-white/5 text-[#A1A1AA] hover:text-[#F4F4F5] transition-all relative"
                  >
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#F97316] text-[10px] font-bold text-white ring-2 ring-[#121218]">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {/* Notification Dropdown Popover */}
                  {showNotifications && (
                    <div className="absolute right-0 mt-3 w-80 bg-[#121218] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in duration-150">
                      <div className="px-4 py-3 border-b border-white/5 flex justify-between items-center bg-[#1A1A24]/40">
                        <span className="text-sm font-bold text-[#F4F4F5]">Notifications</span>
                        {unreadCount > 0 && (
                          <button
                            onClick={handleMarkAllRead}
                            className="text-xs font-semibold text-[#3B82F6] hover:text-[#6366F1] transition-colors"
                          >
                            Mark all as read
                          </button>
                        )}
                      </div>
                      <div className="divide-y divide-white/5 max-h-80 overflow-y-auto custom-scrollbar">
                        {notifications.length === 0 ? (
                          <div className="p-6 text-center text-[#A1A1AA] text-xs">
                            No notifications yet.
                          </div>
                        ) : (
                          notifications.map((notif) => (
                            <div
                              key={notif.id}
                              className={`p-4 flex gap-3 hover:bg-white/[0.02] transition-colors ${
                                !notif.read ? 'bg-[#3B82F6]/5' : ''
                              }`}
                            >
                              <div className="mt-0.5 shrink-0">
                                {notif.type === 'course' ? (
                                  <Award className="h-4 w-4 text-[#6366F1]" />
                                ) : notif.type === 'shortlist' ? (
                                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                                ) : (
                                  <Info className="h-4 w-4 text-[#3B82F6]" />
                                )}
                              </div>
                              <div className="flex-1 flex flex-col gap-0.5">
                                <p className="text-xs font-bold text-[#F4F4F5]">{notif.title}</p>
                                <p className="text-[11px] text-[#A1A1AA] leading-relaxed">
                                  {notif.description}
                                </p>
                                <span className="text-[9px] text-gray-500 mt-1 font-semibold">
                                  {notif.time}
                                </span>
                              </div>
                              {!notif.read && (
                                <span className="h-2 w-2 rounded-full bg-[#F97316] mt-1 shrink-0" />
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Profile Display / LogOut */}
                <div className="flex items-center gap-3 border-l border-white/5 pl-4">
                  <div className="flex flex-col text-right">
                    <span className="text-xs font-bold text-[#F4F4F5] max-w-[120px] truncate">
                      {user.name}
                    </span>
                    <span className="text-[10px] text-[#A1A1AA]">
                      ID: {user.id ? `#${user.id}` : ''}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-rose-400 hover:text-rose-300 transition-all hover:scale-105"
                    title="Log Out"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-semibold text-[#A1A1AA] hover:text-[#F4F4F5] px-4 py-2 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2 px-5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            {user && (
              <div className="relative mr-1" ref={dropdownRef}>
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 rounded-xl hover:bg-white/5 text-[#A1A1AA] hover:text-[#F4F4F5] transition-all relative"
                >
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 h-3.5 w-3.5 rounded-full bg-[#F97316] text-[8px] font-bold text-white flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-3 w-72 bg-[#121218] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in duration-150">
                    <div className="px-4 py-3 border-b border-white/5 flex justify-between items-center bg-[#1A1A24]/40">
                      <span className="text-sm font-bold text-[#F4F4F5]">Notifications</span>
                      {unreadCount > 0 && (
                        <button
                          onClick={handleMarkAllRead}
                          className="text-xs font-semibold text-[#3B82F6] hover:text-[#6366F1] transition-colors"
                        >
                          Mark read
                        </button>
                      )}
                    </div>
                    <div className="divide-y divide-white/5 max-h-64 overflow-y-auto custom-scrollbar">
                      {notifications.length === 0 ? (
                        <div className="p-6 text-center text-[#A1A1AA] text-xs">
                          No notifications.
                        </div>
                      ) : (
                        notifications.map((notif) => (
                          <div
                            key={notif.id}
                            className={`p-3 flex gap-2 hover:bg-white/[0.02] transition-colors ${
                              !notif.read ? 'bg-[#3B82F6]/5' : ''
                            }`}
                          >
                            <div className="flex-1 flex flex-col gap-0.5">
                              <p className="text-xs font-bold text-[#F4F4F5]">{notif.title}</p>
                              <p className="text-[10px] text-[#A1A1AA] leading-normal">{notif.description}</p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-white/5 transition-all"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="lg:hidden border-t border-white/5 bg-[#121218] px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2.5 rounded-xl text-base font-medium transition-all ${
                isActive(link.path)
                  ? 'bg-white/10 text-[#F4F4F5]'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-white/5'
              }`}
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <div className="pt-4 border-t border-white/5 flex flex-col gap-3">
              <div className="flex items-center justify-between px-4">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-[#F4F4F5]">{user.name}</span>
                  <span className="text-xs text-[#A1A1AA]">{user.email}</span>
                </div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full uppercase ${getRoleBadge(user.role)}`}>
                  {user.role}
                </span>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleLogout();
                }}
                className="w-full bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500/20 py-2.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
              >
                <LogOut className="h-4 w-4" /> Log Out
              </button>
            </div>
          ) : (
            <div className="pt-4 border-t border-white/5 flex flex-col gap-2">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-2.5 border border-white/10 text-[#F4F4F5] rounded-xl font-semibold hover:bg-white/5 transition-all"
              >
                Log In
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-2.5 bg-gradient-to-r from-[#3B82F6] to-[#6366F1] text-white rounded-xl font-bold transition-all shadow-lg"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
