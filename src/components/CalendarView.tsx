import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  ChevronRight,
  Plus,
  BarChart3,
  ListFilter,
  ChevronDown,
  Check
} from 'lucide-react';
import { Post, PostStatus, Platform } from '../types';

interface CalendarViewProps {
  posts: Post[];
  onCreatePost?: (view: 'create-image-post') => void;
  onSelectPost?: (post: Post) => void;
  onEditPost?: (post: Post) => void;
  onDeletePost?: (post: Post) => void;
}

// Helper to parse: "MM/DD/YYYY, hh:mm AM/PM"
const parsePostDate = (dateStr: string): Date => {
  const [datePart, timePart] = dateStr.split(', ');
  if (!datePart) return new Date();
  const [month, day, year] = datePart.split('/').map(Number);
  
  if (timePart) {
    const [time, modifier] = timePart.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    if (modifier === 'PM' && hours < 12) hours += 12;
    if (modifier === 'AM' && hours === 12) hours = 0;
    return new Date(year, month - 1, day, hours, minutes);
  }
  return new Date(year, month - 1, day);
};

const isSameDay = (d1: Date, d2: Date) => {
  return d1.getFullYear() === d2.getFullYear() &&
         d1.getMonth() === d2.getMonth() &&
         d1.getDate() === d2.getDate();
};

const getPostRole = (postedBy: string) => {
  const lower = postedBy.toLowerCase();
  if (lower.includes('admin') || lower.includes('agl')) return 'AGL';
  if (lower.includes('giriraj') || lower.includes('user') || lower.includes('brand')) return 'Brands';
  if (lower.includes('sarah') || lower.includes('dealer')) return 'Dealer';
  return 'Brands'; // default
};

const timeLabels = [
  '8 am', '9 am', '10 am', '11 am', '12 pm', 
  '1 pm', '2 pm', '3 pm', '4 pm', '5 pm', '6 pm'
];

const statusStyles = {
  Published: {
    bg: '#EAF3DE',
    border: '#97C459',
    text800: '#2d4216',
    text600: '#4d6f27'
  },
  Pending: { // Scheduled
    bg: '#FAEEDA',
    border: '#EF9F27',
    text800: '#734604',
    text600: '#a66506'
  },
  Failed: {
    bg: '#FCEBEB',
    border: '#F09595',
    text800: '#8c1d1d',
    text600: '#b82d2d'
  }
};

const getStatusStyles = (status: PostStatus) => {
  if (status === 'Published') return statusStyles.Published;
  if (status === 'Failed') return statusStyles.Failed;
  return statusStyles.Pending;
};

const getPostTypeIconClass = (type: string) => {
  switch (type) {
    case 'IMAGE':
    case 'COVER_IMAGE':
      return 'ti ti-photo';
    case 'CAROUSEL':
      return 'ti ti-carousel-horizontal';
    case 'VIDEO':
      return 'ti ti-video';
    case 'REEL':
      return 'ti ti-player-play';
    case 'STORY':
      return 'ti ti-layout-grid';
    default:
      return 'ti ti-photo';
  }
};

const getPostTypeLabel = (type: string) => {
  switch (type) {
    case 'IMAGE': return 'Image';
    case 'CAROUSEL': return 'Carousel';
    case 'VIDEO': return 'Video';
    case 'REEL': return 'Reel';
    case 'STORY': return 'Story';
    case 'COVER_IMAGE': return 'Cover Image';
    default: return type;
  }
};

interface QuickFilterProps {
  label: string;
  options: { id: string; label: string }[];
  selected: string[];
  onChange: (selected: string[]) => void;
}

function QuickFilter({ label, options, selected, onChange }: QuickFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (id: string) => {
    const next = selected.includes(id) 
      ? selected.filter(x => x !== id) 
      : [...selected, id];
    onChange(next);
  };

  return (
    <div className="relative z-20" ref={ref}>
      <button 
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex h-[40px] items-center justify-between gap-2 px-3.5 rounded-xl border text-[13px] font-medium transition-all cursor-pointer select-none ${
          selected.length > 0 
            ? 'bg-blue-50/90 border-blue-300 text-blue-700 shadow-2xs' 
            : 'bg-white border-slate-200/80 text-slate-800 hover:bg-slate-50/80 hover:border-slate-300'
        }`}
      >
        <span>{label}</span>
        {selected.length > 0 && (
          <span className="flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-blue-600 text-white text-[9px] font-bold">
            {selected.length}
          </span>
        )}
        <ChevronDown size={14} className={`text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-primary' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 min-w-[220px] bg-white border border-slate-200/90 shadow-2xl shadow-slate-900/10 rounded-[24px] overflow-hidden z-50 animate-scale-in">
          {/* Header */}
          <div className="px-5 pt-4 pb-3 border-b border-slate-100/90 flex items-center justify-between">
            <span className="text-[12px] font-semibold uppercase text-[#8E9CB2] tracking-wider block">
              {label}
            </span>
            {selected.length > 0 && (
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onChange([]); }}
                className="text-[11px] font-semibold text-rose-500 hover:underline cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Options List */}
          <div className="p-3 flex flex-col gap-0.5">
            {options.map(option => {
              const isChecked = selected.includes(option.id);
              return (
                <label 
                  key={option.id} 
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-slate-50 cursor-pointer select-none transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="text-[14px] font-medium text-slate-800">{option.label}</span>
                  <input 
                    type="checkbox" 
                    className="sr-only" 
                    checked={isChecked}
                    onChange={() => toggleOption(option.id)}
                  />
                  <div className={`w-5 h-5 rounded-[6px] border flex items-center justify-center transition-all shrink-0 ${
                    isChecked 
                      ? 'bg-[#1867FF] border-[#1867FF] text-white shadow-2xs' 
                      : 'border-slate-300 bg-white hover:border-slate-400'
                  }`}>
                    {isChecked && <Check size={13} strokeWidth={3} />}
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function CalendarView({ 
  posts, 
  onCreatePost, 
  onSelectPost
}: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 11)); // Default to June 11, 2026
  const [nowLineTop, setNowLineTop] = useState<number>(0);
  const [showNowLine, setShowNowLine] = useState<boolean>(false);
  const [hoveredPostId, setHoveredPostId] = useState<string | null>(null);

  // Quick Filter States
  const [selectedPostedBy, setSelectedPostedBy] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  // Get start of week (Monday)
  const startOfWeek = useMemo(() => {
    const d = new Date(currentDate);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday
    const start = new Date(d.setDate(diff));
    start.setHours(0, 0, 0, 0);
    return start;
  }, [currentDate]);

  // Generate 7 days for the selected week
  const weekDays = useMemo(() => {
    const days: Date[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      days.push(d);
    }
    return days;
  }, [startOfWeek]);

  // Month + Year label (e.g. "June 2026")
  const monthYearLabel = useMemo(() => {
    return startOfWeek.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }, [startOfWeek]);

  // Check if active week contains Today (June 11, 2026)
  const isCurrentWeek = useMemo(() => {
    const today = new Date(2026, 5, 11);
    return weekDays.some(day => isSameDay(day, today));
  }, [weekDays]);

  // Calculate Now Line position
  useEffect(() => {
    const calculateNowLine = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      
      if (currentHour >= 8 && currentHour < 18) {
        // top offset calculation
        const top = (currentHour - 8 + currentMinute / 60) * 52;
        setNowLineTop(top);
        setShowNowLine(true);
      } else {
        setShowNowLine(false);
      }
    };

    calculateNowLine();
    const interval = setInterval(calculateNowLine, 60000);
    return () => clearInterval(interval);
  }, []);

  // Filter posts for the active week
  const weekPosts = useMemo(() => {
    return posts.filter(post => {
      if (post.status === 'Pending' && post.postedBy === 'Editor') {
        return false;
      }
      const pDate = parsePostDate(post.date);
      const start = weekDays[0].getTime();
      const end = new Date(weekDays[6]).setHours(23, 59, 59, 999);
      return pDate.getTime() >= start && pDate.getTime() <= end;
    });
  }, [posts, weekDays]);

  // Apply Platform & Role Filters and filter posts to visible time range (8:00 AM - 6:59 PM)
  const filteredWeekPosts = useMemo(() => {
    return weekPosts.filter(post => {
      // Platform filter
      if (selectedPlatforms.length > 0) {
        if (!selectedPlatforms.includes(post.platform)) return false;
      }

      // Role filter (Posted By)
      if (selectedPostedBy.length > 0) {
        const postRole = getPostRole(post.postedBy);
        if (!selectedPostedBy.includes(postRole)) return false;
      }
      
      // Visible time range filter (8am - 6:59pm)
      const pDate = parsePostDate(post.date);
      const hour = pDate.getHours();
      return hour >= 8 && hour < 19;
    });
  }, [weekPosts, selectedPlatforms, selectedPostedBy]);

  // Group filtered posts by day index (0 = Monday, 6 = Sunday)
  const postsByDay = useMemo(() => {
    const grouped = Array.from({ length: 7 }, () => [] as Post[]);
    filteredWeekPosts.forEach(post => {
      const pDate = parsePostDate(post.date);
      const dayIndex = weekDays.findIndex(day => isSameDay(day, pDate));
      if (dayIndex !== -1) {
        grouped[dayIndex].push(post);
      }
    });
    return grouped;
  }, [filteredWeekPosts, weekDays]);

  // Calculate live stats summary for metrics & footer
  const stats = useMemo(() => {
    const total = filteredWeekPosts.length;
    const staticPosts = filteredWeekPosts.filter(p => p.type === 'IMAGE' || p.type === 'CAROUSEL' || p.type === 'COVER_IMAGE').length;
    const videoPosts = filteredWeekPosts.filter(p => p.type === 'VIDEO' || p.type === 'REEL' || p.type === 'STORY').length;
    
    const published = filteredWeekPosts.filter(p => p.status === 'Published').length;
    const scheduled = filteredWeekPosts.filter(p => p.status === 'Pending' && p.postedBy !== 'Editor').length;
    const failed = filteredWeekPosts.filter(p => p.status === 'Failed').length;
    
    return { total, staticPosts, videoPosts, published, scheduled, failed };
  }, [filteredWeekPosts]);

  // Navigate weeks
  const handlePrevWeek = () => {
    const next = new Date(currentDate);
    next.setDate(currentDate.getDate() - 7);
    setCurrentDate(next);
  };

  const handleNextWeek = () => {
    const next = new Date(currentDate);
    next.setDate(currentDate.getDate() + 7);
    setCurrentDate(next);
  };

  const handleGoToToday = () => {
    setCurrentDate(new Date(2026, 5, 11)); // Jump back to June 11, 2026
  };

  const handleCellClick = (day: Date, hour: number) => {
    if (onCreatePost) {
      onCreatePost('create-image-post');
    }
  };

  const handleClearFilters = () => {
    setSelectedPostedBy([]);
    setSelectedPlatforms([]);
  };

  return (
    <div className="flex-grow flex flex-col bg-[#F5F5F5] overflow-hidden select-none font-sans h-full relative">
      
      {/* ─── 1. TOPBAR (72px h) ────────────────────────────────────────────────── */}
      <header className="h-[72px] px-8 flex items-center justify-between bg-white border-b border-border-default shrink-0 z-20 relative select-none">
        {/* Left: Date + Nav Controls */}
        <div className="flex flex-row items-center gap-3">
          <span className="text-[20px] font-medium text-[#1D1D1D] tracking-tight">{monthYearLabel}</span>
          
          <div className="flex items-center gap-1.5 ml-4">
            <button 
              type="button" 
              onClick={handlePrevWeek} 
              className="w-[26px] h-[26px] rounded-[6px] border border-border-default text-[#4A4A4A] hover:bg-[#F0F0F0]/50 transition-all active:scale-95 cursor-pointer flex items-center justify-center"
              title="Previous Week"
            >
              <ChevronLeft size={14} />
            </button>
            <button 
              type="button" 
              onClick={handleNextWeek} 
              className="w-[26px] h-[26px] rounded-[6px] border border-border-default text-[#4A4A4A] hover:bg-[#F0F0F0]/50 transition-all active:scale-95 cursor-pointer flex items-center justify-center"
              title="Next Week"
            >
              <ChevronRight size={14} />
            </button>
            <button 
              type="button" 
              onClick={handleGoToToday} 
              className="px-3 py-1 border border-border-default rounded-full text-[13px] font-medium text-[#4A4A4A] hover:bg-[#F0F0F0]/50 transition-all active:scale-95 cursor-pointer leading-none"
            >
              Today
            </button>
          </div>
        </div>

        {/* Right: Platform filters + New Post */}
        <div className="flex items-center gap-4">
          {/* Platform filter toggle buttons */}
          <div className="flex items-center gap-1.5 border border-border-default rounded-full p-0.5 bg-white select-none">
            {/* All button */}
            <button
              type="button"
              onClick={() => setSelectedPlatforms([])}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                selectedPlatforms.length === 0 || selectedPlatforms.length === 2
                  ? 'bg-[#E3F0FC] border-[0.5px] border-[#1976D2] text-[#1565C0]'
                  : 'bg-transparent border-[0.5px] border-transparent text-[#4A4A4A] hover:text-[#1D1D1D]'
              }`}
            >
              All
            </button>
            {/* Instagram button */}
            <button
              type="button"
              onClick={() => setSelectedPlatforms(prev => prev.length === 1 && prev[0] === 'instagram' ? [] : ['instagram'])}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                selectedPlatforms.length === 1 && selectedPlatforms[0] === 'instagram'
                  ? 'bg-[#FBEAF0] border-[0.5px] border-[#D4537E] text-[#993556]'
                  : 'bg-transparent border-[0.5px] border-transparent text-[#4A4A4A] hover:text-[#1D1D1D]'
              }`}
            >
              Instagram
            </button>
            {/* Facebook button */}
            <button
              type="button"
              onClick={() => setSelectedPlatforms(prev => prev.length === 1 && prev[0] === 'facebook' ? [] : ['facebook'])}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                selectedPlatforms.length === 1 && selectedPlatforms[0] === 'facebook'
                  ? 'bg-[#E6F1FB] border-[0.5px] border-[#185FA5] text-[#0C447C]'
                  : 'bg-transparent border-[0.5px] border-transparent text-[#4A4A4A] hover:text-[#1D1D1D]'
              }`}
            >
              Facebook
            </button>
          </div>

          <button 
            className="flex h-[40px] items-center gap-1.5 rounded-full bg-primary px-5 text-[14px] font-medium text-white transition-all hover:bg-primary-dark active:scale-95 cursor-pointer shadow-sm shadow-primary/10 hover:shadow-md"
            onClick={() => onCreatePost && onCreatePost('create-image-post')}
          >
            <span>+ New Post</span>
          </button>
        </div>
      </header>

      {/* ─── METRICS STRIP (Stats Cards matching ApprovalsView) ────────────────── */}
      <div className="bg-white px-8 py-5 shrink-0 border-b border-border-default/50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 select-none">
          {/* Total Posts */}
          <div className="group relative flex items-center justify-between rounded-[20px] bg-white border border-border-default p-5 shadow-sm transition-all hover:shadow-md hover:border-primary duration-200">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-primary-container shrink-0">
                <BarChart3 size={18} strokeWidth={2.5} className="text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11.5px] font-semibold text-text-tertiary uppercase tracking-wider">Total Posts</span>
                <span className="text-[26px] font-bold text-text-primary mt-0.5 leading-none">{stats.total}</span>
              </div>
            </div>
          </div>

          {/* Static Posts */}
          <div className="group relative flex items-center justify-between rounded-[20px] bg-white border border-border-default p-5 shadow-sm transition-all hover:shadow-md hover:border-primary duration-200">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-primary-container shrink-0">
                <BarChart3 size={18} strokeWidth={2.5} className="text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11.5px] font-semibold text-text-tertiary uppercase tracking-wider">Static Posts</span>
                <span className="text-[26px] font-bold text-text-primary mt-0.5 leading-none">{stats.staticPosts}</span>
              </div>
            </div>
          </div>

          {/* Video Posts */}
          <div className="group relative flex items-center justify-between rounded-[20px] bg-white border border-border-default p-5 shadow-sm transition-all hover:shadow-md hover:border-primary duration-200">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-primary-container shrink-0">
                <BarChart3 size={18} strokeWidth={2.5} className="text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11.5px] font-semibold text-text-tertiary uppercase tracking-wider">Video Posts</span>
                <span className="text-[26px] font-bold text-text-primary mt-0.5 leading-none">{stats.videoPosts}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Calendar Outer Card Container (Matches Table view containers) ───── */}
      <div className="flex-grow flex flex-col m-8 bg-white border border-border-default rounded-[20px] overflow-hidden shadow-sm min-h-0">
        
        {/* ─── QUICK FILTERS STRIP ────────────────────────────────────────────── */}
        <div className="px-6 py-3 border-b border-border-default flex items-center justify-between bg-white shrink-0 select-none">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mr-2">
              Filters
            </span>
            <QuickFilter 
              label="Posted By" 
              options={[
                { id: 'AGL', label: 'AGL' },
                { id: 'Brands', label: 'Brands' },
                { id: 'Dealer', label: 'Dealer' }
              ]}
              selected={selectedPostedBy}
              onChange={setSelectedPostedBy}
            />
            <QuickFilter 
              label="Platform" 
              options={[
                { id: 'facebook', label: 'Facebook' },
                { id: 'instagram', label: 'Instagram' }
              ]}
              selected={selectedPlatforms}
              onChange={setSelectedPlatforms}
            />
          </div>
          
          {(selectedPostedBy.length > 0 || selectedPlatforms.length > 0) && (
            <button 
              type="button" 
              onClick={handleClearFilters}
              className="text-[12px] font-bold text-primary hover:text-primary-dark transition-colors cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </div>


        
        {/* ─── 2. DAY HEADER STRIP (64px h) ────────────────────────────────────── */}
        <div className="grid grid-cols-[52px_repeat(7,1fr)] border-b border-border-default h-[64px] bg-white items-center select-none shrink-0 z-10 relative">
          {/* Spacer column (52px wide) */}
          <div className="w-[52px] h-full" />
          
          {/* Mon - Sun cells */}
          {weekDays.map((day, idx) => {
            const isToday = isSameDay(day, new Date(2026, 5, 11)); // June 11, 2026
            const dayLabel = day.toLocaleString('en-US', { weekday: 'short' }); // Mon, Tue...
            const dateLabel = day.getDate();
            const dayPosts = postsByDay[idx];

            return (
              <div 
                key={idx}
                className={`h-full flex flex-col items-center justify-center transition-colors border-r border-border-default/70 last:border-r-0 ${
                  isToday ? 'bg-[#E3F0FC]' : ''
                }`}
              >
                <span className={`text-[9px] uppercase font-bold tracking-wider leading-none ${
                  isToday ? 'text-[#1976D2]' : 'text-[#9E9E9E]'
                }`}>
                  {dayLabel}
                </span>
                <span className={`text-[18px] font-medium mt-1 leading-none ${
                  isToday ? 'text-[#1976D2]' : 'text-[#1D1D1D]'
                }`}>
                  {dateLabel}
                </span>
                
                {/* Colored status dots summary row */}
                <div className="flex gap-1 items-center justify-center mt-1 h-[6px]">
                  {dayPosts.slice(0, 6).map((post) => {
                    let dotBg = 'bg-[#EF9F27]'; // Pending / Scheduled
                    if (post.status === 'Published') dotBg = 'bg-[#97C459]';
                    if (post.status === 'Failed') dotBg = 'bg-[#F09595]';
                    return (
                      <span 
                        key={post.id} 
                        className={`w-[6px] h-[6px] rounded-full shrink-0 ${dotBg}`}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* ─── 3. TIME GRID (Scrollable) ───────────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto bg-white relative">
          <div className="grid grid-cols-[52px_repeat(7,1fr)] min-w-0 relative">
            
            {/* Time Labels Column */}
            <div className="flex flex-col select-none border-r border-border-default/70 bg-white">
              {timeLabels.map((time, idx) => (
                <div 
                  key={idx} 
                  className="h-[52px] flex items-center justify-end pr-2 text-[9px] text-[#9E9E9E] font-medium leading-none border-b border-border-default/30 last:border-b-0"
                >
                  {time}
                </div>
              ))}
            </div>

            {/* 7 Swim Lanes */}
            {weekDays.map((day, idx) => {
              const isToday = isSameDay(day, new Date(2026, 5, 11)); // June 11, 2026
              const dayPosts = postsByDay[idx];

              return (
                <div 
                  key={idx} 
                  className="relative h-[572px] border-r border-border-default last:border-r-0"
                >
                  {/* 11 Horizontal Slot Rows (52px each) */}
                  {Array.from({ length: 11 }).map((_, slotIdx) => {
                    const bgClass = isToday 
                      ? (slotIdx % 2 === 0 ? 'bg-[#E3F0FC]' : 'bg-[#dbeeff]')
                      : (slotIdx % 2 === 0 ? 'bg-white' : 'bg-[#F0F0F0]/30');
                    
                    return (
                      <div 
                        key={slotIdx} 
                        className={`h-[52px] border-b border-border-default/30 last:border-b-0 ${bgClass}`}
                        onClick={() => handleCellClick(day, slotIdx + 8)} // 8 am is slotIdx 0
                      />
                    );
                  })}

                  {/* Today's Now Line */}
                  {isToday && isCurrentWeek && showNowLine && (
                    <div 
                      className="absolute left-0 right-0 h-[1.5px] bg-[#1976D2] z-10 pointer-events-none"
                      style={{ top: `${nowLineTop}px` }}
                    >
                      {/* 8x8px circle on the left edge of the line */}
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#1976D2]" />
                    </div>
                  )}

                  {/* Absolutely positioned event blocks */}
                  {dayPosts.map((post) => {
                    const pDate = parsePostDate(post.date);
                    const hour = pDate.getHours();
                    const minute = pDate.getMinutes();
                    
                    // Position top offset
                    const top = (hour - 8 + minute / 60) * 52;
                    // Card heights
                    const height = 38;
                    const styles = getStatusStyles(post.status);
                    
                    // Formatted HH:MM time
                    const hh = String(hour).padStart(2, '0');
                    const mm = String(minute).padStart(2, '0');
                    const postTimeStr = `${hh}:${mm}`;

                    // Mapped platform name and style
                    const platformName = post.platform.charAt(0).toUpperCase() + post.platform.slice(1);
                    const postTypeLabel = getPostTypeLabel(post.type);
                    const postTypeIconClass = getPostTypeIconClass(post.type);

                    return (
                      <React.Fragment key={post.id}>
                        <div
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onSelectPost) onSelectPost(post);
                          }}
                          onMouseEnter={() => setHoveredPostId(post.id)}
                          onMouseLeave={() => setHoveredPostId(null)}
                          className="absolute left-[3px] right-[3px] rounded-[6px] border p-1.5 flex flex-col justify-center cursor-pointer hover:opacity-85 transition-opacity overflow-hidden select-none z-10"
                          style={{
                            top: `${top}px`,
                            height: `${height}px`,
                            backgroundColor: styles.bg,
                            borderColor: styles.border
                          }}
                        >
                          {/* Row 1: Platform Icon + Account Name */}
                          <div className="flex items-center gap-1 w-full min-w-0">
                            {post.platform === 'instagram' ? (
                              <div 
                                className="w-[13px] h-[13px] rounded-[2px] flex items-center justify-center shrink-0"
                                style={{ background: 'linear-gradient(135deg, #f09433, #bc1888)' }}
                              >
                                <i className="ti ti-brand-instagram text-white text-[8px] leading-none" />
                              </div>
                            ) : (
                              <div className="w-[13px] h-[13px] rounded-[2px] bg-[#185FA5] flex items-center justify-center shrink-0">
                                <i className="ti ti-brand-facebook text-white text-[8px] leading-none" />
                              </div>
                            )}
                            <span 
                              className="text-[9px] font-semibold truncate block leading-none flex-1 min-w-0" 
                              style={{ color: styles.text800 }}
                            >
                              {post.accountName}
                            </span>
                          </div>

                          {/* Row 2: Type + Time */}
                          <div className="flex items-center gap-1 mt-0.5 leading-none select-none">
                            <i 
                              className={`${postTypeIconClass} text-[10px] leading-none`}
                              style={{ color: styles.text600 }}
                            />
                            <span 
                              className="text-[9px] font-normal leading-none"
                              style={{ color: styles.text600 }}
                            >
                              {postTypeLabel} &middot; {postTimeStr}
                            </span>
                          </div>
                        </div>

                        {/* Tooltip Preview Card on Hover */}
                        {hoveredPostId === post.id && (
                          <div
                            className="absolute z-50 w-56 bg-white border border-[#D0D0D0] rounded-[12px] p-3.5 flex flex-col gap-2.5 select-none pointer-events-none shadow-md"
                            style={{
                              top: `${top}px`,
                              left: idx < 4 ? 'calc(100% + 6px)' : 'auto',
                              right: idx >= 4 ? 'calc(100% + 6px)' : 'auto',
                              borderLeftWidth: '3.5px',
                              borderLeftColor: styles.border
                            }}
                          >
                            {/* Header: Platform, Time */}
                            <div className="flex items-center justify-between text-[10px] font-semibold text-[#4A4A4A] leading-none">
                              <div className="flex items-center gap-1.5 min-w-0">
                                {post.platform === 'instagram' ? (
                                  <div 
                                    className="w-[13px] h-[13px] rounded-[2px] flex items-center justify-center shrink-0"
                                    style={{ background: 'linear-gradient(135deg, #f09433, #bc1888)' }}
                                  >
                                    <i className="ti ti-brand-instagram text-white text-[8px] leading-none" />
                                  </div>
                                ) : (
                                  <div className="w-[13px] h-[13px] rounded-[2px] bg-[#185FA5] flex items-center justify-center shrink-0">
                                    <i className="ti ti-brand-facebook text-white text-[8px] leading-none" />
                                  </div>
                                )}
                                <span className="truncate block">{platformName}</span>
                              </div>
                              <span className="text-[#9E9E9E] shrink-0 font-medium">{postTimeStr}</span>
                            </div>

                            {/* Image preview (if any) */}
                            {post.image && (
                              <div className="w-full h-24 rounded-[6px] overflow-hidden border border-[#E8E8E8] shrink-0 bg-[#F0F0F0]">
                                <img 
                                  src={post.image} 
                                  alt="Preview" 
                                  className="w-full h-full object-cover"
                                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=200'; }}
                                />
                              </div>
                            )}

                            {/* Caption */}
                            {post.caption && (
                              <p className="text-[11px] text-[#1D1D1D] leading-snug font-medium line-clamp-3 select-none">
                                {post.caption}
                              </p>
                            )}

                            {/* Account & Outlets */}
                            <div className="flex flex-col gap-0.5 border-t border-[#E8E8E8] pt-2 mt-0.5 text-[9.5px] text-[#9E9E9E] font-bold uppercase tracking-wider leading-none">
                              <div className="flex items-center gap-1 select-none">
                                <i className="ti ti-user text-[10px] text-[#9E9E9E]" />
                                <span className="truncate text-[#4A4A4A]">@{post.accountName}</span>
                              </div>
                              <div className="flex items-center gap-1 mt-0.5 select-none">
                                <i className="ti ti-map-pin text-[10px] text-[#9E9E9E]" />
                                <span className="truncate">{post.outlets[0]?.city || 'GLOBAL'} {post.outletsCount > 0 ? `• ${post.outletsCount} outlets` : ''}</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {/* ─── 4. FOOTER SUMMARY BAR (44px h) ────────────────────────────────────── */}
        <footer className="h-[44px] px-8 flex items-center justify-between bg-[#F0F0F0] border-t border-border-default shrink-0 select-none text-[11px] font-bold text-[#4A4A4A] z-10 relative">
          {/* Left: Color Legend */}
          <div className="flex items-center gap-4.5">
            <div className="flex items-center gap-1.5">
              <span className="w-[6px] h-[6px] rounded-full bg-[#97C459]" />
              <span>Published</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-[6px] h-[6px] rounded-full bg-[#EF9F27]" />
              <span>Scheduled</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-[6px] h-[6px] rounded-full bg-[#F09595]" />
              <span>Failed</span>
            </div>
          </div>

          {/* Right: Live Summary Pills */}
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#EAF3DE] border border-[#97C459] text-[#2d4216] leading-none">
              {stats.published} published
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#FAEEDA] border border-[#EF9F27] text-[#734604] leading-none">
              {stats.scheduled} scheduled
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#FCEBEB] border border-[#F09595] text-[#8c1d1d] leading-none">
              {stats.failed} failed
            </span>
          </div>
        </footer>

      </div>

    </div>
  );
}
