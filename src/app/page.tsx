'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatedLogo } from '@/components/ui/AnimatedLogo';
import InteractiveGrid from '@/components/InteractiveGrid';

export default function LandingPage() {
  const router = useRouter();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  // States for Profile Polish
  const [isPro, setIsPro] = useState(false);
  const [showProfileEditModal, setShowProfileEditModal] = useState(false);

  // Dark Mode States
  const [isDark, setIsDark] = useState(false);

  // Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [profileName, setProfileName] = useState('Workspace Member');

  useEffect(() => {
    const authStatus = localStorage.getItem('auth_token');
    if (authStatus) setIsLoggedIn(true);
    
    const proStatus = localStorage.getItem('is_pro_user');
    if (proStatus === 'true') setIsPro(true);

    const savedName = localStorage.getItem('user_profile_name');
    if (savedName) setProfileName(savedName);

    // Set initial dark theme
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    }
  }, []);

  const toggleDarkMode = () => {
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  // Fixed Naming & Removed isAdmin variable to align with standard user routing
  const handleStartBuildingClick = () => {
    if (isLoggedIn) {
      router.push('/builder');
    } else {
      setAuthMode('signin');
      setShowAuthModal(true);
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('auth_token', 'user_active_session_token');
    const assignedName = name.trim() || 'Workspace Member';
    localStorage.setItem('user_profile_name', assignedName);
    setProfileName(assignedName);
    setIsLoggedIn(true);
    setShowAuthModal(false);
    
    setName('');
    setEmail('');
    setPassword('');
    router.push('/'); 
  };

  const handleUpdateProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('user_profile_name', profileName);
    setShowProfileEditModal(false);
  };

  const handleUpgradeToPro = () => {
    localStorage.setItem('is_pro_user', 'true');
    setIsPro(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('is_pro_user');
    localStorage.removeItem('user_profile_name');
    setIsLoggedIn(false);
    setIsPro(false);
    setProfileName('Workspace Member');
    setShowProfileMenu(false);
    router.push('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg-primary text-text-primary font-sans selection:bg-blue-200 transition-colors duration-300 relative">
      
      {/* 1. ANIMATED BACKGROUND LAYER */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Moving Blueprint Grid Matrix using our new v4 config */}
        <div className="absolute inset-0 bg-[radial-gradient(var(--border-primary)_1px,transparent_1px)] [background-size:24px_24px] opacity-40 animate-pan-background" />
        
        {/* Interactive Magnetic Grid Canvas */}
        <InteractiveGrid />

        {/* Ambient Glowing Orbs using our slow pulsing keyframes */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[160px] animate-pulse-slow" />
      </div>
      
      {/* 1. STICKY HEADER */}
      <header className="fixed top-0 w-full h-16 border-b border-border-primary bg-navbar-bg backdrop-blur-md z-50 flex items-center justify-between px-8 transition-all duration-300">
        <AnimatedLogo />
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-text-primary/70">
          <a href="#features" className="hover:text-text-primary transition">Product</a>
          <a href="#" className="hover:text-text-primary transition">Templates</a>
          <a href="#" className="hover:text-text-primary transition">Pricing</a>
        </nav>

        {/* ACTIONS WRAPPER */}
        <div className="flex items-center gap-4 relative z-10">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="w-9 h-9 flex items-center justify-center rounded-full border border-border-primary bg-bg-primary hover:shadow-md transition-all duration-300 cursor-pointer text-sm active:scale-95 outline-none select-none"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? '☀️' : '🌙'}
          </button>

          {/* PROFILE WRAPPER */}
          <div className="relative">
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className={`flex items-center gap-3 p-1.5 pr-4 bg-bg-primary border rounded-full hover:shadow-md transition-all duration-300 cursor-pointer select-none outline-none group active:scale-95 ${showProfileMenu ? 'border-blue-500 shadow-md ring-2 ring-blue-100/50' : 'border-border-primary'}`}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-900 to-gray-700 text-white font-bold text-sm flex items-center justify-center shadow-sm group-hover:from-blue-600 group-hover:to-blue-500 transition-all duration-300">
                    {profileName.charAt(0).toUpperCase()}
                  </div>
                  
                  <div className="text-left hidden sm:block">
                    <div className="flex items-center gap-1.5">
                      <p className="text-xs font-bold text-text-primary leading-none">{profileName}</p>
                      {isPro && (
                        <span className="text-[9px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded-full font-extrabold tracking-wide uppercase scale-90 border border-amber-200">
                          Pro
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-gray-400 font-medium leading-none mt-1">Workspace Manager</p>
                  </div>
                  
                  <span className={`text-[10px] text-gray-400 transition-transform duration-300 ${showProfileMenu ? 'rotate-180 text-blue-500' : ''}`}>▼</span>
                </button>

                {/* POPUP PANEL */}
                {showProfileMenu && (
                  <div className="absolute right-0 top-12 w-56 bg-bg-primary border border-border-primary rounded-xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-3 duration-200">
                    <div className="px-3 py-1.5">
                      {isPro ? (
                        <div className="w-full bg-amber-500/10 border border-amber-500/20 text-amber-600 rounded-lg p-2 text-center text-xs font-bold select-none tracking-wide uppercase">
                          ⭐ Pro Active Account
                        </div>
                      ) : (
                        <button 
                          onClick={() => { handleUpgradeToPro(); setShowProfileMenu(false); }}
                          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-semibold py-2 px-3 rounded-lg text-center transition-all shadow-sm active:scale-95 cursor-pointer flex items-center justify-center gap-1.5 animate-pulse"
                        >
                          🚀 Upgrade to Pro
                        </button>
                      )}
                    </div>

                    <div className="border-t border-border-primary my-1.5"></div>

                    <button 
                      onClick={() => { setShowProfileEditModal(true); setShowProfileMenu(false); }}
                      className="w-full text-left px-4 py-2 text-xs text-text-primary hover:bg-gray-100/50 transition cursor-pointer font-medium flex items-center gap-2"
                    >
                      ⚙️ Update Profile Section
                    </button>

                    <button 
                      onClick={() => { router.push('/builder'); setShowProfileMenu(false); }}
                      className="w-full text-left px-4 py-2 text-xs text-text-primary hover:bg-gray-100/50 transition cursor-pointer font-medium flex items-center gap-2"
                    >
                      💻 Open App Builder
                    </button>

                    <div className="border-t border-border-primary my-1.5"></div>

                    <button 
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 transition cursor-pointer font-semibold flex items-center gap-2"
                    >
                      🚪 Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button 
                onClick={handleStartBuildingClick}
                className="bg-black text-white dark:bg-white dark:text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition shadow-sm active:scale-95 cursor-pointer"
              >
                Start Building
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="pt-40 pb-32 px-8 flex flex-col items-center text-center max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-gray-900 dark:text-white mb-6 leading-tight">
          Turn your ideas into <span className="text-blue-600">apps.</span>
        </h1>
        <p className="text-xl text-gray-500 mb-10 max-w-2xl leading-relaxed">
          Ai App Generator lets you build fully functional apps in minutes with just your words. No coding necessary. A backend that builds with you.
        </p>
        <button 
          onClick={handleStartBuildingClick}
          className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-600/20 active:scale-95 cursor-pointer"
        >
          Start Building Now
        </button>
      </section>

      {/* 3. STACKING FEATURE CARDS */}
      <section id="features" className="w-full max-w-5xl mx-auto px-8 py-12 relative">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-4">How it works</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Consider yourself limitless.</h3>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            From beautifully designed pages to user flows and one-click integrations, the AI builds everything behind the scenes.
          </p>
        </div>

        <div className="relative flex flex-col gap-6 pb-32">
          <FeatureCard title="Create at the speed of thought" desc="Tell the AI your idea, and watch it transform into a working app with all the building blocks already in place." color="from-blue-50 to-indigo-50 border-blue-100/85 dark:from-[#070f22] dark:to-[#030610] dark:border-blue-900/50 text-blue-500" offset="top-24" type="prompt" />
          <FeatureCard title="A backend that builds with you" desc="While you shape the idea, the logic and infrastructure are automatically set up. User logins, data storage, and permissions." color="from-purple-50 to-fuchsia-50 border-purple-100/85 dark:from-[#100620] dark:to-[#05020c] dark:border-purple-900/50 text-purple-500" offset="top-24" type="database" />
          <FeatureCard title="Ready to use, instantly" desc="Built-in hosting, analytics, and custom domains. When your app is ready to go live, just press publish." color="from-emerald-50 to-teal-50 border-emerald-100/85 dark:from-[#03180e] dark:to-[#010604] dark:border-emerald-900/50 text-emerald-500" offset="top-24" type="deploy" />
          <FeatureCard title="One platform. Any agent." desc="Get access to the latest AI models as they launch. We automatically select the best model for your project." color="from-orange-50 to-amber-50 border-orange-100/85 dark:from-[#180a03] dark:to-[#060201] dark:border-orange-900/50 text-orange-500" offset="top-24" type="agent" />
        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="bg-black text-white py-32 px-8 text-center flex flex-col items-center z-10 relative mt-10">
        <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
          So, what are we building?
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mb-12">
          Join the developers and product managers who are shipping full-stack applications in minutes, not months.
        </p>
        <button 
          onClick={handleStartBuildingClick}
          className="bg-white text-black px-10 py-4 rounded-full text-lg font-bold hover:bg-gray-200 transition shadow-[0_0_40px_rgba(255,255,255,0.3)] active:scale-95 cursor-pointer"
        >
          Start Building for Free
        </button>
      </section>

      {/* SECURE AUTH MODAL */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-bg-primary border border-border-primary rounded-xl shadow-2xl w-full max-w-md p-8 relative animate-in fade-in zoom-in-95 duration-200">
            <button onClick={() => setShowAuthModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-text-primary transition cursor-pointer">✕</button>
            <div className="flex justify-center mb-4"><div className="w-10 h-10 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold text-xl">Ai</div></div>

            <div className="flex bg-border-primary/40 p-1 rounded-lg mb-6">
              <button type="button" onClick={() => setAuthMode('signin')} className={`flex-1 py-2 text-sm font-medium rounded-md transition cursor-pointer ${authMode === 'signin' ? 'bg-bg-primary text-text-primary shadow-sm' : 'text-text-primary/50 hover:text-text-primary'}`}>Sign In</button>
              <button type="button" onClick={() => setAuthMode('signup')} className={`flex-1 py-2 text-sm font-medium rounded-md transition cursor-pointer ${authMode === 'signup' ? 'bg-bg-primary text-text-primary shadow-sm' : 'text-text-primary/50 hover:text-text-primary'}`}>Sign Up</button>
            </div>

            <h2 className="text-xl font-bold text-center text-text-primary mb-1">{authMode === 'signin' ? 'Sign In' : 'Create Account'}</h2>
            <form onSubmit={handleAuthSubmit} className="flex flex-col gap-4">
              {authMode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-text-primary/70 mb-1">Full Name</label>
                  <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-bg-primary border border-border-primary rounded-lg px-4 py-2 text-sm text-text-primary outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50" placeholder="John Doe" />
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-text-primary/70 mb-1">Email Address</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-bg-primary border border-border-primary rounded-lg px-4 py-2 text-sm text-text-primary outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50" placeholder="name@example.com" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-primary/70 mb-1">Password</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-bg-primary border border-border-primary rounded-lg px-4 py-2 text-sm text-text-primary outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50" placeholder="••••••••" />
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg mt-2 hover:bg-blue-700 transition cursor-pointer text-sm">
                {authMode === 'signin' ? 'Sign In' : 'Sign Up'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* UPDATE PROFILE MODAL */}
      {showProfileEditModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-bg-primary border border-border-primary rounded-xl shadow-2xl w-full max-w-sm p-6 relative animate-in fade-in zoom-in-95 duration-150">
            <button onClick={() => setShowProfileEditModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-text-primary transition cursor-pointer">✕</button>
            <h3 className="text-lg font-bold text-text-primary mb-2">Update Profile Section</h3>
            
            <form onSubmit={handleUpdateProfileSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-text-primary/70 mb-1">Display Name</label>
                <input 
                  type="text" 
                  required 
                  value={profileName} 
                  onChange={(e) => setProfileName(e.target.value)} 
                  className="w-full bg-bg-primary border border-border-primary rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:border-blue-600 font-medium"
                />
              </div>
              <button type="submit" className="w-full bg-black text-white dark:bg-white dark:text-black font-semibold py-2.5 rounded-lg text-xs hover:bg-gray-800 dark:hover:bg-gray-100 transition cursor-pointer">
                Save Instance Updates
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FOOTER SECTION */}
<footer className="w-full bg-black border-t border-gray-800 py-12 mt-20 select-none">
  <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
    
    {/* Left Side: Brand Identity */}
    <div className="flex items-center gap-3">
      <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center font-bold text-[10px] text-white">
        Ai
      </div>
      <span className="text-sm font-semibold tracking-wide text-gray-400">
        Low-Code Fullstack Engine
      </span>
    </div>

    {/* Center Side: Quick Capabilities Breadcrumbs */}
    <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-500 font-medium">
      <span className="hover:text-blue-400 transition cursor-default">✓ Dynamic UI</span>
      <span className="hover:text-purple-400 transition cursor-default">✓ Prisma Schema</span>
      <span className="hover:text-orange-400 transition cursor-default">✓ NextJS API</span>
      <span className="hover:text-green-400 transition cursor-default">✓ Workflows</span>
    </div>

    {/* Right Side: Copyright details */}
    <div className="text-xs text-gray-600 font-mono">
      &copy; {new Date().getFullYear()} Engine Workspace v1.0.0
    </div>

  </div>
</footer>

    </div>
  );
}

function PromptIllustration() {
  return (
    <div className="w-full h-full p-6 flex flex-col justify-between text-left font-sans text-xs bg-slate-950 text-slate-100 rounded-2xl border border-slate-850 shadow-2xl relative overflow-hidden select-none">
      <div className="flex items-center gap-2 border-b border-slate-900 pb-3 mb-3 shrink-0">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
        <span className="text-[10px] text-slate-500 font-mono ml-2">ai-prompt.md</span>
      </div>
      <div className="flex-1 flex flex-col gap-3 justify-center">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 relative group">
          <span className="text-[9px] uppercase tracking-widest text-blue-500 font-bold block mb-1">User Prompt</span>
          <p className="text-slate-200 font-medium font-sans">"Build an admin panel for my SaaS with a table showing active user sessions and a download CSV button."</p>
          <div className="absolute right-2 bottom-2 w-5 h-5 rounded bg-blue-600 flex items-center justify-center text-[10px]">⚡</div>
        </div>
        
        <div className="flex items-center gap-2 justify-center py-1 text-blue-400 font-mono text-[10px] animate-pulse">
          <span>Parsing</span> <span className="animate-bounce">...</span> <span>Compiling Layout</span>
        </div>

        <div className="bg-slate-900/60 border border-dashed border-slate-800 rounded-lg p-3 flex gap-2">
          <div className="flex-1 bg-slate-805 rounded p-2 h-12 flex flex-col justify-between">
            <div className="w-12 h-2 bg-slate-700 rounded"></div>
            <div className="w-8 h-2 bg-blue-500/40 rounded"></div>
          </div>
          <div className="flex-1 bg-slate-805 rounded p-2 h-12 flex flex-col justify-between">
            <div className="w-12 h-2 bg-slate-700 rounded"></div>
            <div className="w-6 h-2 bg-purple-500/40 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DatabaseIllustration() {
  return (
    <div className="w-full h-full p-6 flex flex-col justify-between text-left font-sans text-xs bg-slate-950 text-slate-100 rounded-2xl border border-slate-850 shadow-2xl relative overflow-hidden select-none">
      <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-3 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-purple-400">Prisma Schema compiler</span>
        </div>
        <span className="text-[9px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-full border border-purple-500/20 font-bold uppercase tracking-wider">Syncing</span>
      </div>
      
      <div className="flex-1 flex flex-col gap-2 font-mono text-[10px] justify-center text-slate-300">
        <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800/50">
          <span className="text-purple-400">model</span> <span className="text-blue-400">UserSession</span> {'{'}
          <div className="pl-3 text-slate-400">
            <div>id  String  <span className="text-orange-400">@id</span></div>
            <div>email  String  <span className="text-orange-400">@unique</span></div>
            <div>createdAt  DateTime  <span className="text-orange-400">@default(now())</span></div>
          </div>
          {'}'}
        </div>
        
        <div className="flex items-center gap-2 justify-center text-[10px] text-slate-500 font-sans my-0.5">
          <span>↓ Database Migrations Compiled</span>
        </div>

        <div className="bg-[#0b1329] border border-blue-900/30 p-2.5 rounded overflow-hidden">
          <table className="w-full text-left font-sans text-[9px] text-slate-400">
            <thead>
              <tr className="border-b border-slate-850 text-slate-300">
                <th className="pb-1 font-bold">id</th>
                <th className="pb-1 font-bold">email</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-900/40">
                <td className="py-1">usr_1</td>
                <td className="py-1 text-slate-300">alice@internal.com</td>
              </tr>
              <tr>
                <td className="py-1">usr_2</td>
                <td className="py-1 text-slate-300">bob@internal.com</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function DeployIllustration() {
  return (
    <div className="w-full h-full p-6 flex flex-col justify-between text-left font-sans text-xs bg-slate-950 text-slate-100 rounded-2xl border border-slate-850 shadow-2xl relative overflow-hidden select-none">
      <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-3 shrink-0">
        <span className="text-xs font-bold text-green-400">Deployment Pipeline</span>
        <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-3">
        <div className="flex items-center gap-4 bg-slate-900 border border-slate-800 rounded-lg p-3">
          <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 text-lg font-bold">
            ✓
          </div>
          <div>
            <h5 className="font-bold text-slate-200 text-xs">Production Build Successful</h5>
            <p className="text-[10px] text-slate-400 mt-0.5">Optimized statically, deployed globally</p>
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-850 rounded-lg p-3 flex flex-col gap-1.5 font-mono text-[9px] text-slate-400">
          <div className="flex justify-between border-b border-slate-800/40 pb-1">
            <span>Domain:</span>
            <span className="text-blue-400 font-bold">saas-admin.ai-app.io</span>
          </div>
          <div className="flex justify-between border-b border-slate-800/40 pb-1">
            <span>Server:</span>
            <span className="text-slate-300">Vercel Edge CDN</span>
          </div>
          <div className="flex justify-between">
            <span>Response time:</span>
            <span className="text-green-400 font-bold">14ms (Chicago)</span>
          </div>
        </div>

        <button className="w-full py-2 bg-green-600 hover:bg-green-700 text-white font-bold text-center text-[10px] rounded-lg transition active:scale-95 shadow-lg shadow-green-900/20">
          Launch Live App ↗
        </button>
      </div>
    </div>
  );
}

function AgentIllustration() {
  return (
    <div className="w-full h-full p-6 flex flex-col justify-between text-left font-sans text-xs bg-slate-950 text-slate-100 rounded-2xl border border-slate-850 shadow-2xl relative overflow-hidden select-none">
      <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-2 shrink-0">
        <span className="text-xs font-bold text-orange-400">Multi-Agent Gateway</span>
        <span className="text-[8px] bg-orange-500/10 text-orange-400 px-1.5 py-0.5 rounded border border-orange-500/20 font-mono">V1.2.0</span>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-3">
        <div className="text-[9px] text-slate-400 text-center font-medium">Auto-routing based on requested capabilities:</div>
        
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-blue-950/20 border border-blue-900/40 rounded-lg p-2 text-center flex flex-col items-center justify-center gap-1">
            <span className="text-[10px] font-bold text-blue-400">Gemini 1.5 Pro</span>
            <span className="text-[8px] text-slate-500">Structured Data</span>
          </div>
          <div className="bg-orange-950/20 border border-orange-900/40 rounded-lg p-2 text-center flex flex-col items-center justify-center gap-1">
            <span className="text-[10px] font-bold text-orange-400">Claude 3.5</span>
            <span className="text-[8px] text-slate-500">Component Design</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>
            <span className="text-[9px] font-bold text-slate-300">Active Pipeline Routing</span>
          </div>
          <span className="text-[9px] font-mono text-blue-400 font-bold">Auto-selected Model</span>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ title, desc, color, offset, type }: { title: string, desc: string, color: string, offset: string, type: 'prompt' | 'database' | 'deploy' | 'agent' }) {
  return (
    <div className={`sticky ${offset} w-full rounded-3xl border bg-gradient-to-br shadow-xl p-10 md:p-12 h-[500px] flex flex-col md:flex-row gap-8 justify-between ${color} transition-all duration-500 relative overflow-hidden`}>
      
      {/* Dynamic Mesh Glow and Blueprint Grid Background Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-3xl select-none">
        {/* Glow bubble in the bottom right corner */}
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-current blur-[120px] opacity-15 dark:opacity-25 transition-all duration-500" />
        {/* Fine grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(128,128,128,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.06)_1px,transparent_1px)] [background-size:16px_16px]" />
      </div>

      {/* Main card descriptive copy */}
      <div className="md:w-1/2 flex flex-col justify-center relative z-10">
        <h4 className="text-3xl font-bold text-text-primary mb-4 leading-tight">{title}</h4>
        <p className="text-text-primary/70 text-lg leading-relaxed">{desc}</p>
      </div>

      {/* Live code mockup illustration side */}
      <div className="md:w-1/2 flex-1 bg-white/70 dark:bg-black/35 rounded-2xl border border-white/60 dark:border-white/5 p-4 flex items-center justify-center overflow-hidden shadow-inner relative z-10 backdrop-blur-sm">
        {type === 'prompt' && <PromptIllustration />}
        {type === 'database' && <DatabaseIllustration />}
        {type === 'deploy' && <DeployIllustration />}
        {type === 'agent' && <AgentIllustration />}
      </div>
    </div>
  );
}