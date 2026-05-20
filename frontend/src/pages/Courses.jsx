// src/pages/Courses.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, BookOpen, Award, CheckCircle, ArrowRight, ShieldAlert } from 'lucide-react';
import { SkeletonCard } from '../components/Skeleton';
import toast from 'react-hot-toast';

export const Courses = () => {
  const { user, api } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [categories, setCategories] = useState(['All']);
  const [enrollingId, setEnrollingId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const coursesRes = await api.get('/courses');
        setCourses(coursesRes.data);

        // Extract unique categories dynamically
        const uniqueCategories = ['All', ...new Set(coursesRes.data.map((c) => c.category))];
        setCategories(uniqueCategories);

        // Fetch enrollments if user is student
        if (user && user.role === 'student') {
          const enrollmentsRes = await api.get('/user/enrollments');
          setEnrollments(enrollmentsRes.data.map((e) => e.course_id));
        }
      } catch (err) {
        toast.error('Failed to load courses catalog');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [api, user]);

  const handleEnroll = async (courseId) => {
    if (!user) {
      toast((t) => (
        <span className="flex items-center gap-2 text-xs font-semibold text-[#A1A1AA]">
          <ShieldAlert className="h-4 w-4 text-[#F97316]" />
          Please log in as a student to enroll!
        </span>
      ));
      navigate('/login');
      return;
    }

    if (user.role !== 'student') {
      toast.error('Only students can enroll in courses!');
      return;
    }

    setEnrollingId(courseId);
    try {
      await api.post(`/courses/${courseId}/enroll`);
      toast.success('Successfully enrolled in program!');
      setEnrollments((prev) => [...prev, courseId]);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Enrollment failed');
    } finally {
      setEnrollingId(null);
    }
  };

  // Filtration logic
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="relative min-h-screen bg-[#09090C] py-12 px-4 sm:px-6 lg:px-8 text-[#F4F4F5]">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 pointer-events-none w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 pointer-events-none w-96 h-96 bg-[#F97316]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-8 bg-gradient-to-b from-[#3B82F6] to-[#6366F1] rounded-full" />
          <h2 className="text-2xl font-bold text-[#F4F4F5]">Featured Skills Hub</h2>
        </div>

        {/* Search & Category Filter */}
        <div className="bg-[#121218]/90 border border-white/5 rounded-3xl p-6 mb-10 shadow-2xl flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
              <Search className="h-4.5 w-4.5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl pl-11 pr-4 py-2.5 w-full outline-none text-sm"
              placeholder="Search courses..."
            />
          </div>

          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 custom-scrollbar hide-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-bold px-4 py-2.5 rounded-xl transition-all whitespace-nowrap border ${
                  activeCategory === cat
                    ? 'bg-[#3B82F6] border-[#3B82F6] text-white'
                    : 'bg-white/5 border-white/10 text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Listing Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : filteredCourses.length === 0 ? (
          /* Empty State */
          <div className="text-center py-16 bg-[#121218]/50 border border-white/5 rounded-3xl p-8 max-w-lg mx-auto">
            <div className="bg-white/5 rounded-2xl p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-8 w-8 text-[#A1A1AA]" />
            </div>
            <h3 className="text-[#F4F4F5] font-semibold text-lg">No programs found</h3>
            <p className="text-[#A1A1AA] text-sm mt-2">
              We couldn't find any courses matching your search query. Try typing something else or check another category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const isEnrolled = enrollments.includes(course.id);
              return (
                <div
                  key={course.id}
                  className="bg-[#121218]/90 backdrop-blur-xl border border-white/5 rounded-2xl p-6 shadow-2xl hover:border-white/10 hover:shadow-[#3B82F6]/5 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="bg-[#6366F1]/10 border border-[#6366F1]/30 text-[#6366F1] text-xs font-bold px-2.5 py-1 rounded-full uppercase">
                        {course.category}
                      </span>
                      <span className="text-xs text-[#A1A1AA] font-bold">12 Modules</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#F4F4F5] mb-2 leading-snug line-clamp-1">
                      {course.title}
                    </h3>
                    <p className="text-sm text-[#A1A1AA] mb-6 line-clamp-3 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                    <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                      <Award className="h-3.5 w-3.5 text-[#F97316]" /> Certified Skill
                    </span>

                    {isEnrolled ? (
                      <button
                        onClick={() => navigate('/student/dashboard')}
                        className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1.5 transition-all hover:bg-emerald-500/20"
                      >
                        <CheckCircle className="h-3.5 w-3.5" /> Study Hub
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEnroll(course.id)}
                        disabled={enrollingId === course.id}
                        className="bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2 px-4 rounded-lg text-xs font-bold transition-all shadow-md flex items-center gap-1 disabled:opacity-50"
                      >
                        {enrollingId === course.id ? (
                          'Enrolling...'
                        ) : (
                          <>
                            Enroll Now <ArrowRight className="h-3 w-3" />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
