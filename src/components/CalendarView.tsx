import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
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
  Filter,
  Image as ImageIcon,
  Video,
  Play,
  Layers,
  LayoutGrid,
  Instagram,
  Facebook
} from 'lucide-react';
import { Post, PostStatus, Platform } from '../types';
import { DateFilter } from './UtilityRow';
import { SocionixMultiFilter } from './SocionixFilterDropdown';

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

/** Renders the matching Lucide icon for a post media type. */
const PostTypeIcon = ({
  type,
  size = 12,
  className = '',
  style,
}: {
  type: string;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}) => {
  switch (type) {
    case 'CAROUSEL':
      return <Layers size={size} className={className} style={style} />;
    case 'VIDEO':
      return <Video size={size} className={className} style={style} />;
    case 'REEL':
      return <Play size={size} className={className} style={style} />;
    case 'STORY':
      return <LayoutGrid size={size} className={className} style={style} />;
    case 'IMAGE':
    case 'COVER_IMAGE':
    default:
      return <ImageIcon size={size} className={className} style={style} />;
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

  const [currentDate] = useState<Date>(defaultRefDate);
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

  return (
    <div className="flex-grow flex flex-col bg-bg-page overflow-hidden select-none font-sans h-full relative">
      
      {/* ─── 1. TOPBAR ────────────────────────────────────────────────── */}
      <header className="min-h-[64px] lg:h-[72px] px-4 sm:px-6 lg:px-8 py-3 lg:py-0 flex flex-wrap items-center justify-between gap-3 bg-bg-surface border-b border-border-default shrink-0 z-20 relative select-none">
        <h1 className="text-[24px] leading-[30px] sm:text-[24px] leading-[30px] font-normal tracking-tight text-text-primary">Calendar</h1>

        {/* Right: View Switcher, Platform Filter, + New Post */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full xl:w-auto justify-between sm:justify-start">
          {/* View Mode Toggle Switcher */}
          <div className="flex items-center bg-bg-surface-secondary p-1 rounded-xl border border-border-default/80">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-[12px] font-normal transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-bg-surface text-primary shadow-xs font-normal'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <CalendarIcon size={14} />
              <span>Calendar Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-[12px] font-normal transition-all cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-bg-surface text-primary shadow-xs font-normal'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <List size={14} />
              <span>Date-Wise List</span>
            </button>
          </div>

          {/* Platform filter toggle buttons */}
          <div className="flex items-center gap-1 border border-border-default rounded-full p-0.5 bg-bg-surface select-none overflow-x-auto max-w-full">
            <button
              type="button"
              onClick={() => setSelectedPlatforms([])}
              className={`px-3 py-1.5 rounded-full text-[12px] font-normal transition-all cursor-pointer ${
                selectedPlatforms.length === 0 || selectedPlatforms.length === 2
                  ? 'bg-[#E3F0FC] border-[0.5px] border-[#1976D2] text-[#1565C0]'
                  : 'bg-transparent border-[0.5px] border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setSelectedPlatforms(prev => prev.length === 1 && prev[0] === 'instagram' ? [] : ['instagram'])}
              className={`px-3 py-1.5 rounded-full text-[12px] font-normal transition-all cursor-pointer ${
                selectedPlatforms.length === 1 && selectedPlatforms[0] === 'instagram'
                  ? 'bg-[#FBEAF0] border-[0.5px] border-[#D4537E] text-[#993556]'
                  : 'bg-transparent border-[0.5px] border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              Instagram
            </button>
            <button
              type="button"
              onClick={() => setSelectedPlatforms(prev => prev.length === 1 && prev[0] === 'facebook' ? [] : ['facebook'])}
              className={`px-3 py-1.5 rounded-full text-[12px] font-normal transition-all cursor-pointer ${
                selectedPlatforms.length === 1 && selectedPlatforms[0] === 'facebook'
                  ? 'bg-[#E6F1FB] border-[0.5px] border-[#185FA5] text-[#0C447C]'
                  : 'bg-transparent border-[0.5px] border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              Facebook
            </button>
          </div>

          <button 
            className="flex h-[40px] items-center gap-1.5 rounded-full bg-primary px-4 sm:px-5 text-[13px] sm:text-[14px] font-normal text-white transition-all hover:bg-primary-dark active:scale-95 cursor-pointer shadow-sm shadow-primary/10 hover:shadow-md shrink-0 whitespace-nowrap"
            onClick={() => onCreatePost && onCreatePost('create-image-post')}
          >
            <span>+ New Post</span>
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto flex flex-col min-h-0">
      {/* ─── METRICS STRIP (Stats Cards) ───────────────────────────────────────── */}
      <div className="bg-bg-surface px-4 sm:px-6 lg:px-8 py-4 sm:py-5 shrink-0 border-b border-border-default/50">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 select-none">
          {/* Total Posts */}
          <div className="group relative flex items-center justify-between rounded-[20px] bg-bg-surface border border-border-default p-5 shadow-sm transition-all hover:shadow-md hover:border-primary duration-200">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-primary-container shrink-0">
                <BarChart3 size={18} strokeWidth={2.5} className="text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] leading-[14px] font-normal text-text-tertiary uppercase tracking-[0.05em]">Total Posts</span>
                <span className="text-[25px] font-normal text-text-primary mt-1 leading-none tracking-[-0.02em] tabular-nums">{stats.total}</span>
              </div>
            </div>
          </div>

          {/* Static Posts */}
          <div className="group relative flex items-center justify-between rounded-[20px] bg-bg-surface border border-border-default p-5 shadow-sm transition-all hover:shadow-md hover:border-primary duration-200">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-primary-container shrink-0">
                <ImageIcon size={18} className="text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] leading-[14px] font-normal text-text-tertiary uppercase tracking-[0.05em]">Static Posts</span>
                <span className="text-[25px] font-normal text-text-primary mt-1 leading-none tracking-[-0.02em] tabular-nums">{stats.staticPosts}</span>
              </div>
            </div>
          </div>

          {/* Video Posts */}
          <div className="group relative flex items-center justify-between rounded-[20px] bg-bg-surface border border-border-default p-5 shadow-sm transition-all hover:shadow-md hover:border-primary duration-200">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-purple-50 shrink-0">
                <Video size={18} className="text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] leading-[14px] font-normal text-text-tertiary uppercase tracking-[0.05em]">Video & Reel Posts</span>
                <span className="text-[25px] font-normal text-text-primary mt-1 leading-none tracking-[-0.02em] tabular-nums">{stats.videoPosts}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Calendar Outer Card Container ───────────────────────────────────── */}
      <div className="flex-grow flex flex-col m-3 sm:m-6 lg:m-8 bg-bg-surface border border-border-default rounded-[20px] overflow-hidden shadow-sm min-h-[480px]">
        
        {/* ─── QUICK FILTERS & DATE FILTER BAR ────────────────────────────────────── */}
        <div className="px-4 sm:px-6 py-3 border-b border-border-default flex flex-wrap items-center justify-between gap-3 bg-bg-surface shrink-0 select-none">
          <div className="flex flex-wrap items-center gap-3">
            {/* Product Standard Date Filter Component */}
            <DateFilter 
              selected={dateFilter} 
              onChange={(val) => setDateFilter(val)} 
              align="left"
            />

            {/* Posted By Filter */}
            <SocionixMultiFilter
              label="Posted By"
              options={[
                { value: 'AGL', label: 'AGL' },
                { value: 'Brands', label: 'Brands' },
                { value: 'Dealer', label: 'Dealer' }
              ]}
              selected={selectedPostedBy}
              onChange={setSelectedPostedBy}
              className="min-w-[130px]"
            />

            {/* Platform Filter */}
            <SocionixMultiFilter
              label="Platform"
              options={[
                { value: 'facebook', label: 'Facebook' },
                { value: 'instagram', label: 'Instagram' }
              ]}
              selected={selectedPlatforms}
              onChange={setSelectedPlatforms}
              className="min-w-[130px]"
            />

            {/* Status Filter */}
            <SocionixMultiFilter
              label="Status"
              options={[
                { value: 'Published', label: 'Published' },
                { value: 'Scheduled', label: 'Scheduled' },
                { value: 'Failed', label: 'Failed' },
                { value: 'Draft', label: 'Draft' }
              ]}
              selected={selectedStatus}
              onChange={setSelectedStatus}
              className="min-w-[130px]"
            />
          </div>
          
          {/* Right Side: Search Box + Clear Filters */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            {/* Instant Search Bar */}
            <div className="relative flex-1 sm:flex-initial min-w-0">
              <Search className="w-4 h-4 text-text-tertiary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posts or captions..."
                className="h-[40px] pl-10 pr-8 bg-bg-page border border-border-default/80 rounded-xl text-[12px] font-normal text-text-primary focus:bg-bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all w-full sm:w-56"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-secondary"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            {(selectedPostedBy.length > 0 || selectedPlatforms.length > 0 || selectedStatus.length > 0 || dateFilter !== 'All Time' || searchQuery) && (
              <button 
                type="button" 
                onClick={handleClearFilters}
                className="h-[40px] px-3.5 rounded-xl border border-error/30 bg-error-container/70 socionix-filter-font text-on-error-container hover:bg-error-container transition-colors cursor-pointer"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* ─── VIEW MODE 1: GRID CALENDAR VIEW ───────────────────────────────── */}
        {viewMode === 'grid' ? (
          <div className="flex-1 overflow-x-auto flex flex-col min-h-0" tabIndex={0} role="region" aria-label="Weekly schedule grid">
            <div className="min-w-[680px] flex-1 flex flex-col min-h-0">
            {/* DAY HEADER STRIP */}
            <div className="grid grid-cols-[52px_repeat(7,1fr)] border-b border-border-default h-[64px] bg-bg-surface items-center select-none shrink-0 z-10 relative">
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
                    <span className={`text-[10px] uppercase font-normal tracking-wider leading-none ${
                      isToday ? 'text-primary' : 'text-text-tertiary'
                    }`}>
                      {dayLabel}
                    </span>
                    <span className={`text-[20px] font-normal mt-1 leading-none ${
                      isToday ? 'text-primary' : 'text-text-primary'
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
            <div className="flex-1 overflow-y-auto bg-bg-surface relative">
              <div className="grid grid-cols-[52px_repeat(7,1fr)] min-w-0 relative">
                
                {/* Time Labels Column */}
                <div className="flex flex-col select-none border-r border-border-default/70 bg-bg-surface">
                  {timeLabels.map((time, idx) => (
                    <div 
                      key={idx} 
                      className="h-[52px] flex items-center justify-end pr-2 text-[10px] text-text-tertiary font-normal leading-none border-b border-border-default/30 last:border-b-0"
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
                          : (slotIdx % 2 === 0 ? 'bg-bg-surface' : 'bg-bg-surface-secondary/30');
                        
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

                        return (
                          <React.Fragment key={post.id}>
                            <div
                              onClick={(e) => {
                                e.stopPropagation();
                                if (onSelectPost) onSelectPost(post);
                              }}
                              onMouseEnter={() => setHoveredPostId(post.id)}
                              onMouseLeave={() => setHoveredPostId(null)}
                              className="absolute left-[3px] right-[3px] rounded-md border p-1.5 flex flex-col justify-center cursor-pointer hover:opacity-90 transition-all overflow-hidden select-none z-10 shadow-2xs"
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
                                    <Instagram size={8} className="text-white" />
                                  </div>
                                ) : (
                                  <div className="w-[13px] h-[13px] rounded-[2px] bg-[#185FA5] flex items-center justify-center shrink-0">
                                    <Facebook size={8} className="text-white" />
                                  </div>
                                )}
                                <span 
                                  className="text-[10px] font-normal truncate block leading-none flex-1 min-w-0" 
                                  style={{ color: styles.text800 }}
                                >
                                  {post.accountName}
                                </span>
                              </div>

                              <div className="flex items-center gap-1 mt-0.5 leading-none select-none">
                                <PostTypeIcon
                                  type={post.type}
                                  size={10}
                                  style={{ color: styles.text600 }}
                                />
                                <span 
                                  className="text-[10px] font-normal leading-none"
                                  style={{ color: styles.text600 }}
                                >
                                  {postTypeLabel} &middot; {postTimeStr}
                                </span>
                              </div>
                            </div>

                            {/* Tooltip Preview Card */}
                            {hoveredPostId === post.id && (
                              <div
                                className="absolute z-50 w-56 bg-bg-surface border border-border-emphasis rounded-xl p-3.5 flex flex-col gap-2.5 select-none pointer-events-none shadow-xl animate-fade-in"
                                style={{
                                  top: `${top}px`,
                                  left: idx < 4 ? 'calc(100% + 6px)' : 'auto',
                                  right: idx >= 4 ? 'calc(100% + 6px)' : 'auto',
                                  borderLeftWidth: '3.5px',
                                  borderLeftColor: styles.border
                                }}
                              >
                                <div className="flex items-center justify-between text-[10px] font-normal text-text-secondary leading-none">
                                  <div className="flex items-center gap-1.5 min-w-0">
                                    {post.platform === 'instagram' ? (
                                      <div 
                                        className="w-[13px] h-[13px] rounded-[2px] flex items-center justify-center shrink-0"
                                        style={{ background: 'linear-gradient(135deg, #f09433, #bc1888)' }}
                                      >
                                        <Instagram size={8} className="text-white" />
                                      </div>
                                    ) : (
                                      <div className="w-[13px] h-[13px] rounded-[2px] bg-[#185FA5] flex items-center justify-center shrink-0">
                                        <Facebook size={8} className="text-white" />
                                      </div>
                                    )}
                                    <span className="truncate block font-normal">{platformName}</span>
                                  </div>
                                  <span className="text-text-tertiary shrink-0 font-normal">{postTimeStr}</span>
                                </div>

                                {post.image && (
                                  <div className="w-full h-24 rounded-md overflow-hidden border border-border-default shrink-0 bg-bg-surface-secondary">
                                    <img 
                                      src={post.image} 
                                      alt="Preview" 
                                      className="w-full h-full object-cover"
                                      onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=200'; }}
                                    />
                                  </div>
                                )}

                                {post.caption && (
                                  <p className="text-[11px] text-text-primary leading-snug font-normal line-clamp-3 select-none">
                                    {post.caption}
                                  </p>
                                )}

                                {(post.reach || post.status === 'Published') && (
                                  <div className="flex items-center justify-between text-[10px] pt-1.5 border-t border-border-default/70 select-none">
                                    <span className="font-normal text-text-primary">{post.reach || '15.1K'} <span className="font-normal text-text-tertiary">reach</span></span>
                                    <span className="font-normal text-success-dark">{post.er || '3.6%'} <span className="font-normal text-text-tertiary">ER</span></span>
                                  </div>
                                )}

                                <div className="flex flex-col gap-0.5 border-t border-border-default pt-2 mt-0.5 text-[10px] text-text-tertiary font-normal uppercase tracking-wider leading-none">
                                  <div className="flex items-center gap-1 select-none">
                                    <User size={10} className="text-text-tertiary shrink-0" />
                                    <span className="truncate text-text-secondary">@{post.accountName}</span>
                                  </div>
                                  <div className="flex items-center gap-1 mt-0.5 select-none">
                                    <MapPin size={10} className="text-text-tertiary shrink-0" />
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
            </div>
          </div>
        ) : (
          /* ─── VIEW MODE 2: DATE-WISE LIST / TIMELINE VIEW ──────────────────── */
          <div className="flex-1 overflow-y-auto p-6 pb-24 bg-bg-page/50">
            {dateWiseGroups.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 rounded-full bg-bg-surface-secondary flex items-center justify-center text-text-tertiary mb-4">
                  <CalendarDays size={32} />
                </div>
                <h3 className="text-base font-normal text-text-primary">No Published Posts Found</h3>
                <p className="text-xs text-text-secondary mt-1 max-w-sm">
                  There are no posts matching your selected date filter and search criteria. Try adjusting your filters.
                </p>
                <button
                  onClick={handleClearFilters}
                  className="mt-4 px-4 py-2 bg-primary text-white text-xs font-normal rounded-xl hover:bg-primary-dark transition-colors cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-6 max-w-5xl mx-auto pb-4">
                {dateWiseGroups.map((group) => (
                  <div key={group.dateKey} className="flex flex-col gap-3">
                    {/* Date Section Header - Solid Background to prevent overlap */}
                    <div className="sticky top-0 z-20 flex items-center gap-3 bg-bg-surface py-2.5 px-4 rounded-xl border border-border-default/90 shadow-xs mb-1">
                      <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary font-normal">
                        <CalendarIcon size={15} />
                      </div>
                      <span className="text-sm font-normal text-text-primary">
                        {group.formattedDate}
                      </span>
                      <span className="ml-auto text-xs font-normal px-2.5 py-0.5 bg-border-default/80 text-text-secondary rounded-full">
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
                            className="bg-bg-surface rounded-xl border border-border-default p-4 shadow-2xs hover:shadow-md hover:border-border-emphasis transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                          >
                            {/* Left Column: Post Thumbnail + Main Details */}
                            <div className="flex items-start gap-4 flex-1 min-w-0">
                              {/* Media Thumbnail */}
                              <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-bg-surface-secondary border border-border-default shrink-0">
                                {post.image ? (
                                  <img 
                                    src={post.image} 
                                    alt="Post Thumbnail" 
                                    className="w-full h-full object-cover"
                                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=200'; }}
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center text-text-tertiary">
                                    <PostTypeIcon type={post.type} size={20} />
                                  </div>
                                )}
                                
                                {/* Platform Badge */}
                                <div className="absolute top-1 left-1">
                                  {post.platform === 'instagram' ? (
                                    <div className="w-5 h-5 rounded-md flex items-center justify-center shadow-xs" style={{ background: 'linear-gradient(135deg, #f09433, #bc1888)' }}>
                                      <Instagram size={12} className="text-white" />
                                    </div>
                                  ) : (
                                    <div className="w-5 h-5 rounded-md bg-[#185FA5] flex items-center justify-center shadow-xs">
                                      <Facebook size={12} className="text-white" />
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Title, Caption & Meta Details */}
                              <div className="flex flex-col gap-1 min-w-0 flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-xs font-normal text-text-primary truncate">
                                    {post.accountName}
                                  </span>
                                  <span className="text-text-tertiary">•</span>
                                  <span className="text-xs font-normal text-text-secondary flex items-center gap-1">
                                    <Clock size={12} className="text-text-tertiary" />
                                    {postTimeStr}
                                  </span>
                                  <span className="text-text-tertiary">•</span>
                                  <span className="text-[11px] font-normal px-2 py-0.5 rounded-md bg-bg-surface-secondary text-text-secondary flex items-center gap-1">
                                    <PostTypeIcon type={post.type} size={12} />
                                    {getPostTypeLabel(post.type)}
                                  </span>
                                </div>

                                {post.caption && (
                                  <p className="text-xs text-text-secondary line-clamp-2 font-normal mt-0.5">
                                    {post.caption}
                                  </p>
                                )}

                                {(post.reach || post.status === 'Published') && (
                                  <div className="flex items-center gap-4 mt-1.5 text-[11px] select-none">
                                    <span className="flex items-center gap-1 font-normal text-text-primary">
                                      {post.reach || '15.1K'} <span className="font-normal text-text-tertiary">reach</span>
                                    </span>
                                    <span className="flex items-center gap-1 font-normal text-success-dark">
                                      {post.er || '3.6%'} <span className="font-normal text-text-tertiary">ER</span>
                                    </span>
                                  </div>
                                )}

                                <div className="flex items-center gap-3 mt-1.5 text-[11px] text-text-secondary font-normal">
                                  <span className="flex items-center gap-1">
                                    <MapPin size={12} className="text-text-tertiary" />
                                    {post.outlets?.[0]?.city || 'Global Outlet'} {post.outletsCount > 0 ? `(${post.outletsCount} outlets)` : ''}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <User size={12} className="text-text-tertiary" />
                                    {post.postedBy}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Right Column: Status Pills & Quick Actions */}
                            <div className="flex items-center gap-3 border-t md:border-t-0 pt-2 md:pt-0 border-border-default w-full md:w-auto justify-between md:justify-end shrink-0">
                              {/* Role Badge */}
                              <span className="px-2.5 py-1 rounded-lg bg-bg-surface-secondary text-text-secondary text-[11px] font-normal uppercase tracking-wider">
                                {postRole}
                              </span>

                              {/* Status Badge Pill */}
                              <span 
                                className="px-3 py-1 rounded-full text-xs font-normal border leading-none"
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
                                    className="p-2 rounded-xl text-text-secondary hover:text-primary hover:bg-primary/10 transition-colors cursor-pointer"
                                    title="View Post Details"
                                  >
                                    <Eye size={16} />
                                  </button>
                                )}
                                {onEditPost && (
                                  <button
                                    onClick={() => onEditPost(post)}
                                    className="p-2 rounded-xl text-text-secondary hover:text-on-warning-container hover:bg-warning-container transition-colors cursor-pointer"
                                    title="Edit Post"
                                  >
                                    <Edit2 size={16} />
                                  </button>
                                )}
                                {onDeletePost && (
                                  <button
                                    onClick={() => onDeletePost(post)}
                                    className="p-2 rounded-xl text-text-secondary hover:text-on-error-container hover:bg-error-container transition-colors cursor-pointer"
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

        {/* ─── 4. FOOTER SUMMARY BAR ────────────────────────────────────── */}
        <footer className="min-h-[44px] px-4 sm:px-8 py-2 flex flex-wrap items-center justify-between gap-2 bg-bg-surface-secondary border-t border-border-default shrink-0 select-none text-[11px] font-normal text-text-secondary z-10 relative">
          {/* Left: Color Legend */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4.5">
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
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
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

    </div>
  );
}

