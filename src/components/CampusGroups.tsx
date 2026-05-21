import React, { useState } from 'react';
import { Group, Campus } from '../types';
import { Users, Search, Target, Compass, Award, BookOpen } from 'lucide-react';

interface CampusGroupsProps {
  groups: Group[];
  currentUser: any;
  onJoinLeave: (groupId: string) => void;
}

export default function CampusGroups({ groups, currentUser, onJoinLeave }: CampusGroupsProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'campus' | 'academic' | 'club' | 'interest'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Communities', icon: Compass },
    { id: 'campus', label: 'Campuses', icon: Target },
    { id: 'academic', label: 'Academics', icon: BookOpen },
    { id: 'club', label: 'Clubs & Orgs', icon: Award },
    { id: 'interest', label: 'Student Hobbies', icon: Users },
  ];

  const filteredGroups = groups.filter(group => {
    const matchesCategory = activeCategory === 'all' || group.category === activeCategory;
    const matchesSearch =
      group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.campus.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6" id="campus-groups-workspace">
      {/* Intro section */}
      <div className="bg-gradient-to-r from-red-900 to-red-950 p-6 rounded-xl text-white shadow-md border-b-4 border-amber-500">
        <h2 className="text-xl font-bold flex items-center gap-2">
          🏛️ Campus Communities
        </h2>
        <p className="text-xs text-red-100/80 mt-1 max-w-2xl">
          MSU houses a massive multi-campus system. Join relevant chapters, clubs, or academic interests across Marawi, IIT, Naawan, GenSan, and more to coordinate resources!
        </p>
      </div>

      {/* Toolbar - Search & Category tabs */}
      <div className="space-y-4 bg-white p-4 rounded-xl shadow-xs border border-slate-100">
        {/* Search Bar */}
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
            <Search className="w-4 h-4 text-slate-400" />
          </span>
          <input
            type="text"
            placeholder="Search communities by name, campus, or course code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-red-700/50"
          />
        </div>

        {/* Categories togglers */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-red-800 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <IconComponent className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Groups grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredGroups.length === 0 ? (
          <div className="col-span-full text-center bg-white rounded-xl p-8 border border-slate-100">
            <Users className="w-12 h-12 text-slate-300 mx-auto mb-2" />
            <h4 className="text-sm font-semibold text-slate-700">No communities match your criteria</h4>
            <p className="text-xs text-slate-400 mt-1">Try resetting the filter search or categories tags!</p>
          </div>
        ) : (
          filteredGroups.map((group) => (
            <div
              key={group.id}
              className="bg-white rounded-2xl shadow-xs border border-slate-100 overflow-hidden flex flex-col sm:flex-row transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
            >
              <div className="w-full sm:w-36 h-36 sm:h-auto overflow-hidden shrink-0">
                <img
                  src={group.image}
                  alt={group.name}
                  className="w-full h-full object-cover image-zoom-hover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2.5 flex-wrap">
                    <span className="text-[9px] font-bold tracking-wider uppercase text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                      {group.category}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium font-mono">
                      📌 {group.campus.split(' ')[0]}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-sm text-slate-800 leading-snug">{group.name}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed h-8">{group.description}</p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 text-xs border-t border-slate-50">
                  <span className="text-slate-600 font-extrabold flex items-center gap-1">
                    👥 {group.memberCount} members
                  </span>
                  
                  <button
                    onClick={() => onJoinLeave(group.id)}
                    className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer active:scale-95 ${
                      group.isJoined
                        ? 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
                        : 'bg-red-900 text-white hover:bg-red-950 shadow-sm'
                    }`}
                  >
                    {group.isJoined ? 'Joined ✓' : 'Join Unit'}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
