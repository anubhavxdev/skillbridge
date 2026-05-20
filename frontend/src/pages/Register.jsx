// src/pages/Register.jsx

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Briefcase, Award, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
  });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await register(formData);
      toast.success('Welcome to SkillBridge, ' + data.user.name + '!');
      
      if (data.user.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (data.user.role === 'recruiter') {
        navigate('/recruiter/dashboard');
      } else {
        // Redirect first-time students to the onboarding wizard! [F22]
        navigate('/student/onboarding');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed. Try a different email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center bg-[#09090C] py-12 px-4 sm:px-6 lg:px-8 overflow-hidden text-[#F4F4F5]">
      {/* Background Glow */}
      <div className="absolute top-1/4 right-1/4 pointer-events-none w-96 h-96 bg-[#6366F1]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 pointer-events-none w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl" />

      <div className="max-w-md w-full bg-[#121218]/90 backdrop-blur-xl border border-white/5 p-8 sm:p-10 rounded-3xl shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <div className="mx-auto bg-gradient-to-br from-[#6366F1] to-[#3B82F6] h-12 w-12 rounded-2xl flex items-center justify-center shadow-lg shadow-[#6366F1]/20 mb-4">
            <Award className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#F4F4F5] tracking-tight">Create Account</h2>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#6366F1] hover:text-[#3B82F6] transition-colors">
              Sign in
            </Link>
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Full Name Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider pl-1">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                  <User className="h-4.5 w-4.5" />
                </div>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl pl-11 pr-4 py-2.5 w-full outline-none text-sm"
                  placeholder="John Doe"
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider pl-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl pl-11 pr-4 py-2.5 w-full outline-none text-sm"
                  placeholder="name@email.com"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider pl-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                  <Lock className="h-4.5 w-4.5" />
                </div>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl pl-11 pr-4 py-2.5 w-full outline-none text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Role Select */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider pl-1">Select Role</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                  <Briefcase className="h-4.5 w-4.5" />
                </div>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl pl-11 pr-4 py-2.5 w-full outline-none text-sm cursor-pointer appearance-none"
                >
                  <option value="student" className="bg-[#121218]">Student / Learner</option>
                  <option value="recruiter" className="bg-[#121218]">Recruiter / Employer</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3.5 pointer-events-none text-gray-500 text-xs font-bold">
                  &darr;
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#6366F1] to-[#3B82F6] hover:from-[#4F46E5] hover:to-[#2563EB] text-white py-3 px-6 rounded-xl font-bold transition-all shadow-lg shadow-[#6366F1]/25 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 disabled:scale-100 mt-2"
          >
            {loading ? 'Registering...' : <><span className="mr-1">Register</span> <ArrowRight className="h-4 w-4" /></>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
