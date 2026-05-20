// src/pages/admin/ManageCourses.jsx

import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  BookOpen, 
  Shield, 
  UserCheck, 
  BarChart3, 
  Plus, 
  Edit, 
  Trash2, 
  X, 
  Video, 
  Tag, 
  FileText, 
  Image as ImageIcon,
  AlertTriangle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { SkeletonTable } from '../../components/Skeleton';

export const ManageCourses = () => {
  const { api, logout } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('create'); // 'create' | 'edit'
  const [currentCourse, setCurrentCourse] = useState(null);
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    thumbnail: '',
    video_url: ''
  });
  
  // Delete Double Confirmation State
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch Courses
  const fetchCourses = async () => {
    setLoading(true);
    try {
      const response = await api.get('/courses');
      setCourses(response.data);
    } catch (err) {
      toast.error('Failed to load programs catalog');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Form Input Change Handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Open Modal for Creating Course
  const openCreateModal = () => {
    setFormData({
      title: '',
      category: '',
      description: '',
      thumbnail: '',
      video_url: ''
    });
    setModalType('create');
    setIsModalOpen(true);
  };

  // Open Modal for Editing Course
  const openEditModal = (course) => {
    setCurrentCourse(course);
    setFormData({
      title: course.title || '',
      category: course.category || '',
      description: course.description || '',
      thumbnail: course.thumbnail || '',
      video_url: course.video_url || ''
    });
    setModalType('edit');
    setIsModalOpen(true);
  };

  // Submit Handler (Create / Edit)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.category.trim() || !formData.description.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      if (modalType === 'create') {
        const response = await api.post('/courses', formData);
        setCourses(prev => [...prev, response.data]);
        toast.success('Program published successfully');
      } else {
        const response = await api.put(`/courses/${currentCourse.id}`, formData);
        setCourses(prev => prev.map(c => c.id === currentCourse.id ? response.data : c));
        toast.success('Program updated successfully');
      }
      setIsModalOpen(false);
    } catch (err) {
      toast.error(modalType === 'create' ? 'Failed to publish program' : 'Failed to update program');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete Course Handler
  const handleDeleteCourse = async (courseId) => {
    setIsSubmitting(true);
    try {
      await api.delete(`/courses/${courseId}`);
      setCourses(prev => prev.filter(c => c.id !== courseId));
      toast.success('Program deleted successfully');
      setDeleteConfirmId(null);
    } catch (err) {
      toast.error('Failed to delete program');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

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
            className="flex items-center gap-3 text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-white/5 px-4 py-3 rounded-xl font-semibold transition-all"
          >
            <UserCheck className="w-5 h-5" /> Manage Users
          </Link>
          <Link 
            to="/admin/manage-courses" 
            className="flex items-center gap-3 bg-white/5 border border-white/10 text-[#F4F4F5] px-4 py-3 rounded-xl font-bold transition-all"
          >
            <BookOpen className="w-5 h-5 text-[#6366F1]" /> Manage Programs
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#6366F1]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F97316]/5 rounded-full blur-3xl pointer-events-none" />

        <header className="relative z-10 flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-[#3B82F6] to-[#6366F1] rounded-full" />
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F4F4F5]">Manage Programs</h2>
              <p className="text-xs text-[#A1A1AA] mt-1">Publish, update, and manage Skill India certified programs.</p>
            </div>
          </div>
          <button 
            onClick={openCreateModal}
            className="bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 relative z-10"
          >
            <Plus className="w-4 h-4" /> Add Program
          </button>
        </header>

        {/* Table/List Area */}
        <div className="relative z-10">
          {loading ? (
            <SkeletonTable rows={5} />
          ) : courses.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center p-12 bg-[#121218]/90 border border-white/5 rounded-3xl min-h-[350px]">
              <div className="bg-white/5 rounded-2xl p-4 text-[#A1A1AA] mb-4">
                <BookOpen className="w-12 h-12" />
              </div>
              <h3 className="text-[#F4F4F5] font-bold text-xl">No Programs Available</h3>
              <p className="text-[#A1A1AA] text-sm mt-2 max-w-sm">No learning programs have been published yet. Get started by publishing your first curriculum.</p>
              <button 
                onClick={openCreateModal}
                className="mt-6 border border-white/10 bg-white/5 hover:bg-white/10 text-[#F4F4F5] py-2 px-5 rounded-xl font-semibold text-sm transition-all hover:scale-[1.02]"
              >
                Create Program Now
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto w-full border border-white/5 rounded-2xl bg-[#121218]/50 shadow-2xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#1A1A24]/60 text-[#A1A1AA] text-2xs font-bold uppercase tracking-wider">
                    <th className="px-6 py-4">Program Detail</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Instructor</th>
                    <th className="px-6 py-4">Resource Assets</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {courses.map((course) => (
                    <tr key={course.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-6 py-4.5">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#0D0D12] border border-white/10 flex items-center justify-center shrink-0">
                            {course.thumbnail ? (
                              <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                            ) : (
                              <BookOpen className="w-5 h-5 text-[#A1A1AA]" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-[#F4F4F5] font-bold text-sm truncate max-w-xs sm:max-w-md group-hover:text-[#3B82F6] transition-colors">{course.title}</h4>
                            <p className="text-2xs text-[#A1A1AA] truncate max-w-xs sm:max-w-md mt-0.5">{course.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4.5">
                        <span className="bg-[#6366F1]/10 border border-[#6366F1]/30 text-[#6366F1] text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                          {course.category}
                        </span>
                      </td>
                      <td className="px-6 py-4.5">
                        <div className="text-xs text-[#F4F4F5] font-semibold">
                          {course.created_by_user?.name || course.created_by?.name || 'Administrator'}
                        </div>
                        <div className="text-3xs text-[#A1A1AA]">SkillBridge Expert</div>
                      </td>
                      <td className="px-6 py-4.5">
                        <div className="flex flex-col gap-1 text-2xs text-[#A1A1AA]">
                          {course.video_url ? (
                            <span className="flex items-center gap-1 text-emerald-400">
                              <Video className="w-3.5 h-3.5" /> Video Enabled
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-[#52525B]">
                              <Video className="w-3.5 h-3.5" /> No Video
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4.5 text-right">
                        {deleteConfirmId === course.id ? (
                          <div className="flex items-center justify-end gap-2 animate-fade-in">
                            <span className="text-3xs font-extrabold text-rose-400 uppercase mr-1 flex items-center gap-1">
                              <AlertTriangle className="w-3.5 h-3.5" /> Confirm?
                            </span>
                            <button
                              onClick={() => handleDeleteCourse(course.id)}
                              disabled={isSubmitting}
                              className="bg-rose-500 hover:bg-rose-600 text-white text-3xs font-bold px-2.5 py-1.5 rounded-lg transition-all"
                            >
                              Yes
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(null)}
                              className="border border-white/10 bg-white/5 hover:bg-white/10 text-white text-3xs font-bold px-2.5 py-1.5 rounded-lg transition-all"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => openEditModal(course)}
                              className="p-2 rounded-lg hover:bg-white/5 text-[#A1A1AA] hover:text-[#3B82F6] transition-all"
                              title="Edit Program"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(course.id)}
                              className="p-2 rounded-lg hover:bg-white/5 text-[#A1A1AA] hover:text-rose-400 transition-all"
                              title="Delete Program"
                            >
                              <Trash2 className="w-4 h-4" />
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

      {/* CREATE & EDIT OVERLAY MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="bg-[#121218] border border-white/10 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#6366F1] animate-pulse" />
                <h3 className="text-lg font-bold text-[#F4F4F5]">
                  {modalType === 'create' ? 'Create Certified Program' : 'Modify Course Specifications'}
                </h3>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/5 text-[#A1A1AA] hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
              
              {/* Course Title */}
              <div className="space-y-1.5">
                <label className="text-2xs font-extrabold text-[#A1A1AA] uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#3B82F6]" /> Program Title <span className="text-rose-400">*</span>
                </label>
                <input 
                  type="text" 
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g. Advanced AWS Machine Learning Architecture"
                  className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none"
                  required
                />
              </div>

              {/* Category selector */}
              <div className="space-y-1.5">
                <label className="text-2xs font-extrabold text-[#A1A1AA] uppercase tracking-wider flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#6366F1]" /> Program Sector / Category <span className="text-rose-400">*</span>
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none appearance-none cursor-pointer"
                  required
                >
                  <option value="" disabled className="text-[#52525B]">Choose a program field</option>
                  <option value="Software Development" className="bg-[#121218] text-[#F4F4F5]">Software Development</option>
                  <option value="Cloud Computing" className="bg-[#121218] text-[#F4F4F5]">Cloud Computing</option>
                  <option value="Data Analytics" className="bg-[#121218] text-[#F4F4F5]">Data Analytics</option>
                  <option value="Artificial Intelligence" className="bg-[#121218] text-[#F4F4F5]">Artificial Intelligence</option>
                  <option value="UI/UX Design" className="bg-[#121218] text-[#F4F4F5]">UI/UX Design</option>
                  <option value="Cybersecurity" className="bg-[#121218] text-[#F4F4F5]">Cybersecurity</option>
                </select>
              </div>

              {/* Course Description */}
              <div className="space-y-1.5">
                <label className="text-2xs font-extrabold text-[#A1A1AA] uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#F97316]" /> Syllabus Description <span className="text-rose-400">*</span>
                </label>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Elaborate on the modules, NSDC qualifications, skill milestones, and target achievements..."
                  rows={4}
                  className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none resize-none scrollbar-thin"
                  required
                />
              </div>

              {/* Thumbnail URL */}
              <div className="space-y-1.5">
                <label className="text-2xs font-extrabold text-[#A1A1AA] uppercase tracking-wider flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-cyan-400" /> Cover Thumbnail Image URL
                </label>
                <input 
                  type="url" 
                  name="thumbnail"
                  value={formData.thumbnail}
                  onChange={handleInputChange}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none"
                />
              </div>

              {/* Video URL */}
              <div className="space-y-1.5">
                <label className="text-2xs font-extrabold text-[#A1A1AA] uppercase tracking-wider flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5 text-emerald-400" /> Syllabus Introduction Video URL
                </label>
                <input 
                  type="url" 
                  name="video_url"
                  value={formData.video_url}
                  onChange={handleInputChange}
                  placeholder="https://www.youtube.com/embed/..."
                  className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl px-4 py-2.5 w-full outline-none"
                />
              </div>

            </form>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-white/5 flex justify-end gap-3 bg-[#0D0D12]/30">
              <button 
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="border border-white/10 bg-white/5 hover:bg-white/10 text-[#F4F4F5] py-2 px-5 rounded-xl font-semibold text-sm transition-all hover:scale-[1.02]"
              >
                Discard Specs
              </button>
              <button 
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2 px-5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
              >
                {isSubmitting ? 'Processing...' : modalType === 'create' ? 'Publish Program' : 'Commit Changes'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default ManageCourses;
