import React, { useState } from 'react';
import { Post, Campus } from '../types';
import { ThumbsUp, Heart, Sparkles, MessageSquare, Send, Award, Trash2, ShieldAlert, BadgeInfo } from 'lucide-react';

interface SocialFeedProps {
  posts: Post[];
  currentUser: any;
  onAddPost: (content: string, image?: string, isAnnouncement?: boolean, campusFilter?: any) => void;
  onReact: (postId: string, reaction: 'like' | 'heart' | 'support') => void;
  onComment: (postId: string, content: string) => void;
  onDeletePost: (postId: string) => void;
  onReport: (reason: string, type: any, reportedName: string, contentSnapshot?: string) => void;
}

export default function SocialFeed({
  posts,
  currentUser,
  onAddPost,
  onReact,
  onComment,
  onDeletePost,
  onReport,
}: SocialFeedProps) {
  const [filter, setFilter] = useState<'All' | 'Local' | 'Announcements'>('All');
  const [newPostText, setNewPostText] = useState('');
  const [newPostImage, setNewPostImage] = useState('');
  const [postCampus, setPostCampus] = useState<Campus | 'All' | 'Cross-Campus'>('All');
  const [commentInputs, setCommentInputs] = useState<{ [postId: string]: string }>({});
  const [isFormExpanded, setIsFormExpanded] = useState(false);
  const [reportingPostId, setReportingPostId] = useState<string | null>(null);
  const [reportReason, setReportReason] = useState('');
  const [reportType, setReportType] = useState<'spam' | 'harassment' | 'scam' | 'other'>('spam');

  // Multi-campus list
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

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    // Call state action
    // In our backend state, if user is moderator/admin, can be announcement
    onAddPost(
      newPostText,
      newPostImage || undefined,
      currentUser.role !== 'student',
      postCampus
    );

    setNewPostText('');
    setNewPostImage('');
    setIsFormExpanded(false);
  };

  const handleCommentSubmit = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    const commentText = commentInputs[postId] || '';
    if (!commentText.trim()) return;

    onComment(postId, commentText);
    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  const openReportModal = (postId: string) => {
    setReportingPostId(postId);
    setReportReason('');
  };

  const submitReport = (post: Post) => {
    if (!reportReason.trim()) return;
    onReport(
      reportReason,
      reportType,
      post.authorName,
      `[Post Content]: ${post.content}`
    );
    setReportingPostId(null);
  };

  // Filter logic
  const filteredPosts = posts.filter(post => {
    if (filter === 'Announcements') return post.isAnnouncement;
    if (filter === 'Local') {
      return post.authorCampus === currentUser.campus || post.campus === currentUser.campus;
    }
    return true;
  });

  const quickImageTemplates = [
    { name: 'Marawi Fog', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80' },
    { name: 'Study Setup', url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80' },
    { name: 'Beach Naawan', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80' },
    { name: 'Graduation Cap', url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80' },
  ];

  return (
    <div className="space-y-6" id="social-feed-container">
      {/* Header and Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
        <div>
          <h2 className="text-xl font-black text-slate-800 flex items-center gap-2 font-display text-3d">
            <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
            The Campus Feed
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">Stay connected with classmate updates, notes, and discussions.</p>
        </div>
        
        {/* Filter Toggle */}
        <div className="flex rounded-xl bg-slate-100 p-1 self-start sm:self-center border border-slate-200 shadow-inner">
          <button
            onClick={() => setFilter('All')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              filter === 'All' ? 'bg-gradient-to-r from-red-800 to-red-950 text-white shadow-md' : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            All Campuses
          </button>
          <button
            onClick={() => setFilter('Local')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              filter === 'Local' ? 'bg-gradient-to-r from-red-800 to-red-950 text-white shadow-md' : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            My Campus
          </button>
          <button
            onClick={() => setFilter('Announcements')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
              filter === 'Announcements' ? 'bg-amber-400 text-slate-900 shadow-md border border-amber-300' : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            <Award className="w-3.5 h-3.5 fill-current text-slate-900" />
            Announcements
          </button>
        </div>
      </div>

      {/* Post Composer Card with card-3d */}
      <div className="card-3d bg-white p-5 rounded-2xl">
        <div className="flex gap-3">
          <img
            src={currentUser.avatar}
            alt={currentUser.fullName}
            className="w-10 h-10 rounded-full object-cover border-2 border-amber-400 shadow-md ring-4 ring-amber-400/10"
          />
          <div className="flex-1">
            <textarea
              placeholder={`Share something with the MSUan community, ${currentUser.fullName.split(' ')[0]}...`}
              value={newPostText}
              onChange={(e) => {
                setNewPostText(e.target.value);
                if (!isFormExpanded) setIsFormExpanded(true);
              }}
              rows={isFormExpanded ? 4 : 2}
              className="w-full text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-red-700/50 p-2 rounded-lg bg-slate-50 border border-slate-100 transition-all resize-none"
            />
          </div>
        </div>

        {isFormExpanded && (
          <div className="mt-4 pt-4 border-t border-slate-100 space-y-4 animate-fade-in">
            {/* Post Target Destination */}
            <div className="flex flex-wrap gap-4 items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="text-slate-500 font-medium">Visible to:</span>
                <select
                  value={postCampus}
                  onChange={(e) => setPostCampus(e.target.value as any)}
                  className="bg-slate-50 border border-slate-200 text-slate-700 py-1 px-2 rounded-md focus:outline-none focus:ring-1 focus:ring-red-700"
                >
                  <option value="All">All Campuses (Combined Central Feed)</option>
                  <option value="Cross-Campus">Cross-Campus Coordination</option>
                  {campuses.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {currentUser.role !== 'student' && (
                <div className="flex items-center gap-1.5 text-amber-600 font-medium bg-amber-50 px-2 py-1 rounded-md">
                  <Award className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span>Pin as official staff announcement</span>
                </div>
              )}
            </div>

            {/* Optional Image Input */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-600 block">Add photo/graphic reference (Optional URL):</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Paste any photo web URL..."
                  value={newPostImage}
                  onChange={(e) => setNewPostImage(e.target.value)}
                  className="flex-1 text-xs bg-slate-50 border border-slate-200 p-2 rounded-md focus:outline-none focus:ring-1 focus:ring-red-700 text-slate-800"
                />
                {newPostImage && (
                  <button
                    type="button"
                    onClick={() => setNewPostImage('')}
                    className="px-2 text-danger hover:text-red-900 text-xs"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Quick Preset Banners */}
              <div className="flex flex-wrap gap-1.5 items-center">
                <span className="text-[10px] text-slate-400 mr-2 uppercase tracking-slate font-medium">Presets:</span>
                {quickImageTemplates.map((tpl) => (
                  <button
                    key={tpl.name}
                    type="button"
                    onClick={() => setNewPostImage(tpl.url)}
                    className="text-[10px] bg-slate-100 text-slate-600 hover:bg-amber-100 hover:text-amber-800 px-2 py-1 rounded transition-colors"
                  >
                    + {tpl.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Actions */}
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setNewPostText('');
                  setNewPostImage('');
                  setIsFormExpanded(false);
                }}
                className="btn-3d-secondary px-4 py-1.5 text-xs font-bold rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handlePostSubmit}
                className="btn-3d-primary px-5 py-1.5 text-xs font-black rounded-xl bg-gradient-to-r from-red-800 to-red-950 text-white flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3 h-3 text-amber-300" />
                Publish Post
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Feed List */}
      <div className="space-y-6">
        {filteredPosts.length === 0 ? (
          <div className="card-3d bg-white rounded-2xl p-10 text-center flex flex-col items-center">
            <BadgeInfo className="w-12 h-12 text-slate-300 mb-2" />
            <h3 className="text-sm font-semibold text-slate-700">No posts fit this view</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm">Be the first to post a study outline, question, or updates for your campus peers!</p>
          </div>
        ) : (
          filteredPosts.map((post) => {
            const hasLiked = post.userReactions[currentUser.id] === 'like';
            const hasHeart = post.userReactions[currentUser.id] === 'heart';
            const hasSupported = post.userReactions[currentUser.id] === 'support';

            return (
              <div
                key={post.id}
                className={`card-3d rounded-2xl overflow-hidden ${
                  post.isAnnouncement
                    ? 'border-amber-400 border-b-amber-500'
                    : ''
                }`}
                id={`post-card-${post.id}`}
              >
                {/* Official Pin Tag */}
                {post.isAnnouncement && (
                  <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-[10px] tracking-widest px-4 py-1.5 flex items-center gap-1.5 uppercase">
                    <Award className="w-3.5 h-3.5 fill-current" />
                    <span>Official University Bulletin / Announcement</span>
                  </div>
                )}

                <div className="p-4 sm:p-5">
                  {/* Author Header */}
                  <div className="flex items-center justify-between gap-3 mb-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={post.authorAvatar}
                        alt={post.authorName}
                        className="w-10 h-10 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-semibold text-slate-800 text-sm">{post.authorName}</h4>
                          {post.authorVerified && (
                            <span
                              className="bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5 border border-amber-300"
                              title="Student Identity Verified"
                            >
                              ⭐ Approved
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                          <span className="bg-slate-100 text-slate-700 py-0.5 px-2 rounded-md font-medium text-[10px]">
                            🏢 {post.authorCampus}
                          </span>
                          <span>•</span>
                          <span>{new Date(post.timestamp).toLocaleDateString()} at {new Date(post.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions Menu (Moderation Options) */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openReportModal(post.id)}
                        className="text-slate-400 hover:text-red-700 p-1.5 rounded-full hover:bg-red-50 transition-colors"
                        title="Flag / Report content to system staff"
                      >
                        <ShieldAlert className="w-4 h-4" />
                      </button>

                      {(currentUser.role === 'admin' || currentUser.role === 'moderator' || currentUser.id === post.authorId) && (
                        <button
                          onClick={() => onDeletePost(post.id)}
                          className="text-slate-400 hover:text-red-600 p-1.5 rounded-full hover:bg-slate-50 transition-colors"
                          title="Delete post from platform"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Body Text */}
                  <div className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap mb-4">
                    {post.content}
                  </div>

                  {/* Post Image Attachment */}
                  {post.image && (
                    <div className="rounded-xl overflow-hidden max-h-96 w-full mb-4 bg-slate-50 border border-slate-150">
                      <img
                        src={post.image}
                        alt="Post media reference"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  {/* Target Campus Tag if specified */}
                  {post.campus && post.campus !== 'All' && (
                    <div className="mb-4">
                      <span className="inline-block text-[10px] font-semibold tracking-wide uppercase bg-red-50 text-red-800 border border-red-100 px-2 py-0.5 rounded">
                        📌 TARGETED: {post.campus}
                      </span>
                    </div>
                  )}

                  {/* Multi-Reaction Pill Row */}
                  <div className="flex items-center gap-2 border-t border-b border-slate-100 py-2.5 mb-4">
                    <button
                      onClick={() => onReact(post.id, 'like')}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                        hasLiked
                          ? 'bg-blue-50 text-blue-700 border border-blue-200 scale-105'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-500 transition-colors'
                      }`}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${hasLiked ? 'fill-blue-600 border-none' : ''}`} />
                      <span>Supportive</span>
                      <span className="font-bold opacity-80 bg-slate-200/50 text-slate-700 px-1.5 rounded text-[10px]">{post.reactions.like || 0}</span>
                    </button>

                    <button
                      onClick={() => onReact(post.id, 'heart')}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                        hasHeart
                          ? 'bg-red-50 text-red-700 border border-red-200 scale-105'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-500 transition-colors'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${hasHeart ? 'fill-red-600 text-red-600 border-none' : ''}`} />
                      <span>Love It</span>
                      <span className="font-bold opacity-80 bg-slate-200/50 text-slate-700 px-1.5 rounded text-[10px]">{post.reactions.heart || 0}</span>
                    </button>

                    <button
                      onClick={() => onReact(post.id, 'support')}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                        hasSupported
                          ? 'bg-amber-50 text-amber-800 border border-amber-200 scale-105'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-500 transition-colors'
                      }`}
                    >
                      <Sparkles className={`w-3.5 h-3.5 ${hasSupported ? 'fill-amber-500 text-amber-800' : ''}`} />
                      <span>Academic Star</span>
                      <span className="font-bold border-none opacity-80 bg-slate-200/50 text-slate-700 px-1.5 rounded text-[10px]">{post.reactions.support || 0}</span>
                    </button>
                  </div>

                  {/* Comment Thread */}
                  <div className="space-y-3">
                    {post.comments.map((comment) => (
                      <div key={comment.id} className="bg-slate-50/70 p-3 rounded-lg flex gap-3 text-xs border border-slate-100/50">
                        <img
                          src={comment.authorAvatar}
                          alt={comment.authorName}
                          className="w-7 h-7 rounded-full object-cover mt-0.5 border border-slate-200"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-slate-800">{comment.authorName}</span>
                              {comment.authorVerified && (
                                <span className="text-[9px] text-amber-800 bg-amber-100 px-1 rounded font-black">⭐ ID Verified</span>
                              )}
                              <span className="text-[9px] text-slate-400 italic">({comment.authorCampus})</span>
                            </div>
                            <span className="text-[10px] text-slate-400">
                              {new Date(comment.timestamp).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-slate-600 leading-relaxed">{comment.content}</p>
                        </div>
                      </div>
                    ))}

                    {/* Quick Comment Input */}
                    <form onSubmit={(e) => handleCommentSubmit(post.id, e)} className="flex items-center gap-2 mt-2">
                      <input
                        type="text"
                        placeholder="Add your input inside thread..."
                        value={commentInputs[post.id] || ''}
                        onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                        className="flex-1 text-xs bg-slate-50/50 hover:bg-slate-50 text-slate-700 placeholder:text-slate-400 border border-slate-200 p-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-red-700"
                      />
                      <button
                        type="submit"
                        className="bg-red-800 hover:bg-red-900 text-white p-2.5 rounded-lg active:scale-95 transition-all text-xs font-bold"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Reporting Modal */}
      {reportingPostId && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl space-y-4 animate-scale-up">
            <h3 className="text-base font-bold text-red-800 flex items-center gap-1.5">
              <ShieldAlert className="w-5 h-5 text-red-700" />
              Report Post to Moderator
            </h3>
            <p className="text-xs text-slate-500">Provide details on how this post infringes on respectful MSU guidelines.</p>
            
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Inappropriate Category:</label>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700"
                >
                  <option value="spam">Commercial Spam / Advertisement Abuse</option>
                  <option value="harassment">Harassment, Defamation, or Hate Speech</option>
                  <option value="scam">Scam / Answer Key Leaks / Cheating Marketplace</option>
                  <option value="other">Other Uncivil behavior</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">State specific reasons:</label>
                <textarea
                  placeholder="Provide precise details..."
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700 placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 text-xs font-semibold">
              <button
                onClick={() => setReportingPostId(null)}
                className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded"
              >
                Dismiss
              </button>
              <button
                onClick={() => {
                  const targetPost = posts.find(p => p.id === reportingPostId);
                  if (targetPost) submitReport(targetPost);
                }}
                className="px-4 py-2 bg-red-800 text-white rounded hover:bg-red-900 transition-colors"
              >
                Submit Flag Link
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
