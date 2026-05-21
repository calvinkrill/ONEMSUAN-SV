import React, { useState } from 'react';
import { Campus } from '../types';
import { CAMPUS_MAPS_DATA, LEADERBOARD_DATA, CAMPUS_THEMES } from '../utils';
import { Map, MapPin, Compass, Navigation, Award, AlertTriangle, CloudRain, Bell, RefreshCw, Send, Sparkles, ExternalLink, Users, MessageSquare } from 'lucide-react';

interface MinsupalaNavigationProps {
  currentUser: any;
  onInitiateChat: (recipientId: string) => void;
  triggerNotification: (type: any, title: string, content: string) => void;
}

export default function MinsupalaNavigation({
  currentUser,
  onInitiateChat,
  triggerNotification
}: MinsupalaNavigationProps) {
  // Map control states
  const [selectedCampusKey, setSelectedCampusKey] = useState<string>('main');
  const [activeMapMarkerId, setActiveMapMarkerId] = useState<string | null>('m1');
  const [simulatingRoute, setSimulatingRoute] = useState<boolean>(false);
  const [routeState, setRouteState] = useState<string>('');
  
  // MINSUPALA student discovery alliance state
  const [allianceSearch, setAllianceSearch] = useState('');
  const [joinedAlliances, setJoinedAlliances] = useState<string[]>(['a1']);
  
  // Emergency simulator state
  const [simulatedAlertCampus, setSimulatedAlertCampus] = useState<Campus>('Mindanao State University Main Campus');
  const [alertType, setAlertType] = useState<'Weather' | 'Suspension' | 'Academic Notice'>('Weather');
  const [alertMessage, setAlertMessage] = useState('Heavy rainfall observed. Evening laboratory classes suspended for student convenience.');
  const [broadcastSuccess, setBroadcastSuccess] = useState<boolean>(false);

  // Campus alliance presets
  const allianceProjects = [
    { id: 'a1', title: 'Lake Lanao Basin Ecologists Network', focus: 'Lake Lanao water purity & aquatic life', campuses: ['Main Campus', 'Naawan'], members: 148, description: 'Inter-campus alliance coordinating environmental index measurements on deep freshwater species.' },
    { id: 'a2', title: 'MINSUPALA SASE Tech Alliance', focus: 'Shared high-speed test preparatory codes', campuses: ['IIT Iligan', 'General Santos', 'Sulu'], members: 212, description: 'Developing web platform simulation modules for prospective high-school examinees.' },
    { id: 'a3', title: 'Sulu Archipelago Trade & Cultural Caravan', focus: 'TCTO sea culture exchanges', campuses: ['Sulu', 'Tawi-Tawi', 'Bataraza'], members: 89, description: 'Sharing historic peace, art, and maritime preservation logs between western Mindanao and southern Palawan units.' },
  ];

  // Map markers & coordinate rendering based on selectedCampusKey
  const activeMapData = CAMPUS_MAPS_DATA[selectedCampusKey] || CAMPUS_MAPS_DATA.main;
  const activeMarker = activeMapData.landmarks.find(l => l.id === activeMapMarkerId) || activeMapData.landmarks[0];

  // Handle simulated walk route between points
  const handleStartRouteSimulation = () => {
    if (simulatingRoute) return;
    setSimulatingRoute(true);
    setRouteState('Initializing SASE GPS Satellite Lock...');
    
    setTimeout(() => {
      setRouteState('Calculating safest walking passage avoiding Marawi rain...');
    }, 1500);

    setTimeout(() => {
      setRouteState('Routing: Passing near Admin hall to King Faisal walkway... (120 meters remaining)');
    }, 3200);

    setTimeout(() => {
      setRouteState('Destination Arrived! You have reached your learning facility. 🚶🎒');
      setSimulatingRoute(false);
      triggerNotification('system', 'GPS Navigation Completed', `Successfully routed to ${activeMarker.name}! Safe entry verified.`);
    }, 5500);
  };

  // Broadcast simulated emergency notice
  const handleBroadcastAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertMessage.trim()) return;

    // Trigger state message
    triggerNotification(
      'safety',
      `⚠️ [EMERGENCY] ${alertType} Alert (${simulatedAlertCampus.split(' ')[0]})`,
      alertMessage
    );

    setBroadcastSuccess(true);
    setAlertMessage('');
    setTimeout(() => {
      setBroadcastSuccess(false);
    }, 5000);
  };

  return (
    <div className="space-y-6" id="minsupala-navigator-root">
      
      {/* Title block */}
      <div className="bg-gradient-to-r from-red-950 via-[#830000] to-amber-600 p-6 rounded-2xl text-white shadow-md border-b-4 border-amber-400">
        <div className="flex items-center gap-2">
          <Navigation className="w-5 h-5 text-amber-300 animate-pulse" />
          <h2 className="text-xl font-bold tracking-tight">MINSUPALA & Multi-Campus System Radar</h2>
        </div>
        <p className="text-xs text-red-100/90 mt-1 max-w-3xl leading-relaxed">
          Mindanao State University spans the entirety of Mindanao, Sulu, and Palawan (MINSUPALA). This system unifies 13 major campuses and extensions, providing real-time geographical navigation, inter-campus collaborations, and contributor status rankings.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left Column - Interactive Map & Navigation System (Feature 11) */}
        <div className="xl:col-span-8 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-5 space-y-4">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] bg-red-50 text-red-900 border border-red-250 font-black tracking-widest uppercase px-2 py-0.5 rounded-md">
                  Feature 11 • GPS Mapping
                </span>
                <h3 className="font-extrabold text-slate-800 text-sm mt-1">Interactive Campus Blueprint Navigator</h3>
              </div>

              {/* Campus map picker */}
              <select
                value={selectedCampusKey}
                onChange={(e) => {
                  setSelectedCampusKey(e.target.value);
                  // Reset marker id based on selected map
                  const newMapKeys: Record<string, string> = { main: 'm1', iit: 'i1', gensan: 'g1' };
                  setActiveMapMarkerId(newMapKeys[e.target.value] || 'm1');
                }}
                className="bg-slate-50 border border-slate-200 text-slate-700 font-extrabold py-1.5 px-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-red-900 text-xs"
              >
                <option value="main">Mindanao State University Main Campus (Marawi)</option>
                <option value="iit">MSU–Iligan Institute of Technology</option>
                <option value="gensan">MSU–General Santos</option>
              </select>
            </div>

            {/* Simulated Live Vector Floor Schematic */}
            <div className="relative w-full aspect-video bg-gradient-to-br from-slate-900 via-slate-850 to-stone-900 rounded-xl overflow-hidden border border-slate-850 shadow-inner group">
              {/* Graphic matrix overlay */}
              <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
              
              <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/60 pointer-events-none" />

              {/* Simulated Map Banners */}
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-white select-none">
                <span className="text-[9px] uppercase tracking-wider text-amber-400 font-bold">Vector blueprint view</span>
                <p className="text-xs font-mono font-bold">{activeMapData.title}</p>
              </div>

              {/* Clicking building nodes mapped in SVG coordinates */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Simulated Walking Paths drawing between selected building and other landmarks */}
                {activeMapData.landmarks.map((mark, idx) => {
                  if (idx === 0) return null;
                  const first = activeMapData.landmarks[0];
                  return (
                    <line
                      key={`path-${idx}`}
                      x1={`${first.x_percent}%`}
                      y1={`${first.y_percent}%`}
                      x2={`${mark.x_percent}%`}
                      y2={`${mark.y_percent}%`}
                      stroke={activeMapMarkerId === mark.id ? '#F59E0B' : '#ffffff'}
                      strokeOpacity={activeMapMarkerId === mark.id ? 0.8 : 0.2}
                      strokeWidth={activeMapMarkerId === mark.id ? 2 : 1}
                      strokeDasharray={simulatingRoute ? '4,4' : 'none'}
                      className={simulatingRoute ? 'animate-[dash_60s_linear_infinite]' : ''}
                    />
                  );
                })}
              </svg>

              {/* Graphical marker pins placing */}
              {activeMapData.landmarks.map((mark) => {
                const isActive = mark.id === activeMapMarkerId;
                return (
                  <button
                    key={mark.id}
                    onClick={() => setActiveMapMarkerId(mark.id)}
                    style={{ left: `${mark.x_percent}%`, top: `${mark.y_percent}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer transition-all ${
                      isActive ? 'z-20 scale-125' : 'z-10 opacity-70 hover:opacity-100 hover:scale-110'
                    }`}
                  >
                    <div className={`p-2.5 rounded-full shadow-lg border transition-all ${
                      isActive 
                        ? 'bg-amber-400 text-slate-950 border-amber-300 ring-4 ring-amber-400/20' 
                        : 'bg-red-950 text-white border-amber-500/30'
                    }`}>
                      <MapPin className="w-4 h-4 text-current fill-current" />
                    </div>
                    <span className="mt-1 bg-slate-950/80 backdrop-blur-xs text-[9px] font-mono text-white px-1 py-0.5 rounded font-black whitespace-nowrap tracking-wide border border-white/10 shadow-sm">
                      {mark.name}
                    </span>
                  </button>
                );
              })}

              {/* Simulated active telemetry */}
              <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/10 text-white w-64 text-xs font-mono space-y-1.5 shadow-xl select-none">
                <div className="flex justify-between text-[10px] text-amber-400 font-bold">
                  <span>GPS POSITIONING LOCK</span>
                  <span className="animate-pulse">● SIGNAL HIGH</span>
                </div>
                <div className="space-y-1 text-slate-300">
                  <p className="font-bold flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    Target: {activeMarker.name}
                  </p>
                  <p className="text-[10px] text-slate-400">Classrooms: {activeMarker.facilitiesInside.join(', ')}</p>
                  <p className="text-[9px] uppercase font-semibold text-emerald-400">🛡️ Certified Safe Zone Passage: Verified</p>
                </div>
              </div>
            </div>

            {/* Navigation and Routing Console Section */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 space-y-3.5 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <h4 className="font-extrabold text-slate-800">Mindanao GPS Satellite Autopilot Simulator</h4>
                  <p className="text-[11px] text-slate-500">Calculate pedestrian routes and security checkpoints within your university compound.</p>
                </div>

                <button
                  onClick={handleStartRouteSimulation}
                  disabled={simulatingRoute}
                  className="bg-red-900 hover:bg-[#500000] text-white px-4 py-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer disabled:bg-slate-300 text-xs shrink-0 self-start sm:self-center leading-none"
                >
                  <Navigation className="w-3.5 h-3.5 text-amber-300 fill-current" />
                  <span>{simulatingRoute ? 'Computing Waypoints...' : 'Initiate Walk Simulation'}</span>
                </button>
              </div>

              {/* Walk status updates */}
              {routeState && (
                <div className="bg-white p-3 rounded-lg border border-slate-200 font-mono text-[11px] text-slate-700 flex items-start gap-2 animate-fade-in shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping mt-1" />
                  <div>
                    <span className="text-amber-800 font-black">GPS STAT: </span>
                    <span>{routeState}</span>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Feature 10: MINSUPALA Connection System (Alliances, Collaboration Projects) */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-5 space-y-4">
            <div>
              <span className="text-[10px] bg-teal-50 text-teal-800 border border-teal-200 font-black tracking-widest uppercase px-2 py-0.5 rounded-md">
                Feature 10 • Regional Student Networking
              </span>
              <h3 className="font-extrabold text-slate-800 text-sm mt-1">Inter-Campus Alliances & Regional Networking</h3>
              <p className="text-xs text-slate-500 mt-1">MSU campuses are widely dispersed from Lake Lanao down through Sulu and western borders of Bataraza Palawan. Connect with regional partners and collaborative groups.</p>
            </div>

            {/* search and discovery */}
            <div className="flex gap-2.5">
              <input
                type="text"
                placeholder="Search research alliances (e.g., marine ecology, SASE tutoring)..."
                value={allianceSearch}
                onChange={(e) => setAllianceSearch(e.target.value)}
                className="flex-1 bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-red-900 text-slate-850"
              />
            </div>

            {/* alliance roster grids */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {allianceProjects
                .filter(a => a.title.toLowerCase().includes(allianceSearch.toLowerCase()) || a.campuses.some(c => c.toLowerCase().includes(allianceSearch.toLowerCase())))
                .map((alliance) => {
                  const isJoined = joinedAlliances.includes(alliance.id);
                  return (
                    <div key={alliance.id} className="bg-slate-50 p-4 rounded-xl border border-slate-150 flex flex-col justify-between space-y-3">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap gap-1">
                          {alliance.campuses.map(campusShort => (
                            <span key={campusShort} className="text-[8px] font-bold bg-[#800000]/10 text-red-955 px-1.5 py-0.5 rounded font-mono">
                              📍 {campusShort}
                            </span>
                          ))}
                        </div>
                        <h4 className="font-extrabold text-slate-800 text-xs leading-snug">{alliance.title}</h4>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-semibold text-teal-800">Focus: {alliance.focus}</p>
                        <p className="text-[11px] text-slate-500 leading-relaxed">{alliance.description}</p>
                      </div>

                      <div className="pt-2 border-t border-slate-200/50 flex items-center justify-between gap-2.5 text-xs">
                        <span className="text-slate-500 font-bold">👥 {alliance.members} members</span>
                        <button
                          onClick={() => {
                            if (isJoined) {
                              setJoinedAlliances(joinedAlliances.filter(id => id !== alliance.id));
                            } else {
                              setJoinedAlliances([...joinedAlliances, alliance.id]);
                              triggerNotification('event', 'Alliance Joined', `You successfully entered "${alliance.title}" multi-campus project.`);
                            }
                          }}
                          className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider cursor-pointer border transition-all ${
                            isJoined 
                              ? 'bg-slate-200 text-slate-700 border-slate-350 active:translate-y-[1px]' 
                              : 'btn-3d-primary bg-red-800 text-white border-b-2 border-red-950/40'
                          }`}
                        >
                          {isJoined ? 'Exit Alliance' : 'Join Alliance'}
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>

        {/* Right Column - Leaderboard (Feature 9) & Emergency Broadcast Toggler (Feature 12) */}
        <div className="xl:col-span-4 space-y-6">
          
          {/* Feature 9: Leaderboard & Contributor Rankings */}
          <div className="card-3d bg-white rounded-2xl p-5 space-y-4">
            <div>
              <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-205 font-black tracking-widest uppercase px-2 py-0.5 rounded-md badge-3d">
                Feature 9 • Recognition
              </span>
              <h3 className="font-extrabold text-slate-800 text-sm mt-1.5 text-3d">MSUan Campus Leaderboard</h3>
              <p className="text-xs text-slate-500 mt-1">Ranks showing helpful contributors, SASE study champions, and event mentors across units.</p>
            </div>

            {/* Leaderboard user rows */}
            <div className="space-y-2.5">
              {LEADERBOARD_DATA.map((luser) => {
                const colors = ['bg-amber-400 text-slate-900', 'bg-slate-350 text-slate-900', 'bg-amber-600 text-white'];
                const rankBadgeClass = colors[luser.rank - 1] || 'bg-slate-100 text-slate-600';
                
                return (
                  <div key={luser.name} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-150/40">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {/* Rank Indicator */}
                      <span className={`w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center shrink-0 ${rankBadgeClass}`}>
                        {luser.rank}
                      </span>
                      {/* Avatar */}
                      <img
                        src={luser.avatar}
                        alt={luser.name}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                      {/* Name / Campus */}
                      <div className="min-w-0">
                        <h4 className="font-extrabold text-slate-800 text-xs truncate leading-tight">{luser.name}</h4>
                        <p className="text-[9px] text-[#800000] font-bold truncate mt-0.5">{luser.campus.split(' ')[0]}</p>
                      </div>
                    </div>

                    {/* Stats Points */}
                    <div className="text-right shrink-0">
                      <span className="block text-xs font-mono font-black text-slate-800">{luser.points} pts</span>
                      <span className="inline-block text-[8px] px-1 py-0.2 bg-amber-100 text-amber-900 rounded font-black mt-0.5 uppercase tracking-wide">
                        {luser.badge}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Quick action invitation to rise in ranks */}
            <div className="bg-amber-50/50 p-3 rounded-lg border border-amber-200/50 text-[11px] text-amber-900 leading-relaxed font-medium">
              💡 <strong>How to level up?</strong> Contribute high-value syllabus questions to the Study Hub, clear resolving lost-found cases, or RSVP correctly for campus athletics meets!
            </div>
          </div>

          {/* Feature 12: Campus Emergency & Safety Alerts Broadcaster (High-fidelity test panel) */}
          <div className="card-3d bg-white rounded-2xl border-l-4 border-l-red-500 p-5 space-y-4 shadow-lg">
            <div>
              <span className="text-[10px] bg-red-100 text-red-900 border border-red-200 font-black tracking-widest uppercase px-2 py-0.5 rounded-md badge-3d">
                Feature 12 • Safety Broadcast
              </span>
              <h3 className="font-extrabold text-slate-800 text-sm mt-1.5 text-3d">Affiliate Safety Broadcast Console</h3>
              <p className="text-xs text-slate-500 mt-1">Simulate live system announcements, severe weather alerts, or class suspensions across the MSUtown federation.</p>
            </div>

            {broadcastSuccess && (
              <div className="bg-emerald-50 border-2 border-emerald-200 text-emerald-900 text-xs p-3.5 rounded-xl flex items-center gap-2 animate-scale-up shadow-md font-bold">
                <Sparkles className="w-4 h-4 text-emerald-605 shrink-0 animate-spin" />
                <span>📡 Emergency notice successfully simulated and blasted to all campuses! Check the alerts bell icon.</span>
              </div>
            )}

            <form onSubmit={handleBroadcastAlert} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-650 font-bold mb-1">Target Campus Hub:</label>
                <select
                  value={simulatedAlertCampus}
                  onChange={(e) => setSimulatedAlertCampus(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-700 font-extrabold cursor-pointer"
                >
                  <option value="Mindanao State University Main Campus">Main Campus Marawi</option>
                  <option value="Mindanao State University–Iligan Institute of Technology">MSU-IIT (Iligan)</option>
                  <option value="Mindanao State University–General Santos">MSU GenSan</option>
                  <option value="Mindanao State University–Naawan">MSU Naawan</option>
                  <option value="Mindanao State University–Sulu">MSU Sulu</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-650 font-bold mb-1">Notice Classification:</label>
                <select
                  value={alertType}
                  onChange={(e) => setAlertType(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-700 cursor-pointer"
                >
                  <option value="Weather">🌦️ Weather Warning</option>
                  <option value="Suspension">🛑 Academic Suspension</option>
                  <option value="Academic Notice">📅 Administrative Bulletin</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-650 font-bold mb-1">Urgent Message:</label>
                <textarea
                  value={alertMessage}
                  onChange={(e) => setAlertMessage(e.target.value)}
                  rows={3}
                  placeholder="e.g. Typhoon warning has been updated. High-speed wind predicted, please proceed to shelters..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-700 focus:outline-none focus:ring-1 focus:ring-red-900 resize-none leading-relaxed"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-3d-primary w-full py-2.5 bg-gradient-to-r from-red-700 to-red-950 text-white font-black rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Bell className="w-3.5 h-3.5 text-amber-300" />
                <span>Simulate Emergency Alert Blast</span>
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
}
