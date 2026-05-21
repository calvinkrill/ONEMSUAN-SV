import React, { useState, useEffect } from 'react';
import { CampusEvent, Campus } from '../types';
import { Calendar, Clock, MapPin, Users, Plus, Award, Info, Sparkles } from 'lucide-react';

interface EventsSystemProps {
  events: CampusEvent[];
  currentUser: any;
  onJoinEvent: (eventId: string) => void;
  onCreateEvent: (title: string, description: string, category: any, date: string, time: string, location: string, campus: any) => void;
}

export default function EventsSystem({
  events,
  currentUser,
  onJoinEvent,
  onCreateEvent,
}: EventsSystemProps) {
  const [showEventModal, setShowEventModal] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'sports' | 'academic' | 'cultural' | 'seminar'>('all');

  // Form states
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState<'academic' | 'cultural' | 'sports' | 'seminar'>('academic');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [campus, setCampus] = useState<Campus | 'All Campuses'>('All Campuses');

  // Interactive Countdown to MSU System Athletic Meet (2026-05-30)
  const [timeLeft, setTimeLeft] = useState({ days: 9, hours: 3, mins: 14 });

  useEffect(() => {
    // Current time: 2026-05-21T01:46:34Z
    const targetDate = new Date('2026-05-30T08:00:00Z');
    const interval = setInterval(() => {
      const difference = targetDate.getTime() - new Date().getTime();
      if (difference <= 0) {
        clearInterval(interval);
        return;
      }
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((difference / (1000 * 60)) % 60);
      setTimeLeft({ days, hours, mins });
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date.trim() || !location.trim()) return;

    onCreateEvent(title, desc, category, date, time || '09:00 AM', location, campus);

    // Reset
    setTitle('');
    setDesc('');
    setCategory('academic');
    setDate('');
    setTime('');
    setLocation('');
    setCampus('All Campuses');
    setShowEventModal(false);
  };

  const filteredEvents = events.filter(e => categoryFilter === 'all' || e.category === categoryFilter);

  return (
    <div className="space-y-6" id="campus-events-board">
      
      {/* Dynamic System Countdown Banner */}
      <div className="bg-gradient-to-r from-red-800 via-red-950 to-amber-600 p-6 rounded-xl text-white shadow-lg border-b-4 border-amber-400 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1 bg-amber-500 text-slate-950 font-black text-[9px] uppercase px-2 py-0.5 rounded tracking-wide">
            <Sparkles className="w-3 h-3 fill-current" />
            Spotlight Countdown
          </div>
          <h3 className="text-lg font-extrabold tracking-tight">MSU System Strategic Alignment Meet 2026</h3>
          <p className="text-xs text-red-100/80 max-w-lg">
            Host campus: <strong className="text-amber-300">MSU Main Campus (Marawi)</strong>. Multi-campus delegates and spectators are preparing for tournaments, pageants, and research exhibits.
          </p>
        </div>

        {/* Dynamic Countdown Display */}
        <div className="flex gap-3 text-center self-start lg:self-center font-mono shrink-0">
          <div className="bg-white/10 backdrop-blur-xs p-2.5 px-4 rounded-lg min-w-16">
            <div className="text-2xl font-black text-amber-300">{timeLeft.days}</div>
            <div className="text-[9px] uppercase tracking-wider opacity-80 pt-0.5">Days</div>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-2.5 px-4 rounded-lg min-w-16">
            <div className="text-2xl font-black text-amber-300">{timeLeft.hours}</div>
            <div className="text-[9px] uppercase tracking-wider opacity-80 pt-0.5">Hrs</div>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-2.5 px-4 rounded-lg min-w-16">
            <div className="text-2xl font-black text-amber-300">{timeLeft.mins}</div>
            <div className="text-[9px] uppercase tracking-wider opacity-80 pt-0.5">Mins</div>
          </div>
        </div>
      </div>

      {/* Categories Filtering & Creation Toolbar */}
      <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-wrap gap-2 text-xs">
          <button
            onClick={() => setCategoryFilter('all')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              categoryFilter === 'all' ? 'bg-red-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Events
          </button>
          <button
            onClick={() => setCategoryFilter('sports')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              categoryFilter === 'sports' ? 'bg-red-805 text-red-900 bg-red-50 border border-red-200 font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            🏆 Sports
          </button>
          <button
            onClick={() => setCategoryFilter('academic')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              categoryFilter === 'academic' ? 'bg-amber-50 text-amber-900 border border-amber-200 font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            📝 Academic
          </button>
          <button
            onClick={() => setCategoryFilter('cultural')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              categoryFilter === 'cultural' ? 'bg-emerald-50 text-emerald-950 border border-emerald-200 font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            🎭 Cultural & Arts
          </button>
        </div>

        <button
          onClick={() => setShowEventModal(true)}
          className="bg-red-800 hover:bg-red-900 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-md transition-transform active:scale-95 flex items-center gap-1.5 shrink-0 self-start sm:self-center cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Create Event
        </button>
      </div>

      {/* Events Board List */}
      <div className="space-y-4">
        {filteredEvents.length === 0 ? (
          <div className="text-center bg-white rounded-xl p-8 border border-slate-100">
            <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-2" />
            <h4 className="text-sm font-semibold text-slate-700">No events logged in this category</h4>
            <p className="text-xs text-slate-400 mt-1">Check back later or register an athletic tournament or organizational meet!</p>
          </div>
        ) : (
          filteredEvents.map((evt) => (
            <div
              key={evt.id}
              className="bg-white rounded-2xl shadow-xs border border-slate-100 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 transition-all duration-350 hover:shadow-md hover:bg-slate-50/20"
              id={`event-card-${evt.id}`}
            >
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase py-0.5 px-2.5 rounded bg-slate-100 text-slate-700">
                    🏷️ {evt.category}
                  </span>
                  <span className="text-[10px] text-red-900 bg-red-50 border border-red-100 font-bold px-2 rounded-md">
                    📌 {evt.campus.split(' ')[0]}
                  </span>
                </div>

                <div>
                  <h3 className="font-extrabold text-slate-800 text-base">{evt.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mt-1 max-w-2xl">{evt.description}</p>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600 font-semibold font-mono">
                  <span className="flex items-center gap-1 text-slate-500">
                    <Calendar className="w-3.5 h-3.5" />
                    {evt.date}
                  </span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <Clock className="w-3.5 h-3.5" />
                    {evt.time}
                  </span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-red-700" />
                    {evt.location}
                  </span>
                </div>
              </div>

              <div className="flex sm:items-center justify-between md:flex-col md:items-end justify-center gap-3 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100/80 py-1.5 px-3 rounded-xl border border-slate-200/50">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>{evt.participantsCount} enrolled</span>
                </div>

                <button
                  onClick={() => onJoinEvent(evt.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer active:scale-95 min-w-36 text-center ${
                    evt.isJoined
                      ? 'bg-amber-100 text-amber-900 border border-amber-200'
                      : 'bg-red-900 hover:bg-black text-white shadow-xs'
                  }`}
                >
                  {evt.isJoined ? 'Registered ✓' : 'Add to Calendar'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Org event modal popup */}
      {showEventModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <form onSubmit={handleSubmit} className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl space-y-4 animate-scale-up">
            <h3 className="text-base font-bold text-red-950 flex items-center gap-1.5">
              <Plus className="w-5 h-5 text-amber-500" />
              Register Campus Program / Event
            </h3>
            <p className="text-xs text-slate-500 font-medium">Schedule matches, public addresses, or club orientations visible to MSUans.</p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Program Title:</label>
                <input
                  type="text"
                  placeholder="e.g. SASE Scholarship Orientation Panel"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700 focus:outline-none focus:ring-1 focus:ring-red-700"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Details & Agendas:</label>
                <textarea
                  placeholder="Summarize coordinates, materials needed, and agenda list..."
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700 focus:outline-none focus:ring-1 focus:ring-red-700"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Activity Type:</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700"
                  >
                    <option value="academic">Academic Lecture</option>
                    <option value="cultural">Art & Cultural Exhibition</option>
                    <option value="sports">Tournament & Sports</option>
                    <option value="seminar">Student Council Seminar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Host Campus:</label>
                  <select
                    value={campus}
                    onChange={(e) => setCampus(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700"
                  >
                    <option value="All Campuses">All Campuses (Combined Central)</option>
                    <option value="Mindanao State University Main Campus">Mindanao State University Main Campus</option>
                    <option value="Mindanao State University–Iligan Institute of Technology">Mindanao State University–Iligan Institute of Technology</option>
                    <option value="Mindanao State University–General Santos">Mindanao State University–General Santos</option>
                    <option value="Mindanao State University–Naawan">Mindanao State University–Naawan</option>
                    <option value="Mindanao State University–Sulu">Mindanao State University–Sulu</option>
                    <option value="Mindanao State University–Maguindanao">Mindanao State University–Maguindanao</option>
                    <option value="Mindanao State University–Tawi-Tawi College of Technology and Oceanography">Mindanao State University–Tawi-Tawi College of Technology and Oceanography</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Target Date:</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Start Time:</label>
                  <input
                    type="text"
                    placeholder="e.g. 02:00 PM"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Site / Specific Location:</label>
                <input
                  type="text"
                  placeholder="e.g. Golf Course Pavilion / Social Hall"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700 focus:outline-none focus:ring-1 focus:ring-red-700"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 text-xs font-semibold pt-2">
              <button
                type="button"
                onClick={() => setShowEventModal(false)}
                className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded"
              >
                Dismiss
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-red-800 to-red-900 text-white rounded hover:from-red-900 hover:to-red-950 transition-colors"
              >
                Launch Program
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
