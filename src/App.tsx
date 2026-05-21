import React, { useState } from 'react';
import { useMSUState } from './hooks/useMSUState';
import SocialFeed from './components/SocialFeed';
import RealTimeChat from './components/RealTimeChat';
import CampusGroups from './components/CampusGroups';
import StudyHub from './components/StudyHub';
import EventsSystem from './components/EventsSystem';
import LostAndFound from './components/LostAndFound';
import StudentMarketplace from './components/StudentMarketplace';
import SafetyPortal from './components/SafetyPortal';
import AdminPanel from './components/AdminPanel';
import UserProfile from './components/UserProfile';
import MinsupalaNavigation from './components/MinsupalaNavigation';
import { Campus, User } from './types';
import { getCampusTheme } from './utils';

// Lucide Icons
import {
  Sparkles,
  MessageSquare,
  Users,
  BookOpen,
  Calendar,
  Search,
  AlertCircle,
  ShoppingCart,
  Shield,
  User as UserIcon,
  Bell,
  LogOut,
  Menu,
  X,
  Lock,
  Compass,
  ChevronRight,
  Map
} from 'lucide-react';

export default function App() {
  const {
    currentUser,
    users,
    posts,
    groups,
    messages,
    reviewers,
    events,
    lostFound,
    marketItems,
    reports,
    notifications,

    // Actions
    login,
    registerUser,
    logout,
    updateProfile,
    submitStudentVerification,
    switchSessionUser,

    // Feed
    addPost,
    reactToPost,
    addComment,
    removePostByAdmin,

    // Chat
    sendMessage,

    // Groups
    joinLeaveGroup,

    // Study
    addReviewer,
    downloadReviewer,

    // Events
    joinLeaveEvent,
    createEvent,

    // Lost and Found
    addLostFoundItem,
    resolveLostFoundItem,

    // Market
    addMarketItem,
    toggleMarketItemSold,

    // Reports
    addReport,
    resolveReport,

    // Notifications
    markNotificationsRead,
    clearAllNotifications,
    triggerNotification
  } = useMSUState();

  const [activeTab, setActiveTab] = useState<string>('feed');
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Real-time dynamic modern ticking clock
  const [timeStr, setTimeStr] = useState('');

  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);
  
  // High-fidelity state linking seller chat clicks
  const [targetedSellerId, setTargetedSellerId] = useState<string | undefined>(undefined);

  // Authentication states
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regId, setRegId] = useState('');
  const [regCampus, setRegCampus] = useState<Campus>('Mindanao State University Main Campus');
  const [regCourse, setRegCourse] = useState('');
  const [regYear, setRegYear] = useState<User['yearLevel']>('1st Year');
  const [regBio, setRegBio] = useState('');

  const campuses: Campus[] = [
    'Mindanao State University Main Campus',
    'Mindanao State University–Iligan Institute of Technology',
    'Mindanao State University–General Santos',
    'Mindanao State University–Naawan',
    'Mindanao State University–Maguindanao',
    'Mindanao State University–Sulu',
    'Mindanao State University–Tawi-Tawi College of Technology and Oceanography',
    'Mindanao State University–Buug',
    'Mindanao State University–Lanao National College of Arts and Trades',
    'Mindanao State University–Maigo School of Arts and Trades',
    'Mindanao State University–Lanao del Norte Agricultural College',
    'Mindanao State University–Sindangan Extension',
    'Mindanao State University–Bataraza Extension'
  ];

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim() || !regId.trim() || !regCourse.trim()) {
      alert('Please fill out all mandatory fields to verify SASE registration.');
      return;
    }
    
    registerUser(
      regName,
      regEmail,
      regId,
      regCampus,
      regCourse,
      regYear,
      regBio
    );
    
    // Reset values
    setRegName('');
    setRegEmail('');
    setRegId('');
    setRegCourse('');
    setRegBio('');
    setActiveTab('feed');
  };

  const handleSellerChatLink = (sellerId: string) => {
    setTargetedSellerId(sellerId);
    setActiveTab('chat');
  };

  const menuItems = [
    { id: 'feed', label: 'Campus Feed', icon: Sparkles },
    { id: 'chat', label: 'Discussions', icon: MessageSquare, badge: messages.filter(m => m.recipientId === currentUser?.id).length },
    { id: 'groups', label: 'Groups', icon: Users },
    { id: 'study', label: 'Study Hub', icon: BookOpen },
    { id: 'events', label: 'Events Calendar', icon: Calendar },
    { id: 'lost-found', label: 'Lost & Found', icon: AlertCircle },
    { id: 'market', label: 'Marketplace', icon: ShoppingCart },
    { id: 'safety', label: 'Safety Space', icon: Shield },
    { id: 'radar', label: 'MINSUPALA Radar', icon: Map },
  ];

  const isStaff = currentUser?.role === 'admin' || currentUser?.role === 'moderator';
  const unreadNotifs = notifications.filter(n => !n.isRead).length;
  const activeTheme = currentUser ? getCampusTheme(currentUser.campus) : getCampusTheme('Mindanao State University Main Campus');

  if (!currentUser) {
    /* AUTH GATES SCREEN */
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1F0004] via-[#0E0002] to-[#1D1100] flex flex-col justify-center py-12 sm:px-6 lg:px-8 select-none relative overflow-hidden font-sans">
        
        {/* Background visual graphics */}
        <div className="absolute top-0 left-0 w-full h-full opacity-15 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        <div className="absolute -top-40 right-20 w-80 h-80 bg-[#7A0010] rounded-full blur-3xl opacity-30 pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl opacity-15 pointer-events-none" />

        <div className="sm:mx-auto sm:w-full sm:max-w-md z-10 text-center space-y-4 px-4 leading-none">
          {/* Logo element */}
          <div className="mx-auto w-20 h-20 rounded-3xl bg-sublime-gradient flex items-center justify-center text-white text-4xl font-black shadow-gold-lux border-2 border-[#D4AF37] select-none animate-scale-up">
            🏛️
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl xs:text-5xl font-black tracking-tight text-white bg-gradient-to-r from-[#FFFFFF] via-[#FFF275] to-[#D4AF37] bg-clip-text text-transparent font-display">ONEMSUAN</h1>
            <p className="text-[10px] text-[#D4AF37] font-black uppercase tracking-widest bg-[#7A0010]/60 px-3 py-1 rounded-full inline-block border border-[#D4AF37]/35 shadow-sm">
              One Community • One Platform • One MSUan
            </p>
          </div>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl z-10 px-4">
          <div className="bg-zinc-900/95 backdrop-blur-lg border-2 border-[#7A0010] py-8 px-6 shadow-gold-lux rounded-3xl sm:px-10 animate-slide-up relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
            {authMode === 'login' ? (
              /* LOGIN MOCK CONTROLLER */
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-extrabold text-white text-center font-display tracking-tight flex items-center justify-center gap-2">
                    <span className="text-amber-400">⚡</span> Student Verification Sign-In
                  </h3>
                  <p className="text-xs text-zinc-400 text-center mt-1.5 max-w-sm mx-auto">Select a pre-verified student profile to instantly inspect Mindanao State University's unified multi-campus ecosystem:</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  {users.map((mockUser) => (
                    <button
                      key={mockUser.id}
                      onClick={() => login(mockUser.id)}
                      className="flex items-center justify-between p-3.5 rounded-2xl border border-zinc-800 bg-zinc-950/60 hover:bg-zinc-900 hover:border-[#D4AF37]/50 transition-all duration-300 cursor-pointer group text-left shadow-md hover:shadow-[#7A0010]/20"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={mockUser.avatar}
                          alt={mockUser.fullName}
                          className="w-10 h-10 rounded-full object-cover ring-2 ring-[#7A0010] group-hover:ring-[#D4AF37] transition-all duration-300"
                        />
                        <div className="min-w-0">
                          <h4 className="font-extrabold text-white text-xs flex items-center gap-1.5 truncate">
                            {mockUser.fullName.split(' ')[0]} {mockUser.fullName.split(' ')[1] || ''}
                            {mockUser.role !== 'student' && (
                              <span className="text-[8px] bg-[#7A0010] text-[#D4AF37] px-1 py-0.5 rounded font-black uppercase tracking-wider scale-90 border border-[#D4AF37]/20">
                                Staff
                              </span>
                            )}
                          </h4>
                          <p className="text-[9px] text-[#D4AF37] truncate mt-0.5 font-bold uppercase tracking-wide">{mockUser.campus.split(' ')[0]}</p>
                          <p className="text-[9px] text-zinc-450 truncate mt-0.5 font-mono">{mockUser.course}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-[#D4AF37] group-hover:translate-x-1.5 duration-300 transition-all shrink-0" />
                    </button>
                  ))}
                </div>

                <div className="border-t border-zinc-800/80 pt-5 text-center">
                  <button
                    onClick={() => setAuthMode('register')}
                    className="text-xs text-[#D4AF37] hover:text-[#FFF275] font-black tracking-wide transition-colors cursor-pointer uppercase duration-200"
                  >
                    Or Create Custom Student Account Profile &rarr;
                  </button>
                </div>
              </div>
            ) : (
              /* REGISTRATION FORM */
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <h3 className="text-sm font-black text-white text-center font-display tracking-tight text-3d uppercase">Register Unified SASE Identification Credentials</h3>
                  <p className="text-[11px] text-zinc-400 text-center mt-1">Set up custom attributes to test multi-campus cross feeds, reviews, and marketplace hubs!</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[#ECEFF1] font-bold mb-1.5">Full Student Name Name:</label>
                    <input
                      type="text"
                      placeholder="e.g. Fatima Alawi"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full bg-slate-950 border border-zinc-800 text-white rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[#ECEFF1] font-bold mb-1.5">Email Address:</label>
                    <input
                      type="email"
                      placeholder="e.g. fatima@msu.edu.ph"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full bg-slate-950 border border-zinc-800 text-white rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[#ECEFF1] font-bold mb-1.5">SASE / Student ID Code:</label>
                    <input
                      type="text"
                      placeholder="e.g. 2026-1045"
                      value={regId}
                      onChange={(e) => setRegId(e.target.value)}
                      className="w-full bg-slate-950 border border-zinc-800 text-white rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[#ECEFF1] font-bold mb-1.5">Affiliate Campus Hub:</label>
                    <select
                      value={regCampus}
                      onChange={(e) => setRegCampus(e.target.value as Campus)}
                      className="w-full bg-slate-950 border border-zinc-800 text-white rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] cursor-pointer"
                    >
                      {campuses.map(c => (
                        <option key={c} value={c} className="bg-slate-900">{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[#ECEFF1] font-bold mb-1.5">Degree Course:</label>
                    <input
                      type="text"
                      placeholder="e.g. BS Marine Biology"
                      value={regCourse}
                      onChange={(e) => setRegCourse(e.target.value)}
                      className="w-full bg-slate-950 border border-zinc-800 text-white rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[#ECEFF1] font-bold mb-1.5">Scholastic Year Level:</label>
                    <select
                      value={regYear}
                      onChange={(e) => setRegYear(e.target.value as any)}
                      className="w-full bg-slate-950 border border-zinc-800 text-white rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] cursor-pointer"
                    >
                      <option value="1st Year" className="bg-slate-900">1st Year (Freshman)</option>
                      <option value="2nd Year" className="bg-slate-900">2nd Year (Sophomore)</option>
                      <option value="3rd Year" className="bg-slate-900">3rd Year (Junior)</option>
                      <option value="4th Year" className="bg-slate-900">4th Year (Senior)</option>
                      <option value="Graduate" className="bg-slate-900">Graduate Studies</option>
                    </select>
                  </div>
                </div>

                <div className="text-xs">
                  <label className="block text-[#ECEFF1] font-bold mb-1.5">Vibrant Biography (Optional):</label>
                  <textarea
                    placeholder="Briefly share hobbies, club plans, SASE expectations..."
                    value={regBio}
                    onChange={(e) => setRegBio(e.target.value)}
                    rows={2}
                    className="w-full bg-slate-950 border border-zinc-800 text-white rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="btn-3d-primary w-full py-3 bg-gradient-to-r from-[#7A0010] to-[#D4AF37] text-white font-black rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer leading-none badge-3d uppercase"
                  >
                    <span>Create & Verification Log-In</span>
                  </button>
                </div>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer text-xs font-semibold"
                  >
                    &larr; Back to Instant Select Dashboard
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Choose component to render according to navigation tab click
  const renderCurrentComponent = () => {
    switch (activeTab) {
      case 'feed':
        return (
          <SocialFeed
            posts={posts}
            currentUser={currentUser}
            onAddPost={addPost}
            onReact={reactToPost}
            onComment={addComment}
            onDeletePost={removePostByAdmin}
            onReport={addReport}
          />
        );
      case 'chat':
        return (
          <RealTimeChat
            messages={messages}
            users={users}
            groups={groups}
            currentUser={currentUser}
            onSendMessage={sendMessage}
            onAddReport={addReport}
            initialSelectedUserId={targetedSellerId}
          />
        );
      case 'groups':
        return (
          <CampusGroups
            groups={groups}
            currentUser={currentUser}
            onJoinLeave={joinLeaveGroup}
          />
        );
      case 'study':
        return (
          <StudyHub
            reviewers={reviewers}
            currentUser={currentUser}
            onAddReviewer={addReviewer}
            onDownloadReviewer={downloadReviewer}
          />
        );
      case 'events':
        return (
          <EventsSystem
            events={events}
            currentUser={currentUser}
            onJoinEvent={joinLeaveEvent}
            onCreateEvent={createEvent}
          />
        );
      case 'lost-found':
        return (
          <LostAndFound
            lostFoundList={lostFound}
            currentUser={currentUser}
            onAddItem={addLostFoundItem}
            onResolveItem={resolveLostFoundItem}
          />
        );
      case 'market':
        return (
          <StudentMarketplace
            marketItems={marketItems}
            currentUser={currentUser}
            onAddItem={addMarketItem}
            onToggleSold={toggleMarketItemSold}
            onInitiateChat={handleSellerChatLink}
          />
        );
      case 'safety':
        return (
          <SafetyPortal
            onAddReport={addReport}
          />
        );
      case 'radar':
        return (
          <MinsupalaNavigation
            currentUser={currentUser}
            onInitiateChat={handleSellerChatLink}
            triggerNotification={triggerNotification}
          />
        );
      case 'admin':
        return (
          <AdminPanel
            reports={reports}
            users={users}
            posts={posts}
            currentUser={currentUser}
            onResolveReport={resolveReport}
            onVerifyUser={login}
            onDeletePost={removePostByAdmin}
          />
        );
      case 'profile':
        return (
          <UserProfile
            currentUser={currentUser}
            onUpdateProfile={updateProfile}
            onSubmitVerification={submitStudentVerification}
            onLogout={logout}
            onSwitchSessionUser={switchSessionUser}
          />
        );
      default:
        return <div className="text-center p-8">Section under active deployment.</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-none" id="onemsuan-core-application">
      
      {/* Top Banner Branding Ribbon */}
      <header className={`bg-gradient-to-r ${activeTheme.gradient} text-white shadow-md relative z-30 select-none border-b border-amber-400/80`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 gap-3 flex-wrap">
            
            {/* Branding Logo & Tagline */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setActiveTab('feed');
                  setTargetedSellerId(undefined);
                }}
                className="bg-white/10 hover:bg-white/20 p-2 rounded-xl text-amber-400 text-lg cursor-pointer transition-colors"
                title="Go to main feed"
              >
                🏛️
              </button>
              <div>
                <h1 className="font-black text-white text-base tracking-tight flex items-center gap-1.5 leading-none">
                  ONEMSUAN
                  <span className="text-[9px] uppercase tracking-widest text-amber-300 font-extrabold bg-red-950/60 px-1.5 py-0.5 rounded border border-amber-500/30">
                    Unified Portal
                  </span>
                </h1>
                <p className="text-[10px] text-amber-100 font-bold tracking-wide mt-1 italic sm:block hidden">
                  {activeTheme.logoEmoji} {activeTheme.motto}
                </p>
              </div>
            </div>

            {/* Quick action profile controls / Notifications */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Dynamic Live Ticking Clock */}
              <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 bg-red-950/40 rounded-full border border-amber-500/20 text-xs font-mono text-amber-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span>{timeStr || 'LIVE'}</span>
              </div>

              {/* Dev Admin Quick link */}
              {isStaff ? (
                <button
                  onClick={() => setActiveTab('admin')}
                  className={`hidden md:flex items-center gap-1 text-[11px] font-black uppercase tracking-wider py-1 px-2 rounded-md ${
                    activeTab === 'admin'
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-red-950/60 text-amber-400 hover:bg-red-950 border border-amber-500/20'
                  }`}
                >
                  <Lock className="w-3 h-3" />
                  <span>Admin Panel</span>
                </button>
              ) : (
                <span className="hidden md:block text-[10px] uppercase font-bold tracking-widest text-[#FFF9C4]">
                  SASE S-ID Verified
                </span>
              )}

              {/* Alert Notifications center bell */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowNotifDropdown(!showNotifDropdown);
                    markNotificationsRead();
                  }}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white hover:text-amber-300 transition-colors cursor-pointer relative"
                  title="Alert notifications center"
                >
                  <Bell className="w-4 h-4" />
                  {unreadNotifs > 0 && (
                    <span className="absolute top-1 right-1 bg-red-500 text-white rounded-full text-[9px] font-black w-4 h-4 flex items-center justify-center animate-bounce">
                      {unreadNotifs}
                    </span>
                  )}
                </button>

                {/* Dropdown notifications drawer */}
                {showNotifDropdown && (
                  <div className="absolute right-0 mt-2.5 w-80 bg-white rounded-xl shadow-2xl border border-slate-150 z-50 text-xs animate-scale-up py-1 text-slate-700 select-none">
                    <div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                      <span className="font-extrabold text-slate-800">Alert Center Notifications</span>
                      <button
                        onClick={() => clearAllNotifications()}
                        className="text-[10px] text-red-800 font-bold hover:underline"
                      >
                        Clear All
                      </button>
                    </div>

                    <div className="max-h-64 overflow-y-auto divide-y divide-slate-100">
                      {notifications.length === 0 ? (
                        <div className="p-6 text-center text-slate-400 text-xs shrink-0 font-medium">
                          All set! No notifications recorded.
                        </div>
                      ) : (
                        notifications.map((n) => (
                          <div key={n.id} className={`p-3 hover:bg-slate-50/80 transition-colors ${!n.isRead ? 'bg-amber-50/30' : ''}`}>
                            <div className="flex items-center justify-between text-[10px] text-slate-400 mb-0.5">
                              <span className="font-bold text-red-800 uppercase text-[9px] tracking-wide">{n.type}</span>
                              <span>{new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                            <h4 className="font-extrabold text-slate-800 leading-snug">{n.title}</h4>
                            <p className="text-slate-500 text-[11px] mt-0.5 leading-relaxed">{n.content}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Active Profile shortcut widget */}
              <button
                onClick={() => setActiveTab('profile')}
                className="flex items-center gap-2 p-1.5 pr-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition-all border border-transparent hover:border-amber-400/20 cursor-pointer"
                title="View student profile configurations"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.fullName}
                  className="w-7 h-7 rounded-full object-cover border border-[#FFE082]"
                />
                <div className="text-left hidden sm:block">
                  <span className="block font-bold text-white text-xs leading-none">
                    {currentUser.fullName.split(' ')[0]}
                  </span>
                  <span className="text-[9px] text-[#FFE082] block leading-none font-medium">
                    {currentUser.course.substring(0, 10)}...
                  </span>
                </div>
              </button>

              {/* Burger toggler for portable mobile views */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white sm:hidden transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
            
          </div>
        </div>
      </header>

      {/* Main Workspace Frame split into left nav and right screen content */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row gap-6 relative select-none">
        
        {/* Desktop Side Navigation Rail */}
        <aside className="w-full md:w-64 shrink-0 flex flex-col space-y-4 md:block hidden select-none">
          <div className="card-3d bg-white p-4 rounded-2xl space-y-1.5 select-none sticky top-6">
            
            <div className={`p-3 bg-gradient-to-r ${activeTheme.gradient} text-white rounded-xl mb-4 text-center border-b-4 border-amber-400 select-none shadow-md`}>
              <span className="text-[10px] tracking-widest uppercase font-black text-amber-300">Active Campus</span>
              <p className="text-xs font-black leading-none mt-1 text-3d-dark">{currentUser.campus.split(' ')[0]} Peer Group</p>
            </div>

            {menuItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setTargetedSellerId(undefined); // Clear deep link target
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded-xl text-left font-black text-xs tracking-wide transition-all border cursor-pointer select-none active:translate-y-[1.5px] ${
                    isActive
                      ? `bg-gradient-to-r ${activeTheme.gradient} text-white border-b-4 border-black/30 shadow-md`
                      : 'bg-transparent text-slate-600 border-transparent hover:bg-slate-100 hover:text-slate-850 hover:translate-x-1'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <IconComp className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && item.badge > 0 ? (
                    <span className="bg-amber-400 text-slate-900 font-extrabold text-[9px] px-1.5 py-0.5 rounded-full border border-amber-300 shadow-xs">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}

            {/* Admin only button in Sidebar */}
            {isStaff && (
              <button
                onClick={() => setActiveTab('admin')}
                className={`w-full flex items-center gap-2.5 p-3 rounded-xl text-left font-black text-xs tracking-wide transition-all border cursor-pointer select-none mt-1.5 active:translate-y-[1.5px] ${
                  activeTab === 'admin'
                    ? 'bg-amber-400 text-slate-950 border-b-4 border-amber-500 shadow-md'
                    : 'bg-red-50 text-red-950 hover:bg-red-100 border-red-100/50'
                }`}
              >
                <Lock className="w-4 h-4 text-red-800" />
                <span>Admin Suite</span>
              </button>
            )}
          </div>
        </aside>

        {/* Mobile Viewports Navigation menu sheet */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-xs select-none sm:hidden animate-fade-in">
            <div className="absolute right-0 top-16 w-3/4 max-w-sm bg-white h-[calc(100vh-64px)] shadow-2xl p-4 flex flex-col justify-between select-none">
              <div className="space-y-1.5">
                {menuItems.map((item) => {
                  const IconComp = item.icon;
                  const isActive = activeTab === item.id;
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setTargetedSellerId(undefined);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl text-left font-bold text-xs tracking-wide transition-all active:scale-95 ${
                        isActive
                          ? 'bg-red-800 text-white'
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <IconComp className="w-4.5 h-4.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}

                {/* Mobile Admin Suite */}
                {isStaff && (
                  <button
                    onClick={() => {
                      setActiveTab('admin');
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-left font-bold text-xs tracking-wide transition-all active:scale-95 ${
                      activeTab === 'admin' ? 'bg-amber-500 text-slate-950 font-black' : 'bg-red-50 text-red-900'
                    }`}
                  >
                    <Lock className="w-4.5 h-4.5" />
                    <span>Admin Suite Dashboard</span>
                  </button>
                )}
              </div>

              <div className="border-t border-slate-100 pt-4">
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 bg-slate-100 text-red-800 font-bold rounded-lg text-xs hover:bg-red-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Quit Active Session</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Primary Interactive workspace */}
        <main className="flex-1 overflow-hidden" id="onemsuan-active-panel">
          {renderCurrentComponent()}
        </main>
      </div>

      {/* University Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center select-none text-slate-500 text-xs">
        <p className="font-extrabold uppercase tracking-wide text-slate-400">ONEMSUAN</p>
        <p className="mt-1 font-mono text-[10px]">Mindanao State University Integrated Digital Student Council Corridors © 2026</p>
        <p className="mt-1 font-sans text-[11px] text-amber-500 font-bold italic">“One Community. One Platform. One MSUan.”</p>
      </footer>
    </div>
  );
}
