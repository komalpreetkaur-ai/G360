import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  ChevronRight,
  Plus,
  BarChart3,
  ListFilter,
  ChevronDown,
  Check,
  Calendar as CalendarIcon,
  List,
  Search,
  X,
  Clock,
  Tag,
  MapPin,
  User,
  Edit2,
  Trash2,
  Eye,
  CalendarDays,
  Filter
} from 'lucide-react';
import { Post, PostStatus, Platform } from '../types';
import { DateFilter } from './UtilityRow';

interface CalendarViewProps {
  posts: Post[];
  onCreatePost?: (view: 'create-image-post') => void;
  onSelectPost?: (post: Post) => void;
  onEditPost?: (post: Post) => void;
  onDeletePost?: (post: Post) => void;
}

// Helper to parse date strings cleanly: "MM/DD/YYYY, hh:mm AM/PM" or ISO strings
const parsePostDate = (dateStr: string): Date => {
  if (!dateStr) return new Date();
  if (dateStr.includes('T')) {
    const parsed = new Date(dateStr);
    if (!isNaN(parsed.getTime())) return parsed;
  }
  const [datePart, timePart] = dateStr.split(', ');
  if (!datePart) return new Date();
  
  let month = 0, day = 0, year = 0;
  if (datePart.includes('/')) {
    const parts = datePart.split('/').map(Number);
    month = parts[0];
    day = parts[1];
    year = parts[2];
  } else if (datePart.includes('-')) {
    const parts = datePart.split('-').map(Number);
    year = parts[0];
    month = parts[1];
    day = parts[2];
  }
  
  if (timePart) {
    const [time, modifier] = timePart.split(' ');
    if (time) {
      let [hours, minutes] = time.split(':').map(Number);
      if (modifier === 'PM' && hours < 12) hours += 12;
      if (modifier === 'AM' && hours === 12) hours = 0;
      return new Date(year, month - 1, day, hours || 0, minutes || 0);
    }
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
  return 'Brands';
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
  },
  Draft: {
    bg: '#F3F4F6',
    border: '#D1D5DB',
    text800: '#374151',
    text600: '#4B5563'
  }
};

const getStatusStyles = (status: PostStatus) => {
  if (status === 'Published') return statusStyles.Published;
  if (status === 'Failed') return statusStyles.Failed;
  if (status === 'Draft') return statusStyles.Draft;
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
  onSelectPost,
  onEditPost,
  onDeletePost
}: CalendarViewProps) {
  // Determine reference date: use current date or default to June 11, 2026 if June posts present
  const defaultRefDate = useMemo(() => {
    const hasJune = posts.some(p => p.date && p.date.includes('/2026') && (p.date.startsWith('06/') || p.date.startsWith('6/')));
    return hasJune ? new Date(2026, 5, 11) : new Date();
  }, [posts]);

  const [currentDate, setCurrentDate] = useState<Date>(defaultRefDate);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  // Filter States
  const [dateFilter, setDateFilter] = useState<string>('All Time');
  const [selectedPostedBy, setSelectedPostedBy] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Hover & UI States
  const [nowLineTop, setNowLineTop] = useState<number>(0);
  const [showNowLine, setShowNowLine] = useState<boolean>(false);
  const [hoveredPostId, setHoveredPostId] = useState<string | null>(null);

  // Get start of week (Monday)
  const startOfWeek = useMemo(() => {
    const d = new Date(currentDate);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const start = new Date(d.setDate(diff));
    start.setHours(0, 0, 0, 0);
    return start;
  }, [currentDate]);

  // Generate 7 days for the active week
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
    return currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }, [currentDate]);

  // Check if active week contains reference Today
  const isCurrentWeek = useMemo(() => {
    const today = defaultRefDate;
    return weekDays.some(day => isSameDay(day, today));
  }, [weekDays, defaultRefDate]);

  // Calculate Now Line position
  useEffect(() => {
    const calculateNowLine = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      
      if (currentHour >= 8 && currentHour < 18) {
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

  // Filter posts based on search, date range, platforms, role, and status
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      if (post.status === 'Pending' && post.postedBy === 'Editor') {
        return false;
      }
      
      const pDate = parsePostDate(post.date);

      // Search Query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchCaption = post.caption?.toLowerCase().includes(q);
        const matchAccount = post.accountName?.toLowerCase().includes(q);
        const matchType = post.type?.toLowerCase().includes(q);
        const matchOutlet = post.outlets?.some(o => o.name.toLowerCase().includes(q) || o.city.toLowerCase().includes(q));
        if (!matchCaption && !matchAccount && !matchType && !matchOutlet) {
          return false;
        }
      }

      // Date Range filter matching product DateFilter options
      if (dateFilter && dateFilter !== 'All Time') {
        if (dateFilter.startsWith('Custom:')) {
          const rangeStr = dateFilter.replace('Custom: ', '');
          const [startStr, endStr] = rangeStr.split(' to ');
          if (startStr && endStr) {
            const start = new Date(startStr);
            start.setHours(0, 0, 0, 0);
            const end = new Date(endStr);
            end.setHours(23, 59, 59, 999);
            if (pDate.getTime() < start.getTime() || pDate.getTime() > end.getTime()) {
              return false;
            }
          }
        } else if (dateFilter === 'Today') {
          if (!isSameDay(pDate, defaultRefDate)) return false;
        } else if (dateFilter === 'Last 7 Days') {
          const diffDays = (defaultRefDate.getTime() - pDate.getTime()) / (1000 * 3600 * 24);
          if (diffDays < 0 || diffDays > 7) return false;
        } else if (dateFilter === 'Last 30 Days') {
          const diffDays = (defaultRefDate.getTime() - pDate.getTime()) / (1000 * 3600 * 24);
          if (diffDays < 0 || diffDays > 30) return false;
        } else if (dateFilter === 'Last 90 Days') {
          const diffDays = (defaultRefDate.getTime() - pDate.getTime()) / (1000 * 3600 * 24);
          if (diffDays < 0 || diffDays > 90) return false;
        }
      }

      // Platform filter
      if (selectedPlatforms.length > 0) {
        if (!selectedPlatforms.includes(post.platform.toLowerCase())) return false;
      }

      // Role filter (Posted By)
      if (selectedPostedBy.length > 0) {
        const postRole = getPostRole(post.postedBy);
        if (!selectedPostedBy.includes(postRole)) return false;
      }

      // Status filter
      if (selectedStatus.length > 0) {
        const statusNormalized = post.status === 'Pending' ? 'Scheduled' : post.status;
        if (!selectedStatus.includes(statusNormalized)) return false;
      }

      return true;
    });
  }, [posts, dateFilter, defaultRefDate, startOfWeek, weekDays, currentDate, selectedPlatforms, selectedPostedBy, selectedStatus, searchQuery]);

  // Posts for the active week (for Grid view)
  const weekPosts = useMemo(() => {
    return filteredPosts.filter(post => {
      const pDate = parsePostDate(post.date);
      const start = weekDays[0].getTime();
      const end = new Date(weekDays[6]).setHours(23, 59, 59, 999);
      return pDate.getTime() >= start && pDate.getTime() <= end;
    });
  }, [filteredPosts, weekDays]);

  // Group filtered posts by day index (0 = Mon, 6 = Sun) for Grid View
  const postsByDay = useMemo(() => {
    const grouped = Array.from({ length: 7 }, () => [] as Post[]);
    weekPosts.forEach(post => {
      const pDate = parsePostDate(post.date);
      const dayIndex = weekDays.findIndex(day => isSameDay(day, pDate));
      if (dayIndex !== -1) {
        grouped[dayIndex].push(post);
      }
    });
    return grouped;
  }, [weekPosts, weekDays]);

  // Date-wise Grouping for List/Timeline View (Sorted newest to oldest)
  const dateWiseGroups = useMemo(() => {
    const sorted = [...filteredPosts].sort((a, b) => {
      return parsePostDate(b.date).getTime() - parsePostDate(a.date).getTime();
    });

    const groups: { dateKey: string; dateObj: Date; formattedDate: string; posts: Post[] }[] = [];

    sorted.forEach(post => {
      const pDate = parsePostDate(post.date);
      const dateKey = `${pDate.getFullYear()}-${String(pDate.getMonth() + 1).padStart(2, '0')}-${String(pDate.getDate()).padStart(2, '0')}`;
      const formattedDate = pDate.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      });

      let existingGroup = groups.find(g => g.dateKey === dateKey);
      if (!existingGroup) {
        existingGroup = { dateKey, dateObj: pDate, formattedDate, posts: [] };
        groups.push(existingGroup);
      }
      existingGroup.posts.push(post);
    });

    return groups;
  }, [filteredPosts]);

  // Calculate live metrics statistics
  const stats = useMemo(() => {
    const total = filteredPosts.length;
    const staticPosts = filteredPosts.filter(p => p.type === 'IMAGE' || p.type === 'CAROUSEL' || p.type === 'COVER_IMAGE').length;
    const videoPosts = filteredPosts.filter(p => p.type === 'VIDEO' || p.type === 'REEL' || p.type === 'STORY').length;
    
    const published = filteredPosts.filter(p => p.status === 'Published').length;
    const scheduled = filteredPosts.filter(p => p.status === 'Pending' || p.status === 'Scheduled').length;
    const failed = filteredPosts.filter(p => p.status === 'Failed').length;
    
    return { total, staticPosts, videoPosts, published, scheduled, failed };
  }, [filteredPosts]);

  // Navigation handlers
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
    setCurrentDate(defaultRefDate);
    setDateRangeFilter('all');
  };

  const handleCellClick = (day: Date, hour: number) => {
    if (onCreatePost) {
      onCreatePost('create-image-post');
    }
  };

  const handleClearFilters = () => {
    setSelectedPostedBy([]);
    setSelectedPlatforms([]);
    setSelectedStatus([]);
    setDateFilter('All Time');
    setSearchQuery('');
  };

  // Convert Date object to YYYY-MM-DD input string
  const toYYYYMMDD = (d: Date) => {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <div className="flex-grow flex flex-col bg-[#F5F5F5] overflow-hidden select-none font-sans h-full relative">
      
      {/* ─── 1. TOPBAR (72px h) ────────────────────────────────────────────────── */}
      <header className="h-[72px] px-8 flex items-center justify-between bg-white border-b border-border-default shrink-0 z-20 relative select-none">
        {/* Left: Date Navigation + Quick Jump Date Picker */}
        <div className="flex flex-row items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[20px] font-bold text-[#1D1D1D] tracking-tight">{monthYearLabel}</span>
            
            {/* Quick Date Picker Selector */}
            <div className="relative">
              <input 
                type="date" 
                value={toYYYYMMDD(currentDate)}
                onChange={(e) => {
                  if (e.target.value) {
                    const parts = e.target.value.split('-').map(Number);
                    setCurrentDate(new Date(parts[0], parts[1] - 1, parts[2]));
                  }
                }}
                className="opacity-0 absolute inset-0 w-full h-full cursor-pointer z-10"
                title="Jump to date"
              />
              <button 
                type="button" 
                className="w-7 h-7 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors"
                title="Pick specific date"
              >
                <CalendarIcon size={14} />
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-1.5 ml-3">
            <button 
              type="button" 
              onClick={handlePrevWeek} 
              className="w-[28px] h-[28px] rounded-[8px] border border-border-default text-[#4A4A4A] hover:bg-[#F0F0F0]/50 transition-all active:scale-95 cursor-pointer flex items-center justify-center"
              title="Previous Week"
            >
              <ChevronLeft size={15} />
            </button>
            <button 
              type="button" 
              onClick={handleNextWeek} 
              className="w-[28px] h-[28px] rounded-[8px] border border-border-default text-[#4A4A4A] hover:bg-[#F0F0F0]/50 transition-all active:scale-95 cursor-pointer flex items-center justify-center"
              title="Next Week"
            >
              <ChevronRight size={15} />
            </button>
            <button 
              type="button" 
              onClick={handleGoToToday} 
              className="px-3.5 py-1 border border-border-default rounded-full text-[13px] font-medium text-[#4A4A4A] hover:bg-[#F0F0F0]/50 transition-all active:scale-95 cursor-pointer leading-none"
            >
              Today
            </button>
          </div>
        </div>

        {/* Right: View Switcher, Platform Filter, + New Post */}
        <div className="flex items-center gap-3">
          {/* View Mode Toggle Switcher */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/80">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white text-primary shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CalendarIcon size={14} />
              <span>Calendar Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-white text-primary shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <List size={14} />
              <span>Date-Wise List</span>
            </button>
          </div>

          {/* Platform filter toggle buttons */}
          <div className="flex items-center gap-1 border border-border-default rounded-full p-0.5 bg-white select-none">
            <button
              type="button"
              onClick={() => setSelectedPlatforms([])}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                selectedPlatforms.length === 0 || selectedPlatforms.length === 2
                  ? 'bg-[#E3F0FC] border-[0.5px] border-[#1976D2] text-[#1565C0]'
                  : 'bg-transparent border-[0.5px] border-transparent text-[#4A4A4A] hover:text-[#1D1D1D]'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setSelectedPlatforms(prev => prev.length === 1 && prev[0] === 'instagram' ? [] : ['instagram'])}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                selectedPlatforms.length === 1 && selectedPlatforms[0] === 'instagram'
                  ? 'bg-[#FBEAF0] border-[0.5px] border-[#D4537E] text-[#993556]'
                  : 'bg-transparent border-[0.5px] border-transparent text-[#4A4A4A] hover:text-[#1D1D1D]'
              }`}
            >
              Instagram
            </button>
            <button
              type="button"
              onClick={() => setSelectedPlatforms(prev => prev.length === 1 && prev[0] === 'facebook' ? [] : ['facebook'])}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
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
            <Plus size={16} strokeWidth={2.5} />
            <span>New Post</span>
          </button>
        </div>
      </header>

      {/* ─── METRICS STRIP (Stats Cards) ───────────────────────────────────────── */}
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
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-blue-50 shrink-0">
                <i className="ti ti-photo text-blue-600 text-[18px]" />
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
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-purple-50 shrink-0">
                <i className="ti ti-video text-purple-600 text-[18px]" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11.5px] font-semibold text-text-tertiary uppercase tracking-wider">Video & Reel Posts</span>
                <span className="text-[26px] font-bold text-text-primary mt-0.5 leading-none">{stats.videoPosts}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Calendar Outer Card Container ───────────────────────────────────── */}
      <div className="flex-grow flex flex-col m-8 bg-white border border-border-default rounded-[20px] overflow-hidden shadow-sm min-h-0">
        
        {/* ─── QUICK FILTERS & DATE FILTER BAR ────────────────────────────────────── */}
        <div className="px-6 py-3 border-b border-border-default flex flex-wrap items-center justify-between gap-3 bg-white shrink-0 select-none">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mr-1">
              Filters
            </span>

            {/* Product Standard Date Filter Component */}
            <DateFilter 
              selected={dateFilter} 
              onChange={(val) => setDateFilter(val)} 
              align="left"
            />

            {/* Posted By Quick Filter */}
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

            {/* Platform Quick Filter */}
            <QuickFilter 
              label="Platform" 
              options={[
                { id: 'facebook', label: 'Facebook' },
                { id: 'instagram', label: 'Instagram' }
              ]}
              selected={selectedPlatforms}
              onChange={setSelectedPlatforms}
            />

            {/* Status Filter */}
            <QuickFilter 
              label="Status" 
              options={[
                { id: 'Published', label: 'Published' },
                { id: 'Scheduled', label: 'Scheduled' },
                { id: 'Failed', label: 'Failed' },
                { id: 'Draft', label: 'Draft' }
              ]}
              selected={selectedStatus}
              onChange={setSelectedStatus}
            />
          </div>
          
          {/* Right Side: Search Box + Clear Filters */}
          <div className="flex items-center gap-3">
            {/* Instant Search Bar */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posts or captions..."
                className="pl-9 pr-8 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all w-52"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            {(selectedPostedBy.length > 0 || selectedPlatforms.length > 0 || selectedStatus.length > 0 || dateFilter !== 'All Time' || searchQuery) && (
              <button 
                type="button" 
                onClick={handleClearFilters}
                className="text-[12px] font-bold text-rose-600 hover:text-rose-700 hover:underline transition-colors cursor-pointer"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* ─── VIEW MODE 1: GRID CALENDAR VIEW ───────────────────────────────── */}
        {viewMode === 'grid' ? (
          <>
            {/* DAY HEADER STRIP */}
            <div className="grid grid-cols-[52px_repeat(7,1fr)] border-b border-border-default h-[64px] bg-white items-center select-none shrink-0 z-10 relative">
              <div className="w-[52px] h-full" />
              
              {weekDays.map((day, idx) => {
                const isToday = isSameDay(day, defaultRefDate);
                const dayLabel = day.toLocaleString('en-US', { weekday: 'short' });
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
                    <span className={`text-[18px] font-bold mt-1 leading-none ${
                      isToday ? 'text-[#1976D2]' : 'text-[#1D1D1D]'
                    }`}>
                      {dateLabel}
                    </span>
                    
                    {/* Colored status dots summary row */}
                    <div className="flex gap-1 items-center justify-center mt-1 h-[6px]">
                      {dayPosts.slice(0, 6).map((post) => {
                        let dotBg = 'bg-[#EF9F27]';
                        if (post.status === 'Published') dotBg = 'bg-[#97C459]';
                        if (post.status === 'Failed') dotBg = 'bg-[#F09595]';
                        if (post.status === 'Draft') dotBg = 'bg-[#9CA3AF]';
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

            {/* TIME GRID (Scrollable) */}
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
                  const isToday = isSameDay(day, defaultRefDate);
                  const dayPosts = postsByDay[idx];

                  return (
                    <div 
                      key={idx} 
                      className="relative h-[572px] border-r border-border-default last:border-r-0"
                    >
                      {/* 11 Horizontal Slot Rows */}
                      {Array.from({ length: 11 }).map((_, slotIdx) => {
                        const bgClass = isToday 
                          ? (slotIdx % 2 === 0 ? 'bg-[#E3F0FC]' : 'bg-[#dbeeff]')
                          : (slotIdx % 2 === 0 ? 'bg-white' : 'bg-[#F0F0F0]/30');
                        
                        return (
                          <div 
                            key={slotIdx} 
                            className={`h-[52px] border-b border-border-default/30 last:border-b-0 ${bgClass}`}
                            onClick={() => handleCellClick(day, slotIdx + 8)}
                          />
                        );
                      })}

                      {/* Today's Now Line */}
                      {isToday && isCurrentWeek && showNowLine && (
                        <div 
                          className="absolute left-0 right-0 h-[1.5px] bg-[#1976D2] z-10 pointer-events-none"
                          style={{ top: `${nowLineTop}px` }}
                        >
                          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#1976D2]" />
                        </div>
                      )}

                      {/* Event blocks */}
                      {dayPosts.map((post) => {
                        const pDate = parsePostDate(post.date);
                        const hour = pDate.getHours();
                        const minute = pDate.getMinutes();
                        
                        const top = (hour - 8 + minute / 60) * 52;
                        const height = 38;
                        const styles = getStatusStyles(post.status);
                        
                        const hh = String(hour).padStart(2, '0');
                        const mm = String(minute).padStart(2, '0');
                        const postTimeStr = `${hh}:${mm}`;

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
                              className="absolute left-[3px] right-[3px] rounded-[6px] border p-1.5 flex flex-col justify-center cursor-pointer hover:opacity-90 transition-all overflow-hidden select-none z-10 shadow-2xs"
                              style={{
                                top: `${top}px`,
                                height: `${height}px`,
                                backgroundColor: styles.bg,
                                borderColor: styles.border
                              }}
                            >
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
                                  className="text-[9px] font-bold truncate block leading-none flex-1 min-w-0" 
                                  style={{ color: styles.text800 }}
                                >
                                  {post.accountName}
                                </span>
                              </div>

                              <div className="flex items-center gap-1 mt-0.5 leading-none select-none">
                                <i 
                                  className={`${postTypeIconClass} text-[10px] leading-none`}
                                  style={{ color: styles.text600 }}
                                />
                                <span 
                                  className="text-[9px] font-semibold leading-none"
                                  style={{ color: styles.text600 }}
                                >
                                  {postTypeLabel} &middot; {postTimeStr}
                                </span>
                              </div>
                            </div>

                            {/* Tooltip Preview Card */}
                            {hoveredPostId === post.id && (
                              <div
                                className="absolute z-50 w-56 bg-white border border-[#D0D0D0] rounded-[12px] p-3.5 flex flex-col gap-2.5 select-none pointer-events-none shadow-xl animate-fade-in"
                                style={{
                                  top: `${top}px`,
                                  left: idx < 4 ? 'calc(100% + 6px)' : 'auto',
                                  right: idx >= 4 ? 'calc(100% + 6px)' : 'auto',
                                  borderLeftWidth: '3.5px',
                                  borderLeftColor: styles.border
                                }}
                              >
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
                                    <span className="truncate block font-bold">{platformName}</span>
                                  </div>
                                  <span className="text-[#9E9E9E] shrink-0 font-medium">{postTimeStr}</span>
                                </div>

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

                                {post.caption && (
                                  <p className="text-[11px] text-[#1D1D1D] leading-snug font-medium line-clamp-3 select-none">
                                    {post.caption}
                                  </p>
                                )}

                                {(post.reach || post.status === 'Published') && (
                                  <div className="flex items-center justify-between text-[9.5px] pt-1.5 border-t border-[#E8E8E8]/70 select-none">
                                    <span className="font-bold text-[#1D1D1D]">{post.reach || '15.1K'} <span className="font-normal text-[#9E9E9E]">reach</span></span>
                                    <span className="font-bold text-emerald-600">{post.er || '3.6%'} <span className="font-normal text-[#9E9E9E]">ER</span></span>
                                  </div>
                                )}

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
          </>
        ) : (
          /* ─── VIEW MODE 2: DATE-WISE LIST / TIMELINE VIEW ──────────────────── */
          <div className="flex-1 overflow-y-auto p-6 pb-24 bg-slate-50/50">
            {dateWiseGroups.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
                  <CalendarDays size={32} />
                </div>
                <h3 className="text-base font-bold text-slate-800">No Published Posts Found</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm">
                  There are no posts matching your selected date filter and search criteria. Try adjusting your filters.
                </p>
                <button
                  onClick={handleClearFilters}
                  className="mt-4 px-4 py-2 bg-primary text-white text-xs font-semibold rounded-xl hover:bg-primary-dark transition-colors cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-6 max-w-5xl mx-auto pb-4">
                {dateWiseGroups.map((group) => (
                  <div key={group.dateKey} className="flex flex-col gap-3">
                    {/* Date Section Header - Solid Background to prevent overlap */}
                    <div className="sticky top-0 z-20 flex items-center gap-3 bg-white py-2.5 px-4 rounded-xl border border-slate-200/90 shadow-xs mb-1">
                      <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary font-bold">
                        <CalendarIcon size={15} />
                      </div>
                      <span className="text-sm font-bold text-slate-800">
                        {group.formattedDate}
                      </span>
                      <span className="ml-auto text-xs font-bold px-2.5 py-0.5 bg-slate-200/80 text-slate-700 rounded-full">
                        {group.posts.length} {group.posts.length === 1 ? 'Post' : 'Posts'}
                      </span>
                    </div>

                    {/* Date-Wise Post Cards */}
                    <div className="flex flex-col gap-3 pl-2">
                      {group.posts.map((post) => {
                        const pDate = parsePostDate(post.date);
                        const postTimeStr = pDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
                        const styles = getStatusStyles(post.status);
                        const postRole = getPostRole(post.postedBy);

                        return (
                          <div 
                            key={post.id}
                            className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                          >
                            {/* Left Column: Post Thumbnail + Main Details */}
                            <div className="flex items-start gap-4 flex-1 min-w-0">
                              {/* Media Thumbnail */}
                              <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                                {post.image ? (
                                  <img 
                                    src={post.image} 
                                    alt="Post Thumbnail" 
                                    className="w-full h-full object-cover"
                                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=200'; }}
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                                    <i className={`${getPostTypeIconClass(post.type)} text-2xl`} />
                                  </div>
                                )}
                                
                                {/* Platform Badge */}
                                <div className="absolute top-1 left-1">
                                  {post.platform === 'instagram' ? (
                                    <div className="w-5 h-5 rounded-md flex items-center justify-center shadow-xs" style={{ background: 'linear-gradient(135deg, #f09433, #bc1888)' }}>
                                      <i className="ti ti-brand-instagram text-white text-xs" />
                                    </div>
                                  ) : (
                                    <div className="w-5 h-5 rounded-md bg-[#185FA5] flex items-center justify-center shadow-xs">
                                      <i className="ti ti-brand-facebook text-white text-xs" />
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Title, Caption & Meta Details */}
                              <div className="flex flex-col gap-1 min-w-0 flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-xs font-bold text-slate-900 truncate">
                                    {post.accountName}
                                  </span>
                                  <span className="text-slate-300">•</span>
                                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                                    <Clock size={12} className="text-slate-400" />
                                    {postTimeStr}
                                  </span>
                                  <span className="text-slate-300">•</span>
                                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 flex items-center gap-1">
                                    <i className={`${getPostTypeIconClass(post.type)} text-xs`} />
                                    {getPostTypeLabel(post.type)}
                                  </span>
                                </div>

                                {post.caption && (
                                  <p className="text-xs text-slate-600 line-clamp-2 font-normal mt-0.5">
                                    {post.caption}
                                  </p>
                                )}

                                {(post.reach || post.status === 'Published') && (
                                  <div className="flex items-center gap-4 mt-1.5 text-[11px] select-none">
                                    <span className="flex items-center gap-1 font-bold text-slate-800">
                                      {post.reach || '15.1K'} <span className="font-normal text-slate-400">reach</span>
                                    </span>
                                    <span className="flex items-center gap-1 font-bold text-emerald-600">
                                      {post.er || '3.6%'} <span className="font-normal text-slate-400">ER</span>
                                    </span>
                                  </div>
                                )}

                                <div className="flex items-center gap-3 mt-1.5 text-[11px] text-slate-500 font-medium">
                                  <span className="flex items-center gap-1">
                                    <MapPin size={12} className="text-slate-400" />
                                    {post.outlets?.[0]?.city || 'Global Outlet'} {post.outletsCount > 0 ? `(${post.outletsCount} outlets)` : ''}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <User size={12} className="text-slate-400" />
                                    {post.postedBy}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Right Column: Status Pills & Quick Actions */}
                            <div className="flex items-center gap-3 border-t md:border-t-0 pt-2 md:pt-0 border-slate-100 w-full md:w-auto justify-between md:justify-end shrink-0">
                              {/* Role Badge */}
                              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-bold uppercase tracking-wider">
                                {postRole}
                              </span>

                              {/* Status Badge Pill */}
                              <span 
                                className="px-3 py-1 rounded-full text-xs font-bold border leading-none"
                                style={{
                                  backgroundColor: styles.bg,
                                  borderColor: styles.border,
                                  color: styles.text800
                                }}
                              >
                                {post.status === 'Pending' ? 'Scheduled' : post.status}
                              </span>

                              {/* Action Buttons */}
                              <div className="flex items-center gap-1 ml-2">
                                {onSelectPost && (
                                  <button
                                    onClick={() => onSelectPost(post)}
                                    className="p-2 rounded-xl text-slate-500 hover:text-primary hover:bg-primary/10 transition-colors cursor-pointer"
                                    title="View Post Details"
                                  >
                                    <Eye size={16} />
                                  </button>
                                )}
                                {onEditPost && (
                                  <button
                                    onClick={() => onEditPost(post)}
                                    className="p-2 rounded-xl text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition-colors cursor-pointer"
                                    title="Edit Post"
                                  >
                                    <Edit2 size={16} />
                                  </button>
                                )}
                                {onDeletePost && (
                                  <button
                                    onClick={() => onDeletePost(post)}
                                    className="p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                                    title="Delete Post"
                                  >
                                    <Trash2 size={16} />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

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
            <div className="flex items-center gap-1.5">
              <span className="w-[6px] h-[6px] rounded-full bg-[#9CA3AF]" />
              <span>Draft</span>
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

