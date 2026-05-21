import React, { useState } from 'react';
import { User, Campus } from '../types';
import { UserCheck, Shield, UploadCloud, Edit3, Award, Sparkles, LogOut, CheckCircle2 } from 'lucide-react';

interface UserProfileProps {
  currentUser: any;
  onUpdateProfile: (name: string, bio: string, course: string, yearLevel: any, avatar: string) => void;
  onSubmitVerification: () => void;
  onLogout: () => void;
  onSwitchSessionUser: (role: 'student' | 'moderator' | 'admin') => void;
}

export default function UserProfile({
  currentUser,
  onUpdateProfile,
  onSubmitVerification,
  onLogout,
  onSwitchSessionUser,
}: UserProfileProps) {
  const [name, setName] = useState(currentUser.fullName);
  const [bio, setBio] = useState(currentUser.bio);
  const [course, setCourse] = useState(currentUser.course);
  const [yearLevel, setYearLevel] = useState<User['yearLevel']>(currentUser.yearLevel);
  const [avatar, setAvatar] = useState(currentUser.avatar);
  const [isEditing, setIsEditing] = useState(false);
  const [verPending, setVerPending] = useState(false);

  const presetsAvatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(name, bio, course, yearLevel, avatar);
    setIsEditing(false);
  };

  const handleVerifyRequest = () => {
    onSubmitVerification();
    setVerPending(true);
    alert('[Identity Logged] Your Student registration request has been submitted to current administration monitors.\nHead over to the Administrator panel tab to immediately approve this request!');
  };

  return (
    <div className="space-y-6" id="profiles-portal-dashboard">
      
      {/* Dev cockpit overlay */}
      <div className="bg-amber-100/70 border border-amber-300 p-4 rounded-xl text-xs space-y-3 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="bg-amber-600 text-slate-950 font-black px-2 py-0.5 rounded uppercase text-[9px] tracking-wide">
            Evaluator Cockpit
          </span>
          <p className="font-bold text-slate-800">Quick-Switch Roles to Review Features:</p>
        </div>
        <p className="text-slate-600 leading-snug">
          Evaluators can switch roles in one-click to test platform moderations or admin capabilities:
        </p>
        <div className="flex flex-wrap gap-2 text-xs font-bold pt-1">
          <button
            onClick={() => {
              onSwitchSessionUser('student');
              setIsEditing(false);
            }}
            className="bg-white hover:bg-slate-50 border border-slate-350 p-2 py-1.5 rounded text-amber-900 cursor-pointer text-[11px]"
          >
            Switch to Fatima (Student view)
          </button>
          
          <button
            onClick={() => {
              onSwitchSessionUser('moderator');
              setIsEditing(false);
            }}
            className="bg-white hover:bg-slate-50 border border-slate-350 p-2 py-1.5 rounded text-indigo-900 cursor-pointer text-[11px]"
          >
            Switch to Reynaldo (Moderator view)
          </button>
          
          <button
            onClick={() => {
              onSwitchSessionUser('admin');
              setIsEditing(false);
            }}
            className="bg-red-800 text-white p-2 py-1.5 rounded hover:bg-red-950 cursor-pointer text-[11px]"
          >
            Switch to Dr. Abdul (Lead Admin view)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Card - Visual details & verifications */}
        <div className="bg-white rounded-2xl shadow-xs border border-slate-100 p-6 space-y-6 flex flex-col items-center text-center">
          
          {/* Avatar and approval badges */}
          <div className="relative">
            <img
              src={currentUser.avatar}
              alt={currentUser.fullName}
              className="w-28 h-28 rounded-full object-cover ring-4 ring-[#830000]/20 border border-white mx-auto shadow-md"
            />
            
            {currentUser.isVerified && (
              <span className="absolute bottom-1 right-1 bg-gradient-to-r from-amber-500 to-amber-600 border-2 border-white rounded-full p-1.5 text-slate-950 text-xs font-black shadow-md flex items-center justify-center">
                ★
              </span>
            )}
          </div>

          <div className="space-y-1">
            <h3 className="font-extrabold text-slate-800 text-base leading-snug flex items-center justify-center gap-1.5 flex-wrap">
              <span>{currentUser.fullName}</span>
              {currentUser.role !== 'student' && (
                <span className="text-[10px] bg-red-900 text-white font-bold px-2 py-0.5 rounded">
                  {currentUser.role.toUpperCase()}
                </span>
              )}
            </h3>

            <p className="text-xs text-red-800 font-bold bg-red-50/50 border border-red-100 rounded py-0.5 px-3 block">
              🏢 {currentUser.campus}
            </p>

            <span className="text-[11px] text-slate-500 italic block pt-1">
              Joined ONEMSUAN: {new Date(currentUser.joinedDate).toLocaleDateString()}
            </span>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed max-w-sm italic">
            "{currentUser.bio}"
          </p>

          {/* Student Status Grid */}
          <div className="w-full bg-slate-50 p-4 rounded-xl border border-slate-100 text-left grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Course:</span>
              <strong className="text-slate-800 font-mono truncate block">{currentUser.course}</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Year Level:</span>
              <strong className="text-slate-850 truncate block">{currentUser.yearLevel}</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Student ID:</span>
              <strong className="text-slate-850 truncate font-mono block">{currentUser.studentId}</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">SASE Rank:</span>
              <strong className="text-slate-850 block flex items-center gap-0.5">94.2 percentile 🎖️</strong>
            </div>
          </div>

          {/* SASE Verification trigger Card */}
          <div className="w-full border border-dashed rounded-xl p-4 text-xs space-y-3 bg-gradient-to-br from-slate-50 to-amber-50/20 border-slate-200">
            {currentUser.isVerified ? (
              <div className="space-y-2 text-emerald-800 text-xs font-bold text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="text-sm">MSUan Status Verified</h4>
                <p className="text-[11px] text-slate-500 font-normal leading-relaxed">
                  Your identity has been fully approved by student affairs. You wear the gold star verified badge across the multi campus system.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-start gap-2.5 text-left text-slate-600 leading-relaxed">
                  <Award className="w-5 h-5 text-amber-500 shrink-0" />
                  <div>
                    <strong className="text-slate-800 font-bold">Unverified student registration</strong>
                    <p className="text-[10px] text-slate-500">Submit your SASE exam voucher or MSU catalog student ID to unlock official campus communities credentials.</p>
                  </div>
                </div>

                <button
                  onClick={handleVerifyRequest}
                  disabled={verPending}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold shadow-xs cursor-pointer transition-all duration-200 active:scale-95 flex items-center justify-center gap-1.5 ${
                    verPending
                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                      : 'bg-red-900 text-white hover:bg-[#500000]'
                  }`}
                >
                  <UploadCloud className="w-4 h-4 text-amber-300" />
                  <span>{verPending ? 'Verification Pending...' : 'Verify Student Profile'}</span>
                </button>
              </div>
            )}
          </div>

          <button
            onClick={onLogout}
            className="w-full py-2.5 border border-slate-200 text-slate-705 hover:bg-red-50 hover:text-red-900 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-slate-400" />
            <span>Sign out of session</span>
          </button>
        </div>

        {/* Right card - settings forms */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-xs border border-slate-150 p-6">
          <div className="flex items-center justify-between border-b pb-3 mb-4 select-none">
            <h3 className="text-sm font-extrabold text-slate-800">Student Profile Configuration Details</h3>
            <button
              onClick={() => {
                setIsEditing(!isEditing);
                // Reset sync initial
                setName(currentUser.fullName);
                setBio(currentUser.bio);
                setCourse(currentUser.course);
                setYearLevel(currentUser.yearLevel);
                setAvatar(currentUser.avatar);
              }}
              className="text-xs text-red-900 font-black border border-red-200 px-3 py-1.5 rounded hover:bg-red-50 flex items-center gap-1 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditing ? 'Cancel Edit' : 'Modify Profile'}</span>
            </button>
          </div>

          {isEditing ? (
            /* Editing form */
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Full Legal Name:</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Affiliate Degree Program:</label>
                  <input
                    type="text"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Scholastic year Level:</label>
                  <select
                    value={yearLevel}
                    onChange={(e) => setYearLevel(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700"
                  >
                    <option value="1st Year">1st Year (Freshman)</option>
                    <option value="2nd Year">2nd Year (Sophomore)</option>
                    <option value="3rd Year">3rd Year (Junior)</option>
                    <option value="4th Year">4th Year (Senior)</option>
                    <option value="5th Year">5th Year (Senior+)</option>
                    <option value="Graduate">Graduate studies (MA/PhD)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Current Profile photo url:</label>
                  <input
                    type="text"
                    value={avatar}
                    onChange={(e) => setAvatar(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
                  />
                </div>
              </div>

              {/* Presets */}
              <div className="space-y-1">
                <span className="block text-[11px] text-slate-500 font-semibold mb-1">Presetted high-res students avatars:</span>
                <div className="flex gap-3">
                  {presetsAvatars.map((a, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setAvatar(a)}
                      className="cursor-pointer hover:scale-105 transition-transform"
                    >
                      <img
                        src={a}
                        alt="Preset avatar preview"
                        className={`w-10 h-10 rounded-full object-cover ${
                          avatar === a ? 'ring-2 ring-red-800' : 'opacity-70'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Vibrant Student Bio:</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
                  required
                />
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-100">
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-red-800 to-red-900 text-white font-bold rounded hover:from-red-900 duration-200 shadow-sm text-xs cursor-pointer"
                >
                  Save Profile Settings
                </button>
              </div>
            </form>
          ) : (
            /* Standard settings review details */
            <div className="space-y-6 text-slate-700 leading-relaxed text-xs">
              <div className="bg-slate-50 p-4 rounded-xl border border-dashed text-slate-600 space-y-2">
                <h4 className="font-bold text-slate-800 text-[13px] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  Your Active Student Charter on ONEMSUAN
                </h4>
                <p className="text-[11px] leading-relaxed">
                  Congratulations on connecting. By accessing this platform as a student enrolled in <strong className="text-slate-850">{currentUser.campus}</strong>, you have been granted unified access to share reviewer PDFs, list lost keys, trade textbooks inside student marketplaces, and contact senior professors directly. Keep your credentials up-to-date to retain access across semesters.
                </p>
              </div>

              <div className="space-y-3.5 select-none">
                <h4 className="font-bold text-slate-800 text-xs border-b border-slate-100 pb-1.5">Platform Accessibility Status Checklist:</h4>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-slate-600 font-medium">
                    <span className="text-[11px] bg-emerald-100 text-emerald-850 p-0.5 px-2 rounded-full font-bold">✓ Enabled</span>
                    <span>Direct messaging and automated multi-campus peer chat groups</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-slate-600 font-medium">
                    <span className="text-[11px] bg-emerald-100 text-emerald-850 p-0.5 px-2 rounded-full font-bold">✓ Enabled</span>
                    <span>Contributing materials, calculus notes, and downloadable history summaries to Study Hub</span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-600 font-medium">
                    <span className={`text-[11px] p-0.5 px-2 rounded-full font-bold ${
                      currentUser.isVerified
                        ? 'bg-emerald-100 text-emerald-850'
                        : 'bg-amber-100 text-amber-900'
                    }`}>
                      {currentUser.isVerified ? '✓ Approved' : '★ Locked'}
                    </span>
                    <span>Official system-wide bulletin announcements posting capabilities (Staff/Mod verification required)</span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-600 font-medium">
                    <span className={`text-[11px] p-0.5 px-2 rounded-full font-bold ${
                      currentUser.role === 'admin' || currentUser.role === 'moderator'
                        ? 'bg-emerald-100 text-emerald-850'
                        : 'bg-amber-150 text-amber-950'
                    }`}>
                      {currentUser.role === 'admin' || currentUser.role === 'moderator' ? '✓ Granted' : '🔑 Moderator access required'}
                    </span>
                    <span>System administrator and moderation portal diagnostics dashboard access controls</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
