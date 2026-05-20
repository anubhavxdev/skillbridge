// src/pages/Home.jsx

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Briefcase, Award, ArrowRight, Star, Building, Users, MapPin, DollarSign, CheckCircle2 } from 'lucide-react';
import { SkeletonCard } from '../components/Skeleton';
import toast from 'react-hot-toast';

export const Home = () => {
  const { api } = useAuth();
  const [courses, setCourses] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [loadingJobs, setLoadingJobs] = useState(true);

  useEffect(() => {
    // Fetch top 6 courses
    api.get('/courses')
      .then((res) => {
        setCourses(res.data.slice(0, 6));
      })
      .catch(() => {
        toast.error('Failed to load featured courses');
      })
      .finally(() => {
        setLoadingCourses(false);
      });

    // Fetch top 4 jobs
    api.get('/jobs')
      .then((res) => {
        setJobs(res.data.slice(0, 4));
      })
      .catch(() => {
        toast.error('Failed to load jobs feed');
      })
      .finally(() => {
        setLoadingJobs(false);
      });
  }, [api]);

  // Static Testimonials Success Stories
  const testimonials = [
    {
      name: 'Rohan Sharma',
      initials: 'RS',
      course: 'Full Stack Web Development',
      quote: 'SkillBridge bridged the gap! The certification prepared me for my technical interviews, and the recruiter connected with me right on the platform.',
      stars: 5,
    },
    {
      name: 'Priya Patel',
      initials: 'PP',
      course: 'Advanced Data Analytics',
      quote: 'The Skill India-aligned curriculum is top-notch. I uploaded my resume and landed my analyst role at a leading tech firm within three weeks!',
      stars: 5,
    },
    {
      name: 'Aravind Nair',
      initials: 'AN',
      course: 'Cloud Architecture & DevOps',
      quote: 'The skill match indicators showed me exactly where my profile was lacking. I completed the suggested modules, got certified, and got hired!',
      stars: 5,
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#09090C] overflow-hidden text-[#F4F4F5]">
      {/* Background Neon Gradients */}
      <div className="absolute top-20 left-10 pointer-events-none w-96 h-96 bg-[#3B82F6]/10 rounded-full blur-3xl" />
      <div className="absolute top-[40%] right-10 pointer-events-none w-96 h-96 bg-[#F97316]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/3 pointer-events-none w-96 h-96 bg-[#6366F1]/10 rounded-full blur-3xl" />

      {/* Hero Section [F01] */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F97316]/10 border border-[#F97316]/30 text-[#F97316] text-xs font-bold uppercase tracking-wider mb-6 animate-pulse">
            Skill India Initiative Partner
          </div>
          
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-8">
            Bridge the Gap Between <br />
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#F97316] bg-clip-text text-transparent">
              Learning and Earning
            </span>
          </h1>

          <p className="text-base sm:text-xl text-[#A1A1AA] max-w-2xl mx-auto mb-10 leading-relaxed">
            Connect with top-tier employment opportunities and acquire industry-recognized certificates. Align your skills directly with high-growth careers.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 items-center mb-16">
            <Link
              to="/courses"
              className="w-full sm:w-auto bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-3.5 px-8 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Explore Courses <BookOpen className="h-5 w-5" />
            </Link>
            <Link
              to="/jobs"
              className="w-full sm:w-auto border border-white/10 bg-white/5 hover:bg-white/10 text-[#F4F4F5] py-3.5 px-8 rounded-xl font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Browse Jobs <Briefcase className="h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto bg-[#121218]/90 backdrop-blur-xl border border-white/5 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <div className="text-center sm:border-r sm:border-white/5 flex flex-col justify-center py-4">
            <div className="flex items-center justify-center gap-3 text-[#3B82F6] mb-2">
              <Users className="h-6 w-6" />
              <span className="text-3xl sm:text-4xl font-extrabold text-[#F4F4F5]">150,000+</span>
            </div>
            <p className="text-xs sm:text-sm text-[#A1A1AA] uppercase tracking-wider font-semibold">Students Skilled</p>
          </div>
          
          <div className="text-center sm:border-r sm:border-white/5 flex flex-col justify-center py-4">
            <div className="flex items-center justify-center gap-3 text-[#F97316] mb-2">
              <BookOpen className="h-6 w-6" />
              <span className="text-3xl sm:text-4xl font-extrabold text-[#F4F4F5]">400+</span>
            </div>
            <p className="text-xs sm:text-sm text-[#A1A1AA] uppercase tracking-wider font-semibold">Active Programs</p>
          </div>

          <div className="text-center flex flex-col justify-center py-4">
            <div className="flex items-center justify-center gap-3 text-[#6366F1] mb-2">
              <Building className="h-6 w-6" />
              <span className="text-3xl sm:text-4xl font-extrabold text-[#F4F4F5]">1,200+</span>
            </div>
            <p className="text-xs sm:text-sm text-[#A1A1AA] uppercase tracking-wider font-semibold">Hiring Partners</p>
          </div>
        </div>
      </section>

      {/* Featured Courses Section [F02] */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-[#3B82F6] to-[#6366F1] rounded-full" />
            <h2 className="text-2xl font-bold text-[#F4F4F5]">Featured Skill Programs</h2>
          </div>
          <Link
            to="/courses"
            className="flex items-center gap-1.5 text-sm font-bold text-[#3B82F6] hover:text-[#6366F1] transition-colors"
          >
            View All Courses <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loadingCourses ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : courses.length === 0 ? (
          <div className="text-center py-16 bg-[#121218]/50 border border-white/5 rounded-2xl p-6">
            <BookOpen className="h-12 w-12 text-[#A1A1AA] mx-auto mb-4" />
            <p className="text-[#F4F4F5] font-semibold text-lg">No active programs</p>
            <p className="text-[#A1A1AA] text-sm mt-1">Check back later for newly published Skill India courses.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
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
                    <CheckCircle2 className="h-3.5 w-3.5" /> Certified
                  </span>
                  <Link
                    to={`/courses`}
                    className="bg-white/5 hover:bg-white/10 text-white font-semibold text-xs py-2 px-4 rounded-lg transition-all"
                  >
                    View Curriculum
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Job Listings Preview [F03] */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-[#F97316] to-[#EA580C] rounded-full" />
            <h2 className="text-2xl font-bold text-[#F4F4F5]">Immediate Hires</h2>
          </div>
          <Link
            to="/jobs"
            className="flex items-center gap-1.5 text-sm font-bold text-[#F97316] hover:text-[#EA580C] transition-colors"
          >
            View All Jobs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loadingJobs ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-16 bg-[#121218]/50 border border-white/5 rounded-2xl p-6">
            <Briefcase className="h-12 w-12 text-[#A1A1AA] mx-auto mb-4" />
            <p className="text-[#F4F4F5] font-semibold text-lg">No job openings listed</p>
            <p className="text-[#A1A1AA] text-sm mt-1">Our partners are currently finalizing new postings. Try again shortly.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-[#121218]/90 backdrop-blur-xl border border-white/5 rounded-2xl p-6 shadow-2xl hover:border-white/10 hover:shadow-[#3B82F6]/5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#F4F4F5]">{job.title}</h3>
                      <p className="text-xs text-[#A1A1AA] mt-0.5">{job.company || 'SkillBridge Partner'}</p>
                    </div>
                    <span className="bg-[#F97316]/10 border border-[#F97316]/30 text-[#F97316] text-xs font-bold px-2.5 py-1 rounded-full uppercase">
                      {job.job_type || 'Full Time'}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs text-[#A1A1AA] mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-gray-500" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="h-3.5 w-3.5 text-gray-500" />
                      <span>{job.salary}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {job.required_skills?.split(',').map((skill, idx) => (
                      <span
                        key={idx}
                        className="bg-white/5 border border-white/10 text-[#A1A1AA] text-[10px] font-bold px-2 py-0.5 rounded-md uppercase"
                      >
                        {skill.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex justify-end">
                  <Link
                    to={`/jobs/${job.id}`}
                    className="bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white text-xs font-bold py-2 px-5 rounded-lg transition-all"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Testimonials Section [F04] */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-1 h-8 bg-gradient-to-b from-[#6366F1] to-[#3B82F6] rounded-full" />
          <h2 className="text-2xl font-bold text-[#F4F4F5]">Alumni Success Stories</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-[#121218]/90 backdrop-blur-xl border border-white/5 rounded-2xl p-6 shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-[#F97316] fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[#A1A1AA] italic leading-relaxed mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#6366F1] flex items-center justify-center font-bold text-sm text-white">
                  {t.initials}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#F4F4F5]">{t.name}</h4>
                  <p className="text-[10px] text-[#A1A1AA]">{t.course}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer [F05] */}
      <footer className="border-t border-white/5 bg-[#121218]/40 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <span className="text-xl font-bold bg-gradient-to-r from-[#F4F4F5] to-[#F97316] bg-clip-text text-transparent tracking-wide">
                SkillBridge <span className="text-sm text-[#F97316]">Digital</span>
              </span>
              <p className="text-xs text-[#A1A1AA] mt-4 max-w-sm leading-relaxed">
                Connects ambitious learners directly with professional courses and real hiring partners. Skill India aligned, building careers through transparent certification tracking.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#F4F4F5] mb-4">Quick Links</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link to="/" className="text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/courses" className="text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors">
                    Explore Courses
                  </Link>
                </li>
                <li>
                  <Link to="/jobs" className="text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors">
                    Browse Jobs
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#F4F4F5] mb-4">Access Portal</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link to="/login" className="text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors">
                    Student Login
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors">
                    Join Now
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[10px] text-gray-500">
              &copy; {new Date().getFullYear()} SkillBridge Digital. Under the Skill India Initiative. All Rights Reserved.
            </p>
            <div className="flex gap-4 text-[10px] text-gray-500 font-semibold uppercase tracking-wider">
              <span>National Career Service Partner</span>
              <span>&bull;</span>
              <span>Ministry of Skill Development</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
