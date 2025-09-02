'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../../utils/api';
import { Eye, EyeOff, User, Mail, Lock } from 'lucide-react';
import { log } from 'console';

const RegisterPage = () => {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer');
  const [error, setError] = useState<{ [key: string]: string }>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError({});

    const newError: { [key: string]: string } = {};
    if (!name) newError.name = 'Name is required';
    if (!email) newError.email = 'Email is required';
    if (!password) newError.password = 'Password is required';

    if (Object.keys(newError).length > 0) {
      setError(newError);
      setIsLoading(false);
      return;
    }

    try {
      const { data } = await api.post('/auth/register', { name, email, password, role });
      localStorage.setItem('userInfo', JSON.stringify(data));
      router.push('/');
    } catch (err: any) {
      console.log("err",err.response.data);
      
      setError(err.response?.data || {});
    } finally {
      setIsLoading(false);
    }
  };

  const renderLabel = (value: string, text: string) => {
    if (!value) return (
      <label className="absolute left-10 top-3 text-gray-400 bg-gray-50 pointer-events-none">
        {text}
      </label>
    );
    return null; // hide label when input has value
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

        {/* Left Section - Sample Image */}
        <div className="hidden lg:flex flex-col items-center justify-center space-y-8 p-8">
          <img
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=500&q=80"
            alt="Sample Food"
            className="w-96 h-auto rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
          />
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-extrabold text-gray-800 leading-tight">
              Order Your Favorite Meals <br /> Anytime, Anywhere
            </h1>
            <p className="text-lg text-gray-600 max-w-md">
              Fresh and tasty food delivered straight to your doorstep in minutes.
            </p>
          </div>
        </div>

        {/* Right Section - Registration Form */}
        <div className="w-full max-w-md mx-auto lg:max-w-lg">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">

            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full mb-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h2>
              <p className="text-gray-600">Fill in your details to get started</p>
            </div>

            {/* General Error */}
            {error.general && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-400 rounded-r-lg">
                <p className="text-red-700 text-sm font-medium">{error.general}</p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name Field */}
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 placeholder-transparent"
                  placeholder="Full Name"
                />
                {renderLabel(name, "Full Name")}
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                {error.name && (
                  <p className="absolute left-2 top-full mt-0 text-red-600 text-sm">{error.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 placeholder-transparent"
                  placeholder="Email Address"
                />
                {renderLabel(email, "Email Address")}
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                {error.email && (
                  <p className="absolute left-2 top-full mt-0 text-red-600 text-sm">{error.email}</p>
                )}
              </div>

              {/* Password Field */}
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 placeholder-transparent"
                  placeholder="Password"
                />
                {renderLabel(password, "Password")}
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  )}
                </button>
                {error.password && (
                  <p className="absolute left-2 top-full mt-0 text-red-600 text-sm">{error.password}</p>
                )}
              </div>
              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 bg-gradient-to-r from-[var(--color-primary-500)] to-[var(--color-secondary-500)] 
                  hover:from-[var(--color-primary-600)] hover:to-[var(--color-secondary-600)] 
                  text-white font-semibold rounded-lg shadow-lg hover:shadow-xl 
                  transform hover:-translate-y-0.5 transition-all duration-200 
                  disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Creating Account...
                  </div>
                ) : (
                  'Create Account'
                )}
              </button>

            </form>

            {/* Footer */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <button
                  onClick={() => router.push('/login')}
                  className="font-semibold text-primary-600 hover:text-primary-800 transition-colors duration-200"
                >
                  Sign in here
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
