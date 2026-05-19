'use client';
import { useEffect, useState } from 'react';
export default function dashboard(){
  const [user, setUser ] = useState<any>(null);
  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');

      const response = await fetch(
        'http://localhost:3001/auth/me',

        {
          headers:{
            Authorization:`Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      console.log(data);
      setUser(data);
    };
    fetchUser();
  },[]);
    return(
        <section className="flex h-screen w-full overflow-hidden bg-[#0A0A0F] text-white font-sans">

  {/* ── SIDEBAR ── */}
  <aside className="hidden lg:flex flex-col w-60 shrink-0 border-r border-white/[0.06] bg-[#0D0D14] px-3 py-4 gap-1">

    {/* Logo */}
    <div className="flex items-center gap-2.5 px-2 mb-5">
      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1.5L12 4.25V9.75L7 12.5L2 9.75V4.25L7 1.5Z" fill="white" fillOpacity="0.9"/></svg>
      </div>
      <span className="font-semibold text-[15px] tracking-tight text-white">Luminary</span>
      <span className="ml-auto text-[10px] font-medium bg-violet-500/20 text-violet-300 px-1.5 py-0.5 rounded-full border border-violet-500/20">Pro</span>
    </div>

    {/* Workspace switcher */}
    <button className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/5 transition-colors mb-2 group">
      <div className="w-5 h-5 rounded-md bg-gradient-to-br from-amber-400 to-orange-500 text-[9px] font-bold flex items-center justify-center text-white">JB</div>
      <span className="text-[13px] text-white/70 group-hover:text-white/90 transition-colors truncate">{user?.fullname}</span>
      <svg className="ml-auto w-3 h-3 text-white/30" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
    </button>

    <div className="text-[10px] font-semibold text-white/25 uppercase tracking-widest px-2 mb-1 mt-2">Main</div>

    {[
      { d: "M2 3h10M2 6h10M2 9h6", label: "Overview", active: true },
      { d: "M9 3H5a2 2 0 00-2 2v8l3-1.5L9 13V5a2 2 0 00-2-2z", label: "Projects" },
      { d: "M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h6a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2", label: "Tasks" },
      { d: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z", label: "Messages", badge: "3" },
      { d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z", label: "Analytics" },
    ].map(({ d, label, active, badge }) => (
      <button key={label} className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-all ${active ? "bg-violet-500/15 text-violet-300 border border-violet-500/20" : "text-white/50 hover:text-white/80 hover:bg-white/5 border border-transparent"}`}>
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" strokeWidth="1.6" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={d}/></svg>
        {label}
        {badge && <span className="ml-auto text-[10px] bg-violet-500 text-white w-4 h-4 rounded-full flex items-center justify-center font-bold">{badge}</span>}
      </button>
    ))}

    <div className="text-[10px] font-semibold text-white/25 uppercase tracking-widest px-2 mb-1 mt-4">Projects</div>

    {[
      { color: "bg-sky-400", label: "SaaS Platform", tag: "NestJS" },
      { color: "bg-rose-400", label: "Hospital HMS", tag: "Laravel" },
      { color: "bg-amber-400", label: "Portfolio Site", tag: "Next.js" },
    ].map(({ color, label, tag }) => (
      <button key={label} className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[13px] text-white/50 hover:text-white/80 hover:bg-white/5 transition-all">
        <span className={`w-2 h-2 rounded-full ${color} shrink-0`} />
        <span className="truncate">{label}</span>
        <span className="ml-auto text-[10px] text-white/25">{tag}</span>
      </button>
    ))}

    <div className="mt-auto pt-3 border-t border-white/[0.06]">
      {[
        { d: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z", label: "Settings" },
        { d: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z", label: "Help & Docs" },
      ].map(({ d, label }) => (
        <button key={label} className="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-[13px] text-white/40 hover:text-white/70 hover:bg-white/5 transition-all">
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" strokeWidth="1.6" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={d}/></svg>
          {label}
        </button>
      ))}
    </div>
  </aside>

  {/* ── MAIN ── */}
  <div className="flex-1 flex flex-col overflow-hidden">

    {/* Navbar */}
    <header className="flex items-center gap-3 px-5 py-3 border-b border-white/[0.06] bg-[#0D0D14]/80 backdrop-blur-sm shrink-0">
      <div className="flex items-center gap-2 flex-1 max-w-sm bg-white/[0.04] border border-white/[0.08] rounded-xl px-3 py-1.5 group focus-within:border-violet-500/40 focus-within:bg-violet-500/5 transition-all">
        <svg className="w-3.5 h-3.5 text-white/30 group-focus-within:text-violet-400 transition-colors shrink-0" viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        <input className="bg-transparent text-[13px] text-white/60 placeholder-white/25 outline-none w-full" placeholder="Search projects, tasks, docs… ⌘K" />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button className="relative w-8 h-8 rounded-lg border border-white/[0.08] bg-white/[0.04] flex items-center justify-center hover:bg-white/[0.08] transition-colors">
          <svg className="w-4 h-4 text-white/50" viewBox="0 0 24 24" fill="none" strokeWidth="1.6" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
          <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-violet-400 rounded-full ring-1 ring-[#0D0D14]" />
        </button>
        <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-white/60 border border-white/[0.08] bg-white/[0.04] rounded-lg hover:bg-white/[0.08] transition-colors">
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/></svg>
          Invite
        </button>
        <button className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/[0.08]">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-[10px] font-bold text-white">JB</div>
          <span className="hidden sm:block text-[13px] text-white/60 font-medium">Jai Bakshi</span>
          <svg className="w-3 h-3 text-white/30" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
        </button>
      </div>
    </header>

    {/* Body */}
    <main className="flex-1 overflow-y-auto px-5 py-6 space-y-6">

      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Good morning, Jai 👋</h1>
          <p className="text-sm text-white/40 mt-0.5">Monday, 19 May 2026 · 3 active projects</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98]"
          style={{ background: "linear-gradient(135deg,#7c3aed,#6366f1)", boxShadow: "0 1px 0 rgba(255,255,255,0.1) inset, 0 4px 16px rgba(124,58,237,0.35)" }}>
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/></svg>
          New Project
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Active Projects", value: "3", delta: "+1 this month", grad: "from-violet-500/20 to-indigo-500/5", border: "border-violet-500/25", d: "M9 3H5a2 2 0 00-2 2v8l3-1.5L9 13V5a2 2 0 00-2-2z" },
          { label: "Tasks Done", value: "48", delta: "12 remaining", grad: "from-emerald-500/20 to-teal-500/5", border: "border-emerald-500/25", d: "M5 13l4 4L19 7" },
          { label: "Team Members", value: "5", delta: "2 online now", grad: "from-sky-500/20 to-blue-500/5", border: "border-sky-500/25", d: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" },
          { label: "Productivity", value: "92%", delta: "Score this week", grad: "from-amber-500/20 to-orange-500/5", border: "border-amber-500/25", d: "M13 10V3L4 14h7v7l9-11h-7z" },
        ].map(({ label, value, delta, grad, border, d }) => (
          <div key={label} className={`rounded-xl border ${border} bg-gradient-to-br ${grad} p-4 hover:scale-[1.02] transition-transform duration-200 cursor-default`}>
            <div className="flex items-start justify-between mb-3">
              <p className="text-[11px] font-semibold text-white/40 uppercase tracking-wider">{label}</p>
              <div className="w-7 h-7 rounded-lg bg-white/[0.06] flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-white/40" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={d}/></svg>
              </div>
            </div>
            <p className="text-[26px] font-bold tracking-tight leading-none">{value}</p>
            <p className="text-[11px] text-white/35 mt-1">{delta}</p>
          </div>
        ))}
      </div>

      {/* Projects + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[13px] font-semibold text-white/70">Active Projects</h2>
            <button className="text-[12px] text-violet-400 hover:text-violet-300 transition-colors">View all →</button>
          </div>

          {[
            { name: "SaaS Workspace Platform", desc: "Multi-tenant workspace — NestJS, TypeORM, MySQL", tag: "NestJS", tagCls: "text-sky-300 bg-sky-500/10 border-sky-500/25", dot: "bg-sky-400", prog: 62, gradBar: "from-sky-500 to-indigo-500", due: "Jun 15", tasks: "18/29", members: ["JB","AR"] },
            { name: "Hospital Management System", desc: "3-role RBAC — Admin, Doctor, Patient · Laravel", tag: "Laravel", tagCls: "text-rose-300 bg-rose-500/10 border-rose-500/25", dot: "bg-rose-400", prog: 88, gradBar: "from-rose-500 to-pink-500", due: "Completed ✓", tasks: "41/47", members: ["JB"] },
            { name: "Portfolio Website", desc: "Developer showcase — Next.js App Router", tag: "Next.js", tagCls: "text-emerald-300 bg-emerald-500/10 border-emerald-500/25", dot: "bg-emerald-400", prog: 45, gradBar: "from-emerald-500 to-teal-500", due: "Jun 30", tasks: "9/20", members: ["JB"] },
          ].map(({ name, desc, tag, tagCls, dot, prog, gradBar, due, tasks, members }) => (
            <div key={name} className="group rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 hover:bg-white/[0.05] hover:border-white/[0.12] transition-all duration-200 cursor-pointer">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${dot}`} />
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-white/90 truncate">{name}</p>
                    <p className="text-[12px] text-white/35 mt-0.5 truncate">{desc}</p>
                  </div>
                </div>
                <span className={`shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full border ${tagCls}`}>{tag}</span>
              </div>
              <div className="mb-3">
                <div className="flex justify-between mb-1.5">
                  <span className="text-[11px] text-white/30">Progress</span>
                  <span className="text-[11px] font-semibold text-white/50">{prog}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                  <div className={`h-full rounded-full bg-gradient-to-r ${gradBar}`} style={{ width: `${prog}%` }} />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-[11px] text-white/30">
                  <span>📅 {due}</span>
                  <span>✓ {tasks}</span>
                </div>
                <div className="flex -space-x-1.5">
                  {members.map((m) => (
                    <div key={m} className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 border-2 border-[#0D0D14] flex items-center justify-center text-[9px] font-bold text-white">{m}</div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Activity */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[13px] font-semibold text-white/70">Recent Activity</h2>
            <span className="text-[11px] text-white/25">Today</span>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 space-y-4">
            {[
              { icon: "✅", title: "Task completed", sub: "Added NestJS guard module", time: "2m" },
              { icon: "🔀", title: "PR merged", sub: "feat: workspace multi-tenancy", time: "1h" },
              { icon: "💬", title: "Comment added", sub: "HMS — patient route fix", time: "3h" },
              { icon: "🚀", title: "Deployed", sub: "portfolio.jaibakshi.dev", time: "5h" },
              { icon: "📋", title: "Task created", sub: "Setup TypeORM migrations", time: "Yesterday" },
              { icon: "👥", title: "Member joined", sub: "arjun@team.dev invited", time: "2d" },
            ].map(({ icon, title, sub, time }, i) => (
              <div key={i} className="flex gap-3 group cursor-default">
                <div className="w-7 h-7 rounded-lg bg-white/[0.05] flex items-center justify-center text-[13px] shrink-0 group-hover:bg-white/[0.09] transition-colors">{icon}</div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-medium text-white/65">{title}</p>
                  <p className="text-[11px] text-white/30 truncate">{sub}</p>
                </div>
                <span className="text-[10px] text-white/20 shrink-0 mt-0.5">{time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tasks + Team + Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Tasks */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[13px] font-semibold text-white/70">My Tasks</h2>
            <button className="text-[12px] text-violet-400 hover:text-violet-300 transition-colors">+ Add</button>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] overflow-hidden">
            {[
              { task: "Setup NestJS auth module", proj: "SaaS", done: false, p: "high" },
              { task: "Configure TypeORM entities", proj: "SaaS", done: false, p: "high" },
              { task: "Design workspace settings UI", proj: "SaaS", done: false, p: "med" },
              { task: "Write API documentation", proj: "SaaS", done: true, p: "low" },
              { task: "Fix patient route 403 bug", proj: "HMS", done: true, p: "med" },
            ].map(({ task, proj, done, p }, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.04] last:border-0 hover:bg-white/[0.03] transition-colors group">
                <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${done ? "bg-violet-500 border-violet-500" : "border-white/20 group-hover:border-violet-500/50"}`}>
                  {done && <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 10" fill="none"><path d="M2 5l2.5 2.5L8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                </div>
                <span className={`text-[13px] flex-1 truncate ${done ? "line-through text-white/25" : "text-white/65"}`}>{task}</span>
                <span className="text-[10px] text-white/25 shrink-0">{proj}</span>
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${p === "high" ? "bg-rose-400" : p === "med" ? "bg-amber-400" : "bg-emerald-400"}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[13px] font-semibold text-white/70">Team Members</h2>
            <button className="text-[12px] text-violet-400 hover:text-violet-300 transition-colors">Manage</button>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] overflow-hidden">
            {[
              { init: "JB", name: "Jai Bakshi", role: "Owner · Full Stack", grad: "from-amber-400 to-orange-500", online: true },
              { init: "AR", name: "Arjun Rawat", role: "Backend Developer", grad: "from-violet-400 to-indigo-500", online: true },
              { init: "PS", name: "Priya Sharma", role: "UI / UX Designer", grad: "from-pink-400 to-rose-500", online: false },
              { init: "KM", name: "Karan Mehta", role: "DevOps Engineer", grad: "from-teal-400 to-emerald-500", online: false },
              { init: "NS", name: "Neha Singh", role: "QA Engineer", grad: "from-sky-400 to-blue-500", online: false },
            ].map(({ init, name, role, grad, online }) => (
              <div key={name} className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.04] last:border-0 hover:bg-white/[0.03] transition-colors">
                <div className="relative shrink-0">
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${grad} flex items-center justify-center text-[11px] font-bold text-white`}>{init}</div>
                  <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#0D0D14] ${online ? "bg-emerald-400" : "bg-white/15"}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium text-white/75 truncate">{name}</p>
                  <p className="text-[11px] text-white/30 truncate">{role}</p>
                </div>
                <button className="text-[13px] px-1.5 py-0.5 rounded text-white/25 hover:text-white/60 hover:bg-white/[0.06] transition-colors">···</button>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[13px] font-semibold text-white/70">Notifications</h2>
            <button className="text-[12px] text-white/30 hover:text-white/55 transition-colors">Mark all read</button>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] overflow-hidden">
            {[
              { icon: "🔔", title: "Deploy succeeded", body: "SaaS platform → Vercel", time: "2m", unread: true },
              { icon: "💬", title: "New comment", body: "Arjun on PR #24", time: "18m", unread: true },
              { icon: "✅", title: "Task assigned", body: "Configure Redis cache", time: "1h", unread: true },
              { icon: "🔐", title: "New login", body: "Chrome on Windows", time: "3h", unread: false },
              { icon: "📦", title: "Package update", body: "@nestjs/core → v11.1.0", time: "5h", unread: false },
            ].map(({ icon, title, body, time, unread }, i) => (
              <div key={i} className={`flex gap-3 px-4 py-3 border-b border-white/[0.04] last:border-0 hover:bg-white/[0.03] transition-colors ${unread ? "bg-violet-500/[0.04]" : ""}`}>
                <span className="text-[15px] shrink-0 mt-0.5">{icon}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="text-[12px] font-medium text-white/70">{title}</p>
                    {unread && <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />}
                  </div>
                  <p className="text-[11px] text-white/30 truncate">{body}</p>
                </div>
                <span className="text-[10px] text-white/20 shrink-0 mt-0.5">{time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="h-4" />
    </main>
  </div>
</section>
    );
}