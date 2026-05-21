import React, { useState, useRef, useEffect } from 'react';
import { Message, User, Group } from '../types';
import { Send, Image, MessageSquare, ShieldAlert, Reply, ThumbsUp, Heart, Sparkles, Smile, Circle } from 'lucide-react';

interface RealTimeChatProps {
  messages: Message[];
  users: User[];
  groups: Group[];
  currentUser: any;
  onSendMessage: (content: string, recipientId?: string, groupId?: string, image?: string, replyTo?: string) => void;
  onAddReport: (reason: string, type: any, reportedName: string) => void;
  initialSelectedUserId?: string; // Prop if seller is messaged from Marketplace
}

export default function RealTimeChat({
  messages,
  users,
  groups,
  currentUser,
  onSendMessage,
  onAddReport,
  initialSelectedUserId,
}: RealTimeChatProps) {
  const [selectedChat, setSelectedChat] = useState<{ type: 'direct' | 'group'; id: string }>({
    type: 'group',
    id: 'g1', // Default to MSU global group chat
  });
  const [inputVal, setInputVal] = useState('');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [showImageField, setShowImageField] = useState(false);
  const [replyTarget, setReplyTarget] = useState<Message | null>(null);
  const [hoveredMessageId, setHoveredMessageId] = useState<string | null>(null);
  const [showEmojiReactionPicker, setShowEmojiReactionPicker] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const bottomRef = useRef<HTMLDivElement>(null);

  // If initial user comes in from outside (e.g. Marketplace, user clicks message seller)
  useEffect(() => {
    if (initialSelectedUserId) {
      setSelectedChat({ type: 'direct', id: initialSelectedUserId });
    }
  }, [initialSelectedUserId]);

  // Scroll to bottom whenever messages list or current conversation changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, selectedChat]);

  // Filters out the logged-in user from the direct messaging contact list
  const dmContacts = users.filter(u => u.id !== currentUser.id);

  // Filter contacts by search query
  const filteredContacts = dmContacts.filter(u =>
    u.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.campus.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Active messages filter
  const activeConversationMessages = messages.filter(msg => {
    if (selectedChat.type === 'group') {
      return msg.isGroup && msg.groupId === selectedChat.id;
    } else {
      return (
        !msg.isGroup &&
        ((msg.senderId === currentUser.id && msg.recipientId === selectedChat.id) ||
         (msg.senderId === selectedChat.id && msg.recipientId === currentUser.id))
      );
    }
  });

  const getChatPartnerName = () => {
    if (selectedChat.type === 'group') {
      const g = groups.find(grp => grp.id === selectedChat.id);
      return g ? g.name : 'MSU Group Forum';
    } else {
      const u = users.find(usr => usr.id === selectedChat.id);
      return u ? u.fullName : 'MSU Comrade';
    }
  };

  const getChatPartnerAvatar = () => {
    if (selectedChat.type === 'group') {
      return 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=150&auto=format&fit=crop&q=80';
    } else {
      const u = users.find(usr => usr.id === selectedChat.id);
      return u ? u.avatar : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80';
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() && !imageUrlInput.trim()) return;

    onSendMessage(
      inputVal,
      selectedChat.type === 'direct' ? selectedChat.id : undefined,
      selectedChat.type === 'group' ? selectedChat.id : undefined,
      imageUrlInput || undefined,
      replyTarget ? replyTarget.content : undefined
    );

    setInputVal('');
    setImageUrlInput('');
    setShowImageField(false);
    setReplyTarget(null);
  };

  const handleReportMember = (memberName: string) => {
    const reason = prompt(`Briefly enter harassment or report details for ${memberName}:`, 'Inappropriate messaging behavior inside chat channel.');
    if (reason) {
      onAddReport(reason, 'harassment', memberName);
    }
  };

  // Quick preset images for attachments
  const presets = [
    { label: 'Campus Map', url: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&auto=format&fit=crop&q=80' },
    { label: 'Calculus Notes', url: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop&q=80' },
    { label: 'Draft Uniform', url: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row overflow-hidden h-[600px]" id="real-time-chat-layout">
      {/* Sidebar - Chat channels & DMs list */}
      <div className="w-full md:w-80 border-r border-slate-150 flex flex-col bg-slate-50">
        
        {/* Contact Search Input */}
        <div className="p-4 border-b border-slate-150">
          <input
            type="text"
            placeholder="Search classmate or campus..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs bg-white border border-slate-200 py-2 px-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-red-700/50"
          />
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-150 text-xs">
          
          {/* Group communities section */}
          <div>
            <div className="p-3 bg-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              System Channels
            </div>
            {groups.map((group) => (
              <button
                key={group.id}
                onClick={() => setSelectedChat({ type: 'group', id: group.id })}
                className={`w-full flex items-center gap-3 p-3 text-left transition-colors cursor-pointer ${
                  selectedChat.type === 'group' && selectedChat.id === group.id
                    ? 'bg-red-50/60 border-l-4 border-red-800'
                    : 'hover:bg-slate-100'
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-red-900 overflow-hidden flex items-center justify-center text-white text-xs font-bold font-mono">
                  🏰
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-slate-800 truncate">{group.name}</div>
                  <div className="text-[10px] text-slate-400 truncate">Region: {group.campus}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Direct peers list */}
          <div>
            <div className="p-3 bg-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Direct Messages (MSU Peers)
            </div>
            {filteredContacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => setSelectedChat({ type: 'direct', id: contact.id })}
                className={`w-full flex items-center gap-3 p-3 text-left transition-colors cursor-pointer ${
                  selectedChat.type === 'direct' && selectedChat.id === contact.id
                    ? 'bg-red-50/60 border-l-4 border-red-800'
                    : 'hover:bg-slate-100'
                }`}
              >
                <div className="relative">
                  <img
                    src={contact.avatar}
                    alt={contact.fullName}
                    className="w-8 h-8 rounded-full object-cover border border-slate-200"
                  />
                  {contact.isVerified && (
                    <span className="absolute -bottom-1.5 -right-1.5 text-[9px] bg-amber-500 text-slate-900 font-bold px-1 rounded-full border border-white">
                      ★
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-slate-800 truncate flex items-center justify-between">
                    <span>{contact.fullName}</span>
                    <Circle className="w-2.5 h-2.5 text-emerald-500 fill-current opacity-70" />
                  </div>
                  <div className="text-[10px] text-slate-500 truncate">{contact.course} • {contact.campus.split(' ')[1]}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Primary chat workspace */}
      <div className="flex-1 flex flex-col bg-white overflow-hidden">
        {/* Chat Header */}
        <div className="px-5 py-3.5 border-b border-slate-100 bg-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={getChatPartnerAvatar()}
              alt="Active Conversation Participant"
              className="w-10 h-10 rounded-full object-cover border border-slate-200"
            />
            <div>
              <h3 className="text-sm font-bold text-slate-800">{getChatPartnerName()}</h3>
              <p className="text-[11px] text-slate-500">
                {selectedChat.type === 'group'
                  ? 'Active multi-campus collaborative corridor'
                  : 'Direct Secure Student Connection (Seen receipt enabled)'}
              </p>
            </div>
          </div>

          {/* Safe reporting helper inside chat */}
          {selectedChat.type === 'direct' && (
            <button
              onClick={() => handleReportMember(getChatPartnerName())}
              className="text-xs text-red-700 hover:text-red-900 border border-red-150 px-2.5 py-1.5 rounded-lg bg-red-50/50 hover:bg-red-50 flex items-center gap-1 transition-colors"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Report chat</span>
            </button>
          )}
        </div>

        {/* Message logs workspace */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-slate-50/50">
          {activeConversationMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
              <MessageSquare className="w-12 h-12 text-slate-300 mb-3" />
              <h4 className="text-sm font-semibold text-slate-700">Start of conversation</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-xs">
                Welcome to your chat screen. Type a message or share materials to begin your student consultation.
              </p>
            </div>
          ) : (
            activeConversationMessages.map((msg) => {
              const isMyMessage = msg.senderId === currentUser.id;
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-[85%] ${isMyMessage ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                  onMouseEnter={() => setHoveredMessageId(msg.id)}
                  onMouseLeave={() => {
                    setHoveredMessageId(null);
                    setShowEmojiReactionPicker(null);
                  }}
                >
                  <img
                    src={msg.senderAvatar}
                    alt={msg.senderName}
                    className="w-8 h-8 rounded-full object-cover mt-0.5 border border-slate-200 shrink-0"
                  />
                  <div className="relative group">
                    
                    {/* Hover Reaction Toolbar */}
                    {hoveredMessageId === msg.id && (
                      <div className={`absolute -top-7 z-10 flex bg-white border border-slate-200 rounded-full shadow-md px-1.5 py-0.5 items-center gap-1 ${
                        isMyMessage ? 'right-0' : 'left-0'
                      }`}>
                        <button
                          onClick={() => setReplyTarget(msg)}
                          className="p-1 hover:bg-slate-100 rounded text-slate-500"
                          title="Reply to message"
                        >
                          <Reply className="w-3.5 h-3.5" />
                        </button>
                        
                        {/* Emojis list */}
                        {['👍', '❤️', '🔥', '🎓', '😮'].map((emoji) => (
                          <button
                            key={emoji}
                            onClick={() => {
                              // Simulate setting a reaction locally inside app
                              msg.reaction = emoji;
                              setHoveredMessageId(null);
                            }}
                            className="text-xs hover:scale-125 transition-transform p-0.5"
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Sender Name in group */}
                    {selectedChat.type === 'group' && !isMyMessage && (
                      <div className="text-[10px] text-slate-500 font-semibold mb-0.5 ml-1">
                        {msg.senderName} ({msg.senderName.includes('Dr.') ? 'Staff' : 'Student'})
                      </div>
                    )}

                    {/* Messaging Bubble */}
                    <div className={`p-3 rounded-xl text-xs space-y-1 relative ${
                      isMyMessage
                        ? 'bg-gradient-to-r from-red-800 to-red-900 text-white rounded-tr-none shadow-sm'
                        : 'bg-white text-slate-700 border border-slate-150 rounded-tl-none shadow-xs'
                    }`}>
                      {/* Replying block indicator */}
                      {msg.replyTo && (
                        <div className={`p-1.5 rounded text-[10px] mb-1.5 truncate border-l-2 ${
                          isMyMessage
                            ? 'bg-red-950/40 text-red-100 border-red-400'
                            : 'bg-slate-100 text-slate-500 border-slate-400'
                        }`}>
                          <span className="font-bold block text-[9px] uppercase tracking-wide">Replying to:</span>
                          {msg.replyTo}
                        </div>
                      )}

                      <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>

                      {/* Image attachments inside bubble */}
                      {msg.image && (
                        <div className="rounded-lg overflow-hidden max-w-sm mt-2 border border-slate-200">
                          <img
                            src={msg.image}
                            alt="Chat attachment"
                            className="max-h-48 object-cover w-full"
                          />
                        </div>
                      )}

                      {/* Quick Reactions indicator overlay at bottom */}
                      {msg.reaction && (
                        <span className="absolute -bottom-2 -right-1 bg-white border border-slate-150 text-[10px] rounded-full px-1 py-0.5 shadow-sm">
                          {msg.reaction}
                        </span>
                      )}
                    </div>

                    {/* Timestamp & Read state indicator */}
                    <div className={`text-[9px] text-slate-400 mt-1 flex items-center gap-1.5 ${
                      isMyMessage ? 'justify-end' : 'justify-start'
                    }`}>
                      <span>
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      {isMyMessage && (
                        <span className="text-emerald-500 font-bold font-sans">✓ Seen</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={bottomRef} />
        </div>

        {/* Reply Preview Toolbar */}
        {replyTarget && (
          <div className="px-4 py-2 bg-slate-50 border-t border-slate-150 flex items-center justify-between text-xs text-slate-600 animate-slide-up">
            <span className="truncate">
              Replying to <span className="font-bold">{replyTarget.senderName}</span>: "{replyTarget.content}"
            </span>
            <button
              onClick={() => setReplyTarget(null)}
              className="text-red-700 font-bold ml-2 text-xs"
            >
              Cancel
            </button>
          </div>
        )}

        {/* Input Text Form */}
        <form onSubmit={handleSend} className="p-4 border-t border-slate-150 bg-white space-y-3">
          
          {showImageField && (
            <div className="space-y-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Mock share an image or document draft:</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Paste reference jpeg/png image URL here..."
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  className="flex-1 text-xs bg-white border border-slate-200 p-2 rounded focus:outline-none focus:ring-1 focus:ring-red-700"
                />
              </div>

              {/* Presets */}
              <div className="flex flex-wrap gap-1.5">
                {presets.map((p) => (
                  <button
                    type="button"
                    key={p.label}
                    onClick={() => setImageUrlInput(p.url)}
                    className="text-[10px] bg-white border border-slate-200 text-slate-600 hover:bg-amber-50 hover:text-amber-800 hover:border-amber-200 px-2.5 py-1 rounded transition-all"
                  >
                    💡 {p.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowImageField(!showImageField)}
              className={`p-2.5 rounded-lg transition-transform ${
                showImageField ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
              title="Mock attachment / upload files"
            >
              <Image className="w-4 h-4" />
            </button>

            <input
              type="text"
              placeholder={`Share thoughts in ${getChatPartnerName()} (DMs will trigger simulated replies!)`}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-1 text-xs bg-slate-50 border border-slate-200/80 hover:border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-red-800 text-slate-800"
            />

            <button
              type="submit"
              className="bg-gradient-to-r from-red-800 to-red-900 text-white p-3 rounded-lg hover:from-red-900 hover:to-red-950 shadow-md transition-transform active:scale-95 text-xs font-bold"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
