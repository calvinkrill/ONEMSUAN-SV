import React, { useState } from 'react';
import { SafetyReport, User, Post } from '../types';
import { Shield, Check, X, UserCheck, AlertTriangle, ChevronRight, Filter } from 'lucide-react';

interface AdminPanelProps {
  reports: SafetyReport[];
  users: User[];
  posts: Post[];
  currentUser: any;
  onResolveReport: (reportId: string) => void;
  onVerifyUser: (userId: string) => void;
  onDeletePost: (postId: string) => void;
}

export default function AdminPanel({
  reports,
  users,
  posts,
  currentUser,
  onResolveReport,
  onVerifyUser,
  onDeletePost,
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'verifications' | 'flags'>('verifications');

  // Filter reports into standard safety reports vs student registration requests
  const verificationRequests = reports.filter(r => r.id.startsWith('vr_'));
  const safetyFlags = reports.filter(r => !r.id.startsWith('vr_'));

  return (
    <div className="space-y-6" id="admin-moderation-suite">
      
      {/* Alert Header Banner */}
      <div className="bg-gradient-to-r from-red-950 via-red-900 to-amber-700 p-6 rounded-xl text-white shadow-md border-b-4 border-amber-500">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Shield className="w-5 h-5 text-amber-500" />
          MSU Administrative & Moderation Board
        </h2>
        <p className="text-xs text-red-100/90 mt-1 max-w-2xl">
          Authorized console for system administrators and student affairs. Approving student ID submissions grants the profile a global gold verified check. Act with integrity!
        </p>
      </div>

      {/* Admin Panel Tabs */}
      <div className="flex bg-white p-2 rounded-xl shadow-xs border border-slate-100 items-center justify-between gap-4 flex-wrap">
        <div className="flex rounded-lg bg-slate-100 p-1 text-xs">
          <button
            onClick={() => setActiveTab('verifications')}
            className={`px-4 py-2 font-bold rounded-md transition-all cursor-pointer ${
              activeTab === 'verifications'
                ? 'bg-red-800 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            📋 Verification Requests ({verificationRequests.filter(v => v.status === 'pending').length})
          </button>
          
          <button
            onClick={() => setActiveTab('flags')}
            className={`px-4 py-2 font-bold rounded-md transition-all cursor-pointer ${
              activeTab === 'flags'
                ? 'bg-red-800 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ⚠️ Safety Reports ({safetyFlags.filter(f => f.status === 'pending').length})
          </button>
        </div>

        {/* Console stats indicators */}
        <div className="text-xs text-slate-500 flex items-center gap-4 py-1 pr-1 font-semibold">
          <span>Active Accounts: <strong className="text-slate-800">{users.length}</strong></span>
          <span>Verified: <strong className="text-slate-800">{users.filter(u => u.isVerified).length}</strong></span>
        </div>
      </div>

      {activeTab === 'verifications' ? (
        /* VERIFICATIONS LIST */
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl border border-slate-100">
            <h3 className="text-sm font-bold text-slate-800 pb-1 flex items-center gap-1">
              <UserCheck className="w-4 h-4 text-emerald-600" />
              Student Registration & Identity Verifications
            </h3>
            <p className="text-[11px] text-slate-500">
              Students upload details matching registered SASE ID cards or local hostel records. Confirming approves their verified checks immediately.
            </p>
          </div>

          {verificationRequests.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center border">
              <Check className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-slate-705">Verifications inbox is clear!</h4>
              <p className="text-xs text-slate-400 mt-1">Every active registration is audited or approved.</p>
            </div>
          ) : (
            verificationRequests.map((req) => (
              <div
                key={req.id}
                className="bg-white rounded-xl shadow-xs border border-slate-150 p-5 flex flex-col sm:flex-row justify-between gap-4"
                id={`req-${req.id}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-800 text-sm">{req.reporterName}</h4>
                    <span className="text-[9px] bg-slate-100 text-slate-600 border px-1.5 rounded-sm">ID SUBMISSION</span>
                    
                    {req.status === 'resolved' ? (
                      <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-2 rounded-md">APPROVED ✓</span>
                    ) : (
                      <span className="bg-amber-100 text-amber-800 text-[9px] font-bold px-2 rounded-md">PENDING AUDIT</span>
                    )}
                  </div>
                  
                  <p className="text-xs font-mono text-slate-500">
                    Target details: <strong className="text-slate-700">{req.reportedName}</strong>
                  </p>

                  <p className="text-xs text-slate-600">
                    Registration context: <strong className="text-slate-800">{req.contentSnapshot}</strong>
                  </p>

                  <div className="text-[10px] text-slate-400">Request timestamp: {new Date(req.timestamp).toLocaleString()}</div>
                </div>

                {req.status === 'pending' && (
                  <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                    <button
                      onClick={() => {
                        if (confirm(`Approve official student identity for "${req.reporterName}"?`)) {
                          onResolveReport(req.id);
                        }
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white p-2 px-3 rounded text-xs font-bold flex items-center gap-1 active:scale-95 transition-transform cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>Approve ID Request</span>
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      ) : (
        /* SAFETY COMPLAINTS LIST */
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl border border-slate-100">
            <h3 className="text-sm font-bold text-slate-800 pb-1 flex items-center gap-1 text-red-800">
              <AlertTriangle className="w-4 h-4" />
              Flagged Safety Infractions
            </h3>
            <p className="text-[11px] text-slate-500">
              Complaints logged regarding cheat sheets, harassment, and scams inside user messages, chat groups, or social feed updates.
            </p>
          </div>

          {safetyFlags.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center border">
              <Check className="w-12 h-12 text-slate-300 mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-slate-700">Safety inbox is clear</h4>
              <p className="text-xs text-slate-400 mt-1">Multi-campus classrooms remain secure and harmonious!</p>
            </div>
          ) : (
            safetyFlags.map((flag) => (
              <div
                key={flag.id}
                className="bg-white rounded-xl shadow-xs border border-slate-150 p-5 flex flex-col sm:flex-row justify-between gap-4"
                id={`flag-${flag.id}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-bold text-slate-700 bg-red-50 border border-red-100 px-2 py-0.5 rounded uppercase">
                      ⚠️ FLAG: {flag.type}
                    </span>
                    <h4 className="font-bold text-slate-850 text-sm">Target Accused: {flag.reportedName}</h4>
                    
                    {flag.status === 'resolved' ? (
                      <span className="bg-slate-100 text-slate-500 text-[9px] font-bold px-2 rounded-md">RESOLVED</span>
                    ) : (
                      <span className="bg-red-100 text-red-800 text-[9px] font-bold px-2 rounded-md">ACTION REQUIRED</span>
                    )}
                  </div>

                  <p className="text-xs text-slate-700">
                    Reporter complaints: <span className="text-slate-800 font-bold">"{flag.reason}"</span>
                  </p>

                  {flag.contentSnapshot && (
                    <div className="bg-slate-50 text-slate-500 font-mono text-[11px] p-2 rounded border border-slate-250">
                      Captured details: {flag.contentSnapshot}
                    </div>
                  )}

                  <div className="text-[10px] text-slate-400">Reporter author: {flag.reporterName} | Timestamp: {new Date(flag.timestamp).toLocaleString()}</div>
                </div>

                {flag.status === 'pending' && (
                  <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                    <button
                      onClick={() => onResolveReport(flag.id)}
                      className="bg-slate-100 text-slate-750 p-2 rounded text-xs font-bold border border-slate-200 hover:bg-slate-200 cursor-pointer"
                    >
                      Dismiss Report
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Ban content or warn offender "${flag.reportedName}"?`)) {
                          onResolveReport(flag.id);
                        }
                      }}
                      className="bg-red-800 hover:bg-red-900 text-white p-2 px-3 rounded text-xs font-bold cursor-pointer"
                    >
                      Enforce Resolve
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
