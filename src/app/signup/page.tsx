'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FiMail, FiLock, FiUser, FiBriefcase, FiCalendar, FiFileText, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';

export default function SignupPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    description: '',
    experience: '',
    age: '',
  });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { signup } = useAuth();
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Username is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    if (form.age && (isNaN(Number(form.age)) || Number(form.age) < 0)) errs.age = 'Enter a valid age';
    return errs;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    const success = await signup({
      name: form.name,
      email: form.email,
      password: form.password,
      fullName: form.fullName,
      description: form.description,
      experience: form.experience,
      age: form.age ? Number(form.age) : undefined,
    });
    setLoading(false);
    if (success) router.push('/');
  };

  const Field = ({
    id, name, label, type = 'text', placeholder, icon: Icon, value, error,
  }: {
    id: string; name: string; label: string; type?: string; placeholder: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    icon: any; value: string; error?: string;
  }) => (
    <div>
      <label htmlFor={id} className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5" style={{ fontFamily: "'Lato', sans-serif" }}>
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          <Icon className="h-4 w-4 text-gray-400" />
        </div>
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={handleChange}
          className={`block w-full pl-10 pr-4 py-3 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent text-sm transition-all bg-gray-50/50 hover:border-gray-300 ${error ? 'border-red-300 focus:ring-red-400' : 'border-gray-200'}`}
          placeholder={placeholder}
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-500" style={{ fontFamily: "'Lato', sans-serif" }}>{error}</p>}
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-green-50/30 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-green-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-green-100/20 rounded-full blur-3xl" />

      <div className="max-w-xl w-full space-y-6 bg-white p-10 rounded-2xl shadow-2xl z-10 relative border border-gray-100">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-700 rounded-2xl mb-4 shadow-lg">
            <span className="text-white text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>C</span>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            Create Account
          </h1>
          <p className="mt-2 text-sm text-gray-600" style={{ fontFamily: "'Lato', sans-serif" }}>
            Join Swiss Cert Diamond for exclusive access
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Row: Name + Full Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field id="name" name="name" label="Username *" placeholder="johndoe" icon={FiUser} value={form.name} error={errors.name} />
            <Field id="fullName" name="fullName" label="Full Name *" placeholder="John Doe" icon={FiUser} value={form.fullName} error={errors.fullName} />
          </div>

          {/* Email */}
          <Field id="email" name="email" label="Email Address *" type="email" placeholder="you@example.com" icon={FiMail} value={form.email} error={errors.email} />

          {/* Password row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5" style={{ fontFamily: "'Lato', sans-serif" }}>
                Password *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <FiLock className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  className={`block w-full pl-10 pr-10 py-3 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent text-sm transition-all bg-gray-50/50 ${errors.password ? 'border-red-300' : 'border-gray-200'}`}
                  placeholder="Min 6 characters"
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400">
                  {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
            </div>
            <div>
              <label htmlFor="confirmPassword" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5" style={{ fontFamily: "'Lato', sans-serif" }}>
                Confirm Password *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <FiLock className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPass ? 'text' : 'password'}
                  value={form.confirmPassword}
                  onChange={handleChange}
                  className={`block w-full pl-10 pr-4 py-3 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent text-sm transition-all bg-gray-50/50 ${errors.confirmPassword ? 'border-red-300' : 'border-gray-200'}`}
                  placeholder="Repeat password"
                />
              </div>
              {errors.confirmPassword && <p className="mt-1 text-xs text-red-500">{errors.confirmPassword}</p>}
            </div>
          </div>

          {/* Age + Experience */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field id="age" name="age" label="Age" type="number" placeholder="e.g. 28" icon={FiCalendar} value={form.age} error={errors.age} />
            <Field id="experience" name="experience" label="Experience" placeholder="e.g. 5 years in jewelry" icon={FiBriefcase} value={form.experience} />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5" style={{ fontFamily: "'Lato', sans-serif" }}>
              Description
            </label>
            <div className="relative">
              <div className="absolute top-3 left-0 pl-3.5 flex items-start pointer-events-none">
                <FiFileText className="h-4 w-4 text-gray-400" />
              </div>
              <textarea
                id="description"
                name="description"
                rows={3}
                value={form.description}
                onChange={handleChange}
                className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent text-sm transition-all bg-gray-50/50 hover:border-gray-300 resize-none"
                placeholder="Tell us a bit about yourself..."
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center items-center gap-2 py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-green-800 hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-700 uppercase tracking-wider transition-all shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Creating account...
              </>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <div className="text-center text-sm text-gray-600" style={{ fontFamily: "'Lato', sans-serif" }}>
          Already have an account?{' '}
          <Link href="/login" className="font-bold text-green-700 hover:text-green-600 transition-colors">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
