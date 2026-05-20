// src/pages/student/Enrollments.jsx

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { BookOpen, CheckCircle, Award, Share2, Download, ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { SkeletonList } from '../../components/Skeleton';

export const Enrollments = () => {
  const { api } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEnrollments = async () => {
    try {
      const res = await api.get('/user/enrollments');
      setEnrollments(res.data);
    } catch (err) {
      toast.error('Failed to load your enrolled courses.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, [api]);

  const copyCertificateLink = (courseId) => {
    // Generate a simulated public certificate link
    const certLink = `${window.location.origin}/certificates/share/${courseId}`;
    navigator.clipboard.writeText(certLink);
    toast.success('Shareable certificate link copied to clipboard!');
  };

  return (
    <div className="flex-1 bg-[#09090C] text-[#F4F4F5] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading Pattern */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-[#3B82F6] to-[#6366F1] rounded-full" />
            <h2 className="text-2xl font-bold text-[#F4F4F5]">My Enrollments</h2>
          </div>
          <Link 
            to="/courses"
            className="text-sm font-bold text-[#3B82F6] hover:text-[#2563EB] flex items-center gap-1.5 transition-colors"
          >
            Explore Course Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Loading state */}
        {loading ? (
          <SkeletonList items={3} />
        ) : enrollments.length === 0 ? (
          /* Empty State Pattern */
          <div className="bg-[#121218]/90 border border-white/5 rounded-3xl p-12 text-center flex flex-col items-center justify-center max-w-xl mx-auto my-8">
            <div className="bg-white/5 rounded-2xl p-4 inline-block mb-4">
              <BookOpen className="w-12 h-12 text-[#A1A1AA]" />
            </div>
            <h3 className="text-[#F4F4F5] font-semibold text-lg">No enrolled courses yet</h3>
            <p className="text-[#A1A1AA] text-sm mt-2 max-w-sm">Unlock your career potential! Explore our premium NSDC-aligned training programs and enroll in one click.</p>
            <Link 
              to="/courses"
              className="mt-6 bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-2.5 px-6 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98] inline-block"
            >
              Browse Courses
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {enrollments.map((item) => {
              const course = item.course;
              const progress = item.progress_percentage || 0;
              const isCompleted = progress === 100;

              return (
                <div 
                  key={item.id} 
                  className="bg-[#121218]/90 border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 hover:shadow-[#3B82F6]/5 shadow-2xl flex flex-col sm:flex-row transition-all group"
                >
                  {/* Thumbnail / Card Left */}
                  <div className="sm:w-44 h-44 sm:h-auto bg-gradient-to-br from-[#3B82F6]/20 to-[#6366F1]/20 relative shrink-0 overflow-hidden flex items-center justify-center border-b sm:border-b-0 sm:border-r border-white/5">
                    {course.thumbnail ? (
                      <img 
                        src={course.thumbnail} 
                        alt={course.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <BookOpen className="w-12 h-12 text-[#A1A1AA] opacity-45" />
                    )}
                    {isCompleted && (
                      <div className="absolute top-3 left-3">
                        <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-2xs font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 backdrop-blur-md">
                          <CheckCircle className="w-3.5 h-3.5" /> Done
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Body Right */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <span className="bg-[#6366F1]/10 border border-[#6366F1]/30 text-[#6366F1] text-2xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          {course.category || 'Skill India'}
                        </span>
                        <span className="text-[#A1A1AA] text-2xs">ID: #{course.id}</span>
                      </div>
                      <h4 className="text-base font-bold text-[#F4F4F5] line-clamp-1 group-hover:text-[#3B82F6] transition-colors">
                        {course.title}
                      </h4>
                      <p className="text-xs text-[#A1A1AA] mt-1 line-clamp-2">
                        {course.description}
                      </p>
                    </div>

                    {/* Progress tracking */}
                    <div className="mt-4 pt-4 border-t border-white/5">
                      <div className="flex justify-between text-xs mb-1.5 font-bold text-[#A1A1AA]">
                        <span>Training Progress</span>
                        <span>{progress}%</span>
                      </div>
                      <div className="w-full bg-[#0D0D12] rounded-full h-1.5 overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${
                            isCompleted ? 'bg-gradient-to-r from-emerald-400 to-green-500' : 'bg-gradient-to-r from-[#3B82F6] to-[#6366F1]'
                          }`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Actions block */}
                    <div className="mt-6 flex gap-2">
                      {isCompleted ? (
                        <>
                          <button 
                            onClick={() => copyCertificateLink(course.id)}
                            className="flex-1 border border-white/10 bg-white/5 hover:bg-white/10 text-[#F4F4F5] py-2 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                          >
                            <Share2 className="w-3.5 h-3.5" /> Share Certificate
                          </button>
                          <a 
                            href={item.certificate_url || `http://localhost:8000/certificates/generate/${course.id}`}
                            target="_blank"
                            rel="noreferrer"
                            className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white p-2.5 rounded-xl transition-all shadow-md shadow-emerald-500/20"
                            title="Download Official PDF Certificate"
                          >
                            <Download className="w-4 h-4" />
                          </a>
                        </>
                      ) : (
                        <Link 
                          to={`/courses`}
                          className="w-full border border-white/10 bg-white/5 hover:bg-white/10 text-[#F4F4F5] py-2 px-4 rounded-xl text-xs font-semibold transition-all hover:scale-[1.02] flex items-center justify-center gap-1.5"
                        >
                          Continue Learning <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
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

export default Enrollments;
