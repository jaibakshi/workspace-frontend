'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login(){
     const[email, setEmail] = useState('');
     const[password, setPassword] = useState('');

     const router = useRouter();

     const handleLogin = async (e: any) =>{
        e.preventDefault();

        const responce = await fetch('http://localhost:3001/auth/login',{
             
            method: 'POST',

            headers:{
                'Content-type': 'application/json',
            },
            
            body:JSON.stringify({
                email,
                password,
            }),
        });
         const data = await responce.json();

         localStorage.setItem('token', data.token);
         router.push('/dashboard');

     }
     return(
<section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#060611]">

  {/* Ambient background orbs */}
  <div className="pointer-events-none absolute inset-0 z-0">
    <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-indigo-600/20 blur-[120px]" />
    <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-violet-700/20 blur-[100px]" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-sky-600/10 blur-[80px]" />
  </div>

  {/* Subtle grid overlay */}
  <div
    className="pointer-events-none absolute inset-0 z-0 opacity-[0.04]"
    style={{
      backgroundImage:
        "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
      backgroundSize: "48px 48px",
    }}
  />

  {/* Login card */}
  <div className="relative z-10 w-full max-w-md mx-4">

    {/* Glass card */}
    <div
      className="rounded-2xl border border-white/10 p-8 sm:p-10 shadow-2xl"
      style={{
        background: "rgba(255, 255, 255, 0.04)",
        backdropFilter: "blur(28px)",
        WebkitBackdropFilter: "blur(28px)",
        boxShadow: "0 0 0 1px rgba(255,255,255,0.07), 0 32px 64px -16px rgba(0,0,0,0.7)",
      }}
    >

      {/* Logo mark */}
      <div className="mb-8 flex flex-col items-start gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 2L13.196 5V11L8 14L2.804 11V5L8 2Z" fill="white" fillOpacity="0.95"/>
            </svg>
          </div>
          <span
            className="text-white font-semibold text-lg tracking-tight"
            style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: "-0.02em" }}
          >
            Luminary
          </span>
        </div>
        <div>
          <h1
            className="text-2xl font-semibold text-white"
            style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: "-0.03em" }}
          >
            Welcome back
          </h1>
          <p className="mt-1 text-sm text-white/40" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Sign in to continue to your workspace
          </p>
        </div>
      </div>

      {/* Social login */}
      <button
        className="w-full flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200 mb-6"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.64 9.2045c0-.6381-.0572-1.2518-.1636-1.8409H9v3.4814h4.8436c-.2086 1.125-.8427 2.0782-1.7959 2.7164v2.2581h2.9087C16.6582 14.0518 17.64 11.8264 17.64 9.2045z" fill="#4285F4"/>
          <path d="M9 18c2.43 0 4.4673-.8063 5.9564-2.1804l-2.9087-2.2582c-.8063.54-1.8368.8591-3.0477.8591-2.3446 0-4.3309-1.5845-5.0386-3.7145H.9574v2.3318C2.4382 15.9836 5.4818 18 9 18z" fill="#34A853"/>
          <path d="M3.9614 10.71c-.18-.54-.2827-1.1168-.2827-1.71s.1027-1.17.2827-1.71V4.9582H.9573A8.9961 8.9961 0 000 9c0 1.4509.3477 2.8227.9573 4.0418L3.9614 10.71z" fill="#FBBC05"/>
          <path d="M9 3.5795c1.3214 0 2.5077.4541 3.4405 1.346l2.5814-2.5814C13.4632.8918 11.4259 0 9 0 5.4818 0 2.4382 2.0164.9573 4.9582L3.9614 7.29C4.6691 5.16 6.6554 3.5795 9 3.5795z" fill="#EA4335"/>
        </svg>
        Continue with Google
      </button>

      {/* Divider */}
      <div className="relative flex items-center gap-4 mb-6">
        <div className="flex-1 h-px bg-white/8" />
        <span className="text-xs text-white/25 uppercase tracking-widest" style={{ fontFamily: "'DM Sans', sans-serif" }}>or</span>
        <div className="flex-1 h-px bg-white/8" />
      </div>
<form onSubmit={handleLogin}>
      {/* Form fields */}
      <div className="space-y-4">

        {/* Email field */}
        <div className="group">
          <label
            className="block text-xs font-medium text-white/50 mb-1.5 group-focus-within:text-indigo-400 transition-colors duration-200"
            style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.04em" }}
          >
            EMAIL ADDRESS
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white/25 group-focus-within:text-indigo-400 transition-colors duration-200">
                <path d="M1 3.5A1.5 1.5 0 012.5 2h10A1.5 1.5 0 0114 3.5v8a1.5 1.5 0 01-1.5 1.5h-10A1.5 1.5 0 011 11.5v-8zM2.5 3a.5.5 0 00-.5.5v.807l5.5 3.143L13 4.307V3.5a.5.5 0 00-.5-.5h-10zM13 5.43l-4.948 2.828a1 1 0 01-.984 0L2 5.43V11.5a.5.5 0 00.5.5h10a.5.5 0 00.5-.5V5.43z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
              </svg>
            </div>
            <input 
              type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-xl border border-white/8 bg-white/5 pl-10 pr-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-indigo-500/60 focus:bg-indigo-500/5 focus:ring-1 focus:ring-indigo-500/30 transition-all duration-200"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            />
          </div>
        </div>

        {/* Password field */}
        <div className="group">
          <div className="flex items-center justify-between mb-1.5">
            <label
              className="text-xs font-medium text-white/50 group-focus-within:text-indigo-400 transition-colors duration-200"
              style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.04em" }}
            >
              PASSWORD
            </label>
            <a
              href="#"
              className="text-xs text-indigo-400/70 hover:text-indigo-300 transition-colors duration-200"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Forgot password?
            </a>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white/25 group-focus-within:text-indigo-400 transition-colors duration-200">
                <path d="M5 4.5a2.5 2.5 0 015 0V5h1.5A1.5 1.5 0 0113 6.5v6a1.5 1.5 0 01-1.5 1.5h-8A1.5 1.5 0 012 12.5v-6A1.5 1.5 0 013.5 5H5v-.5zM7.5 3A1.5 1.5 0 006 4.5V5h3v-.5A1.5 1.5 0 007.5 3zM3 6.5a.5.5 0 01.5-.5h8a.5.5 0 01.5.5v6a.5.5 0 01-.5.5h-8a.5.5 0 01-.5-.5v-6z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
              </svg>
            </div>
            <input
              type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••" 
              className="w-full rounded-xl border border-white/8 bg-white/5 pl-10 pr-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-indigo-500/60 focus:bg-indigo-500/5 focus:ring-1 focus:ring-indigo-500/30 transition-all duration-200"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            />
          </div>
        </div>

      </div>

      {/* CTA Button */}
        <button type="submit"
            className="relative mt-6 w-full overflow-hidden rounded-xl py-3 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/25 active:scale-[0.99]"
            style={{
            fontFamily: "'DM Sans', sans-serif",
            background: "linear-gradient(135deg, #6366f1 0%, #7c3aed 100%)",
            boxShadow: "0 1px 0 rgba(255,255,255,0.15) inset, 0 8px 24px -4px rgba(99,102,241,0.4)",
            }}
        >
                
            <span className="relative z-10 flex items-center justify-center gap-2">
            Sign in
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.5 1.5L13 7m0 0L7.5 12.5M13 7H1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            </span>
            </button>
        
      

      {/* Signup link */}
      <p
        className="mt-6 text-center text-sm text-white/30"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        New to Luminary?{" "}
        <a
          href="#"
          className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors duration-200 underline underline-offset-2 decoration-indigo-400/30 hover:decoration-indigo-300/60"
        >
          Create a free account
        </a>
      </p>
        </form>

    </div>
    

    {/* Trust badges */}
    <div className="mt-6 flex items-center justify-center gap-5">
      {["SOC 2", "GDPR", "256-bit SSL"].map((badge) => (
        <span
          key={badge}
          className="flex items-center gap-1.5 text-xs text-white/20"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 1L9 3v2.5C9 7.985 7.21 9.743 5 10 2.79 9.743 1 7.985 1 5.5V3L5 1z" fill="rgba(99,102,241,0.4)" stroke="rgba(99,102,241,0.5)" strokeWidth="0.5"/>
          </svg>
          {badge}
        </span>
      ))}
    </div>
  </div>

</section>
     );
}