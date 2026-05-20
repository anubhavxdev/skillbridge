// src/pages/Login.jsx

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, Award, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await login(email, password);
      toast.success('Welcome back to SkillBridge!');
      
      // Route based on role
      if (data.user.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (data.user.role === 'recruiter') {
        navigate('/recruiter/dashboard');
      } else {
        // If skills array is empty, redirect to onboarding wizard [F22]
        if (!data.user.skills || data.user.skills.length === 0) {
          navigate('/student/onboarding');
        } else {
          navigate('/student/dashboard');
        }
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center bg-[#09090C] py-12 px-4 sm:px-6 lg:px-8 overflow-hidden text-[#F4F4F5]">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 pointer-events-none w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 pointer-events-none w-96 h-96 bg-[#6366F1]/5 rounded-full blur-3xl" />

      <div className="max-w-md w-full bg-[#121218]/90 backdrop-blur-xl border border-white/5 p-8 sm:p-10 rounded-3xl shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <div className="mx-auto bg-gradient-to-br from-[#3B82F6] to-[#6366F1] h-12 w-12 rounded-2xl flex items-center justify-center shadow-lg shadow-[#3B82F6]/20 mb-4">
            <Award className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#F4F4F5] tracking-tight">Access Portal</h2>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            New to SkillBridge?{' '}
            <Link to="/register" className="font-semibold text-[#3B82F6] hover:text-[#6366F1] transition-colors">
              Create an account
            </Link>
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-[#0D0D12] border border-white/10 text-[#F4F4F5] placeholder-[#52525B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all rounded-xl pl-11 pr-4 py-2.5 w-full outline-none text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] text-white py-3 px-6 rounded-xl font-bold transition-all shadow-lg shadow-[#3B82F6]/25 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 disabled:scale-100"
          >
            {loading ? 'Authenticating...' : <><span className="mr-1">Log In</span> <ArrowRight className="h-4 w-4" /></>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
