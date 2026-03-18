
import React, { useState, useEffect } from 'react';
import {
  Heart, Activity, MessageCircle, ShieldAlert, Utensils,
  Users, Bot, Trophy, Calendar, Play, BarChart,
  Menu, Bell, LogOut, Settings, ChevronRight, MapPin,
  CalendarDays, Clock, Ticket, Video, Trash2, PlusCircle,
  X, Check, Loader, PlayCircle, Send, FileText, Search, Download,
  FileBox, Youtube, CheckSquare, Square, Droplets, Moon, Footprints, Flame, User, AlertOctagon, MessageSquare
} from 'lucide-react';
import LoginScreen from '@/components/LoginScreen';
import SOSOverlay from '@/components/SOSOverlay';
import AIChatbot from '@/components/AIChatbot';
import {
  INITIAL_VIDEOS, INITIAL_MEALS, INITIAL_EVENTS,
  COMMUNITY_POSTS, INITIAL_RESOURCES
} from './constants';
import { UserRole, UserData, Event, Video as VideoType, Meal as MealType, CommunityPost, Resource, Registration } from './types';

// Simple Toast Component
const Toast = ({ message, onClose }: { message: string, onClose: () => void }) => (
  <div className="fixed top-6 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-full shadow-2xl z-[70] flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
    <CheckCircleIcon className="text-green-400" size={20} />
    <span className="font-medium">{message}</span>
  </div>
);

// Registration Success Modal
const RegistrationSuccessModal = ({ onClose }: { onClose: () => void }) => (
  <div className="fixed inset-0 bg-black/50 z-[80] flex items-center justify-center p-4 animate-in fade-in duration-200">
    <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl text-center relative animate-in zoom-in-95">
      <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
        <Check size={32} strokeWidth={3} />
      </div>
      <h2 className="text-xl font-bold text-slate-800 mb-2">Registration Successful!</h2>
      <p className="text-slate-500 mb-6 text-sm">You have successfully registered for this event. We have added it to your schedule.</p>
      <button
        onClick={onClose}
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition-all"
      >
        Done
      </button>
    </div>
  </div>
);

const CheckCircleIcon = ({ className, size }: { className?: string, size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showSOS, setShowSOS] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showRegModal, setShowRegModal] = useState(false);

  // Dynamic Data State with Persistence
  const [videos, setVideos] = useState<VideoType[]>(() => {
    const saved = localStorage.getItem('wc_videos');
    return saved ? JSON.parse(saved) : INITIAL_VIDEOS;
  });
  const [meals, setMeals] = useState<MealType[]>(() => {
    const saved = localStorage.getItem('wc_meals');
    return saved ? JSON.parse(saved) : INITIAL_MEALS;
  });
  const [events, setEvents] = useState<Event[]>(() => {
    const saved = localStorage.getItem('wc_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });
  const [posts, setPosts] = useState<CommunityPost[]>(() => {
    const saved = localStorage.getItem('wc_posts');
    return saved ? JSON.parse(saved) : COMMUNITY_POSTS;
  });
  const [resources, setResources] = useState<Resource[]>(() => {
    const saved = localStorage.getItem('wc_resources');
    return saved ? JSON.parse(saved) : INITIAL_RESOURCES;
  });
  const [registrations, setRegistrations] = useState<Registration[]>(() => {
    const saved = localStorage.getItem('wc_registrations');
    return saved ? JSON.parse(saved) : [];
  });
  const [userLogs, setUserLogs] = useState<any[]>(() => {
    const saved = localStorage.getItem('wc_user_logs');
    return saved ? JSON.parse(saved) : [];
  });

  // Interactive State
  const [playingVideo, setPlayingVideo] = useState<VideoType | null>(null);

  const [registeredEvents, setRegisteredEvents] = useState<Set<number>>(() => {
    const saved = localStorage.getItem('wc_registered');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  const [reminderEvents, setReminderEvents] = useState<Set<number>>(() => {
    const saved = localStorage.getItem('wc_reminders');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  // Checklist State
  const [checklist, setChecklist] = useState(() => {
    const saved = localStorage.getItem('wc_checklist');
    return saved ? JSON.parse(saved) : { water: false, meditation: false, exercise: false, meal: false };
  });

  const [newPostText, setNewPostText] = useState('');
  const [isGeneratingMeals, setIsGeneratingMeals] = useState(false);
  const [dietPreference, setDietPreference] = useState<'Veg' | 'Non-Veg' | 'Mix'>('Mix');

  // Wellness Data State
  const [waterGlasses, setWaterGlasses] = useState(3);
  const [mood, setMood] = useState('neutral');
  const [sleepHours, setSleepHours] = useState(6.5);
  const [dailyCalories, setDailyCalories] = useState(() => {
    const saved = localStorage.getItem('wc_calories');
    return saved ? parseInt(saved) : 980;
  });

  // Map State
  const [mapSearchQuery, setMapSearchQuery] = useState('hospitals doctors clinics near me');
  const [tempMapQuery, setTempMapQuery] = useState('');

  // Nutrition Manual Add
  const [showManualMeal, setShowManualMeal] = useState(false);
  const [manualMealForm, setManualMealForm] = useState({ title: '', cal: '', type: 'Veg', tags: '' });

  // Admin Forms State
  const [showAddVideo, setShowAddVideo] = useState(false);
  const [newVideoForm, setNewVideoForm] = useState({ title: '', duration: '', videoId: '' });
  const [showAddMeal, setShowAddMeal] = useState(false);
  const [newMealForm, setNewMealForm] = useState({ title: '', type: 'Veg', cal: '' });
  const [showAddResource, setShowAddResource] = useState(false);
  const [newResourceForm, setNewResourceForm] = useState({ title: '', type: 'Guide', content: '' });

  // Add Program Form State
  const [programForm, setProgramForm] = useState({
    title: '',
    category: '',
    startDate: '',
    endDate: '',
    time: '',
    location: '',
    description: ''
  });

  // Derived State
  const wellnessScore = Math.round(((waterGlasses / 8) * 30) + ((sleepHours / 8) * 40) + (mood === 'happy' ? 30 : 15) + (Object.values(checklist).filter(Boolean).length * 5));
  const stressLevel = sleepHours < 6 ? 'High' : sleepHours < 7.5 ? 'Moderate' : 'Low';

  // Persistence Effects
  useEffect(() => { localStorage.setItem('wc_videos', JSON.stringify(videos)); }, [videos]);
  useEffect(() => { localStorage.setItem('wc_meals', JSON.stringify(meals)); }, [meals]);
  useEffect(() => { localStorage.setItem('wc_events', JSON.stringify(events)); }, [events]);
  useEffect(() => { localStorage.setItem('wc_posts', JSON.stringify(posts)); }, [posts]);
  useEffect(() => { localStorage.setItem('wc_resources', JSON.stringify(resources)); }, [resources]);
  useEffect(() => { localStorage.setItem('wc_registered', JSON.stringify([...registeredEvents])); }, [registeredEvents]);
  useEffect(() => { localStorage.setItem('wc_reminders', JSON.stringify([...reminderEvents])); }, [reminderEvents]);
  useEffect(() => { localStorage.setItem('wc_checklist', JSON.stringify(checklist)); }, [checklist]);
  useEffect(() => { localStorage.setItem('wc_registrations', JSON.stringify(registrations)); }, [registrations]);
  useEffect(() => { localStorage.setItem('wc_user_logs', JSON.stringify(userLogs)); }, [userLogs]);
  useEffect(() => { localStorage.setItem('wc_calories', dailyCalories.toString()); }, [dailyCalories]);

  // Login Handler
  const handleLogin = (role: UserRole, data: UserData) => {
    setUserRole(role);
    setUserData(data);
    setIsLoggedIn(true);
    setActiveTab(role === 'admin' ? 'admin_overview' : 'dashboard');

    // Log User Activity
    const now = new Date();
    const newLog = {
      id: Date.now(),
      name: data.name || 'Admin',
      email: data.email,
      role: role,
      time: now.toLocaleTimeString(),
      date: now.toLocaleDateString(),
      day: now.toLocaleDateString('en-US', { weekday: 'long' })
    };
    setUserLogs(prev => [newLog, ...prev]);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setUserData(null);
    setSidebarOpen(false);
  };

  // --- ACTIONS ---

  const showToastNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleRegister = (id: number) => {
    setRegisteredEvents(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);

        // Add detailed registration record
        const newReg: Registration = {
          id: Date.now(),
          eventId: id,
          userEmail: userData?.email || 'Unknown',
          userName: userData?.name || 'Member',
          timestamp: new Date().toLocaleString()
        };
        setRegistrations(prevReg => [...prevReg, newReg]);

        // Show Modal instead of Toast
        setShowRegModal(true);
      }
      return newSet;
    });
  };

  const handleRemind = (id: number) => {
    setReminderEvents(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
        alert("Reminder set! We will notify you 1 hour before the event.");
      }
      return newSet;
    });
  };

  const handlePostSubmit = () => {
    if (!newPostText.trim()) return;
    const newPost: CommunityPost = {
      id: Date.now(),
      tag: "General",
      text: newPostText,
      likes: 0,
      comments: 0
    };
    setPosts([newPost, ...posts]);
    setNewPostText('');
  };

  const handleGenerateMeals = () => {
    setIsGeneratingMeals(true);

    // Simulate API call and generation logic based on preference
    setTimeout(() => {
      let generatedMeals: MealType[] = [];

      if (dietPreference === 'Veg') {
        generatedMeals = [
          { id: Date.now() + 1, type: "Veg", title: "Mediterranean Chickpea Salad", cal: 380, tags: ["AI Suggested", "Fiber"] },
          { id: Date.now() + 2, type: "Veg", title: "Spinach & Paneer Wrap", cal: 420, tags: ["AI Suggested", "Protein"] },
        ];
      } else if (dietPreference === 'Non-Veg') {
        generatedMeals = [
          { id: Date.now() + 1, type: "Non-Veg", title: "Lemon Herb Salmon", cal: 550, tags: ["AI Suggested", "Omega-3"] },
          { id: Date.now() + 2, type: "Non-Veg", title: "Grilled Chicken Salad", cal: 400, tags: ["AI Suggested", "Lean"] },
        ];
      } else {
        generatedMeals = [
          { id: Date.now() + 1, type: "Veg", title: "Buddha Bowl with Hummus", cal: 420, tags: ["AI Suggested", "Fiber"] },
          { id: Date.now() + 2, type: "Non-Veg", title: "Teriyaki Chicken Rice", cal: 550, tags: ["AI Suggested", "Balanced"] },
        ];
      }

      // Keep manually added meals (tagged "User Log") and append new ones
      const userMeals = meals.filter(m => m.tags.includes("User Log"));
      setMeals([...userMeals, ...generatedMeals]);
      setIsGeneratingMeals(false);
    }, 1500);
  };

  const handleManualMealAdd = () => {
    if (!manualMealForm.title || !manualMealForm.cal) return;

    const tagsArray = manualMealForm.tags
      ? manualMealForm.tags.split(',').map(t => t.trim()).filter(Boolean)
      : [];
    tagsArray.push("User Log");

    const newMeal: MealType = {
      id: Date.now(),
      title: manualMealForm.title,
      cal: manualMealForm.cal,
      type: manualMealForm.type,
      tags: tagsArray
    };

    // Update total calories
    const addedCal = parseInt(manualMealForm.cal) || 0;
    setDailyCalories(prev => prev + addedCal);

    setMeals([newMeal, ...meals]);
    setManualMealForm({ title: '', cal: '', type: 'Veg', tags: '' });
    setShowManualMeal(false);
  };

  const downloadResource = (title: string, content: string) => {
    const element = document.createElement("a");
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const toggleChecklist = (key: keyof typeof checklist) => {
    setChecklist((prev: any) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleMapSearch = (overrideQuery?: string) => {
    const queryToUse = overrideQuery || tempMapQuery;
    if (!queryToUse) return;

    const lowerQ = queryToUse.toLowerCase();
    const medicalKeywords = ['doctor', 'hospital', 'clinic', 'health', 'physician', 'therapist', 'nutrition', 'dietitian', 'dental', 'dentist', 'optometrist', 'psych', 'counselor', 'wellness', 'pharmacy', 'cardio', 'derma', 'surgery', 'care', 'medical'];

    const hasKeyword = medicalKeywords.some(k => lowerQ.includes(k));

    if (!hasKeyword) {
      // Assume it's a location, search for healthcare in that location
      setMapSearchQuery(`${queryToUse} hospitals clinics doctors`);
    } else {
      // It has a medical term, let it fly (Google Maps is smart)
      setMapSearchQuery(queryToUse);
    }

    // If called via button (overrideQuery), also update the input box visual
    if (overrideQuery) {
      setTempMapQuery(overrideQuery);
    }
  };

  // --- ADMIN ACTIONS ---
  const deleteVideo = (id: number) => setVideos(videos.filter(v => v.id !== id));
  const deleteMeal = (id: number) => setMeals(meals.filter(m => m.id !== id));
  const deleteResource = (id: number) => setResources(resources.filter(r => r.id !== id));
  const deleteEvent = (id: number) => setEvents(events.filter(e => e.id !== id));

  const handleAddProgram = (e: React.FormEvent) => {
    e.preventDefault();
    if (!programForm.title || !programForm.startDate) return;

    setEvents([
      {
        id: Date.now(),
        title: programForm.title,
        category: programForm.category || 'General',
        startDate: programForm.startDate,
        endDate: programForm.endDate,
        time: programForm.time,
        location: programForm.location,
        description: programForm.description
      },
      ...events
    ]);

    // Clear Form
    setProgramForm({
      title: '',
      category: '',
      startDate: '',
      endDate: '',
      time: '',
      location: '',
      description: ''
    });
    alert('Program Added Successfully!');
  };

  const extractVideoId = (url: string) => {
    // Simple logic to extract ID from youtube link
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : url;
  };

  const handleAddVideo = () => {
    if (!newVideoForm.title || !newVideoForm.duration) return;
    setVideos([...videos, {
      id: Date.now(),
      title: newVideoForm.title,
      duration: newVideoForm.duration,
      thumb: "bg-blue-100",
      videoId: extractVideoId(newVideoForm.videoId) || "dQw4w9WgXcQ"
    }]);
    setNewVideoForm({ title: '', duration: '', videoId: '' });
    setShowAddVideo(false);
  };

  const handleAddMeal = () => {
    if (!newMealForm.title || !newMealForm.cal) return;
    setMeals([...meals, {
      id: Date.now(),
      type: newMealForm.type,
      title: newMealForm.title,
      cal: newMealForm.cal,
      tags: ["New"]
    }]);
    setNewMealForm({ title: '', type: 'Veg', cal: '' });
    setShowAddMeal(false);
  };

  const handleAddResource = () => {
    if (!newResourceForm.title || !newResourceForm.content) return;
    setResources([...resources, {
      id: Date.now(),
      title: newResourceForm.title,
      type: newResourceForm.type as 'Guide' | 'Plan',
      content: newResourceForm.content
    }]);
    setNewResourceForm({ title: '', type: 'Guide', content: '' });
    setShowAddResource(false);
  };

  const SidebarItem = ({ id, icon: Icon, label }: { id: string, icon: any, label: string }) => (
    <button
      onClick={() => { setActiveTab(id); setSidebarOpen(false); }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${activeTab === id ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100 translate-x-1' : 'text-slate-500 hover:bg-slate-50 hover:text-emerald-600'}`}
    >
      <div className={`p-2 rounded-lg ${activeTab === id ? 'bg-white/10' : 'bg-slate-100 group-hover:bg-emerald-50'}`}>
        <Icon size={18} />
      </div>
      <span className="font-bold text-sm">{label}</span>
    </button>
  );

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex overflow-hidden">

      {/* TOAST NOTIFICATION */}
      {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}

      {/* REGISTRATION SUCCESS MODAL */}
      {showRegModal && <RegistrationSuccessModal onClose={() => setShowRegModal(false)} />}

      {/* VIDEO PLAYER MODAL */}
      {playingVideo && (
        <div className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-4xl bg-black rounded-2xl overflow-hidden relative shadow-2xl">
            <button
              onClick={() => setPlayingVideo(null)}
              className="absolute top-4 right-4 text-white/70 hover:text-white bg-black/50 p-2 rounded-full z-10"
            >
              <X size={24} />
            </button>
            <div className="aspect-video w-full">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${playingVideo.videoId}?autoplay=1`}
                title="Video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-6 bg-slate-900 text-white">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <PlayCircle className="text-emerald-400" /> {playingVideo.title}
              </h3>
              <p className="text-slate-400 mt-1">{playingVideo.duration} • Guided Session</p>
            </div>
          </div>
        </div>
      )}

      {/* GLOBAL SOS BUTTON */}
      {userRole === 'student' && (
        <button
          onClick={() => setShowSOS(true)}
          className="fixed top-4 right-4 z-50 bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-2 animate-pulse"
        >
          <ShieldAlert size={20} />
          <span className="hidden sm:inline">SOS</span>
        </button>
      )}

      {/* SOS OVERLAY */}
      {showSOS && <SOSOverlay onClose={() => setShowSOS(false)} />}

      {/* CHATBOT */}
      {userRole === 'student' && (
        <>
          {showChatbot && <AIChatbot onClose={() => setShowChatbot(false)} />}
          {!showChatbot && (
            <button
              onClick={() => setShowChatbot(true)}
              className="fixed bottom-6 right-6 z-40 bg-emerald-600 text-white p-4 rounded-full shadow-xl hover:scale-105 transition-transform"
            >
              <Bot size={28} />
            </button>
          )}
        </>
      )}

      {/* SIDEBAR NAVIGATION */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-white border-r transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition-transform duration-300 ease-in-out`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 text-emerald-600 font-extrabold text-2xl mb-12">
            <div className="w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
              <Heart className="fill-current" size={24} />
            </div>
            <span>WellnessCenter</span>
          </div>

          <nav className="space-y-1.5 flex-1">
            {userRole === 'student' ? (
              <>
                <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Member Experience</p>
                <SidebarItem id="dashboard" icon={Activity} label="Well Dashboard" />
                <SidebarItem id="events" icon={CalendarDays} label="Campus Events" />
                <SidebarItem id="fitness" icon={Trophy} label="Active Living" />
                <SidebarItem id="nutrition" icon={Utensils} label="Smart Nutrition" />
                <SidebarItem id="community" icon={Users} label="Peer Circle" />
                <SidebarItem id="appointments" icon={MapPin} label="Find Care" />
              </>
            ) : (
              <>
                <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Administration</p>
                <SidebarItem id="admin_overview" icon={BarChart} label="Analytics Hub" />
                <SidebarItem id="admin_resources" icon={Settings} label="Content Studio" />
                <SidebarItem id="admin_alerts" icon={Bell} label="Program Manager" />
              </>
            )}
          </nav>

          <div className="border-t border-slate-100 pt-6 mt-6">
            <div className="px-4 py-4 premium-card bg-slate-50 border-none mb-6">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Identity</p>
              <p className="text-sm font-bold text-slate-800 truncate">{userData?.email}</p>
              {userData?.name && <p className="text-xs text-emerald-600 font-medium">{userData.name}</p>}
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 transition-all font-semibold group"
            >
              <LogOut size={20} className="group-hover:translate-x-0.5 transition-transform" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">

        {/* MOBILE HEADER */}
        <div className="md:hidden bg-white p-4 flex items-center justify-between border-b shadow-sm z-20">
          <button onClick={() => setSidebarOpen(true)} className="text-slate-600">
            <Menu size={24} />
          </button>
          <span className="font-bold text-emerald-600">WellnessCenter</span>
          <div className="w-8"></div>
        </div>

        {/* SCROLLABLE CONTENT */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24">

          {/* ======================= STUDENT VIEWS ======================= */}

          {userRole === 'student' && activeTab === 'dashboard' && (
            <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in">
              <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Welcome, {userData?.name || 'Member'}</h1>
                  <p className="text-slate-500 mt-1 font-medium italic">"The secret of health for both mind and body is not to mourn for the past, but to live the present moment wisely."</p>
                </div>
                <div className="flex items-center gap-3 bg-white p-2 rounded-2xl premium-shadow border border-slate-100">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                    <Calendar size={24} />
                  </div>
                  <div className="pr-4">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{new Date().toLocaleDateString('en-US', { weekday: 'long' })}</p>
                    <p className="text-sm font-bold text-slate-800">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                  </div>
                </div>
              </header>

              {/* 1. Wellness Summary Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-6">
                <div className="bg-emerald-600 text-white p-6 rounded-[32px] shadow-xl shadow-emerald-100 flex flex-col justify-between h-40 group hover:scale-[1.02] transition-transform">
                  <p className="text-emerald-100 text-[10px] uppercase font-bold tracking-widest">Score</p>
                  <div>
                    <span className="text-5xl font-black">{wellnessScore}</span>
                    <span className="text-sm text-emerald-200 ml-1 font-bold">/100</span>
                  </div>
                </div>
                {[
                  { label: 'Programs', value: registeredEvents.size, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { label: 'Activity', value: 'Optimal', icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                  { label: 'Rest', value: `${sleepHours}h`, icon: Moon, color: 'text-purple-600', bg: 'bg-purple-50' },
                  { label: 'Hydration', value: `${Math.round((waterGlasses * 250) / 1000 * 10) / 10}L`, icon: Droplets, color: 'text-sky-600', bg: 'bg-sky-50' },
                  { label: 'Energy', value: dailyCalories, icon: Flame, color: 'text-orange-600', bg: 'bg-orange-50' }
                ].map((stat, idx) => (
                  <div key={idx} className="premium-card p-6 flex flex-col justify-between h-40 group">
                    <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <stat.icon size={20} />
                    </div>
                    <div>
                      <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest mb-1">{stat.label}</p>
                      <span className="text-2xl font-black text-slate-800">{stat.value}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* 2. Daily Wellness Checklist */}
                <div className="lg:col-span-2 premium-card p-8 bg-white">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="font-extrabold text-xl text-slate-900 flex items-center gap-2">
                        Daily Rituals
                      </h3>
                      <p className="text-slate-500 text-sm font-medium">Consistency is the bridge between goals and accomplishment.</p>
                    </div>
                    <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-bold">
                      {Object.values(checklist).filter(Boolean).length}/4 Done
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { key: 'water', label: 'Hydration Target', desc: '8 glasses of pure water', icon: Droplets, color: 'text-blue-500' },
                      { key: 'meditation', label: 'Mindful Moment', desc: '10 min of quiet reflection', icon: Moon, color: 'text-purple-500' },
                      { key: 'exercise', label: 'Body Movement', desc: '30 min active session', icon: Footprints, color: 'text-emerald-500' },
                      { key: 'meal', label: 'Nourishing Feast', desc: 'Clean, balanced nutrition', icon: Utensils, color: 'text-orange-500' }
                    ].map((item) => (
                      <div
                        key={item.key}
                        onClick={() => toggleChecklist(item.key as keyof typeof checklist)}
                        className={`flex items-center gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${checklist[item.key as keyof typeof checklist] ? 'bg-emerald-50/30 border-emerald-200' : 'bg-slate-50 border-transparent hover:border-slate-200'}`}
                      >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm transition-all ${checklist[item.key as keyof typeof checklist] ? 'bg-emerald-600 text-white rotate-12 scale-110' : 'bg-white text-slate-400'}`}>
                          {checklist[item.key as keyof typeof checklist] ? <Check size={24} strokeWidth={3} /> : <item.icon size={24} />}
                        </div>
                        <div className="flex-1">
                          <p className={`font-bold ${checklist[item.key as keyof typeof checklist] ? 'text-emerald-900' : 'text-slate-800'}`}>{item.label}</p>
                          <p className="text-[11px] text-slate-500 font-medium">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Quick Health Stats - Glassmorphism version */}
                <div className="bg-emerald-950 text-white p-8 rounded-[32px] shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-emerald-500/30 transition-all duration-700"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl -ml-16 -mb-16 group-hover:bg-purple-500/30 transition-all duration-700"></div>

                  <h3 className="font-extrabold text-emerald-200 mb-8 flex items-center gap-2 tracking-widest text-[10px] uppercase">
                    Live Metrics
                  </h3>
                  <div className="space-y-6">
                    {[
                      { label: 'Sleep Quality', value: `${sleepHours}h`, sub: 'Target 8h' },
                      { label: 'Total Volume', value: `${Math.round((waterGlasses * 250) / 1000 * 10) / 10}L`, sub: 'Target 2L' },
                      { label: 'Daily Energy', value: `${dailyCalories}`, sub: 'Intake' }
                    ].map((s, idx) => (
                      <div key={idx} className="flex justify-between items-end border-b border-white/10 pb-4">
                        <div>
                          <p className="text-xs text-emerald-300/70 font-bold mb-1">{s.label}</p>
                          <p className="text-sm text-emerald-400 font-medium italic">{s.sub}</p>
                        </div>
                        <span className="text-2xl font-black">{s.value}</span>
                      </div>
                    ))}
                    <div className="pt-4">
                      <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-2xl border border-white/10 text-sm font-bold transition-all backdrop-blur-md">
                        Review History
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* 4. Recent Activity */}
                <div className="lg:col-span-2 premium-card p-8 bg-white">
                  <div className="flex justify-between items-center mb-8">
                    <div>
                      <h3 className="font-extrabold text-xl text-slate-900">Recent Activity</h3>
                      <p className="text-slate-500 text-sm font-medium">Your journey log for the past 48 hours.</p>
                    </div>
                    <button className="text-sm text-emerald-600 font-bold hover:bg-emerald-50 px-4 py-2 rounded-xl transition-all">View Full Log</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-[10px] text-slate-400 uppercase tracking-widest bg-slate-50/50">
                        <tr>
                          <th className="px-4 py-4 font-bold border-b border-slate-100">Activity</th>
                          <th className="px-4 py-4 font-bold border-b border-slate-100">Category</th>
                          <th className="px-4 py-4 font-bold border-b border-slate-100 text-right">Moment</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {[
                          { title: 'Morning Meditation', cat: 'Mindfulness', time: '8:00 AM', color: 'text-purple-600', bg: 'bg-purple-100/50' },
                          { title: 'Logged Breakfast', cat: 'Nutrition', time: '9:30 AM', color: 'text-emerald-600', bg: 'bg-emerald-100/50' },
                          { title: 'Core Workout', cat: 'Fitness', time: 'Yesterday', color: 'text-orange-600', bg: 'bg-orange-100/50' }
                        ].map((row, idx) => (
                          <tr key={idx} className="group hover:bg-slate-50/50 transition-all">
                            <td className="px-4 py-5 font-bold text-slate-800">{row.title}</td>
                            <td className="px-4 py-5">
                              <span className={`${row.bg} ${row.color} px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider`}>
                                {row.cat}
                              </span>
                            </td>
                            <td className="px-4 py-5 text-right text-slate-400 font-bold">{row.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 5. Upcoming Wellness Program */}
                <div className="premium-card p-8 bg-white border-2 border-emerald-100/50 flex flex-col">
                  <h3 className="font-extrabold text-xl text-slate-900 mb-8">Up Next</h3>
                  {events.length > 0 ? (
                    <div className="bg-emerald-50/50 rounded-3xl p-6 border border-emerald-100 flex-1 flex flex-col justify-center text-center animate-pulse-soft">
                      <div className="w-16 h-16 bg-white text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md shadow-emerald-100">
                        <CalendarDays size={32} />
                      </div>
                      <h4 className="font-black text-slate-900 text-xl mb-2">{events[0].title}</h4>
                      <p className="text-emerald-600 text-xs font-bold uppercase tracking-widest mb-6">{events[0].category}</p>
                      <div className="space-y-3 text-sm text-slate-600 font-medium">
                        <div className="flex items-center justify-center gap-3">
                          <Calendar size={18} className="text-emerald-400" /> {events[0].startDate}
                        </div>
                        <div className="flex items-center justify-center gap-3">
                          <Clock size={18} className="text-emerald-400" /> {events[0].time || 'TBA'}
                        </div>
                      </div>
                      <button onClick={() => setActiveTab('events')} className="btn-primary mt-8 w-full">Join Session</button>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-400 bg-slate-50 rounded-[32px] border-2 border-dashed border-slate-200">
                      <Calendar size={48} className="mb-4 opacity-20" />
                      <p className="text-sm font-bold">Zen Workspace Clear</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {userRole === 'student' && activeTab === 'events' && (
            <div className="max-w-4xl mx-auto space-y-10 animate-fade-in">
              <header>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">Campus Events</h1>
                <p className="text-slate-500 mt-2 font-medium">Curated wellness experiences for the university community.</p>
              </header>

              <div className="grid grid-cols-1 gap-8">
                {events.length === 0 ? (
                  <div className="premium-card p-20 text-center bg-white border-dashed border-2">
                    <Calendar size={64} className="mx-auto mb-6 text-slate-200" />
                    <p className="text-slate-400 font-bold text-xl">The calendar is clear for now.</p>
                  </div>
                ) : (
                  events.map((event) => (
                    <div key={event.id} className="premium-card bg-white p-8 group hover:border-emerald-500 transition-all duration-500">
                      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                        <div className="flex-1 w-full">
                          <div className="flex items-center gap-3 mb-4">
                            <span className="text-[10px] font-black uppercase tracking-widest bg-emerald-600 text-white px-3 py-1.5 rounded-lg active-tab-shadow">
                              {event.category}
                            </span>
                          </div>
                          <h3 className="text-3xl font-black text-slate-900 mb-6 group-hover:text-emerald-600 transition-colors">{event.title}</h3>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-emerald-500 border border-slate-100">
                                <CalendarDays size={20} />
                              </div>
                              <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Date</p>
                                <p className="text-sm font-bold text-slate-700">{event.startDate}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-emerald-500 border border-slate-100">
                                <Clock size={20} />
                              </div>
                              <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Time</p>
                                <p className="text-sm font-bold text-slate-700">{event.time || 'All Day'}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-emerald-500 border border-slate-100">
                                <MapPin size={20} />
                              </div>
                              <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Location</p>
                                <p className="text-sm font-bold text-slate-700 truncate">{event.location || 'Campus Center'}</p>
                              </div>
                            </div>
                          </div>

                          {event.description && (
                            <p className="text-slate-600 bg-slate-50 p-6 rounded-2xl text-sm font-medium border border-slate-100 leading-relaxed mb-6">
                              {event.description}
                            </p>
                          )}

                          <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden mb-8">
                            <div className="h-full bg-emerald-600 rounded-full w-[65%] shadow-[0_0_10px_rgba(79,70,229,0.5)]"></div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-3 w-full md:w-64">
                          <button
                            onClick={() => handleRegister(event.id)}
                            disabled={registeredEvents.has(event.id)}
                            className={`btn-primary w-full py-4 ${registeredEvents.has(event.id) ? 'bg-emerald-50 text-emerald-600 border-2 border-emerald-100 cursor-default shadow-none hover:bg-emerald-50' : ''}`}
                          >
                            {registeredEvents.has(event.id) ? (
                              <><Check size={20} strokeWidth={3} /> Registered</>
                            ) : (
                              <><Ticket size={20} /> Secure Spot</>
                            )}
                          </button>
                          <button
                            onClick={() => handleRemind(event.id)}
                            className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-sm border-2 transition-all ${reminderEvents.has(event.id) ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                          >
                            <Bell size={18} className={reminderEvents.has(event.id) ? "fill-current" : ""} />
                            {reminderEvents.has(event.id) ? 'Notify Active' : 'Set Arrival Alert'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {userRole === 'student' && activeTab === 'fitness' && (
            <div className="max-w-4xl mx-auto space-y-10 animate-fade-in">
              <header>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">Active Living</h2>
                <p className="text-slate-500 mt-2 font-medium">Curated session to keep your body moving and mind clear.</p>
              </header>

              {/* Programs */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {videos.length === 0 ? (
                  <div className="col-span-full p-20 text-center bg-white premium-card border-dashed">
                    <Play size={48} className="mx-auto mb-4 text-slate-200" />
                    <p className="text-slate-400 font-bold">New workouts are on the way.</p>
                  </div>
                ) : (
                  videos.map(video => (
                    <div
                      key={video.id}
                      onClick={() => setPlayingVideo(video)}
                      className="premium-card bg-white overflow-hidden group hover:border-emerald-500 transition-all cursor-pointer"
                    >
                      <div className="h-48 bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden">
                        {/* Dynamic Background Pattern instead of images */}
                        <div className="absolute inset-0 opacity-10">
                          <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.2) 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
                        </div>
                        <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 z-10">
                          <Play className="text-white fill-current ml-1" size={24} />
                        </div>
                        <div className="mt-4 z-10">
                          <span className="bg-white/10 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest border border-white/20">
                            {video.duration}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h4 className="font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors text-lg mb-2">{video.title}</h4>
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Beginner Friendly • No Equipment</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Resources Section */}
              <div className="premium-card p-10 bg-emerald-950 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                <h3 className="font-black text-2xl mb-8 flex items-center gap-3">
                  Knowledge Base
                </h3>
                {resources.length === 0 ? (
                  <p className="text-emerald-300 font-medium">Coming soon to your library.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {resources.map(resource => (
                      <button
                        key={resource.id}
                        onClick={() => downloadResource(resource.title, resource.content)}
                        className="flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group w-full text-left"
                      >
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform ${resource.type === 'Guide' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'}`}>
                          {resource.type === 'Guide' ? <Utensils size={28} /> : <Activity size={28} />}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-lg text-white group-hover:text-emerald-300 transition-colors">{resource.title}</h4>
                          <p className="text-[10px] text-emerald-300/60 font-black uppercase tracking-widest mt-1">Digital Resource • {resource.type}</p>
                        </div>
                        <Download size={20} className="text-white/20 group-hover:text-white transition-colors" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {userRole === 'student' && activeTab === 'nutrition' && (
            <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
              <header>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">Smart Nutrition</h2>
                <p className="text-slate-500 mt-2 font-medium">Balance your biochemistry with mindful fueling.</p>
              </header>

              <div className="premium-card p-8 bg-white flex flex-col md:flex-row items-center justify-between gap-10">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 mb-2 flex items-center gap-3">
                    <Droplets className="text-blue-500" /> Hydration
                  </h3>
                  <p className="text-slate-500 font-medium">Optimal target: <span className="text-blue-600 font-bold">2.5 Liters</span> (8 glasses)</p>
                </div>
                <div className="flex flex-col items-center gap-6">
                  <div className="flex gap-2">
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-4 h-14 rounded-full transition-all duration-500 ${i < waterGlasses ? 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] scale-y-110' : 'bg-slate-100 border border-slate-200'}`}
                      ></div>
                    ))}
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setWaterGlasses(Math.max(0, waterGlasses - 1))}
                      className="w-12 h-12 rounded-2xl bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center justify-center font-black text-xl transition-all"
                    >-</button>
                    <div className="px-6 py-2 bg-blue-50 text-blue-600 rounded-xl font-black text-lg">
                      {waterGlasses} <span className="text-[10px] uppercase font-bold tracking-widest ml-1">Glasses</span>
                    </div>
                    <button
                      onClick={() => setWaterGlasses(Math.min(8, waterGlasses + 1))}
                      className="w-12 h-12 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-100 flex items-center justify-center font-black text-xl transition-all"
                    >+</button>
                  </div>
                </div>
              </div>

              <div className="premium-card p-10 bg-white">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 mb-2">Meal Architect</h3>
                    <p className="text-slate-500 font-medium italic">Precision planning for peak performance.</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <button
                      onClick={() => setShowManualMeal(!showManualMeal)}
                      className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-slate-100 hover:border-emerald-500 rounded-2xl text-sm font-bold transition-all"
                    >
                      {showManualMeal ? 'Cancel Entry' : '+ Rapid Log'}
                    </button>

                    {!showManualMeal && (
                      <div className="bg-slate-100/50 p-1.5 rounded-2xl flex text-[10px] font-black uppercase tracking-widest">
                        {(['Veg', 'Non-Veg', 'Mix'] as const).map(pref => (
                          <button
                            key={pref}
                            onClick={() => setDietPreference(pref)}
                            className={`px-4 py-2 rounded-xl transition-all duration-300 ${dietPreference === pref ? 'bg-white shadow-md text-emerald-600 scale-[1.05]' : 'text-slate-400 hover:text-slate-600'}`}
                          >
                            {pref}
                          </button>
                        ))}
                      </div>
                    )}

                    {!showManualMeal && (
                      <button
                        onClick={handleGenerateMeals}
                        disabled={isGeneratingMeals}
                        className="btn-primary"
                      >
                        {isGeneratingMeals ? <Loader className="animate-spin" size={18} /> : <Bot size={18} />}
                        {isGeneratingMeals ? 'Analyzing...' : 'AI Suggestions'}
                      </button>
                    )}
                  </div>
                </div>

                {showManualMeal && (
                  <div className="mb-10 p-8 bg-slate-50/50 rounded-3xl border-2 border-slate-100 animate-in fade-in slide-in-from-top-4">
                    <h4 className="font-black text-slate-900 text-lg mb-6 flex items-center gap-2">
                      <PlusCircle size={20} className="text-emerald-600" /> Manual Record
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div className="space-y-4">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Dish Identity</label>
                        <input
                          placeholder="e.g. Quinoa Buddha Bowl"
                          className="input-style"
                          value={manualMealForm.title}
                          onChange={(e) => setManualMealForm({ ...manualMealForm, title: e.target.value })}
                        />
                      </div>
                      <div className="space-y-4">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Vital Metrics</label>
                        <div className="flex gap-4">
                          <input
                            placeholder="Calories"
                            className="input-style flex-1"
                            type="number"
                            value={manualMealForm.cal}
                            onChange={(e) => setManualMealForm({ ...manualMealForm, cal: e.target.value })}
                          />
                          <select
                            className="input-style flex-1 bg-white"
                            value={manualMealForm.type}
                            onChange={(e) => setManualMealForm({ ...manualMealForm, type: e.target.value })}
                          >
                            <option value="Veg">Pure Veg</option>
                            <option value="Non-Veg">Non-Veg</option>
                            <option value="Boost">Superfood</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4 mb-8">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nutrient Tags</label>
                      <input
                        placeholder="e.g. High Protein, Low Carb (Comma separated)"
                        className="input-style"
                        value={manualMealForm.tags}
                        onChange={(e) => setManualMealForm({ ...manualMealForm, tags: e.target.value })}
                      />
                    </div>
                    <button
                      onClick={handleManualMealAdd}
                      className="btn-primary w-full py-4 text-base"
                    >
                      Index to Daily Log
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {meals.length === 0 ? (
                    <div className="col-span-full text-center py-20 bg-slate-50/50 rounded-3xl border-2 border-dashed border-slate-100 flex flex-col items-center">
                      <Utensils size={48} className="text-slate-200 mb-4" />
                      <p className="text-slate-400 font-bold">Your food library is currently empty.</p>
                    </div>
                  ) : (
                    meals.map((meal) => (
                      <div key={meal.id} className="premium-card p-6 bg-white hover:border-emerald-200 group transition-all h-full flex flex-col">
                        <div className="flex justify-between items-start mb-6">
                          <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg ${meal.type === 'Veg' ? 'bg-emerald-50 text-emerald-600' : meal.type === 'Non-Veg' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                            {meal.type}
                          </span>
                          <span className="text-xs text-slate-400 font-bold tracking-tight">{meal.cal} KCAL</span>
                        </div>
                        <h4 className="font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors mb-4 flex-1">{meal.title}</h4>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {meal.tags.map(tag => (
                            <span key={tag} className={`text-[10px] font-bold px-2 py-1 rounded-md ${tag === 'User Log' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'}`}>{tag}</span>
                          ))}
                        </div>
                        <button onClick={() => deleteMeal(meal.id)} className="w-fit text-[10px] font-black uppercase tracking-widest text-red-400 hover:text-red-600 flex items-center gap-1.5 transition-colors">
                          <Trash2 size={12} /> Purge Entry
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {userRole === 'student' && activeTab === 'community' && (
            <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
              <header>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight text-center">Peer Circle</h2>
                <p className="text-slate-500 mt-2 font-medium text-center">Share, support, and grow together in total anonymity.</p>
              </header>

              <div className="premium-card p-10 bg-white">
                {/* New Post Input */}
                <div className="mb-10">
                  <div className="relative group">
                    <textarea
                      value={newPostText}
                      onChange={(e) => setNewPostText(e.target.value)}
                      placeholder="What's on your mind? Everything here stays private..."
                      className="w-full p-8 pr-16 bg-slate-50 border-2 border-slate-100 rounded-[32px] focus:outline-none focus:border-emerald-500 focus:bg-white transition-all resize-none h-40 font-medium text-slate-700"
                    />
                    <button
                      onClick={handlePostSubmit}
                      disabled={!newPostText.trim()}
                      className="absolute bottom-6 right-6 p-4 bg-emerald-600 text-white rounded-2xl hover:bg-emerald-700 disabled:opacity-30 disabled:cursor-not-allowed shadow-lg shadow-emerald-100 transition-all flex items-center justify-center"
                    >
                      <Send size={24} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 justify-center mb-10">
                  {['Mental Health', 'Academics', 'Fitness', 'Diet', 'Sleep'].map(topic => (
                    <button key={topic} className="px-5 py-2.5 rounded-xl border border-slate-100 bg-slate-50 text-[10px] font-black uppercase tracking-widest hover:border-emerald-200 hover:text-emerald-600 transition-all">
                      {topic}
                    </button>
                  ))}
                </div>

                <div className="space-y-8">
                  {posts.map(post => (
                    <div key={post.id} className="bg-slate-50/50 p-8 rounded-[32px] border border-slate-100 hover:border-emerald-100 transition-all text-left group">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                          <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">{post.tag}</span>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Just now</span>
                      </div>
                      <p className="text-slate-700 font-medium leading-relaxed mb-6 text-lg">{post.text}</p>
                      <div className="flex items-center gap-6 text-slate-400 text-xs font-bold">
                        <button className="flex items-center gap-2 hover:text-emerald-600 transition-colors bg-white px-4 py-2 rounded-xl shadow-sm"><Heart size={16} className="group-hover:fill-emerald-600 group-hover:text-emerald-600 transition-all" /> {post.likes}</button>
                        <button className="flex items-center gap-2 hover:text-emerald-600 transition-colors bg-white px-4 py-2 rounded-xl shadow-sm"><MessageCircle size={16} /> {post.comments}</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {userRole === 'student' && activeTab === 'appointments' && (
            <div className="max-w-4xl mx-auto space-y-10 animate-fade-in">
              <header>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">Care Locator</h2>
                <p className="text-slate-500 mt-2 font-medium">Instantly find the nearest healthcare specialists and facilities.</p>
              </header>

              {/* Nearby Doctors Map */}
              <div className="premium-card p-10 bg-white">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10 gap-8">
                  <div className="flex-1">
                    <h3 className="text-2xl font-black text-slate-900 mb-2 flex items-center gap-3">
                      <MapPin size={28} className="text-emerald-600" /> Proximity Shield
                    </h3>
                    <p className="text-slate-500 font-medium italic">Mapping vetted medical professionals near campus.</p>
                  </div>
                  <div className="flex gap-3 w-full lg:w-auto">
                    <div className="relative flex-1 lg:w-80 group">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
                      <input
                        type="text"
                        placeholder="Specialist or Clinic Name"
                        className="input-style pl-12"
                        value={tempMapQuery}
                        onChange={(e) => setTempMapQuery(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleMapSearch()}
                      />
                    </div>
                    <button
                      onClick={() => handleMapSearch()}
                      className="btn-primary px-6"
                    >
                      <Search size={20} />
                    </button>
                  </div>
                </div>

                {/* Quick Categories */}
                <div className="flex gap-2 mb-10 overflow-x-auto pb-4 scrollbar-hide">
                  {['General Clinic', 'Dentistry', 'Therapy', 'Ophthalmology', 'Physiotherapy', 'All-Night Pharmacy'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => handleMapSearch(cat)}
                      className="whitespace-nowrap px-6 py-2.5 bg-slate-50 hover:bg-emerald-600 text-slate-500 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest border border-slate-100 transition-all active-tab-shadow"
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="w-full h-[550px] rounded-[40px] overflow-hidden border-4 border-slate-50 relative shadow-inner">
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md text-[10px] px-4 py-2 rounded-xl shadow-lg z-10 font-black text-emerald-600 uppercase tracking-widest border border-white">
                    Currently Viewing: <span className="text-slate-900">{mapSearchQuery}</span>
                  </div>
                  <iframe
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    marginHeight={0}
                    marginWidth={0}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(mapSearchQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                    title="Nearby Healthcare"
                    className="grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
                  ></iframe>
                </div>
              </div>
            </div>
          )}

          {/* ======================= ADMIN VIEWS ======================= */}

          {userRole === 'admin' && activeTab === 'admin_overview' && (
            <div className="max-w-5xl mx-auto space-y-10 animate-fade-in">
              <header>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">Analytics Hub</h1>
                <p className="text-slate-500 mt-2 font-medium">Real-time system telemetry and member engagement metrics.</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                  { label: 'Total Members', value: '1,245', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                  { label: 'SOS Triggers', value: '3', icon: AlertOctagon, color: 'text-red-600', bg: 'bg-red-50' },
                  { label: 'Daily Session', value: '45m', icon: Clock, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                  { label: 'Open Requests', value: '12', icon: MessageSquare, color: 'text-orange-600', bg: 'bg-orange-50' }
                ].map((stat, idx) => (
                  <div key={idx} className="premium-card p-6 bg-white flex flex-col justify-between h-40">
                    <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center`}>
                      <stat.icon size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                      <p className="text-3xl font-black text-slate-900">{stat.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Member Activity */}
              <div className="premium-card bg-white overflow-hidden">
                <div className="p-8 border-b border-slate-50">
                  <h3 className="text-xl font-extrabold text-slate-900">Live Traffic Control</h3>
                  <p className="text-sm text-slate-500 font-medium">Monitoring the last 50 member authentication events.</p>
                </div>
                <div className="overflow-x-auto">
                  {userLogs.length === 0 ? (
                    <div className="p-20 text-center text-slate-300 font-bold italic">No active data streams.</div>
                  ) : (
                    <table className="w-full text-sm text-left">
                      <thead className="text-[10px] text-slate-400 uppercase tracking-widest bg-slate-50/50">
                        <tr>
                          <th className="px-8 py-5 font-black border-b border-slate-100">Member</th>
                          <th className="px-8 py-5 font-black border-b border-slate-100">Network ID</th>
                          <th className="px-8 py-5 font-black border-b border-slate-100">Privilege</th>
                          <th className="px-8 py-5 font-black border-b border-slate-100">Temporal Stamp</th>
                          <th className="px-8 py-5 font-black border-b border-slate-100 text-right">Moment</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {userLogs.map((log) => (
                          <tr key={log.id} className="hover:bg-emerald-50/30 transition-colors">
                            <td className="px-8 py-5 font-bold text-slate-800">{log.name}</td>
                            <td className="px-8 py-5 text-slate-500 font-medium">{log.email}</td>
                            <td className="px-8 py-5">
                              <span className={`px-3 py-1 rounded-lg text-[9px] uppercase font-black tracking-widest ${log.role === 'admin' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                                {log.role}
                              </span>
                            </td>
                            <td className="px-8 py-5 text-slate-500 font-bold">{log.day}, {log.date}</td>
                            <td className="px-8 py-5 text-right text-emerald-600 font-black font-mono">{log.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              {/* Heatmap Mockup - Stylized Version */}
              <div className="premium-card p-10 bg-emerald-950 text-white">
                <h3 className="text-xl font-extrabold mb-10 flex items-center justify-between">
                  System Load Factor
                  <span className="text-xs text-emerald-400 uppercase tracking-widest">Live: Peak Activity</span>
                </h3>
                <div className="h-44 flex items-end justify-between gap-1.5 px-2">
                  {[20, 30, 45, 60, 80, 50, 30, 20, 40, 60, 90, 70, 50, 40, 30, 20, 10, 20, 30, 40, 50, 40, 30, 20].map((h, i) => (
                    <div key={i} className="flex-1 bg-white/5 rounded-t-xl relative group">
                      <div
                        style={{ height: `${h}%` }}
                        className="absolute bottom-0 w-full bg-emerald-500 rounded-t-xl group-hover:bg-emerald-400 transition-all duration-500 shadow-[0_0_20px_rgba(99,102,241,0.2)]"
                      ></div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-[10px] text-emerald-300 font-black uppercase tracking-widest mt-8 px-4 opacity-50">
                  <span>00:00</span>
                  <span>06:00</span>
                  <span>12:00</span>
                  <span>18:00</span>
                  <span>24:00</span>
                </div>
              </div>
            </div>
          )}

          {userRole === 'admin' && activeTab === 'admin_resources' && (
            <div className="max-w-6xl mx-auto space-y-10 animate-fade-in">
              <header>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">Content Studio</h1>
                <p className="text-slate-500 mt-2 font-medium">Orchestrate and publish resources across the entire platform.</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Manage Videos */}
                <div className="premium-card bg-white flex flex-col h-[650px]">
                  <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                    <h3 className="font-extrabold text-slate-900 flex items-center gap-3">
                      <Play size={20} className="text-emerald-600" /> Video Assets
                    </h3>
                    <button
                      onClick={() => setShowAddVideo(!showAddVideo)}
                      className="text-[10px] bg-slate-100 text-slate-900 px-4 py-2 rounded-xl font-black uppercase tracking-widest hover:bg-slate-200 transition-all"
                    >
                      {showAddVideo ? 'Cancel' : '+ Deploy'}
                    </button>
                  </div>

                  {showAddVideo && (
                    <div className="p-8 bg-slate-50/50 border-b border-slate-100 animate-in slide-in-from-top-4">
                      <div className="space-y-4">
                        <input
                          className="input-style bg-white"
                          placeholder="Asset Title"
                          value={newVideoForm.title}
                          onChange={(e) => setNewVideoForm({ ...newVideoForm, title: e.target.value })}
                        />
                        <div className="flex gap-4">
                          <input
                            className="input-style flex-1 bg-white"
                            placeholder="Duration (MM:SS)"
                            value={newVideoForm.duration}
                            onChange={(e) => setNewVideoForm({ ...newVideoForm, duration: e.target.value })}
                          />
                          <input
                            className="input-style flex-1 bg-white"
                            placeholder="Video Sync ID"
                            value={newVideoForm.videoId}
                            onChange={(e) => setNewVideoForm({ ...newVideoForm, videoId: e.target.value })}
                          />
                        </div>
                        <button
                          onClick={handleAddVideo}
                          className="btn-primary w-full py-4"
                        >
                          Sync Resource
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="p-4 space-y-3 flex-1 overflow-y-auto bg-slate-50/20">
                    {videos.map(v => (
                      <div key={v.id} className="flex justify-between items-center p-4 bg-white rounded-2xl border border-slate-100 hover:border-emerald-200 transition-all shadow-sm">
                        <div className="flex items-center gap-4 overflow-hidden">
                          <div className="w-10 h-10 flex-shrink-0 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                            <Youtube size={20} />
                          </div>
                          <div className="truncate">
                            <p className="text-sm font-bold text-slate-800 truncate">{v.title}</p>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{v.duration}</p>
                          </div>
                        </div>
                        <button onClick={() => deleteVideo(v.id)} className="text-red-400 hover:text-red-600 p-2 rounded-xl hover:bg-red-50 flex-shrink-0 transition-all">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Manage Meals */}
                <div className="premium-card bg-white flex flex-col h-[650px]">
                  <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                    <h3 className="font-extrabold text-slate-900 flex items-center gap-3">
                      <Utensils size={20} className="text-emerald-600" /> Nutrition Packs
                    </h3>
                    <button
                      onClick={() => setShowAddMeal(!showAddMeal)}
                      className="text-[10px] bg-slate-100 text-slate-900 px-4 py-2 rounded-xl font-black uppercase tracking-widest hover:bg-slate-200 transition-all"
                    >
                      {showAddMeal ? 'Cancel' : '+ Deploy'}
                    </button>
                  </div>

                  {showAddMeal && (
                    <div className="p-8 bg-slate-50/50 border-b border-slate-100 animate-in slide-in-from-top-4">
                      <div className="space-y-4">
                        <input
                          className="input-style bg-white"
                          placeholder="Recipe Name"
                          value={newMealForm.title}
                          onChange={(e) => setNewMealForm({ ...newMealForm, title: e.target.value })}
                        />
                        <div className="flex gap-4">
                          <select
                            className="input-style flex-1 bg-white"
                            value={newMealForm.type}
                            onChange={(e) => setNewMealForm({ ...newMealForm, type: e.target.value })}
                          >
                            <option value="Veg">Vegetarian</option>
                            <option value="Non-Veg">Non-Veg</option>
                            <option value="Boost">Performance</option>
                          </select>
                          <input
                            className="input-style flex-1 bg-white"
                            placeholder="Kcal Density"
                            value={newMealForm.cal}
                            onChange={(e) => setNewMealForm({ ...newMealForm, cal: e.target.value })}
                          />
                        </div>
                        <button
                          onClick={handleAddMeal}
                          className="btn-primary w-full py-4"
                        >
                          Sync Resource
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="p-4 space-y-3 flex-1 overflow-y-auto bg-slate-50/20">
                    {meals.map(m => (
                      <div key={m.id} className="flex justify-between items-center p-4 bg-white rounded-2xl border border-slate-100 hover:border-emerald-200 transition-all shadow-sm">
                        <div>
                          <p className="text-sm font-bold text-slate-800">{m.title}</p>
                          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{m.cal} KCAL • {m.type}</p>
                        </div>
                        <button onClick={() => deleteMeal(m.id)} className="text-red-400 hover:text-red-600 p-2 rounded-xl hover:bg-red-50 transition-all">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Manage Wellness Resources */}
                <div className="premium-card bg-white flex flex-col h-[650px]">
                  <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                    <h3 className="font-extrabold text-slate-900 flex items-center gap-3">
                      <FileBox size={20} className="text-emerald-600" /> Intelligence
                    </h3>
                    <button
                      onClick={() => setShowAddResource(!showAddResource)}
                      className="text-[10px] bg-slate-100 text-slate-900 px-4 py-2 rounded-xl font-black uppercase tracking-widest hover:bg-slate-200 transition-all"
                    >
                      {showAddResource ? 'Cancel' : '+ Deploy'}
                    </button>
                  </div>

                  {showAddResource && (
                    <div className="p-8 bg-slate-50/50 border-b border-slate-100 animate-in slide-in-from-top-4">
                      <div className="space-y-4">
                        <input
                          className="input-style bg-white"
                          placeholder="Resource Nomenclature"
                          value={newResourceForm.title}
                          onChange={(e) => setNewResourceForm({ ...newResourceForm, title: e.target.value })}
                        />
                        <select
                          className="input-style bg-white"
                          value={newResourceForm.type}
                          onChange={(e) => setNewResourceForm({ ...newResourceForm, type: e.target.value })}
                        >
                          <option value="Guide">Intelligence Guide</option>
                          <option value="Plan">Action Plan</option>
                        </select>
                        <textarea
                          className="input-style bg-white h-24 resize-none"
                          placeholder="Input resource core data..."
                          value={newResourceForm.content}
                          onChange={(e) => setNewResourceForm({ ...newResourceForm, content: e.target.value })}
                        />
                        <button
                          onClick={handleAddResource}
                          className="btn-primary w-full py-4"
                        >
                          Sync Resource
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="p-4 space-y-3 flex-1 overflow-y-auto bg-slate-50/20">
                    {resources.map(r => (
                      <div key={r.id} className="flex justify-between items-center p-4 bg-white rounded-2xl border border-slate-100 hover:border-emerald-200 transition-all shadow-sm">
                        <div>
                          <p className="text-sm font-bold text-slate-800">{r.title}</p>
                          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{r.type} • Source Encrypted</p>
                        </div>
                        <button onClick={() => deleteResource(r.id)} className="text-red-400 hover:text-red-600 p-2 rounded-xl hover:bg-red-50 transition-all">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {userRole === 'admin' && activeTab === 'admin_alerts' && (
            <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in">
              <header className="mb-6">
                <h1 className="text-2xl font-bold text-slate-800">Events & Programs</h1>
                <p className="text-slate-500">Manage university-wide wellness events and alerts.</p>
              </header>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* ADD NEW PROGRAM FORM */}
                <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-emerald-700 text-lg mb-6 flex items-center gap-2">
                    <PlusCircle size={24} /> Add New Program
                  </h3>

                  <form onSubmit={handleAddProgram} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4">
                      {/* Program Name */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1">Program Name</label>
                        <input
                          type="text"
                          placeholder="Enter program name"
                          className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors text-sm"
                          value={programForm.title}
                          onChange={(e) => setProgramForm({ ...programForm, title: e.target.value })}
                          required
                        />
                      </div>

                      {/* Category */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1">Category</label>
                        <select
                          className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500 bg-white text-sm"
                          value={programForm.category}
                          onChange={(e) => setProgramForm({ ...programForm, category: e.target.value })}
                          required
                        >
                          <option value="" disabled>Select category</option>
                          <option value="Wellness">Wellness</option>
                          <option value="Fitness">Fitness</option>
                          <option value="Medical">Medical</option>
                          <option value="Academic">Academic</option>
                          <option value="Social">Social</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {/* Start Date */}
                        <div>
                          <label className="block text-xs font-semibold text-gray-500 mb-1">Start Date</label>
                          <input
                            type="date"
                            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500 text-sm"
                            value={programForm.startDate}
                            onChange={(e) => setProgramForm({ ...programForm, startDate: e.target.value })}
                            required
                          />
                        </div>

                        {/* End Date */}
                        <div>
                          <label className="block text-xs font-semibold text-gray-500 mb-1">End Date</label>
                          <input
                            type="date"
                            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500 text-sm"
                            value={programForm.endDate}
                            onChange={(e) => setProgramForm({ ...programForm, endDate: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {/* Time */}
                        <div>
                          <label className="block text-xs font-semibold text-gray-500 mb-1">Time</label>
                          <input
                            type="time"
                            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500 text-sm"
                            value={programForm.time}
                            onChange={(e) => setProgramForm({ ...programForm, time: e.target.value })}
                          />
                        </div>

                        {/* Location */}
                        <div>
                          <label className="block text-xs font-semibold text-gray-500 mb-1">Location</label>
                          <input
                            type="text"
                            placeholder="E.g. Student Center"
                            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500 text-sm"
                            value={programForm.location}
                            onChange={(e) => setProgramForm({ ...programForm, location: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">Description</label>
                      <textarea
                        rows={3}
                        placeholder="Enter program description"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500 resize-none text-sm"
                        value={programForm.description}
                        onChange={(e) => setProgramForm({ ...programForm, description: e.target.value })}
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4 pt-2">
                      <button
                        type="submit"
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors shadow-sm text-sm"
                      >
                        Add Program
                      </button>
                      <button
                        type="button"
                        onClick={() => setProgramForm({
                          title: '', category: '', startDate: '', endDate: '', time: '', location: '', description: ''
                        })}
                        className="flex-1 bg-white border border-gray-300 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors shadow-sm text-sm"
                      >
                        Clear
                      </button>
                    </div>
                  </form>
                </div>

                {/* EXISTING PROGRAMS LIST */}
                <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 flex flex-col h-full">
                  <h3 className="font-bold text-slate-800 text-lg mb-6 flex items-center gap-2">
                    <CalendarDays size={24} className="text-emerald-600" /> Current Programs
                  </h3>
                  <div className="flex-1 overflow-y-auto pr-2 space-y-4 max-h-[600px]">
                    {events.length === 0 ? (
                      <p className="text-slate-400 text-sm italic">No active programs.</p>
                    ) : (
                      events.map(event => {
                        const eventRegs = registrations.filter(r => r.eventId === event.id);
                        return (
                          <div key={event.id} className="p-4 border border-slate-100 rounded-xl bg-slate-50 hover:border-emerald-200 transition-colors">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <span className="text-[10px] font-bold uppercase bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">{event.category}</span>
                                <h4 className="font-bold text-slate-800 mt-1">{event.title}</h4>
                              </div>
                              <button
                                onClick={() => deleteEvent(event.id)}
                                className="text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                            <div className="text-xs text-slate-500 space-y-1 mb-3">
                              <p className="flex items-center gap-2"><Calendar size={12} /> {event.startDate}</p>
                              <p className="flex items-center gap-2"><MapPin size={12} /> {event.location || 'TBA'}</p>
                            </div>

                            {/* Registration List Inside Admin View */}
                            <details className="text-xs border-t pt-2 border-slate-200">
                              <summary className="cursor-pointer font-bold text-emerald-600 hover:text-emerald-800 select-none flex items-center gap-1">
                                <User size={12} /> Registered Members ({eventRegs.length})
                              </summary>
                              <div className="mt-2 bg-white rounded border border-slate-100 overflow-hidden">
                                {eventRegs.length === 0 ? (
                                  <p className="p-2 text-slate-400 italic">No registrations yet.</p>
                                ) : (
                                  <table className="w-full text-left">
                                    <thead className="bg-slate-50 text-slate-500">
                                      <tr>
                                        <th className="p-2 font-medium">Name</th>
                                        <th className="p-2 font-medium">Date</th>
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                      {eventRegs.map(reg => (
                                        <tr key={reg.id}>
                                          <td className="p-2">
                                            <p className="font-medium text-slate-700">{reg.userName}</p>
                                            <p className="text-[10px] text-slate-400">{reg.userEmail}</p>
                                          </td>
                                          <td className="p-2 text-slate-500">{reg.timestamp}</td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                )}
                              </div>
                            </details>
                          </div>
                        )
                      })
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
