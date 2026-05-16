'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
    const [fullname, setFullname] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();
    
   const handleSignup = async (e: any) => {
  e.preventDefault();

  console.log('clicked');

  const response = await fetch('http://localhost:3001/auth/signup', {
    method: 'POST',

    headers: {
      'Content-Type': 'application/json',
    },

    body: JSON.stringify({
      fullname,
      email,
      password,
    }),
  });

  const data = await response.json();

  router.push('/login');
};

 return (

  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
    {/* Decorative floating elements */}
    <div className="absolute top-32 right-20 w-72 h-72 bg-gradient-to-r from-blue-400/20 to-indigo-500/20 rounded-full blur-3xl opacity-70 animate-pulse" />
    <div className="absolute bottom-40 left-20 w-72 h-72 bg-gradient-to-r from-indigo-400/20 via-purple-400/20 to-pink-400/20 rounded-full blur-3xl opacity-70 animate-pulse delay-1000" />

    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="px-6 lg:px-8 py-6 border-b border-slate-200/50 bg-white/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center shadow-xl">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-slate-800 bg-clip-text text-transparent">
              SaaSPro
            </span>
          </div>
          <a href="/login" className="text-sm font-semibold text-slate-700 hover:text-blue-600 flex items-center space-x-1 group transition-colors">
            <span>Sign In</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-7xl w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Hero Section */}
          <section className="lg:w-1/2 text-center lg:text-left order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-6 lg:-inset-8 bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-purple-500/10 rounded-3xl blur-xl animate-pulse" />
              <img 
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Team collaboration dashboard"
                className="relative w-full max-w-2xl mx-auto lg:mx-0 rounded-3xl shadow-2xl ring-1 ring-white/30 hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <div className="mt-12 max-w-lg mx-auto lg:mx-0 space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-gray-900 via-slate-800 to-slate-900 bg-clip-text text-transparent leading-tight">
                Launch your <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 bg-clip-text text-transparent drop-shadow-lg">SaaS</span> faster
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-medium">
                Join 50K+ creators building profitable products with our all-in-one platform.
              </p>
            </div>
          </section>

          {/* Signup Form */}
          <section className="lg:w-1/2 max-w-md w-full order-1 lg:order-2">
            <div className="bg-white/70 backdrop-blur-2xl rounded-3xl p-8 lg:p-10 shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
              <div className="text-center mb-10">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                </div>
                <h2 className="text-3xl lg:text-4xl font-black text-slate-900 mb-4 bg-gradient-to-r from-slate-900 to-slate-800 bg-clip-text">
                  Get Started Free
                </h2>
                <p className="text-lg text-slate-600 font-medium">No credit card required. 14-day free trial.</p>
              </div>

              <form onSubmit={handleSignup} 
              className="space-y-6">
                {/* Social Buttons */}
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    type="button"
                    className="group relative h-14 px-6 border-2 border-slate-200 rounded-2xl text-sm font-semibold text-slate-700 flex items-center justify-center hover:border-slate-300 hover:text-slate-900 hover:shadow-xl hover:bg-slate-50 transition-all duration-300 overflow-hidden focus:outline-none focus:ring-4 focus:ring-blue-500/20"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 scale-0 group-hover:scale-100 transition-transform duration-300 origin-center" />
                    <svg className="w-5 h-5 mr-3 flex-shrink-0 z-10" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                    <span className="z-10">Twitter</span>
                  </button>
                  
                  <button 
                    type="button"
                    className="group relative h-14 px-6 border-2 border-slate-200 rounded-2xl text-sm font-semibold text-slate-700 flex items-center justify-center hover:border-slate-300 hover:text-slate-900 hover:shadow-xl hover:bg-slate-50 transition-all duration-300 overflow-hidden focus:outline-none focus:ring-4 focus:ring-blue-500/20"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 scale-0 group-hover:scale-100 transition-transform duration-300 origin-center" />
                    <svg className="w-5 h-5 mr-3 flex-shrink-0 z-10" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    <span className="z-10">Google</span>
                  </button>
                </div>

                {/* Divider */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase text-slate-500 tracking-wider">
                    <span className="px-4 bg-white font-semibold">or email</span>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3">Full Name</label>
                    <input 
                      type="text" value={fullname} onChange={(e) => setFullname(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full h-14 px-5 py-3 border-2 border-slate-200 rounded-2xl text-lg font-medium shadow-sm hover:border-slate-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3">Email Address</label>
                    <input 
                      type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full h-14 px-5 py-3 border-2 border-slate-200 rounded-2xl text-lg font-medium shadow-sm hover:border-slate-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3">Password</label>
                    <input 
                      type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full h-14 px-5 py-3 border-2 border-slate-200 rounded-2xl text-lg font-medium shadow-sm hover:border-slate-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
                    />
                  </div>

                  <div className="pt-2">
                    <label className="flex items-start space-x-3 cursor-pointer group">
                      <div className="relative flex-shrink-0 mt-0.5">
                        <input type="checkbox" className="h-5 w-5 text-blue-600 border-2 border-slate-300 rounded focus:ring-blue-500 focus:ring-2 mt-1 cursor-pointer transition-all duration-200" />
                        <div className="absolute inset-0 h-5 w-5 border-2 border-slate-300 rounded bg-white shadow-sm pointer-events-none group-hover:border-slate-400 transition-all duration-200" />
                      </div>
                      <span className="text-sm text-slate-700 font-medium leading-relaxed">
                        I agree to the{' '}
                        <a href="#" className="text-blue-600 hover:underline font-bold transition-colors">Terms</a>{' '}
                        and{' '}
                        <a href="#" className="text-blue-600 hover:underline font-bold transition-colors">Privacy Policy</a>
                      </span>
                    </label>
                  </div>
                </div>

                {/* CTA Button */}
                <button 
                  type="submit"
                  className="w-full h-16 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-800 text-white font-bold text-lg rounded-3xl shadow-2xl hover:shadow-3xl hover:-translate-y-1 transform transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/50 active:scale-95"
                >
                  <span className="flex items-center justify-center gap-3">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                   Create Free Account
                  </span>
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-slate-200 text-center">
                <p className="text-sm text-slate-500">
                  By signing up, you agree to our{' '}
                  <a href="#" className="text-blue-600 hover:underline font-semibold">Terms of Service</a>{' '}
                  and{' '}
                  <a href="#" className="text-blue-600 hover:underline font-semibold">Privacy Policy</a>
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  </div>


);
   
}  