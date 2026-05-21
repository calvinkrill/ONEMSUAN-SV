import { useState, useEffect } from 'react';
import { User, Post, Message, Group, Reviewer, CampusEvent, LostFoundItem, MarketItem, SafetyReport, Notification, Campus } from '../types';
import {
  INITIAL_USERS,
  INITIAL_POSTS,
  INITIAL_GROUPS,
  INITIAL_MESSAGES,
  INITIAL_REVIEWERS,
  INITIAL_EVENTS,
  INITIAL_LOST_FOUND,
  INITIAL_MARKET,
  INITIAL_REPORTS,
  INITIAL_NOTIFICATIONS
} from '../mockData';

export function useMSUState() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [reviewers, setReviewers] = useState<Reviewer[]>([]);
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [lostFound, setLostFound] = useState<LostFoundItem[]>([]);
  const [marketItems, setMarketItems] = useState<MarketItem[]>([]);
  const [reports, setReports] = useState<SafetyReport[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Initialize data from localStorage or mock data
  useEffect(() => {
    const localUsers = localStorage.getItem('onemsuan_users');
    const localPosts = localStorage.getItem('onemsuan_posts');
    const localGroups = localStorage.getItem('onemsuan_groups');
    const localMessages = localStorage.getItem('onemsuan_messages');
    const localReviewers = localStorage.getItem('onemsuan_reviewers');
    const localEvents = localStorage.getItem('onemsuan_events');
    const localLostFound = localStorage.getItem('onemsuan_lost_found');
    const localMarket = localStorage.getItem('onemsuan_market');
    const localReports = localStorage.getItem('onemsuan_reports');
    const localNotifs = localStorage.getItem('onemsuan_notifications');
    const localActiveUser = localStorage.getItem('onemsuan_active_user');

    if (localUsers) {
      setUsers(JSON.parse(localUsers));
    } else {
      localStorage.setItem('onemsuan_users', JSON.stringify(INITIAL_USERS));
      setUsers(INITIAL_USERS);
    }

    if (localPosts) {
      setPosts(JSON.parse(localPosts));
    } else {
      localStorage.setItem('onemsuan_posts', JSON.stringify(INITIAL_POSTS));
      setPosts(INITIAL_POSTS);
    }

    if (localGroups) {
      setGroups(JSON.parse(localGroups));
    } else {
      localStorage.setItem('onemsuan_groups', JSON.stringify(INITIAL_GROUPS));
      setGroups(INITIAL_GROUPS);
    }

    if (localMessages) {
      setMessages(JSON.parse(localMessages));
    } else {
      localStorage.setItem('onemsuan_messages', JSON.stringify(INITIAL_MESSAGES));
      setMessages(INITIAL_MESSAGES);
    }

    if (localReviewers) {
      setReviewers(JSON.parse(localReviewers));
    } else {
      localStorage.setItem('onemsuan_reviewers', JSON.stringify(INITIAL_REVIEWERS));
      setReviewers(INITIAL_REVIEWERS);
    }

    if (localEvents) {
      setEvents(JSON.parse(localEvents));
    } else {
      localStorage.setItem('onemsuan_events', JSON.stringify(INITIAL_EVENTS));
      setEvents(INITIAL_EVENTS);
    }

    if (localLostFound) {
      setLostFound(JSON.parse(localLostFound));
    } else {
      localStorage.setItem('onemsuan_lost_found', JSON.stringify(INITIAL_LOST_FOUND));
      setLostFound(INITIAL_LOST_FOUND);
    }

    if (localMarket) {
      setMarketItems(JSON.parse(localMarket));
    } else {
      localStorage.setItem('onemsuan_market', JSON.stringify(INITIAL_MARKET));
      setMarketItems(INITIAL_MARKET);
    }

    if (localReports) {
      setReports(JSON.parse(localReports));
    } else {
      localStorage.setItem('onemsuan_reports', JSON.stringify(INITIAL_REPORTS));
      setReports(INITIAL_REPORTS);
    }

    if (localNotifs) {
      setNotifications(JSON.parse(localNotifs));
    } else {
      localStorage.setItem('onemsuan_notifications', JSON.stringify(INITIAL_NOTIFICATIONS));
      setNotifications(INITIAL_NOTIFICATIONS);
    }

    // Set active user
    if (localActiveUser) {
      setCurrentUser(JSON.parse(localActiveUser));
    } else {
      // For high fidelity, auto-login Fatima Alawi (first student) initially
      // Users can log out and register their own account anytime!
      const defaultUser = INITIAL_USERS[0];
      localStorage.setItem('onemsuan_active_user', JSON.stringify(defaultUser));
      setCurrentUser(defaultUser);
    }
  }, []);

  // Sync state helpers that also writes to localStorage
  const syncUsers = (newUsers: User[]) => {
    setUsers(newUsers);
    localStorage.setItem('onemsuan_users', JSON.stringify(newUsers));
  };

  const syncCurrentUser = (newUser: User | null) => {
    setCurrentUser(newUser);
    if (newUser) {
      localStorage.setItem('onemsuan_active_user', JSON.stringify(newUser));
      // Update in users list as well
      const updatedUsers = users.map(u => u.id === newUser.id ? newUser : u);
      syncUsers(updatedUsers);
    } else {
      localStorage.removeItem('onemsuan_active_user');
    }
  };

  const syncPosts = (newPosts: Post[]) => {
    setPosts(newPosts);
    localStorage.setItem('onemsuan_posts', JSON.stringify(newPosts));
  };

  const syncGroups = (newGroups: Group[]) => {
    setGroups(newGroups);
    localStorage.setItem('onemsuan_groups', JSON.stringify(newGroups));
  };

  const syncMessages = (newMessages: Message[]) => {
    setMessages(newMessages);
    localStorage.setItem('onemsuan_messages', JSON.stringify(newMessages));
  };

  const syncReviewers = (newReviewers: Reviewer[]) => {
    setReviewers(newReviewers);
    localStorage.setItem('onemsuan_reviewers', JSON.stringify(newReviewers));
  };

  const syncEvents = (newEvents: CampusEvent[]) => {
    setEvents(newEvents);
    localStorage.setItem('onemsuan_events', JSON.stringify(newEvents));
  };

  const syncLostFound = (newLostFound: LostFoundItem[]) => {
    setLostFound(newLostFound);
    localStorage.setItem('onemsuan_lost_found', JSON.stringify(newLostFound));
  };

  const syncMarket = (newMarket: MarketItem[]) => {
    setMarketItems(newMarket);
    localStorage.setItem('onemsuan_market', JSON.stringify(newMarket));
  };

  const syncReports = (newReports: SafetyReport[]) => {
    setReports(newReports);
    localStorage.setItem('onemsuan_reports', JSON.stringify(newReports));
  };

  const syncNotifs = (newNotifs: Notification[]) => {
    setNotifications(newNotifs);
    localStorage.setItem('onemsuan_notifications', JSON.stringify(newNotifs));
  };

  // ----- AUTH AND PROFILE ACTIONS -----
  const login = (userId: string) => {
    const userObj = users.find(u => u.id === userId);
    if (userObj) {
      syncCurrentUser(userObj);
      triggerNotification('system', 'Logging In', `Welcome back, ${userObj.fullName}! Successfully authenticated inside ONEMSUAN.`);
    }
  };

  const registerUser = (
    fullName: string,
    email: string,
    studentId: string,
    campus: Campus,
    course: string,
    yearLevel: User['yearLevel'],
    bio: string,
    avatar?: string
  ) => {
    const newId = 'u_' + Date.now();
    const newUserObj: User = {
      id: newId,
      email,
      fullName,
      studentId,
      isVerified: false, // Must submit verification!
      campus,
      course,
      yearLevel,
      bio: bio || `Hi, I am a proud MSUan student from ${campus}!`,
      avatar: avatar || `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80`,
      role: 'student',
      joinedDate: new Date().toISOString().split('T')[0],
    };
    
    const updatedUsers = [...users, newUserObj];
    syncUsers(updatedUsers);
    syncCurrentUser(newUserObj);

    // Initial alert notification
    const initialNotifs: Notification[] = [
      {
        id: 'n_' + Date.now(),
        type: 'verification',
        title: 'Submit ID Card for Verification',
        content: `Hi ${fullName}, welcome to ONEMSUAN! Go to your profile to upload or submit a verification request. You have registered under ${campus}.`,
        timestamp: new Date().toISOString(),
        isRead: false,
      },
      ...notifications,
    ];
    syncNotifs(initialNotifs);
  };

  const updateProfile = (fullName: string, bio: string, course: string, yearLevel: User['yearLevel'], avatar: string) => {
    if (!currentUser) return;
    const updated = {
      ...currentUser,
      fullName,
      bio,
      course,
      yearLevel,
      avatar,
    };
    syncCurrentUser(updated);
  };

  const submitStudentVerification = () => {
    if (!currentUser) return;
    // Simulate submitting verification. This sends a request mock to the system reports or admin audit.
    // We add an alert notification that administrators are reviewing their request.
    const updatedUser = { ...currentUser, isVerified: false }; // Remains false until admin approves!
    
    // Add to reports to review!
    const newReport: SafetyReport = {
      id: 'vr_' + Date.now(),
      reporterName: currentUser.fullName,
      reason: 'Standard college ID verification request.',
      type: 'other',
      reportedName: `STU-ID: ${currentUser.studentId} (${currentUser.campus})`,
      status: 'pending',
      timestamp: new Date().toISOString(),
      contentSnapshot: `Campus: ${currentUser.campus} | Course: ${currentUser.course} | Year: ${currentUser.yearLevel}`,
    };

    syncReports([newReport, ...reports]);
    
    const changedNotifs = [
      {
        id: 'n_v_' + Date.now(),
        type: 'verification',
        title: 'Verification Pending',
        content: 'Your student identity verification request has been logged. Our multi-campus student administration team (Admins) will audit your student profile shortly.',
        timestamp: new Date().toISOString(),
        isRead: false,
      },
      ...notifications,
    ];
    syncNotifs(changedNotifs);
    syncCurrentUser(updatedUser);
  };

  const logout = () => {
    syncCurrentUser(null);
  };

  // ----- ALERTS FEEDER -----
  const triggerNotification = (type: Notification['type'], title: string, content: string) => {
    const newNotif: Notification = {
      id: 'nt_' + Date.now() + Math.random().toString(36).substr(2, 4),
      type,
      title,
      content,
      timestamp: new Date().toISOString(),
      isRead: false,
    };
    syncNotifs([newNotif, ...notifications]);
  };

  // ----- SOCIAL FEED ACTIONS -----
  const addPost = (content: string, image?: string, isAnnouncement: boolean = false, campusFilter: Campus | 'All' | 'Cross-Campus' = 'All') => {
    if (!currentUser) return;
    const newPost: Post = {
      id: 'p_' + Date.now(),
      authorId: currentUser.id,
      authorName: currentUser.fullName,
      authorAvatar: currentUser.avatar,
      authorCampus: currentUser.campus,
      authorVerified: currentUser.isVerified,
      content,
      image,
      reactions: { like: 0, heart: 0, support: 0 },
      userReactions: {},
      comments: [],
      campus: campusFilter,
      isAnnouncement: isAnnouncement && currentUser.role !== 'student', // Only mods/admins can officially post announcements
      timestamp: new Date().toISOString(),
    };
    syncPosts([newPost, ...posts]);
  };

  const reactToPost = (postId: string, reactionType: 'like' | 'heart' | 'support') => {
    if (!currentUser) return;
    const updated = posts.map(post => {
      if (post.id === postId) {
        const userReactions = { ...post.userReactions };
        const reactions = { ...post.reactions };
        const prevReaction = userReactions[currentUser.id];

        if (prevReaction === reactionType) {
          // Remove reaction
          reactions[reactionType] = Math.max(0, reactions[reactionType] - 1);
          delete userReactions[currentUser.id];
        } else {
          // Remove previous reaction if exists
          if (prevReaction) {
            reactions[prevReaction] = Math.max(0, reactions[prevReaction] - 1);
          }
          // Add new reaction
          reactions[reactionType] = (reactions[reactionType] || 0) + 1;
          userReactions[currentUser.id] = reactionType;

          // Notify author if reacting to other users posts
          if (post.authorId !== currentUser.id) {
            triggerNotification(
              'reaction',
              `${currentUser.fullName} reacted to your post`,
              `Your post "${post.content.substring(0, 30)}..." received a ${reactionType} reaction.`
            );
          }
        }

        return { ...post, reactions, userReactions };
      }
      return post;
    });
    syncPosts(updated);
  };

  const addComment = (postId: string, commentContent: string) => {
    if (!currentUser || !commentContent.trim()) return;
    const newComment = {
      id: 'c_' + Date.now(),
      authorId: currentUser.id,
      authorName: currentUser.fullName,
      authorAvatar: currentUser.avatar,
      authorCampus: currentUser.campus,
      authorVerified: currentUser.isVerified,
      content: commentContent,
      timestamp: new Date().toISOString(),
    };

    const updated = posts.map(post => {
      if (post.id === postId) {
        // Notify post author
        if (post.authorId !== currentUser.id) {
          triggerNotification(
            'comment',
            `New comment from ${currentUser.fullName}`,
            `"${commentContent.substring(0, 40)}..." on your post.`
          );
        }
        return {
          ...post,
          comments: [...post.comments, newComment],
        };
      }
      return post;
    });
    syncPosts(updated);
  };

  const removePostByAdmin = (postId: string) => {
    const updated = posts.filter(post => post.id !== postId);
    syncPosts(updated);
    triggerNotification('safety', 'Post Moderated', 'A post flagged as harmful has been reviewed and removed by moderators.');
  };

  // ----- MESSAGING ACTIONS -----
  const sendMessage = (content: string, recipientId?: string, groupId?: string, image?: string, replyTo?: string) => {
    if (!currentUser || (!content.trim() && !image)) return;
    const newMsg: Message = {
      id: 'msg_' + Date.now(),
      senderId: currentUser.id,
      senderName: currentUser.fullName,
      senderAvatar: currentUser.avatar,
      content,
      timestamp: new Date().toISOString(),
      isGroup: !!groupId,
      groupId,
      recipientId,
      image,
      replyTo,
    };

    syncMessages([...messages, newMsg]);

    // Handle instant automated MSU companion reply to simulate an interactive system chat!
    if (!groupId && recipientId && recipientId !== currentUser.id) {
      const targetUser = users.find(u => u.id === recipientId);
      if (targetUser && targetUser.role !== 'admin') {
        setTimeout(() => {
          const autoReplies = [
            `Hi! Reading your message. Sounds great! Let's discuss details about our SASE review syllabus or campus events later since I'm at class in ${targetUser.campus}. 😄`,
            `Salam! Thanks for reaching out. Yes, I'm absolutely interested. Can we meet at the campus library or cafeteria to discuss? 📚👍`,
            `Noted! That makes total sense. Hope we can organize a group study session this week. Keep in touch on ONEMSUAN!`,
          ];
          const chosenReply = autoReplies[Math.floor(Math.random() * autoReplies.length)];
          const automatedMsg: Message = {
            id: 'msg_auto_' + Date.now(),
            senderId: targetUser.id,
            senderName: targetUser.fullName,
            senderAvatar: targetUser.avatar,
            content: `[Automated Response] ${chosenReply}`,
            timestamp: new Date().toISOString(),
            isGroup: false,
            recipientId: currentUser.id,
            replyTo: content,
          };
          // Read current messages and append
          const refreshed = JSON.parse(localStorage.getItem('onemsuan_messages') || '[]');
          syncMessages([...refreshed, newMsg, automatedMsg]);
          
          triggerNotification(
            'message',
            `Message from ${targetUser.fullName}`,
            `"${automatedMsg.content.substring(0, 30)}..."`
          );
        }, 3000);
      }
    }
  };

  // ----- GROUP COMMUNITIES -----
  const joinLeaveGroup = (groupId: string) => {
    const updated = groups.map(grp => {
      if (grp.id === groupId) {
        const nextState = !grp.isJoined;
        return {
          ...grp,
          isJoined: nextState,
          memberCount: nextState ? grp.memberCount + 1 : Math.max(0, grp.memberCount - 1),
        };
      }
      return grp;
    });
    syncGroups(updated);
  };

  // ----- STUDY HUB ACTIONS -----
  const addReviewer = (title: string, description: string, course: string, subject: string, fileType: Reviewer['fileType']) => {
    if (!currentUser) return;
    const newReviewer: Reviewer = {
      id: 'rev_' + Date.now(),
      title,
      description,
      course,
      subject,
      uploaderName: currentUser.fullName,
      campus: currentUser.campus,
      fileType,
      downloads: 0,
      timestamp: new Date().toISOString(),
    };
    syncReviewers([newReviewer, ...reviewers]);
    triggerNotification('event', 'Material Contributed', `You contributed "${title}" to the Study Hub! Together we rise academically.`);
  };

  const downloadReviewer = (reviewerId: string) => {
    const updated = reviewers.map(rev => {
      if (rev.id === reviewerId) {
        return { ...rev, downloads: rev.downloads + 1 };
      }
      return rev;
    });
    syncReviewers(updated);
  };

  // ----- EVENT CALENDAR ACTIONS -----
  const joinLeaveEvent = (eventId: string) => {
    const updated = events.map(ev => {
      if (ev.id === eventId) {
        const nextState = !ev.isJoined;
        if (nextState) {
          triggerNotification('event', 'Registered for Campus Event', `See you at "${ev.title}" on ${ev.date}!`);
        }
        return {
          ...ev,
          isJoined: nextState,
          participantsCount: nextState ? ev.participantsCount + 1 : Math.max(0, ev.participantsCount - 1),
        };
      }
      return ev;
    });
    syncEvents(updated);
  };

  const createEvent = (title: string, description: string, category: CampusEvent['category'], date: string, time: string, location: string, campus: Campus | 'All Campuses') => {
    if (!currentUser) return;
    const newEv: CampusEvent = {
      id: 'ev_' + Date.now(),
      title,
      description,
      organizer: currentUser.fullName,
      campus,
      date,
      time,
      location,
      participantsCount: 1,
      isJoined: true,
      category,
    };
    syncEvents([newEv, ...events]);
  };

  // ----- LOST & FOUND ACTIONS -----
  const addLostFoundItem = (
    type: 'lost' | 'found',
    itemName: string,
    description: string,
    location: string,
    contactInfo: string,
    image?: string
  ) => {
    if (!currentUser) return;
    const newItem: LostFoundItem = {
      id: 'lf_' + Date.now(),
      type,
      itemName,
      description,
      location,
      date: new Date().toISOString().split('T')[0],
      contactInfo,
      status: 'unresolved',
      image,
      reporterName: currentUser.fullName,
      reporterCampus: currentUser.campus,
    };
    syncLostFound([newItem, ...lostFound]);
  };

  const resolveLostFoundItem = (itemId: string) => {
    const updated = lostFound.map(item => {
      if (item.id === itemId) {
        return { ...item, status: 'resolved' as const };
      }
      return item;
    });
    syncLostFound(updated);
  };

  // ----- STUDENT MARKETPLACE -----
  const addMarketItem = (
    title: string,
    description: string,
    price: number,
    category: MarketItem['category'],
    condition: MarketItem['condition'],
    contact: string,
    image?: string
  ) => {
    if (!currentUser) return;
    const newItem: MarketItem = {
      id: 'mkt_' + Date.now(),
      title,
      description,
      price,
      category,
      condition,
      sellerName: currentUser.fullName,
      sellerCampus: currentUser.campus,
      sellerId: currentUser.id,
      contact,
      image: image || 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&auto=format&fit=crop&q=80',
      status: 'available',
    };
    syncMarket([newItem, ...marketItems]);
  };

  const toggleMarketItemSold = (itemId: string) => {
    const updated = marketItems.map(item => {
      if (item.id === itemId) {
        const status = item.status === 'available' ? 'sold' as const : 'available' as const;
        return { ...item, status };
      }
      return item;
    });
    syncMarket(updated);
  };

  // ----- SAFETY REPORTING ACTIONS -----
  const addReport = (
    reason: string,
    type: SafetyReport['type'],
    reportedName: string,
    contentSnapshot?: string
  ) => {
    if (!currentUser) return;
    const newReport: SafetyReport = {
      id: 'rep_' + Date.now(),
      reporterName: currentUser.fullName,
      reason,
      type,
      reportedName,
      status: 'pending',
      timestamp: new Date().toISOString(),
      contentSnapshot,
    };
    syncReports([newReport, ...reports]);
    triggerNotification('safety', 'Safety Report Registered', 'Thank you for keeping our campuses safe. Moderators and Admins are evaluating your report.');
  };

  const resolveReport = (reportId: string) => {
    const updated = reports.map(rep => {
      if (rep.id === reportId) {
        // If it was a user verification request report (starting with vr_), verify that user!
        if (reportId.startsWith('vr_')) {
          // Find student by checking the requested reporterName
          const requesterName = rep.reporterName;
          const matchingUser = users.find(u => u.fullName === requesterName);
          if (matchingUser) {
            // Upgrade user
            const updatedUsers = users.map(u => u.id === matchingUser.id ? { ...u, isVerified: true } : u);
            setUsers(updatedUsers);
            localStorage.setItem('onemsuan_users', JSON.stringify(updatedUsers));
            
            // Check if active user is this person
            if (currentUser && currentUser.id === matchingUser.id) {
              setCurrentUser({ ...currentUser, isVerified: true });
              localStorage.setItem('onemsuan_active_user', JSON.stringify({ ...currentUser, isVerified: true }));
            }

            // Create global notification
            const verNotif: Notification = {
              id: 'nt_ver_' + Date.now(),
              type: 'verification',
              title: 'Account Verified!',
              content: `Congratulations ${requesterName}, your student identity has been approved! You now wear the gold verified badge across the MSU system.`,
              timestamp: new Date().toISOString(),
              isRead: false,
            };
            setNotifications([verNotif, ...notifications]);
            localStorage.setItem('onemsuan_notifications', JSON.stringify([verNotif, ...notifications]));
          }
        }
        return { ...rep, status: 'resolved' as const };
      }
      return rep;
    });
    syncReports(updated);
  };

  // ----- NOTIFICATION MANAGEMENT -----
  const markNotificationsRead = () => {
    const updated = notifications.map(n => ({ ...n, isRead: true }));
    syncNotifs(updated);
  };

  const clearAllNotifications = () => {
    syncNotifs([]);
  };

  // Default login helper for quickly testing admin and moderator privileges
  const switchSessionUser = (role: 'student' | 'moderator' | 'admin') => {
    const matchedUser = users.find(u => u.role === role);
    if (matchedUser) {
      syncCurrentUser(matchedUser);
      triggerNotification('system', 'Identity Changed', `Switched active session to ${matchedUser.fullName} (${matchedUser.role.toUpperCase()}) for review purposes.`);
    }
  };

  return {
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
    
    // Auth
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
    
    // Communities
    joinLeaveGroup,
    
    // Reviewers
    addReviewer,
    downloadReviewer,
    
    // Events
    joinLeaveEvent,
    createEvent,
    
    // Lost and Found
    addLostFoundItem,
    resolveLostFoundItem,
    
    // Marketplace
    addMarketItem,
    toggleMarketItemSold,
    
    // Safety & Admin
    addReport,
    resolveReport,
    
    // Alert notifications
    markNotificationsRead,
    clearAllNotifications,
    triggerNotification
  };
}
