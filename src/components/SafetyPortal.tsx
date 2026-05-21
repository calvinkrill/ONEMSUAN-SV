import React, { useState } from 'react';
import { Shield, AlertCircle, PhoneCall, HeartHandshake, CheckCircle2 } from 'lucide-react';

interface SafetyPortalProps {
  onAddReport: (reason: string, type: 'harassment' | 'scam' | 'spam' | 'other', reportedName: string, contentSnapshot?: string) => void;
}

export default function SafetyPortal({ onAddReport }: SafetyPortalProps) {
  const [reportedName, setReportedName] = useState('');
  const [reportReason, setReportReason] = useState('');
  const [reportType, setReportType] = useState<'harassment' | 'scam' | 'spam' | 'other'>('harassment');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Core Campus Emergency contacts
  const emergencyHotlines = [
    {
      campus: 'MSU Main Campus (Marawi)',
      contacts: [
        { label: 'Campus Security Force (CSF)', phone: '0912-345-6789' },
        { label: 'University Infirmary / Clinic', phone: '0981-222-3333' },
        { label: 'Marawi City PNP Command', phone: '0990-111-2222' },
      ],
    },
    {
      campus: 'MSU IIT Campus (Iligan)',
      contacts: [
        { label: 'Security Management Office', phone: '0922-342-1200' },
        { label: 'IIT Health Services Clinic', phone: '0943-220-4100' },
        { label: 'Iligan City Fire Responders', phone: '0932-111-0000' },
      ],
    },
    {
      campus: 'MSU Naawan / GenSan / Others',
      contacts: [
        { label: 'Naawan Campus Safety Watch', phone: '0977-888-2121' },
        { label: 'GenSan Disaster Relief Operations', phone: '0919-420-5656' },
        { label: 'National Distress Crisis Line', phone: '911' },
      ],
    },
  ];

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportedName.trim() || !reportReason.trim()) return;

    const prefix = isAnonymous ? 'Anonymous MSUan' : 'Signed User session';
    onAddReport(
      reportReason,
      reportType,
      reportedName,
      `[Anonymous Flag]: ${prefix} reported ${reportedName} safety violation inside portal.`
    );

    // Reset
    setReportedName('');
    setReportReason('');
    setReportType('harassment');
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  return (
    <div className="space-y-6" id="safety-escalation-terminal">
      {/* Intro section */}
      <div className="bg-gradient-to-r from-red-950 to-red-900 p-6 rounded-xl text-white shadow-md border-b-4 border-amber-500">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Shield className="w-5 h-5 text-amber-400" />
          MSUan Safety & Safe Space Portal
        </h2>
        <p className="text-xs text-red-100/90 mt-1 max-w-2xl">
          ONEMSUAN is strictly modeled to promote respectful interaction and responsible digital conduct. Find key medical/security hotlines across various affiliate campuses or report severe user infractions below.
        </p>
      </div>

      {/* Grid of Emergency Hotlines and Anonymous Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Contacts directory column */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 px-1">
            <PhoneCall className="w-4 h-4 text-red-800" />
            University Crisis & Administrative Hotlines
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {emergencyHotlines.map((entry) => (
              <div key={entry.campus} className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs space-y-3">
                <span className="text-[10px] font-bold text-red-800 bg-red-50 border border-red-100 py-0.5 px-2.5 rounded-md uppercase">
                  🏢 {entry.campus.split(' ')[0]} {entry.campus.split(' ')[1]}
                </span>
                
                <div className="space-y-2">
                  {entry.contacts.map((c) => (
                    <div key={c.label} className="text-xs flex items-center justify-between border-b border-slate-50 pb-2 flex-wrap">
                      <span className="text-slate-600 font-semibold">{c.label}</span>
                      <strong className="text-slate-900 font-mono select-all bg-slate-100 py-0.5 px-2.5 rounded">{c.phone}</strong>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Respect Guide card */}
            <div className="bg-amber-50/50 border border-amber-250 p-4 rounded-xl space-y-2 flex flex-col justify-between">
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-amber-950 flex items-center gap-1">
                  <HeartHandshake className="w-4 h-4 text-amber-700" />
                  Code of Digital Practice
                </h4>
                <p className="text-[11px] text-amber-900 leading-relaxed">
                  Every post or message is traced securely under administration loggers. Academic reviews are audited. Do not sell exam leak keys. Avoid tribal insults or multi-campus hate speech. Keep your passwords secure.
                </p>
              </div>
              <span className="text-[10px] text-amber-700 italic block mt-2">Tagline: “One MSUan. Respect and Honor.”</span>
            </div>
          </div>
        </div>

        {/* Anonymous flagger form */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-150 relative h-full">
          <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2.5 mb-4 flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-amber-500" />
            Anonymous Reporting Terminal
          </h3>

          {showSuccess ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-lg flex flex-col items-center justify-center text-center py-10 space-y-2.5 animate-scale-up">
              <CheckCircle2 className="w-10 h-10 text-emerald-600" />
              <h4 className="text-xs font-bold">Report Filed Successfully</h4>
              <p className="text-[10px] text-emerald-700 leading-relaxed">Your alert was safely logged anonymously inside the administrative panels for review. Thank you for protecting MSUans!</p>
            </div>
          ) : (
            <form onSubmit={handleReportSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Offender Username / Full Name:</label>
                <input
                  type="text"
                  placeholder="e.g. Student Name or Seller ID"
                  value={reportedName}
                  onChange={(e) => setReportedName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Inappropriate Category:</label>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700"
                >
                  <option value="harassment">Cyberharassment or Hate Speech</option>
                  <option value="scam">Marketplace Fraud / Fake Reviews</option>
                  <option value="spam">Commercial advertisement flooding</option>
                  <option value="other">Institutional Rules Infringement</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">State facts of infraction:</label>
                <textarea
                  placeholder="Provide precise details, dates, or messages..."
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  rows={4}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
                  required
                />
              </div>

              <div className="flex items-center gap-2 py-1 select-none">
                <input
                  type="checkbox"
                  id="anonymous-box"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="w-4 h-4 rounded text-red-800 border-slate-300 focus:ring-red-700"
                />
                <label htmlFor="anonymous-box" className="text-slate-600 font-bold cursor-pointer">
                  Hide my active student username
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-red-800 to-red-950 text-white hover:from-white hover:text-red-900 hover:border hover:border-red-900 border border-transparent font-bold text-xs rounded duration-200 active:scale-95 cursor-pointer shadow-sm"
              >
                Launch Alert Report
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
