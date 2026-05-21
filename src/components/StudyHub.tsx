import React, { useState } from 'react';
import { Reviewer, Campus } from '../types';
import { FileText, Download, Upload, Search, Filter, BookOpen, CheckCircle, Sparkles } from 'lucide-react';

interface StudyHubProps {
  reviewers: Reviewer[];
  currentUser: any;
  onAddReviewer: (title: string, description: string, course: string, subject: string, fileType: any) => void;
  onDownloadReviewer: (reviewerId: string) => void;
}

export default function StudyHub({
  reviewers,
  currentUser,
  onAddReviewer,
  onDownloadReviewer,
}: StudyHubProps) {
  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [dlStatus, setDlStatus] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [course, setCourse] = useState('');
  const [subject, setSubject] = useState('');
  const [fileType, setFileType] = useState<'pdf' | 'docx' | 'image' | 'xlsx'>('pdf');

  // Submit contributor files
  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !course.trim() || !subject.trim()) return;

    onAddReviewer(title, desc, course, subject, fileType);
    
    // Clear
    setTitle('');
    setDesc('');
    setCourse('');
    setSubject('');
    setFileType('pdf');
    setShowUploadModal(false);
  };

  // Simulate downloder
  const handleDownload = (rev: Reviewer) => {
    onDownloadReviewer(rev.id);
    setDlStatus(rev.title);
    setTimeout(() => {
      setDlStatus(null);
      alert(`[Simulation] Handing over document: ${rev.title}.${rev.fileType}\nYour download completed successfully!`);
    }, 1500);
  };

  const filteredReviewers = reviewers.filter(rev => {
    const matchesSearch =
      rev.title.toLowerCase().includes(search.toLowerCase()) ||
      rev.subject.toLowerCase().includes(search.toLowerCase()) ||
      rev.description.toLowerCase().includes(search.toLowerCase());
    
    const matchesCourse =
      !courseFilter || rev.course.toLowerCase().includes(courseFilter.toLowerCase());

    return matchesSearch && matchesCourse;
  });

  return (
    <div className="space-y-6" id="study-hub-workbench">
      {/* Billboard Banner */}
      <div className="bg-gradient-to-r from-red-800 via-red-900 to-amber-650 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-4 border-red-950">
        <div>
          <h2 className="text-xl font-black flex items-center gap-2 font-display text-3d-dark">
            <BookOpen className="w-5 h-5 text-amber-300" />
            MSU Academic Study Hub
          </h2>
          <p className="text-xs text-amber-50/90 mt-1 max-w-xl">
            Promoting peer learning, reviewer exchange, and general academic support across campuses. Upload reviewers, download study structures, or find helpful exam prep material!
          </p>
        </div>

        <button
          onClick={() => setShowUploadModal(true)}
          className="btn-3d-secondary bg-white hover:bg-amber-50 text-red-900 px-4 py-2.5 rounded-xl text-xs font-black shadow-md flex items-center gap-1.5 self-start sm:self-center cursor-pointer"
        >
          <Upload className="w-4 h-4 text-amber-500" />
          Contribute Notes
        </button>
      </div>

      {/* Filter panel */}
      <div className="card-3d bg-white p-4 rounded-2xl flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search notes, history, calculus, SASE keywords..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-red-700 text-slate-700"
          />
        </div>

        {/* Course input filtering */}
        <div className="relative">
          <Filter className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Filter by degree course (eg. CS, Civil)..."
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="w-full sm:w-60 text-xs pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-red-700 text-slate-700"
          />
        </div>
      </div>

      {/* Downloading success prompt toast */}
      {dlStatus && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3.5 rounded-lg flex items-center gap-2 animate-pulse">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Syncing academic packets for <strong>{dlStatus}</strong>. Preparing offline download...</span>
        </div>
      )}

      {/* Reviewers List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredReviewers.length === 0 ? (
          <div className="col-span-full text-center bg-white rounded-xl p-8 border border-slate-100">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-2" />
            <h4 className="text-sm font-semibold text-slate-700">No study material found</h4>
            <p className="text-xs text-slate-400 mt-1">Try resetting your filter parameters or be the first to upload one!</p>
          </div>
        ) : (
          filteredReviewers.map((rev) => (
            <div
              key={rev.id}
              className="card-3d bg-white rounded-2xl p-5 flex flex-col justify-between"
              id={`reviewer-card-${rev.id}`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-1.5 flex-wrap">
                  <span className="bg-slate-105 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase border border-slate-200">
                    📁 {rev.fileType}
                  </span>
                  <span className="text-[10px] text-[#800000] font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                    📌 {rev.campus.split(' ')[1] || rev.campus.split(' ')[0]}
                  </span>
                </div>

                <div>
                  <h4 className="font-extrabold text-slate-800 text-sm leading-snug">{rev.title}</h4>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">{rev.description}</p>
                </div>

                <div className="space-y-1 text-[11px] text-slate-650 border-t border-slate-100 pt-3.5">
                  <div>Subject: <span className="font-bold text-slate-750">{rev.subject}</span></div>
                  <div>Course: <span className="font-bold text-slate-755">{rev.course}</span></div>
                  <div className="text-[10px] text-slate-400">Contributor: {rev.uploaderName}</div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 mt-4 border-t border-slate-100">
                <span className="text-slate-500 font-extrabold text-xs flex items-center gap-1 dropdown-text-outline">
                  ⬇️ {rev.downloads} downloads
                </span>

                <button
                  onClick={() => handleDownload(rev)}
                  className="btn-3d-primary bg-gradient-to-r from-red-800 to-red-950 text-white font-black px-4 py-1.5 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer leading-none"
                >
                  <Download className="w-3.5 h-3.5 text-amber-300" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Upload notes modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <form onSubmit={handleUploadSubmit} className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl space-y-4 animate-scale-up">
            <h3 className="text-base font-bold text-red-950 flex items-center gap-1.5">
              <Upload className="w-5 h-5 text-amber-500" />
              Contribute Study Document / Reviewer
            </h3>
            <p className="text-xs text-slate-500">Share your hand-made files to promote peer learning across MSU campuses.</p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Document Title:</label>
                <input
                  type="text"
                  placeholder="e.g. SASE Practice Booklet Chapter 4"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700 focus:outline-none focus:ring-1 focus:ring-red-700"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Outline / Description:</label>
                <textarea
                  placeholder="Summarize lessons, formulas, or notes included..."
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700 focus:outline-none focus:ring-1 focus:ring-red-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Degree Course:</label>
                  <input
                    type="text"
                    placeholder="e.g. BSCS"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700 focus:outline-none focus:ring-1 focus:ring-red-700"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Specific Subject:</label>
                  <input
                    type="text"
                    placeholder="e.g. Discrete Math"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700 focus:outline-none focus:ring-1 focus:ring-red-700"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Resource Layout:</label>
                <div className="grid grid-cols-4 gap-2">
                  {['pdf', 'docx', 'image', 'xlsx'].map((format) => (
                    <button
                      key={format}
                      type="button"
                      onClick={() => setFileType(format as any)}
                      className={`py-1.5 rounded border text-center uppercase tracking-wide font-mono text-[10px] font-bold ${
                        fileType === format
                          ? 'bg-amber-100 text-amber-800 border-amber-300'
                          : 'bg-slate-50 border-slate-200 text-slate-500'
                      }`}
                    >
                      .{format}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 text-xs font-semibold pt-2">
              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded"
              >
                Dismiss
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-red-800 to-red-900 text-white rounded hover:from-red-900 hover:to-red-950 transition-colors"
              >
                Publish Reviewer
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
