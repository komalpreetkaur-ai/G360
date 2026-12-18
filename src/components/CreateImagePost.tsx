import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowLeft, Facebook, Instagram, Globe, ThumbsUp, MessageSquare, 
  Share2, ChevronDown, Check, Image as ImageIcon, HelpCircle, 
  Bookmark, Sparkles, Clock, Calendar, ChevronRight, Trash2, 
  UploadCloud, CheckCircle2, Sun, Moon, Info, Play, Plus, ChevronLeft, X,
  Search, FileEdit, Crop, FolderOpen, RotateCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import { format } from 'date-fns';
import { Toast } from './Toast';
import { Post } from '../types';
import { BAM_INITIAL_FOLDERS, BAM_INITIAL_CREATIVES, BamCreative } from '../data/bamAssets';

// Asynchronous Client-side Media Validator
const validateMediaFile = (file: File, type: string, platforms: string[]): Promise<string | null> => {
  return new Promise((resolve) => {
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    const sizeMB = file.size / (1024 * 1024);

    // 1. Image Post
    if (type === 'Image') {
      if (file.type.startsWith('video/')) {
        return resolve('Unsupported media type: Video uploads are rejected for image posts.');
      }
      const allowedExts = ['jpg', 'jpeg', 'png', 'webp', 'bmp'];
      if (!allowedExts.includes(ext)) {
        return resolve('Unsupported media type: Valid formats are JPG, JPEG, PNG, WEBP, BMP.');
      }
      if (sizeMB > 10) {
        return resolve('File size exceeded: Maximum size for image posts is 10 MB.');
      }
      return resolve(null);
    }

    // 2. Carousel Post
    if (type === 'Carousel') {
      if (file.type.startsWith('video/')) {
        return resolve('Unsupported media type: Video uploads are rejected for carousel posts.');
      }
      const allowedExts = ['jpg', 'jpeg', 'png'];
      if (!allowedExts.includes(ext)) {
        return resolve('Unsupported media type: Valid formats for Carousel are JPG, JPEG, PNG.');
      }
      if (sizeMB > 8) {
        return resolve('File size exceeded: Maximum size per carousel image is 8 MB.');
      }

      // Instagram Aspect Ratio validation
      if (platforms.includes('instagram')) {
        const img = new Image();
        img.src = URL.createObjectURL(file);
        img.onload = () => {
          window.URL.revokeObjectURL(img.src);
          const ratio = img.width / img.height;
          if (ratio < 0.8 || ratio > 1.91) {
            return resolve('Aspect ratio invalid: Instagram Carousel aspect ratio must be between 0.8 and 1.91.');
          }
          resolve(null);
        };
        img.onerror = () => {
          resolve('Invalid image file.');
        };
        return;
      }
      return resolve(null);
    }

    // 3. Video Post
    if (type === 'Video') {
      if (file.type.startsWith('image/')) {
        return resolve('Unsupported media type: Image uploads are rejected for video posts.');
      }
      if (ext !== 'mp4') {
        return resolve('Unsupported media type: Only MP4 format is supported for Video posts.');
      }
      if (sizeMB > 250) {
        return resolve('File size exceeded: Maximum size for video posts is 250 MB.');
      }
      
      // Duration Check
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.src = URL.createObjectURL(file);
      video.onloadedmetadata = () => {
        window.URL.revokeObjectURL(video.src);
        if (video.duration > 1200) {
          return resolve('Duration exceeded: Maximum video duration is 20 minutes.');
        }
        resolve(null);
      };
      video.onerror = () => {
        resolve('Invalid video file.');
      };
      return;
    }

    // 4. Reels Post
    if (type === 'Reel') {
      if (file.type.startsWith('image/')) {
        return resolve('Unsupported media type: Image uploads are rejected for Reels.');
      }
      const allowedExts = ['mp4', 'mov'];
      if (!allowedExts.includes(ext)) {
        return resolve('Unsupported media type: Only MP4 and MOV formats are supported for Reels.');
      }
      if (sizeMB > 1000) {
        return resolve('File size exceeded: Maximum size for Reels is 1 GB (1000 MB).');
      }
      
      // Duration Check
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.src = URL.createObjectURL(file);
      video.onloadedmetadata = () => {
        window.URL.revokeObjectURL(video.src);
        if (video.duration < 3 || video.duration > 90) {
          return resolve('Duration invalid: Reels duration must be between 3 and 90 seconds.');
        }
        resolve(null);
      };
      video.onerror = () => {
        resolve('Invalid video file.');
      };
      return;
    }

    // 5. Story Post
    if (type === 'Story') {
      const isVideo = file.type.startsWith('video/');
      if (isVideo) {
        if (ext !== 'mp4') {
          return resolve('Unsupported media type: Only MP4 format is supported for Story videos.');
        }
        if (sizeMB > 20) {
          return resolve('File size exceeded: Maximum size for Story videos is 20 MB.');
        }
        
        // Duration Check
        const video = document.createElement('video');
        video.preload = 'metadata';
        video.src = URL.createObjectURL(file);
        video.onloadedmetadata = () => {
          window.URL.revokeObjectURL(video.src);
          if (video.duration > 60) {
            return resolve('Duration exceeded: Maximum Story video duration is 60 seconds.');
          }
          resolve(null);
        };
        video.onerror = () => {
          resolve('Invalid video file.');
        };
        return;
      } else {
        const allowedExts = ['jpg', 'jpeg', 'png', 'bmp', 'gif', 'tiff'];
        if (!allowedExts.includes(ext)) {
          return resolve('Unsupported media type: Valid formats for Story images are JPEG, PNG, BMP, GIF, TIFF.');
        }
        if (sizeMB > 10) {
          return resolve('File size exceeded: Maximum size for Story images is 10 MB.');
        }
        
        // Resolution Check
        const img = new Image();
        img.src = URL.createObjectURL(file);
        img.onload = () => {
          window.URL.revokeObjectURL(img.src);
          if (img.width < 540 || img.height < 960 || img.width > 1080 || img.height > 1920) {
            return resolve('Resolution invalid: Story image resolution must be between 540x960 and 1080x1920.');
          }
          resolve(null);
        };
        img.onerror = () => {
          resolve('Invalid image file.');
        };
        return;
      }
    }

    // 6. Cover Image Post
    if (type === 'Cover Image') {
      if (file.type.startsWith('video/')) {
        return resolve('Unsupported media type: Video uploads are rejected for cover images.');
      }
      const allowedExts = ['jpg', 'jpeg', 'png'];
      if (!allowedExts.includes(ext)) {
        return resolve('Unsupported media type: Valid formats for Cover Images are JPG, JPEG, PNG.');
      }
      const sizeKB = file.size / 1024;
      if (sizeKB < 10) {
        return resolve('File size invalid: Minimum cover image size is 10 KB.');
      }
      if (sizeMB > 20) {
        return resolve('File size exceeded: Maximum cover image size is 20 MB.');
      }

      // Dimension Check
      const img = new Image();
      img.src = URL.createObjectURL(file);
      img.onload = () => {
        window.URL.revokeObjectURL(img.src);
        if (img.width < 400 || img.width > 3000 || img.height < 150 || img.height > 1200) {
          return resolve('Dimensions invalid: Cover Image width must be 400px–3000px, and height 150px–1200px.');
        }
        resolve(null);
      };
      img.onerror = () => {
        resolve('Invalid image file.');
      };
      return;
    }

    return resolve(null);
  });
};

interface SelectOption {
  value: string;
  label: string;
}

interface CustomSingleSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
}

function CustomSingleSelect({ value, onChange, options, placeholder = 'Select Option...', error }: CustomSingleSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = options.find(opt => opt.value === value);

  return (
    <div className="relative w-full font-sans" ref={containerRef}>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full rounded-xl border bg-bg-surface px-4 py-3 pr-10 min-h-[48px] flex items-center justify-between cursor-pointer transition-all shadow-xs ${
          isOpen 
            ? 'border-[#3b82f6] ring-2 ring-[#3b82f6]/20' 
            : error 
              ? 'border-error ring-2 ring-red-500/20' 
              : 'border-border-default hover:border-border-emphasis'
        }`}
      >
        <span className={`text-[14px] font-normal truncate ${selectedOption ? 'text-text-primary' : 'text-text-tertiary'}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown 
          className={`h-5 w-5 text-text-tertiary transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary' : ''}`} 
        />
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1.5 bg-bg-surface border border-border-default rounded-xl shadow-xl z-50 overflow-hidden max-h-[250px] overflow-y-auto animate-fade-in">
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <div
                key={opt.value}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`px-4 py-3 text-[14px] font-normal cursor-pointer transition-colors flex items-center justify-between ${
                  isSelected 
                    ? 'bg-[#e9f2ff]/60 text-primary hover:bg-[#e9f2ff]' 
                    : 'bg-bg-surface hover:bg-bg-surface-secondary text-text-primary'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && (
                  <Check className="w-4 h-4 text-primary" strokeWidth={2.5} />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
interface FilterDropdownProps {
  label: string;
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  searchPlaceholder?: string;
}

function FilterDropdown({ label, options, selected, onChange, searchPlaceholder }: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(opt =>
    opt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange([...new Set([...selected, ...filteredOptions])]);
  };

  const handleClearAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(selected.filter(o => !filteredOptions.includes(o)));
  };

  const handleToggleOption = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter(o => o !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  const hasSelections = selected.length > 0;
  const isFloating = isOpen || hasSelections;

  return (
    <div className="relative w-full font-sans animate-fade-in" ref={containerRef}>
      {/* Dropdown Trigger */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`relative flex h-[40px] items-center justify-between gap-2 px-3.5 rounded-xl border text-[13px] font-normal cursor-pointer select-none transition-all ${
          isOpen 
            ? 'border-primary ring-2 ring-primary/20 bg-primary-container/30' 
            : hasSelections 
              ? 'border-primary/40 bg-primary-container/90 text-primary shadow-2xs' 
              : 'border-border-default/80 bg-bg-surface text-text-primary hover:border-border-emphasis hover:bg-bg-surface-secondary/80'
        }`}
      >
        {/* Label */}
        <span className="text-[13px] font-normal text-text-primary truncate pr-2">
          {hasSelections ? `${label}: ${selected.join(', ')}` : label}
        </span>

        {/* Arrow Icon */}
        <span className="text-text-tertiary shrink-0">
          <ChevronDown size={14} className={`transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary' : ''}`} />
        </span>
      </div>

      {/* Dropdown Options Popover */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 min-w-[240px] bg-bg-surface border border-border-default/90 shadow-lg shadow-slate-900/10 rounded-xl overflow-hidden z-50 animate-scale-in">
          {/* Header */}
          <div className="px-5 pt-4 pb-3 border-b border-border-default/90 flex items-center justify-between">
            <span className="text-[12px] font-normal uppercase text-text-tertiary tracking-wider block">
              {label}
            </span>
            <div className="flex items-center gap-2">
              <button 
                type="button" 
                onClick={handleSelectAll}
                className="text-[11px] font-normal text-primary hover:underline cursor-pointer"
              >
                All
              </button>
              {selected.length > 0 && (
                <button 
                  type="button" 
                  onClick={handleClearAll}
                  className="text-[11px] font-normal text-error hover:underline cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Search Box (if needed) */}
          {searchPlaceholder && (
            <div className="px-4 pt-3 pb-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full h-8.5 px-3 border border-border-default rounded-xl bg-bg-surface text-[13px] font-normal placeholder:text-text-tertiary text-text-secondary outline-none focus:border-primary transition-all"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}

          {/* Options List */}
          <div className="p-3 max-h-[260px] overflow-y-auto flex flex-col gap-0.5 custom-scrollbar">
            {filteredOptions.length > 0 ? (
              filteredOptions.map(option => {
                const isChecked = selected.includes(option);
                return (
                  <label 
                    key={option}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleOption(option);
                    }}
                    className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-bg-surface-secondary cursor-pointer select-none transition-colors"
                  >
                    <span className="text-[14px] font-normal text-text-primary">{option}</span>
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all shrink-0 ${
                      isChecked 
                        ? 'bg-primary border-primary text-white shadow-2xs' 
                        : 'border-border-emphasis bg-bg-surface hover:border-border-emphasis'
                    }`}>
                      {isChecked && <Check size={13} strokeWidth={3} />}
                    </div>
                  </label>
                );
              })
            ) : (
              <span className="px-3.5 py-3 text-center text-text-tertiary text-[12px] font-normal">
                No results found
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

interface OutletItem {
  id: string;
  name: string;
  category: 'Premium' | 'Non Premium' | 'Bike Zone';
  channel: string;
  zone: string;
  region: string;
  city: string;
}

const OUTLETS_LIST: OutletItem[] = [
  { id: '1', name: 'Kin Automotive Allentown - C12382', category: 'Premium', channel: 'NADA', zone: 'NORTH', region: 'PENNSYLVANIA', city: 'ALLENTOWN' },
  { id: '2', name: 'Highway Motor Lincoln Park - C12426', category: 'Non Premium', channel: 'NADA', zone: 'WEST', region: 'MICHIGAN', city: 'LINCOLN PARK' },
  { id: '3', name: 'Highway Motors Mesa - 12426', category: 'Bike Zone', channel: 'NADA', zone: 'SOUTH', region: 'ARIZONA', city: 'MESA' },
  { id: '4', name: 'North Automotive Ballantyne - J12162', category: 'Premium', channel: 'NADA', zone: 'EAST', region: 'NORTH CAROLINA', city: 'BALLANTYNE' },
  { id: '5', name: 'Vegas Motor Midtown - C12746', category: 'Non Premium', channel: 'NADA', zone: 'SOUTH', region: 'NEVADA', city: 'MIDTOWN' },
];

interface CreateImagePostProps {
  onBack: () => void;
  onSaveDraft?: (draft: Post) => void;
  onPublish?: (post: Post) => void;
  onPublishToBam?: (creative: BamCreative) => void;
  bamCreatives?: BamCreative[];
  userProfile?: 'publisher' | 'editor' | 'superadmin';
  postToEdit?: Post | null;
}

export function CreateImagePost({ onBack, onSaveDraft, onPublish, onPublishToBam, bamCreatives, userProfile = 'publisher', postToEdit }: CreateImagePostProps) {
  // Accordion Stepper state — single-collapsible (expanding one collapses the others)
  const [expandedSteps, setExpandedSteps] = useState<number[]>([1]);
  const toggleStep = (n: number) => setExpandedSteps(prev => prev.includes(n) ? [] : [n]);
  const openStep = (n: number) => setExpandedSteps([n]);

  // Form States
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['facebook']);
  const [selectedOutletNames, setSelectedOutletNames] = useState<string[]>([]);
  const [isOutletFilterOpen, setIsOutletFilterOpen] = useState(false);
  const [selectedOutletCategories, setSelectedOutletCategories] = useState<string[]>([]);
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [selectedZones, setSelectedZones] = useState<string[]>([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  
  // Advanced Filter Search States
  const [channelSearch, setChannelSearch] = useState('');
  const [zoneSearch, setZoneSearch] = useState('');
  const [regionSearch, setRegionSearch] = useState('');
  const [citySearch, setCitySearch] = useState('');
  
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    category: true,
    channel: false,
    zone: false,
    region: false,
    city: false
  });

  const toggleSection = (sec: string) => {
    setExpandedSections(prev => ({ ...prev, [sec]: !prev[sec] }));
  };

  const toggleFilter = (type: 'category' | 'channel' | 'zone' | 'region' | 'city', value: string, allOptions: string[]) => {
    const stateMap = {
      category: [selectedOutletCategories, setSelectedOutletCategories],
      channel: [selectedChannels, setSelectedChannels],
      zone: [selectedZones, setSelectedZones],
      region: [selectedRegions, setSelectedRegions],
      city: [selectedCities, setSelectedCities]
    } as const;

    const [current, setter] = stateMap[type];
    const isAllKey = value === 'All' || value === 'Select All';

    if (isAllKey) {
      if (current.includes(value)) {
        setter([]);
      } else {
        setter([value, ...allOptions]);
      }
    } else {
      setter(prev => {
        let next = prev.includes(value) ? prev.filter(x => x !== value) : [...prev, value];
        const allKey = type === 'category' ? 'All' : 'Select All';
        if (prev.includes(value) && next.includes(allKey)) {
          next = next.filter(x => x !== allKey);
        }
        const allChecked = allOptions.every(o => next.includes(o));
        if (allChecked && !next.includes(allKey)) {
          next = [allKey, ...next];
        }
        return next;
      });
    }
  };

  const getFilteredOutlets = () => {
    return OUTLETS_LIST.filter(outlet => {
      const categoryMatch = selectedOutletCategories.length === 0 || 
                            selectedOutletCategories.includes('All') || 
                            selectedOutletCategories.includes(outlet.category);
      const channelMatch = selectedChannels.length === 0 || 
                           selectedChannels.includes('Select All') || 
                           selectedChannels.includes(outlet.channel);
      const zoneMatch = selectedZones.length === 0 || 
                        selectedZones.includes('Select All') || 
                        selectedZones.includes(outlet.zone);
      const regionMatch = selectedRegions.length === 0 || 
                          selectedRegions.includes('Select All') || 
                          selectedRegions.includes(outlet.region);
      const cityMatch = selectedCities.length === 0 || 
                        selectedCities.includes('Select All') || 
                        selectedCities.includes(outlet.city);
      return categoryMatch && channelMatch && zoneMatch && regionMatch && cityMatch;
    });
  };

  const isOutletFiltered = 
    selectedOutletCategories.length > 0 || 
    selectedChannels.length > 0 ||
    selectedZones.length > 0 ||
    selectedRegions.length > 0 ||
    selectedCities.length > 0;

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (isOutletFiltered) {
      const filtered = getFilteredOutlets();
      setSelectedOutletNames(filtered.map(o => o.name));
      if (filtered.length === OUTLETS_LIST.length) {
        setShowTagsBelow(true);
      } else {
        setShowTagsBelow(false);
      }
    } else {
      setSelectedOutletNames([]);
      setShowTagsBelow(false);
    }
  }, [selectedOutletCategories, selectedChannels, selectedZones, selectedRegions, selectedCities]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOutletDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOutletSelection = (name: string) => {
    setSelectedOutletNames(prev => {
      const next = prev.includes(name) 
        ? prev.filter(x => x !== name) 
        : [...prev, name];
      if (next.length === OUTLETS_LIST.length) {
        setShowTagsBelow(true);
      } else if (next.length === 0) {
        setShowTagsBelow(false);
      }
      return next;
    });
  };

  const toggleSelectAllOutlets = () => {
    if (selectedOutletNames.length === OUTLETS_LIST.length) {
      setSelectedOutletNames([]);
      setShowTagsBelow(false);
    } else {
      setSelectedOutletNames(OUTLETS_LIST.map(o => o.name));
      setShowTagsBelow(true);
    }
    setIsOutletDropdownOpen(false);
  };

  const getOutletInputText = () => {
    if (selectedOutletNames.length === 0) return '';
    if (selectedOutletNames.length === OUTLETS_LIST.length) return 'All Outlets';
    return selectedOutletNames.join(', ');
  };

  const handleOutletInputFocus = () => {
    setIsOutletDropdownOpen(true);
    setOutletSearchQuery('');
  };

  const handleApplyFilters = () => {
    setIsOutletFilterOpen(false);
  };

  const handleClearFilters = () => {
    setSelectedOutletCategories([]);
    setSelectedChannels([]);
    setSelectedZones([]);
    setSelectedRegions([]);
    setSelectedCities([]);
    setSelectedOutletNames([]);
    setShowTagsBelow(false);
    setChannelSearch('');
    setZoneSearch('');
    setRegionSearch('');
    setCitySearch('');
  };

  const [postType, setPostType] = useState<string>('Image');
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [selectedRatio, setSelectedRatio] = useState<string>('1:1');
  const [publishType, setPublishType] = useState<'publish-now' | 'schedule'>('publish-now');
  const [postToBam, setPostToBam] = useState<boolean>(false);
  const [scheduleTime, setScheduleTime] = useState('2026-06-10T19:00');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date('2026-06-10'));
  const [selectedTime, setSelectedTime] = useState<string>('19:00');

  useEffect(() => {
    if (scheduleTime) {
      const parts = scheduleTime.split('T');
      if (parts[0]) {
        setSelectedDate(new Date(parts[0]));
      }
      if (parts[1]) {
        setSelectedTime(parts[1]);
      }
    }
  }, [scheduleTime]);

  const [selectedAccount, setSelectedAccount] = useState<string>('');
  const [category, setCategory] = useState<string>('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Media Upload States (Images array for Carousel, single video URL for Video/Reel)
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [uploadedVideo, setUploadedVideo] = useState<string | null>(null);
  const [activeCarouselIndex, setActiveCarouselIndex] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // BAM Module Asset Picker States
  const [isBamModalOpen, setIsBamModalOpen] = useState(false);
  const [bamSearch, setBamSearch] = useState('');
  const [bamFolderFilter, setBamFolderFilter] = useState<string>('all');
  const [bamTypeFilter, setBamTypeFilter] = useState<'all' | 'image' | 'video'>('all');
  const [bamSelectedIds, setBamSelectedIds] = useState<string[]>([]);
  const [selectedBamAssets, setSelectedBamAssets] = useState<BamCreative[]>([]);

  const openBamModal = () => {
    setBamSearch('');
    setBamFolderFilter('all');
    setBamTypeFilter(
      postType === 'Video' || postType === 'Reel'
        ? 'video'
        : postType === 'Story'
          ? 'all'
          : 'image'
    );
    setBamSelectedIds([]);
    setIsBamModalOpen(true);
  };

  const toggleBamAsset = (asset: BamCreative) => {
    if (postType === 'Carousel') {
      setBamSelectedIds(prev => {
        if (prev.includes(asset.id)) return prev.filter(id => id !== asset.id);
        if (uploadedImages.length + prev.length >= 10) {
          setToast({ message: 'Carousel limit reached (Max 10 images).', type: 'error' });
          return prev;
        }
        return [...prev, asset.id];
      });
    } else {
      setBamSelectedIds(prev => (prev.includes(asset.id) ? [] : [asset.id]));
    }
  };

  const bamCatalog = bamCreatives ?? BAM_INITIAL_CREATIVES;

  const handleConfirmBamSelection = () => {
    const picked = bamCatalog.filter(c => bamSelectedIds.includes(c.id));
    if (picked.length === 0) return;

    const first = picked[0];
    if (first.category === 'video') {
      setUploadedVideo(first.imageUrl);
      setUploadedImages([]);
      setVideoCrop(null);
      setSelectedBamAssets([first]);
    } else if (postType === 'Carousel') {
      const urls = picked.filter(c => c.category === 'image').map(c => c.imageUrl);
      setUploadedImages(prev => [...prev, ...urls].slice(0, 10));
      setUploadedVideo(null);
      setSelectedBamAssets(prev => [...prev, ...picked].slice(0, 10));
    } else {
      setUploadedImages([first.imageUrl]);
      setUploadedVideo(null);
      setSelectedBamAssets([first]);
    }

    setFormErrors(prev => {
      const copy = { ...prev };
      delete copy.media;
      return copy;
    });
    setIsBamModalOpen(false);
    setToast({
      message: `Selected ${picked.length} ${picked.length === 1 ? 'creative' : 'creatives'} from BAM module`,
      type: 'success'
    });
  };

  // Post Details (Step 3 new fields)
  const [isPlaceholderOpen, setIsPlaceholderOpen] = useState(false);
  const captionRef = useRef<HTMLTextAreaElement>(null);

  // AI Hashtag Suggestions (auto-shown from Step 1 & Step 2 selections + Step 3 title)
  const [aiHashtagSeed, setAiHashtagSeed] = useState(0);
  const [isGeneratingHashtags, setIsGeneratingHashtags] = useState(false);

  const toPascalHashtag = (raw: string) => {
    const cleaned = raw
      .replace(/[^a-zA-Z0-9\s]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join('');
    return cleaned ? `#${cleaned}` : '';
  };

  const aiContextSummary = [
    selectedPlatforms.map(p => (p === 'instagram' ? 'Instagram' : 'Facebook')).join(' & ') || 'Social',
    postType,
    selectedRatio,
    category || null,
    selectedOutletNames.length > 0 ? `${selectedOutletNames.length} outlet${selectedOutletNames.length > 1 ? 's' : ''}` : null,
    selectedBamAssets.length > 0 ? 'BAM Creative' : null
  ]
    .filter(Boolean)
    .join(' • ');

  const aiSuggestedHashtags = (() => {
    const pool: string[] = [];
    const addTag = (tag: string) => {
      if (!tag || !/^#[a-zA-Z0-9_]+$/.test(tag)) return;
      if (!pool.some(existing => existing.toLowerCase() === tag.toLowerCase())) {
        pool.push(tag);
      }
    };

    // 1. BAM creative tags
    selectedBamAssets.forEach(asset => {
      asset.tags.slice(0, 4).forEach(t => addTag(toPascalHashtag(t)));
    });

    // 2. Selected Outlets -> city, brand, segment
    const matchedOutlets = OUTLETS_LIST.filter(o => selectedOutletNames.includes(o.name));
    let hasBikeZone = false;
    let hasPremium = false;
    matchedOutlets.forEach(outlet => {
      addTag(toPascalHashtag(outlet.city));
      addTag(toPascalHashtag(outlet.region));
      const brandPart = outlet.name.split('-')[0].replace(new RegExp(outlet.city, 'i'), '').trim();
      if (brandPart) addTag(toPascalHashtag(brandPart));
      if (outlet.category === 'Bike Zone') hasBikeZone = true;
      if (outlet.category === 'Premium') hasPremium = true;
    });
    if (hasBikeZone) {
      ['#BikeZone', '#TwoWheelers', '#RideReady', '#MotorcycleLife'].forEach(addTag);
    }
    if (hasPremium) {
      ['#PremiumMotors', '#LuxuryDrive', '#ShowroomEdition'].forEach(addTag);
    }

    // 3. Content Category (AGL / Brands / Dealer)
    if (category === 'Brands') {
      ['#BrandSpotlight', '#OfficialLaunch', '#DriveWithConfidence', '#AuthorizedBrand'].forEach(addTag);
    } else if (category === 'Dealer') {
      ['#DealershipLife', '#LocalDealer', '#BookATestDrive', '#ShowroomVisit'].forEach(addTag);
    } else if (category === 'AGL') {
      ['#Socionix', '#AutomotiveNetwork', '#ConnectedMobility', '#SmartDealerships'].forEach(addTag);
    }

    // 4. Post Type & Aspect Ratio
    if (postType === 'Reel' || selectedRatio === '9:16') {
      ['#ReelsAuto', '#InMotion', '#ShortFormAuto', '#VerticalShowcase'].forEach(addTag);
    }
    if (postType === 'Video') {
      ['#AutoVideo', '#Walkaround', '#EngineInAction'].forEach(addTag);
    } else if (postType === 'Carousel') {
      ['#SwipeLeft', '#CloserLook', '#DetailShot', '#AutoGallery'].forEach(addTag);
    } else if (postType === 'Story') {
      ['#DailyStory', '#BehindTheWheel', '#ShowroomToday'].forEach(addTag);
    } else if (postType === 'Image' || postType === 'Cover Image') {
      ['#FeaturedRide', '#AutoShowcase', '#NewArrival'].forEach(addTag);
    }

    // 5. Platforms
    if (selectedPlatforms.includes('instagram')) {
      addTag(hasBikeZone ? '#BikersOfInstagram' : '#CarsOfInstagram');
      addTag('#InstaAuto');
    }
    if (selectedPlatforms.includes('facebook')) {
      addTag('#AutoCommunity');
      addTag('#LocalAutomotive');
    }

    // 6. Title & Caption keywords
    const textHint = `${title} ${caption}`.toLowerCase();
    if (textHint.includes('launch') || textHint.includes('new')) addTag('#NewLaunch');
    if (textHint.includes('offer') || textHint.includes('discount') || textHint.includes('sale')) {
      ['#LimitedTimeOffer', '#SpecialDeal'].forEach(addTag);
    }
    if (textHint.includes('ev') || textHint.includes('electric')) {
      ['#ElectricMobility', '#GoElectric'].forEach(addTag);
    }
    if (textHint.includes('adv') || textHint.includes('ktm')) {
      ['#KTMAdventure', '#ReadyToRace'].forEach(addTag);
    }

    // Default automotive fallbacks if pool is sparse
    ['#Automotive', '#DriveYourWay', '#MobilityMatters', '#AutoUpdates', '#ShowroomSpotlight', '#TestDriveToday'].forEach(addTag);

    // Rotate suggestions cleanly on Regenerate while preserving most specific matches first
    if (pool.length <= 8) return pool;
    const pinned = pool.slice(0, 3);
    const rotatable = pool.slice(3);
    const shift = (aiHashtagSeed * 3) % rotatable.length;
    const rotated = [...rotatable.slice(shift), ...rotatable.slice(0, shift)];
    return [...pinned, ...rotated].slice(0, 10);
  })();

  const handleRegenerateAiHashtags = () => {
    setIsGeneratingHashtags(true);
    setAiHashtagSeed(prev => prev + 1);
    setTimeout(() => {
      setIsGeneratingHashtags(false);
    }, 320);
  };

  const existingCaptionHashtags = (caption.match(/(?:^|\s)(#[a-zA-Z0-9_]+)/g) || []).map(h => h.trim().toLowerCase());

  const appendSingleHashtag = (tag: string) => {
    if (existingCaptionHashtags.includes(tag.toLowerCase())) return;
    const trimmedRight = caption.replace(/\s+$/, '');
    const separator = trimmedRight.length === 0 ? '' : trimmedRight.endsWith('\n') ? '' : ' ';
    const nextCaption = `${trimmedRight}${separator}${tag}`;
    setCaption(nextCaption);
    setFormErrors(prev => {
      const copy = { ...prev };
      delete copy.caption;
      return copy;
    });
  };

  const appendAllAiHashtags = () => {
    const missing = aiSuggestedHashtags.filter(tag => !existingCaptionHashtags.includes(tag.toLowerCase()));
    if (missing.length === 0) {
      setToast({ message: 'All suggested hashtags are already in your caption.', type: 'info' });
      return;
    }
    const availableSlots = Math.max(0, MAX_HASHTAGS - currentHashtags);
    const toInsert = missing.slice(0, availableSlots);
    if (toInsert.length === 0) {
      setToast({ message: `Maximum ${MAX_HASHTAGS} hashtags reached.`, type: 'error' });
      return;
    }
    const trimmedRight = caption.replace(/\s+$/, '');
    const separator = trimmedRight.length === 0 ? '' : trimmedRight.endsWith('\n') ? '' : ' ';
    setCaption(`${trimmedRight}${separator}${toInsert.join(' ')}`);
    setFormErrors(prev => {
      const copy = { ...prev };
      delete copy.caption;
      return copy;
    });
    setToast({ message: `Added ${toInsert.length} AI hashtags to caption`, type: 'success' });
  };

  // Image/Video cropping states
  const [cropQueue, setCropQueue] = useState<{ src: string; file: File; type: 'image' | 'video' }[]>([]);
  const [currentCropQueueIndex, setCurrentCropQueueIndex] = useState<number>(0);
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [isEditingCropIndex, setIsEditingCropIndex] = useState<number | null>(null);
  const [videoCrop, setVideoCrop] = useState<{ zoom: number; pctX: number; pctY: number } | null>(null);

  // Custom Outlet Dropdown states
  const [isOutletDropdownOpen, setIsOutletDropdownOpen] = useState(false);
  const [outletSearchQuery, setOutletSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isExpandedTags, setIsExpandedTags] = useState(false);
  const [selectedOutletsModalOpen, setSelectedOutletsModalOpen] = useState(false);
  const [showTagsBelow, setShowTagsBelow] = useState(false);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (postToEdit) {
      setSelectedPlatforms([postToEdit.platform]);
      setSelectedOutletNames(postToEdit.outlets.map(o => o.name));
      
      const typeMap: Record<string, string> = {
        'IMAGE': 'Image',
        'CAROUSEL': 'Carousel',
        'VIDEO': 'Video',
        'REEL': 'Reel',
        'STORY': 'Story',
        'COVER_IMAGE': 'Cover Image'
      };
      setPostType(typeMap[postToEdit.type] || 'Image');
      setTitle(postToEdit.accountName);
      setSelectedAccount(postToEdit.accountName);
      setCaption(postToEdit.caption + (postToEdit.hashtags.length > 0 ? ' ' + postToEdit.hashtags.map(h => h.startsWith('#') ? h : '#' + h).join(' ') : ''));
      setCategory(postToEdit.category);
      
      if (postToEdit.type === 'CAROUSEL') {
        setUploadedImages(postToEdit.images || [postToEdit.image]);
      } else if (postToEdit.type === 'IMAGE' || postToEdit.type === 'STORY' || postToEdit.type === 'COVER_IMAGE') {
        setUploadedImages([postToEdit.image]);
      } else if (postToEdit.type === 'VIDEO' || postToEdit.type === 'REEL') {
        setUploadedVideo(postToEdit.image);
      }
      
      setPublishType(postToEdit.status === 'Published' ? 'publish-now' : 'schedule');
      
      try {
        const d = new Date(postToEdit.date);
        if (!isNaN(d.getTime())) {
          const tzoffset = d.getTimezoneOffset() * 60000;
          const localTime = new Date(d.getTime() - tzoffset).toISOString().slice(0, 16);
          setScheduleTime(localTime);
        } else {
          setScheduleTime(new Date().toISOString().slice(0, 16));
        }
      } catch (e) {
        setScheduleTime(new Date().toISOString().slice(0, 16));
      }
      
      if (postToEdit.outlets.length > 1) {
        setShowTagsBelow(true);
      }
    }
  }, [postToEdit]);

  const PLACEHOLDERS = [
    { label: 'TRADE_NAME', value: '{{TRADE_NAME}}' },
    { label: 'WEBSITE_URL', value: '{{WEBSITE_URL}}' },
    { label: 'VIRTUAL_NUMBER', value: '{{VIRTUAL_NUMBER}}' },
  ];

  const insertPlaceholder = (placeholder: string) => {
    const el = captionRef.current;
    if (!el) return;
    const start = el.selectionStart ?? caption.length;
    const end = el.selectionEnd ?? caption.length;
    const newCaption = caption.slice(0, start) + placeholder + caption.slice(end);
    setCaption(newCaption);
    setIsPlaceholderOpen(false);
    setTimeout(() => {
      el.focus();
      const pos = start + placeholder.length;
      el.setSelectionRange(pos, pos);
    }, 0);
  };

  // Live Device Preview States
  const [previewPlatform, setPreviewPlatform] = useState<'facebook' | 'instagram'>('facebook');
  const [previewTheme, setPreviewTheme] = useState<'light' | 'dark'>('light');
  const [isCaptionExpanded, setIsCaptionExpanded] = useState(false);

  const validateStep1 = () => {
    const errors: Record<string, string> = {};
    if (selectedPlatforms.length === 0) {
      errors.platform = 'Platform not selected';
    }
    if (!category) {
      errors.category = 'Category not selected';
    }
    return errors;
  };

  const validateStep2 = () => {
    const errors: Record<string, string> = {};
    const hasImages = uploadedImages.length > 0;
    const hasVideo = !!uploadedVideo;
    
    if (postType === 'Video' || postType === 'Reel') {
      if (!hasVideo) {
        errors.media = 'Media file missing';
      }
    } else if (postType === 'Story') {
      if (!hasImages && !hasVideo) {
        errors.media = 'Media file missing';
      }
    } else {
      if (!hasImages) {
        errors.media = 'Media file missing';
      }
    }

    if (!errors.media) {
      if (postType === 'Carousel') {
        if (uploadedImages.length > 10) {
          errors.media = 'File count exceeds allowed limit';
        }
      } else if (postType === 'Video' || postType === 'Reel' || postType === 'Image' || postType === 'Cover Image' || postType === 'Story') {
        if (postType === 'Story') {
          if ((hasImages ? 1 : 0) + (hasVideo ? 1 : 0) > 1) {
            errors.media = 'File count exceeds allowed limit';
          }
        } else if (postType === 'Video' || postType === 'Reel') {
          // handled by selection
        } else {
          if (uploadedImages.length > 1) {
            errors.media = 'File count exceeds allowed limit';
          }
        }
      }
    }
    return errors;
  };

  const validateStep3 = () => {
    const errors: Record<string, string> = {};
    const trimmedTitle = title.trim();
    const trimmedCaption = caption.trim();

    if (postType !== 'Cover Image') {
      if (!trimmedTitle) {
        errors.title = 'Post title is required.';
      } else if (trimmedTitle.length < 3 || trimmedTitle.length > 100) {
        errors.title = 'Title must be between 3 and 100 characters.';
      }

      if (!trimmedCaption) {
        errors.caption = 'Caption is required.';
      }
    }

    if (trimmedCaption) {
      const maxLen = postType === 'Reel' ? 220 : 2300;
      if (trimmedCaption.length > maxLen) {
        errors.caption = 'Caption exceeds configured limit';
      }
    }
    return errors;
  };

  const validateStep4 = () => {
    const errors: Record<string, string> = {};
    if (publishType === 'schedule') {
      if (!scheduleTime) {
        errors.schedule = 'Required schedule fields not provided';
      } else {
        const parts = scheduleTime.split('T');
        if (parts.length < 2 || !parts[0] || !parts[1]) {
          errors.schedule = 'Required schedule fields not provided';
        }
      }
    }
    return errors;
  };

  const validateForm = () => {
    return {
      ...validateStep1(),
      ...validateStep2(),
      ...validateStep3(),
      ...validateStep4(),
    };
  };



  const getFormatSpecs = () => {
    const ratioDimText =
      selectedRatio === '9:16'
        ? '1080 × 1920 px (9:16 Vertical)'
        : selectedRatio === '1:1'
          ? '1080 × 1080 px (1:1 Square)'
          : '1080 × 1350 px';

    switch (postType) {
      case 'Image':
        return {
          formats: 'JPG, JPEG, PNG, WEBP, BMP',
          size: 'Max 10 MB',
          dimensions: `Selected: ${ratioDimText}`,
          extra: 'Max 1 Image'
        };
      case 'Carousel':
        return {
          formats: 'JPG, JPEG, PNG',
          size: 'Max 8 MB per image',
          dimensions: `Selected: ${ratioDimText}`,
          extra: 'Max 10 Images'
        };
      case 'Video':
        return {
          formats: 'MP4',
          size: 'Max 250 MB',
          dimensions: 'Max Duration: 20 Minutes',
          extra: 'Max 1 Video file'
        };
      case 'Reel':
        return {
          formats: 'MP4, MOV',
          size: 'Max 1 GB (1000 MB)',
          dimensions: 'Duration: 3 - 90 Seconds • Recommended: 1080 × 1920 px',
          extra: 'Max 1 Video file'
        };
      case 'Story':
        return {
          formats: 'JPEG, PNG, BMP, GIF, TIFF, MP4',
          size: 'Max 10 MB (Image) / 20 MB (Video)',
          dimensions: 'Resolution: 540×960 to 1080×1920 px • Max Duration: 60 Seconds',
          extra: 'Max 1 Media file'
        };
      case 'Cover Image':
        return {
          formats: 'JPG, JPEG, PNG',
          size: '10 KB to 20 MB',
          dimensions: 'Width: 400px–3000px, Height: 150px–1200px',
          extra: 'Max 1 Image file'
        };
      default:
        return null;
    }
  };

  // File Upload Handlers
  const startCroppingForFiles = async (files: File[]) => {
    const queueItems: { src: string; file: File; type: 'image' | 'video' }[] = [];
    for (const file of files) {
      const isVideoFile = file.type.startsWith('video/') || file.name.endsWith('.mp4') || file.name.endsWith('.mov');
      const src = isVideoFile 
        ? URL.createObjectURL(file) 
        : await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.readAsDataURL(file);
          });
      queueItems.push({ src, file, type: isVideoFile ? 'video' : 'image' });
    }
    setCropQueue(queueItems);
    setCurrentCropQueueIndex(0);
    setIsEditingCropIndex(null);
    setCropModalOpen(true);
  };

  const handleCropSave = (croppedDataUrl: string, cropParams?: { zoom: number; pctX: number; pctY: number }) => {
    const isVideoItem = cropQueue[currentCropQueueIndex]?.type === 'video';
    
    if (isVideoItem) {
      if (cropParams) {
        setVideoCrop(cropParams);
      }
      setUploadedVideo(croppedDataUrl);
      setUploadedImages([]);
      setCropModalOpen(false);
    } else {
      setUploadedVideo(null);
      if (isEditingCropIndex !== null) {
        // Editing an existing image
        setUploadedImages(prev => {
          const copy = [...prev];
          copy[isEditingCropIndex] = croppedDataUrl;
          return copy;
        });
        setCropModalOpen(false);
        setIsEditingCropIndex(null);
      } else {
        // Adding new files from crop queue
        const isCarousel = postType === 'Carousel';
        if (isCarousel) {
          setUploadedImages(prev => [...prev, croppedDataUrl]);
        } else {
          setUploadedImages([croppedDataUrl]);
        }
        
        if (currentCropQueueIndex + 1 < cropQueue.length) {
          setCurrentCropQueueIndex(prev => prev + 1);
        } else {
          setCropModalOpen(false);
          setCropQueue([]);
          setCurrentCropQueueIndex(0);
        }
      }
    }
  };

  const processUploadedFiles = async (files: FileList) => {
    // Clear previous media errors
    setFormErrors(prev => ({ ...prev, media: '' }));

    if (postType === 'Video' || postType === 'Reel') {
      const file = files[0];
      if (!file) return;
      
      const error = await validateMediaFile(file, postType, selectedPlatforms);
      if (error) {
        setToast({ message: error, type: 'error' });
        setFormErrors(prev => ({ ...prev, media: error }));
        return;
      }
      
      // Start crop queue flow for video
      startCroppingForFiles([file]);
    } else {
      const filesArr = Array.from(files);
      const isCarousel = postType === 'Carousel';
      
      if (isCarousel) {
        // Check carousel maximum file count limit (10 images)
        if (uploadedImages.length + filesArr.length > 10) {
          const errMsg = 'Too many files selected: Maximum 10 images allowed.';
          setToast({ message: errMsg, type: 'error' });
          setFormErrors(prev => ({ ...prev, media: errMsg }));
          return;
        }
      }

      // Validate all files
      const validatedFiles: File[] = [];
      for (const file of filesArr) {
        const error = await validateMediaFile(file, postType, selectedPlatforms);
        if (error) {
          setToast({ message: error, type: 'error' });
          setFormErrors(prev => ({ ...prev, media: error }));
          return;
        }
        validatedFiles.push(file);
      }

      // Start crop queue flow
      startCroppingForFiles(validatedFiles);
      setUploadedVideo(null);
      setActiveCarouselIndex(0);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    processUploadedFiles(files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (!files) return;
    processUploadedFiles(files);
  };

  // Helper limits
  const MAX_IG_CHARS = 2200;
  const HOOK_LIMIT = 125;
  const MAX_HASHTAGS = 30;

  const currentChars = caption.length;
  const hashtagsMatch = caption.match(/(?:^|\s)(#[a-zA-Z0-9_]+)/g);
  const currentHashtags = hashtagsMatch ? hashtagsMatch.length : 0;
  
  const isOverHashtagLimit = currentHashtags > MAX_HASHTAGS;
  const isOverCharLimit = selectedPlatforms.includes('instagram') && currentChars > MAX_IG_CHARS;
  const isPublishDisabled = isOverHashtagLimit || isOverCharLimit || selectedPlatforms.length === 0 || !title.trim();

  const Ratios = [
    { id: '4:5', label: 'Vertical', tooltip: '1080×1350 px (Best for Instagram Mobile Feed)' },
    { id: '3:4', label: 'Portrait', tooltip: '1080×1440 px (Profile Native Aspect)' },
    { id: '1:1', label: 'Square', tooltip: '1080×1080 px (Universal Social Standard)' },
    { id: '9:16', label: 'Full Screen', tooltip: '1080×1920 px (Instagram Story / Reels)' },
    { id: '1.91:1', label: 'Landscape', tooltip: '1080×566 px (Wide Format Desktop)' },
  ];

  const togglePlatform = (p: string) => {
    setSelectedPlatforms(prev => {
      const next = prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p];
      if (next.length > 0 && !next.includes(previewPlatform)) {
        setPreviewPlatform(next[0] as 'facebook' | 'instagram');
      }
      if (next.length > 0) {
        setFormErrors(errors => {
          const copy = { ...errors };
          delete copy.platform;
          return copy;
        });
      }
      return next;
    });
  };

  const handleSaveDraft = () => {
    const draftPost: Post = {
      id: postToEdit ? postToEdit.id : `draft-${Date.now()}`,
      accountName: selectedAccount || 'Draft Account',
      date: new Date().toLocaleString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }),
      type: (postType.toUpperCase().replace(' ', '_') as Post['type']) || 'IMAGE',
      platform: (selectedPlatforms[0] as Post['platform']) || 'facebook',
      image: uploadedImages[0] || 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800',
      images: uploadedImages.length > 1 ? uploadedImages : undefined,
      caption: caption || '(No caption yet)',
      hashtags: caption.match(/(?:^|\s)(#[a-zA-Z0-9_]+)/g)?.map(h => h.trim()) || [],
      outletsCount: selectedOutletNames.length,
      category: category || 'Uncategorised',
      postedBy: userProfile === 'editor' ? 'Editor' : 'Super Admin',
      status: 'Draft',
      publishedCount: 0,
      totalCount: selectedOutletNames.length,
      outlets: [],
    };
    if (onSaveDraft) {
      onSaveDraft(draftPost);
    }
    setToast({ message: 'Draft saved! You can find it in the Drafts tab.', type: 'success' });
    setTimeout(() => onBack(), 1600);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="flex-1 overflow-hidden bg-bg-page flex flex-col h-full"
    >
      {/* Sticky Header with Frosted Glass Effect */}
      <header className="sticky top-0 z-30 flex flex-wrap min-h-[64px] lg:h-[76px] shrink-0 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-3 lg:py-0 bg-bg-surface/80 backdrop-blur-md border-b border-border-default">
        <div className="flex items-center gap-3 sm:gap-4">
          <button 
            onClick={onBack}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-bg-surface border border-border-default shadow-sm transition-all hover:scale-105 hover:shadow-md hover:border-border-emphasis active:scale-95 text-text-secondary cursor-pointer shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-[16px] text-[16px] font-bold tracking-tight text-text-primary leading-none">
              {postToEdit ? 'Edit Content' : 'Create Content'}
            </h1>
            <span className="text-[12px] text-text-tertiary mt-1 block">Redesigned Post Studio</span>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <button 
            onClick={onBack}
            className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[13px] sm:text-[14px] font-normal text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
          >
            Cancel
          </button>
          {/* Save as Draft */}
          <button
            onClick={handleSaveDraft}
            className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[13px] sm:text-[14px] font-normal border border-border-emphasis bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary hover:border-border-emphasis transition-all cursor-pointer shadow-sm"
          >
            <FileEdit className="w-4 h-4" />
            Save Draft
          </button>
          <button 
            onClick={() => {
              const errs = validateForm();
              setFormErrors(errs);
              if (Object.keys(errs).length === 0) {
                const newPost: Post = {
                  id: postToEdit ? postToEdit.id : `post-${Date.now()}`,
                  accountName: selectedAccount || 'Default Account',
                  date: publishType === 'schedule' 
                    ? new Date(scheduleTime).toLocaleString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true })
                    : new Date().toLocaleString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }),
                  type: (postType.toUpperCase().replace(' ', '_') as Post['type']) || 'IMAGE',
                  platform: (selectedPlatforms[0] as Post['platform']) || 'facebook',
                  image: uploadedImages[0] || 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800',
                  images: uploadedImages.length > 1 ? uploadedImages : undefined,
                  caption: caption || '',
                  hashtags: caption.match(/(?:^|\s)(#[a-zA-Z0-9_]+)/g)?.map(h => h.trim()) || [],
                  outletsCount: selectedOutletNames.length || 1,
                  category: category || 'General',
                  postedBy: userProfile === 'editor' ? 'Editor' : userProfile === 'publisher' ? 'Publisher' : 'Super Admin',
                  status: userProfile === 'editor' ? 'Pending' : (publishType === 'schedule' ? 'Pending' : 'Published'),
                  publishedCount: userProfile === 'editor' ? 0 : (publishType === 'schedule' ? 0 : (selectedOutletNames.length || 1)),
                  totalCount: selectedOutletNames.length || 1,
                  outlets: selectedOutletNames.map((name, idx) => ({
                    id: `o-new-${idx}-${Date.now()}`,
                    name,
                    time: publishType === 'schedule' 
                      ? new Date(scheduleTime).toLocaleString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true })
                      : new Date().toLocaleString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }),
                    code: `C${Math.floor(10000 + Math.random() * 90000)}`,
                    zone: 'NORTH',
                    region: 'PENNSYLVANIA',
                    city: 'ALLENTOWN',
                    status: userProfile === 'editor' ? 'Pending' : (publishType === 'schedule' ? 'Pending' : 'Published'),
                    platform: (selectedPlatforms[0] as Post['platform']) || 'facebook'
                  }))
                };
                if (onPublish) {
                  onPublish(newPost);
                }
                if (postToBam && onPublishToBam) {
                  const isVideoPost = postType === 'Video' || postType === 'Reel';
                  const fallbackImg = 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800';
                  const parsedTags = (caption.match(/(?:^|\s)(#[a-zA-Z0-9_]+)/g) || [])
                    .map(t => t.trim().replace(/^#/, ''))
                    .filter(Boolean);
                  onPublishToBam({
                    id: `bam-post-${Date.now()}`,
                    name: title.trim() || selectedAccount || `${postType} Post`,
                    folderId: null,
                    imageUrl: isVideoPost ? (uploadedVideo || fallbackImg) : (uploadedImages[0] || fallbackImg),
                    tags: parsedTags.length > 0 ? parsedTags : [postType, category || 'Socionix'],
                    description: caption.trim() || `${postType} post published from Socionix`,
                    createdAt: format(new Date(), 'dd MMM yyyy'),
                    fileSize: isVideoPost ? '2.4 MB' : '186 KB',
                    category: isVideoPost ? 'video' : 'image',
                    fileExtension: isVideoPost ? '.mp4' : '.jpg',
                    fileFormat: isVideoPost ? 'video/mp4' : 'image/jpeg',
                    dimension: selectedRatio === '9:16' ? '1080 × 1920' : '1080 × 1080',
                    monthlyYearly: format(new Date(), 'MMMM/yyyy'),
                    uploadedByEmail: userProfile === 'editor'
                      ? 'editor@adglobal360.com'
                      : userProfile === 'publisher'
                      ? 'publisher@adglobal360.com'
                      : 'superadmin@adglobal.com'
                  });
                }
                const baseMsg = postToEdit
                  ? (userProfile === 'editor' ? 'Post updated and submitted for approval!' : 'Post updated successfully!')
                  : (userProfile === 'editor' 
                      ? 'Post submitted for publisher approval!'
                      : (publishType === 'schedule' ? 'Post scheduled successfully!' : 'Post published successfully!'));
                const successMsg = postToBam
                  ? `${baseMsg.replace(/!$/, '')} & added to BAM module!`
                  : baseMsg;
                setToast({ message: successMsg, type: 'success' });
                setTimeout(() => {
                  onBack();
                }, 1500);
              } else {
                setToast({ message: 'Please correct the highlighted errors before publishing.', type: 'error' });
                // Automatically expand the first step with an error
                if (errs.platform || errs.account || errs.category) {
                  openStep(1);
                } else if (errs.media) {
                  openStep(2);
                } else if (errs.title || errs.caption) {
                  openStep(3);
                } else if (errs.schedule) {
                  openStep(4);
                }
              }
            }}
            className={`px-6 py-2.5 rounded-full text-[14px] font-normal transition-all flex items-center gap-2 cursor-pointer bg-primary text-white shadow-md shadow-primary/20 hover:bg-primary-dark hover:shadow-lg active:scale-95`}
          >
            {userProfile === 'editor' ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Send for Approval
              </>
            ) : publishType === 'schedule' ? (
              <>
                <Clock className="w-4 h-4" />
                Schedule Post
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Publish Now
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Workspace Split Layout */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Side - Stepper Forms (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-3xl mx-auto flex gap-6">
            
            {/* Step Indicators Sidebar */}
            <div className="hidden lg:flex flex-col items-center py-4 shrink-0">
              {[1, 2, 3, 4].map((step, idx) => (
                <div key={step} className="flex flex-col items-center">
                  <button 
                    onClick={() => toggleStep(step)}
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-[13px] font-normal border-2 transition-all cursor-pointer ${
                      expandedSteps.includes(step) 
                      ? 'border-primary bg-primary text-white shadow-sm ring-4 ring-primary-container' 
                      : 'border-border-emphasis bg-bg-surface text-text-tertiary hover:border-primary hover:text-primary'
                    }`}
                  >
                    {step}
                  </button>
                  {idx < 3 && (
                    <div className="w-[2px] h-16 my-1 bg-border-default" />
                  )}
                </div>
              ))}
            </div>

            {/* Stepper Accordion Cards */}
            <div className="flex-1 flex flex-col gap-4">
              
              {/* Step 1: Destination & Channels */}
              <div className={`bg-bg-surface rounded-xl shadow-sm border border-border-default transition-all duration-300 relative ${expandedSteps.includes(1) ? 'z-40' : 'z-10'}`}>
                <button 
                  onClick={() => toggleStep(1)}
                  className="w-full px-6 py-5 flex items-center justify-between bg-bg-surface hover:bg-bg-surface-secondary/50 transition-colors text-left outline-none cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-[11px] font-normal uppercase tracking-wider text-primary bg-primary-container px-2.5 py-1 rounded-md">Step 1</span>
                    <div>
                      <h3 className="font-bold text-text-primary text-[16px]">Destination & Channels</h3>
                      <p className="text-[12px] text-text-tertiary mt-0.5">
                        {selectedPlatforms.length > 0 
                          ? `Publishing to: ${selectedPlatforms.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(', ')} • ${postType}` 
                          : 'Select where this post will go'}
                      </p>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-text-tertiary transition-transform duration-300 ${expandedSteps.includes(1) ? 'rotate-180 text-primary' : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {expandedSteps.includes(1) && (
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="border-t border-border-default overflow-visible"
                    >
                      <div className="p-6 flex flex-col gap-6 bg-bg-surface">
                        
                        {/* Platform Selectors */}
                        <div>
                          <label className="text-[13px] font-normal text-text-secondary block mb-2.5">Platform Selection <span className="text-error">*</span></label>
                          <div className={`flex flex-wrap gap-2.5 rounded-xl transition-all ${formErrors.platform ? 'p-1.5 border-2 border-error bg-error-container/20' : ''}`}>
                            {[
                              {
                                id: 'facebook',
                                label: 'Facebook',
                                icon: Facebook,
                                activeCardClass: 'border-[#1877F2] bg-[#1877F2]/5 shadow-2xs',
                                activeIconClass: 'bg-[#1877F2] text-white',
                                activeCheckClass: 'bg-[#1877F2] border-[#1877F2]'
                              },
                              {
                                id: 'instagram',
                                label: 'Instagram',
                                icon: Instagram,
                                activeCardClass: 'border-[#E1306C] bg-[#E1306C]/5 shadow-2xs',
                                activeIconClass: 'bg-gradient-to-tr from-[#F56040] to-[#E1306C] text-white',
                                activeCheckClass: 'bg-[#E1306C] border-[#E1306C]'
                              }
                            ].map((plat) => {
                              const isSelected = selectedPlatforms.includes(plat.id);
                              const PlatIcon = plat.icon;
                              return (
                                <button
                                  key={plat.id}
                                  type="button"
                                  onClick={() => togglePlatform(plat.id)}
                                  aria-pressed={isSelected}
                                  className={`inline-flex items-center justify-between gap-3 min-w-[152px] px-3 py-2 rounded-xl border transition-all text-left group cursor-pointer ${
                                    isSelected
                                      ? plat.activeCardClass
                                      : 'border-border-default bg-bg-surface hover:border-border-emphasis hover:bg-bg-surface-secondary'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5">
                                    <div
                                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                                        isSelected
                                          ? plat.activeIconClass
                                          : 'bg-bg-surface-secondary text-text-secondary group-hover:bg-border-default'
                                      }`}
                                    >
                                      <PlatIcon className="w-3.5 h-3.5" />
                                    </div>
                                    <span className="font-normal text-text-primary text-[13px] whitespace-nowrap">
                                      {plat.label}
                                    </span>
                                  </div>
                                  <span
                                    className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                                      isSelected
                                        ? `${plat.activeCheckClass} text-white`
                                        : 'border-border-emphasis bg-bg-surface group-hover:border-border-emphasis'
                                    }`}
                                  >
                                    {isSelected && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                          {formErrors.platform && (
                            <span className="text-[12px] text-error font-normal mt-1.5 block">{formErrors.platform}</span>
                          )}
                        </div>

                        {/* Post Type Selection - Full Width */}
                        <div className="flex flex-col gap-2 mb-5">
                          <label className="text-[13px] font-normal text-text-secondary">Post Type</label>
                          <CustomSingleSelect
                            value={postType}
                            onChange={val => {
                              setPostType(val);
                              // Reset uploaded media when format changes to prevent type mismatches
                              setUploadedImages([]);
                              setUploadedVideo(null);
                              setActiveCarouselIndex(0);
                              
                              // Update ratio automatically if story or reel is selected
                              if (val === 'Story' || val === 'Reel') {
                                setSelectedRatio('9:16');
                              } else if (val === 'Carousel' || val === 'Image') {
                                setSelectedRatio('1:1');
                              } else if (val === 'Cover Image') {
                                setSelectedRatio('1.91:1');
                              } else if (val === 'Video') {
                                setSelectedRatio('16:9');
                              }
                              setVideoCrop(null);
                            }}
                            options={[
                              { value: 'Image', label: 'Image Post' },
                              { value: 'Carousel', label: 'Carousel Post' },
                              { value: 'Video', label: 'Video Post' },
                              { value: 'Reel', label: 'Reels' },
                              { value: 'Story', label: 'Story' },
                              { value: 'Cover Image', label: 'Cover Image' }
                            ]}
                            placeholder="Select Post Type"
                          />
                          <span className="text-[11px] text-text-tertiary">Layout template adjustments will adapt to this.</span>
                        </div>

                        {/* Publishing Outlet (Single Full-Width Section with Custom Search Dropdown) */}
                        <div className="flex flex-col gap-2 mb-5">
                          <label className="text-[13px] font-normal text-text-secondary">Select Outlet</label>
                          <div className="flex gap-2 items-start">
                            <div className="relative flex-1" ref={dropdownRef}>
                              {(() => {
                                const isSelectAllSelected = selectedOutletNames.length === OUTLETS_LIST.length;
                                return (
                                  <>
                                    {/* Wrapper to align absolute dropdown menu directly below the input field */}
                                    <div className="relative">
                                      <div 
                                        onClick={() => setIsOutletDropdownOpen(true)}
                                        className={`w-full rounded-xl border bg-bg-surface px-4 py-2.5 pr-16 min-h-[48px] flex flex-wrap items-center gap-2 cursor-pointer transition-all shadow-xs ${
                                          isOutletDropdownOpen 
                                            ? 'border-[#3b82f6] ring-2 ring-[#3b82f6]/20' 
                                            : 'border-border-default hover:border-border-emphasis'
                                        }`}
                                      >
                                        <input
                                          type="text"
                                          placeholder={
                                            selectedOutletNames.length === 0 
                                              ? "Select Outlets" 
                                              : (isSelectAllSelected ? "All Outlets" : `${selectedOutletNames.length} Outlets Selected`)
                                          }
                                          value={outletSearchQuery}
                                          onChange={e => setOutletSearchQuery(e.target.value)}
                                          onFocus={() => setIsOutletDropdownOpen(true)}
                                          className="flex-1 min-w-[120px] bg-transparent outline-none border-none py-1 text-[14px] text-text-primary font-normal focus:ring-0 focus:outline-none"
                                        />

                                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                                          {selectedOutletNames.length > 0 && (
                                            <button
                                              type="button"
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedOutletNames([]);
                                                setShowTagsBelow(false);
                                                setOutletSearchQuery('');
                                              }}
                                              className="p-1 rounded-full hover:bg-bg-surface-secondary text-text-tertiary hover:text-text-secondary cursor-pointer transition-colors focus:outline-none"
                                              title="Clear all selections"
                                            >
                                              <X className="w-4 h-4" />
                                            </button>
                                          )}
                                          <div className="h-4 w-px bg-border-default" />
                                          <ChevronDown 
                                            className={`h-5 w-5 text-text-tertiary pointer-events-none transition-transform duration-200 ${
                                              isOutletDropdownOpen ? 'rotate-180 text-primary' : ''
                                            }`} 
                                          />
                                        </div>
                                      </div>

                                      {isOutletDropdownOpen && (
                                        <div className="absolute top-full left-0 right-0 mt-1.5 bg-bg-surface border border-border-default rounded-xl shadow-xl z-50 overflow-hidden max-h-[300px] overflow-y-auto animate-fade-in">
                                          {/* Select All option */}
                                          <div
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              toggleSelectAllOutlets();
                                            }}
                                            className={`px-4 py-3.5 text-[14px] font-normal cursor-pointer transition-colors ${
                                              selectedOutletNames.length === OUTLETS_LIST.length
                                                ? 'bg-[#e9f2ff] text-primary hover:bg-[#dce9ff]'
                                                : 'bg-bg-surface hover:bg-bg-surface-secondary text-text-primary'
                                            } border-b border-border-default/50 flex items-center justify-between`}
                                          >
                                            <span>Select All</span>
                                            {selectedOutletNames.length === OUTLETS_LIST.length && (
                                              <Check className="w-4 h-4 text-primary" strokeWidth={2.5} />
                                            )}
                                          </div>

                                          {/* Individual Outlet options */}
                                          {OUTLETS_LIST.filter(outlet => 
                                            outlet.name.toLowerCase().includes(outletSearchQuery.toLowerCase())
                                          ).length > 0 ? (
                                            OUTLETS_LIST.filter(outlet => 
                                              outlet.name.toLowerCase().includes(outletSearchQuery.toLowerCase())
                                            ).map((outlet) => {
                                              const isSelected = selectedOutletNames.includes(outlet.name);
                                              return (
                                                <div
                                                  key={outlet.id}
                                                  onClick={(e) => {
                                                    e.stopPropagation();
                                                    toggleOutletSelection(outlet.name);
                                                  }}
                                                  className={`px-4 py-3 text-[14px] font-normal cursor-pointer transition-colors flex items-center justify-between ${
                                                    isSelected 
                                                      ? 'bg-[#e9f2ff]/60 text-primary hover:bg-[#e9f2ff]' 
                                                      : 'bg-bg-surface hover:bg-bg-surface-secondary text-text-primary'
                                                  }`}
                                                >
                                                  <span className="truncate">{outlet.name}</span>
                                                  {isSelected && (
                                                    <Check className="w-4 h-4 text-primary" strokeWidth={2.5} />
                                                  )}
                                                </div>
                                              );
                                            })
                                          ) : (
                                            <div className="px-4 py-3 text-[14px] text-text-tertiary italic text-center">
                                              No outlets match search query
                                            </div>
                                          )}
                                        </div>
                                      )}
                                    </div>

                                    {/* Selected tags below input when Select All is active */}
                                    {selectedOutletNames.length > 0 && (
                                      <div className="mt-2.5 flex flex-wrap gap-2 bg-bg-page/50 p-2.5 rounded-xl border border-border-default/80 animate-fade-in">
                                        {selectedOutletNames.slice(0, 3).map((name) => (
                                          <div 
                                            key={name}
                                            className="flex items-center gap-1.5 bg-bg-surface-secondary text-text-primary px-2.5 py-1 rounded-lg text-xs font-normal select-none border border-border-default shadow-xs"
                                          >
                                            <span className="truncate max-w-[250px]">{name}</span>
                                            <button
                                              type="button"
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                toggleOutletSelection(name);
                                              }}
                                              className="hover:bg-border-default rounded-full p-0.5 transition-colors text-text-tertiary hover:text-text-secondary focus:outline-none cursor-pointer"
                                            >
                                              <X className="w-3 h-3" />
                                            </button>
                                          </div>
                                        ))}
                                      </div>
                                    )}

                                    {selectedOutletNames.length > 3 && (
                                      <div className="flex justify-end mt-1 px-1">
                                        <button
                                          type="button"
                                          onClick={() => setSelectedOutletsModalOpen(true)}
                                          className="text-[12px] font-normal text-primary hover:text-primary-dark hover:underline transition-colors cursor-pointer focus:outline-none"
                                        >
                                          More ({selectedOutletNames.length - 3})
                                        </button>
                                      </div>
                                    )}
                                  </>
                                );
                              })()}
                            </div>
                            <button
                              type="button"
                              onClick={() => setIsOutletFilterOpen(true)}
                              className="h-[48px] px-4 rounded-xl border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-text-secondary hover:text-text-primary flex items-center justify-center gap-1.5 transition-all text-xs font-normal cursor-pointer shadow-xs shrink-0"
                              title="Advanced filters"
                            >
                              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
                              Filter
                            </button>
                            {isOutletFiltered && (
                              <button
                                type="button"
                                onClick={handleClearFilters}
                                className="h-[48px] text-[12px] font-normal text-primary hover:text-primary-dark transition-colors cursor-pointer shrink-0 focus:outline-none"
                              >
                                Clear Filters
                              </button>
                            )}
                          </div>
                          <span className="text-[11px] text-text-tertiary">Select which franchise location publishes this. Click 'Filter' for advanced targeting.</span>
                        </div>

                        {/* Content Category Select */}
                        <div className="flex flex-col gap-2">
                          <label className="text-[13px] font-normal text-text-secondary">Select Category <span className="text-error">*</span></label>
                          <div className="w-full">
                            <CustomSingleSelect
                              value={category}
                              onChange={val => {
                                setCategory(val);
                                if (val) {
                                  setFormErrors(prev => {
                                    const copy = { ...prev };
                                    delete copy.category;
                                    return copy;
                                  });
                                }
                              }}
                              options={[
                                { value: 'AGL', label: 'AGL' },
                                { value: 'Brands', label: 'Brands' },
                                { value: 'Dealer', label: 'Dealer' }
                              ]}
                              placeholder="Select Content Category..."
                              error={formErrors.category}
                            />
                          </div>
                          {formErrors.category ? (
                            <span className="text-[11px] text-error font-normal">{formErrors.category}</span>
                          ) : (
                            <span className="text-[11px] text-text-tertiary">Select a campaign or tag category.</span>
                          )}
                        </div>

                        {/* Continue Button */}
                        <div className="flex justify-end pt-2 border-t border-border-default">
                          <button 
                            onClick={() => {
                              const step1Errs = validateStep1();
                              setFormErrors(prev => ({ ...prev, ...step1Errs }));
                              if (Object.keys(step1Errs).length === 0) {
                                setFormErrors(prev => {
                                  const copy = { ...prev };
                                  delete copy.platform;
                                  delete copy.account;
                                  delete copy.category;
                                  return copy;
                                });
                                setExpandedSteps([2]);
                              } else {
                                const firstErr = Object.values(step1Errs)[0];
                                setToast({ message: firstErr, type: 'error' });
                              }
                            }}
                            className="px-5 py-2 rounded-xl bg-primary text-white text-[13px] font-normal hover:bg-primary-dark transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm shadow-primary/10"
                          >
                            Next
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Step 2: Media Studio */}
              <div className={`bg-bg-surface rounded-xl shadow-sm border border-border-default transition-all duration-300 relative ${expandedSteps.includes(2) ? 'z-30' : 'z-10'}`}>
                <button 
                  onClick={() => toggleStep(2)}
                  className="w-full px-6 py-5 flex items-center justify-between bg-bg-surface hover:bg-bg-surface-secondary/50 transition-colors text-left outline-none cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-[11px] font-normal uppercase tracking-wider text-primary bg-primary-container px-2.5 py-1 rounded-md">Step 2</span>
                    <div>
                      <h3 className="font-bold text-text-primary text-[16px]">Media Studio</h3>
                      <p className="text-[12px] text-text-tertiary mt-0.5">
                        {postType === 'Video' || postType === 'Reel' 
                          ? (uploadedVideo ? 'Video ready' : 'No video uploaded')
                          : (uploadedImages.length > 0 ? `${uploadedImages.length} image(s) loaded` : 'No images uploaded')}
                      </p>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-text-tertiary transition-transform duration-300 ${expandedSteps.includes(2) ? 'rotate-180 text-primary' : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {expandedSteps.includes(2) && (
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="border-t border-border-default overflow-visible"
                    >
                      <div className="p-6 flex flex-col gap-5 bg-bg-surface">

                        {/* Image Size / Aspect Ratio Selector (1:1 & 9:16) */}
                        <div>
                          <label className="text-[13px] font-normal text-text-secondary block mb-2.5">
                            Image Size / Aspect Ratio
                          </label>
                          <div className="grid grid-cols-2 gap-2.5">
                            {[
                              {
                                value: '1:1',
                                title: '1:1 Square',
                                dims: '1080 × 1080 px • Feed & Carousel',
                                boxClass: 'w-5 h-5'
                              },
                              {
                                value: '9:16',
                                title: '9:16 Vertical',
                                dims: '1080 × 1920 px • Story & Reels',
                                boxClass: 'w-3.5 h-5'
                              }
                            ].map((opt) => {
                              const isActive = selectedRatio === opt.value;
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  onClick={() => setSelectedRatio(opt.value)}
                                  aria-pressed={isActive}
                                  className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                                    isActive
                                      ? 'border-primary bg-primary/5 shadow-2xs'
                                      : 'border-border-default bg-bg-surface hover:border-border-emphasis hover:bg-bg-surface-secondary'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <div
                                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
                                        isActive
                                          ? 'bg-primary/10 border-primary/30 text-primary'
                                          : 'bg-bg-surface-secondary border-border-default/80 text-text-secondary'
                                      }`}
                                    >
                                      <span className={`${opt.boxClass} rounded-[3px] border-2 border-current block`} />
                                    </div>
                                    <div className="min-w-0">
                                      <div className="text-[13px] font-normal text-text-primary leading-tight">
                                        {opt.title}
                                      </div>
                                      <div className="text-[11px] text-text-tertiary truncate mt-0.5">
                                        {opt.dims}
                                      </div>
                                    </div>
                                  </div>
                                  <span
                                    className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                                      isActive
                                        ? 'bg-primary border-primary text-white'
                                        : 'border-border-emphasis bg-bg-surface'
                                    }`}
                                  >
                                    {isActive && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        
                        {/* Interactive Upload Zone & BAM Library Picker */}
                        <div className="w-full">
                          
                          <div className="flex flex-col gap-1.5 mb-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <label className="text-[13px] font-normal text-text-secondary">
                                {postType === 'Video' || postType === 'Reel' 
                                  ? 'Upload Video File' 
                                  : postType === 'Carousel' 
                                    ? 'Upload Multiple Images (Gallery)' 
                                    : 'Upload Single Image'} <span className="text-error">*</span>
                              </label>
                              <button
                                type="button"
                                onClick={openBamModal}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-primary/25 bg-primary-container/80 hover:bg-primary-container/80 text-primary text-[12px] font-normal transition-all cursor-pointer"
                              >
                                <FolderOpen className="w-3.5 h-3.5" />
                                <span>Select from BAM</span>
                              </button>
                            </div>
                            {getFormatSpecs() && (
                              <div className="bg-bg-page border border-border-default/60 rounded-xl p-3 flex flex-col gap-1 text-[11px] text-text-secondary">
                                <div className="flex items-center justify-between">
                                  <span className="font-normal text-[11px]">Supported Formats:</span>
                                  <span className="font-normal text-text-primary text-[11px] bg-border-default/50 px-1.5 py-0.5 rounded">{getFormatSpecs()?.formats}</span>
                                </div>
                                <div className="flex items-center justify-between mt-0.5">
                                  <span className="font-normal text-[11px]">File Size:</span>
                                  <span className="font-normal text-text-primary text-[11px]">{getFormatSpecs()?.size}</span>
                                </div>
                                <div className="flex items-center justify-between mt-0.5">
                                  <span className="font-normal text-[11px]">Dimensions / Limits:</span>
                                  <span className="font-normal text-text-primary text-[11px] text-right">{getFormatSpecs()?.dimensions}</span>
                                </div>
                                <div className="flex items-center justify-between mt-0.5 border-t border-border-default/40 pt-1">
                                  <span className="font-normal text-[11px]">Restrictions:</span>
                                  <span className="font-normal text-primary text-[11px]">{getFormatSpecs()?.extra}</span>
                                </div>
                              </div>
                            )}
                          </div>

                          <input 
                            type="file" 
                            ref={fileInputRef} 
                            onChange={handleFileChange} 
                            accept={
                              postType === 'Video' || postType === 'Reel' 
                                ? 'video/*' 
                                : postType === 'Story' 
                                  ? 'image/*,video/*' 
                                  : 'image/*'
                            } 
                            multiple={postType === 'Carousel'}
                            className="hidden" 
                          />

                          {/* Carousel Mode Image Grid */}
                          {postType === 'Carousel' && uploadedImages.length > 0 ? (
                            <div className="flex flex-col gap-4">
                              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                {uploadedImages.map((img, idx) => (
                                  <div 
                                    key={idx} 
                                    className="group relative h-[120px] rounded-xl overflow-hidden border border-border-default bg-bg-page shadow-sm"
                                  >
                                    <img src={img} alt={`Carousel item ${idx + 1}`} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                      <button 
                                        type="button"
                                        onClick={() => {
                                          setCropQueue([{ src: img, file: new File([], `carousel-${idx}.jpg`), type: 'image' }]);
                                          setCurrentCropQueueIndex(0);
                                          setIsEditingCropIndex(idx);
                                          setCropModalOpen(true);
                                        }}
                                        className="p-1.5 rounded-full bg-bg-surface text-text-primary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                                        title="Crop image"
                                      >
                                        <Crop className="w-4 h-4" />
                                      </button>
                                      <button 
                                        type="button"
                                        onClick={() => {
                                          setUploadedImages(prev => prev.filter((_, i) => i !== idx));
                                          if (activeCarouselIndex >= uploadedImages.length - 1) {
                                            setActiveCarouselIndex(Math.max(0, uploadedImages.length - 2));
                                          }
                                        }}
                                        className="p-1.5 rounded-full bg-error-strong text-white hover:bg-error-strong transition-colors cursor-pointer"
                                        title="Delete image"
                                      >
                                        <Trash2 className="w-4 h-4" />
                                      </button>
                                    </div>
                                    <div className="absolute top-2 left-2 bg-black/60 text-white text-[10px] font-normal px-1.5 py-0.5 rounded">
                                      {idx + 1}
                                    </div>
                                  </div>
                                ))}
                                
                                {/* Add Card */}
                                <button
                                  type="button"
                                  onClick={() => fileInputRef.current?.click()}
                                  className="flex h-[120px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-border-emphasis bg-bg-surface transition-all hover:border-primary hover:bg-primary/5 text-text-secondary hover:text-primary shadow-sm"
                                >
                                  <Plus className="w-6 h-6" />
                                  <span className="text-[11px] font-normal">Add Image</span>
                                </button>
                                {/* Add from BAM Card */}
                                <button
                                  type="button"
                                  onClick={openBamModal}
                                  className="flex h-[120px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-primary/25 bg-primary-container/40 transition-all hover:border-primary hover:bg-primary-container text-primary shadow-sm"
                                >
                                  <FolderOpen className="w-5 h-5" />
                                  <span className="text-[11px] font-normal">From BAM</span>
                                </button>
                              </div>
                              <span className="text-[11px] text-text-tertiary">Uploaded {uploadedImages.length} images. Click 'Add Image' or 'From BAM' to add more.</span>
                            </div>
                          ) : (
                            /* Single Image / Video drag-and-drop or active card preview */
                            <div>
                              {(uploadedImages.length > 0 || uploadedVideo) ? (
                                /* Active Loaded preview state */
                                <div className="relative rounded-xl border border-border-default overflow-hidden bg-bg-page p-4 flex flex-col md:flex-row items-center gap-5 shadow-sm">
                                  <div className="w-full md:w-[200px] h-[156px] rounded-xl overflow-hidden border border-border-emphasis bg-black flex items-center justify-center shrink-0 relative">
                                    {uploadedVideo ? (
                                      <div className="w-full h-full overflow-hidden relative flex items-center justify-center">
                                        <video 
                                          src={uploadedVideo || ''} 
                                          controls 
                                          className="w-full h-full object-cover transition-all" 
                                          style={videoCrop ? { 
                                            transform: `scale(${videoCrop.zoom}) translate(${videoCrop.pctX * 100}%, ${videoCrop.pctY * 100}%)`,
                                            transformOrigin: 'center'
                                          } : undefined}
                                        />
                                      </div>
                                    ) : (
                                      <img src={uploadedImages[0]} alt="Uploaded preview" className="w-full h-full object-cover" />
                                    )}
                                  </div>
                                  <div className="flex flex-col items-start gap-2">
                                    <h4 className="font-bold text-text-primary text-[14.5px]">
                                      {uploadedVideo ? 'Video File Uploaded' : 'Image File Uploaded'}
                                    </h4>
                                    <p className="text-[11px] text-text-tertiary">
                                      File ready. You can change this asset or delete it to upload a different file.
                                    </p>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                      {uploadedVideo ? (
                                        <button 
                                          type="button"
                                          onClick={() => {
                                            setCropQueue([{ src: uploadedVideo, file: new File([], 'existing.mp4'), type: 'video' }]);
                                            setCurrentCropQueueIndex(0);
                                            setIsEditingCropIndex(0);
                                            setCropModalOpen(true);
                                          }}
                                          className="px-3 py-1.5 bg-primary/10 hover:bg-primary/20 rounded-xl text-xs font-normal text-primary transition-all cursor-pointer shadow-xs flex items-center gap-1.5 whitespace-nowrap"
                                        >
                                          <Crop className="w-3.5 h-3.5 shrink-0" />
                                          Crop Video
                                        </button>
                                      ) : uploadedImages.length > 0 ? (
                                        <button 
                                          type="button"
                                          onClick={() => {
                                            setCropQueue([{ src: uploadedImages[0], file: new File([], 'existing.jpg'), type: 'image' }]);
                                            setCurrentCropQueueIndex(0);
                                            setIsEditingCropIndex(0);
                                            setCropModalOpen(true);
                                          }}
                                          className="px-3 py-1.5 bg-primary/10 hover:bg-primary/20 rounded-xl text-xs font-normal text-primary transition-all cursor-pointer shadow-xs flex items-center gap-1.5 whitespace-nowrap"
                                        >
                                          <Crop className="w-3.5 h-3.5 shrink-0" />
                                          Crop Image
                                        </button>
                                      ) : null}
                                      <button 
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="px-3 py-1.5 bg-bg-surface border border-border-default rounded-xl text-xs font-normal text-text-secondary hover:border-border-emphasis hover:bg-bg-surface-secondary transition-all cursor-pointer shadow-xs whitespace-nowrap"
                                      >
                                        Replace File
                                      </button>
                                      <button 
                                        type="button"
                                        onClick={openBamModal}
                                        className="px-3 py-1.5 bg-primary-container border border-primary/25 rounded-xl text-xs font-normal text-primary hover:bg-primary-container transition-all cursor-pointer shadow-xs flex items-center gap-1.5 whitespace-nowrap"
                                      >
                                        <FolderOpen className="w-3.5 h-3.5 shrink-0" />
                                        From BAM
                                      </button>
                                      <button 
                                        type="button"
                                        onClick={() => {
                                          setUploadedImages([]);
                                          setUploadedVideo(null);
                                          setSelectedBamAssets([]);
                                          setFormErrors(prev => {
                                            const copy = { ...prev };
                                            delete copy.media;
                                            return copy;
                                          });
                                        }}
                                        className="px-3 py-1.5 bg-error-container text-on-error-container rounded-xl text-xs font-normal hover:bg-error-container transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
                                      >
                                        <Trash2 className="w-3.5 h-3.5 shrink-0" />
                                        Delete
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              ) : (
                                /* Upload Box Empty State */
                                <div 
                                  onDragOver={handleDragOver}
                                  onDrop={handleDrop}
                                  onClick={() => fileInputRef.current?.click()}
                                  className={`group relative flex h-[240px] w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed bg-bg-surface transition-all hover:border-primary hover:bg-primary/5 overflow-hidden shadow-inner ${
                                    formErrors.media ? 'border-error bg-error-container/20' : 'border-border-emphasis'
                                  }`}
                                >
                                  <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-primary mb-1 transition-transform group-hover:scale-110">
                                    <UploadCloud className="w-6 h-6" />
                                  </div>
                                  <span className="font-normal text-text-primary text-[14px]">
                                    {postType === 'Video' || postType === 'Reel' ? 'Drag & Drop Video Here' : 'Drag & Drop Image Here'}
                                  </span>
                                  <div className="flex flex-wrap items-center justify-center gap-2 z-20 mt-0.5">
                                    <span className="text-[11px] text-text-tertiary">
                                      {postType === 'Video' || postType === 'Reel' ? 'Click to browse files or' : 'Browse from files or'}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        openBamModal();
                                      }}
                                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-primary-container hover:bg-primary-container border border-primary/25 text-primary text-[12px] font-normal transition-colors cursor-pointer"
                                    >
                                      <FolderOpen className="w-3.5 h-3.5" />
                                      Select from BAM
                                    </button>
                                  </div>

                                  {/* Story/Reel overlay guidelines */}
                                  {selectedRatio === '9:16' && (
                                    <div className="absolute inset-x-0 bottom-0 top-0 pointer-events-none z-10 flex flex-col justify-between p-3">
                                      <div className="border border-error/20 bg-error/5 text-[10px] text-on-error-container font-normal uppercase tracking-widest text-center py-1 rounded">
                                        Safe Header (Instagram Story Overlay)
                                      </div>
                                      <div className="border border-error/20 bg-error/5 text-[10px] text-on-error-container font-normal uppercase tracking-widest text-center py-1 rounded">
                                        Safe Footer (Profile & Actions Overlay)
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}
                              {formErrors.media && (
                                <span className="text-[12px] text-error font-normal mt-1.5 block">{formErrors.media}</span>
                              )}
                            </div>
                          )}

                        </div>

                        {/* Continue Button */}
                        <div className="flex justify-between items-center pt-2 border-t border-border-default">
                          <button 
                            onClick={() => setExpandedSteps([1])}
                            className="px-4 py-2 rounded-xl text-text-secondary hover:bg-bg-surface-secondary text-[13px] font-normal transition-colors cursor-pointer"
                          >
                            Back to Channels
                          </button>
                          <button 
                            onClick={() => {
                              const step2Errs = validateStep2();
                              setFormErrors(prev => ({ ...prev, ...step2Errs }));
                              if (Object.keys(step2Errs).length === 0) {
                                setFormErrors(prev => {
                                  const copy = { ...prev };
                                  delete copy.media;
                                  return copy;
                                });
                                setExpandedSteps([3]);
                              } else {
                                const firstErr = Object.values(step2Errs)[0];
                                setToast({ message: firstErr, type: 'error' });
                              }
                            }}
                            className="px-5 py-2 rounded-xl bg-primary text-white text-[13px] font-normal hover:bg-primary-dark transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm shadow-primary/10"
                          >
                            Next
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Step 3: Content & Copywriter */}
              <div className={`bg-bg-surface rounded-xl shadow-sm border border-border-default transition-all duration-300 relative ${expandedSteps.includes(3) ? 'z-20' : 'z-10'}`}>
                <button 
                  onClick={() => toggleStep(3)}
                  className="w-full px-6 py-5 flex items-center justify-between bg-bg-surface hover:bg-bg-surface-secondary/50 transition-colors text-left outline-none cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-[11px] font-normal uppercase tracking-wider text-primary bg-primary-container px-2.5 py-1 rounded-md">Step 3</span>
                    <div>
                      <h3 className="font-bold text-text-primary text-[16px]">Content & Copywriter</h3>
                      <p className="text-[12px] text-text-tertiary mt-0.5">
                        {title ? `Title: ${title.substring(0, 30)}${title.length > 30 ? '...' : ''}` : 'Draft post details and customize content'}
                      </p>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-text-tertiary transition-transform duration-300 ${expandedSteps.includes(3) ? 'rotate-180 text-primary' : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {expandedSteps.includes(3) && (
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="border-t border-border-default overflow-visible"
                    >
                      <div className="p-6 flex flex-col gap-6 bg-bg-surface">

                        {/* Post Request Title — matches existing field style */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[13px] font-normal text-text-secondary">
                            Post Request Title{postType !== 'Cover Image' && <span className="text-error"> *</span>}
                          </label>
                          <input
                            type="text"
                            value={title}
                            onChange={e => {
                              setTitle(e.target.value);
                              const trimmed = e.target.value.trim();
                              if (postType === 'Cover Image' || (trimmed.length >= 3 && trimmed.length <= 100)) {
                                setFormErrors(prev => {
                                  const copy = { ...prev };
                                  delete copy.title;
                                  return copy;
                                });
                              }
                            }}
                            placeholder="Enter a post request title..."
                            className={`w-full rounded-xl border bg-bg-surface px-4 py-3 text-[14px] text-text-primary font-normal outline-none focus:border-primary focus:ring-4 focus:ring-primary-container transition-all ${
                              formErrors.title ? 'border-error ring-2 ring-red-500/20' : 'border-border-default'
                            }`}
                          />
                          {formErrors.title && (
                            <span className="text-[11px] text-error font-normal">{formErrors.title}</span>
                          )}
                        </div>

                        {/* Caption & Hashtags with Placeholder dropdown — matches existing field style */}
                        <div className="flex flex-col gap-1.5 relative">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <label className="text-[13px] font-normal text-text-secondary">
                              Caption &amp; Hashtags{postType !== 'Cover Image' && <span className="text-error"> *</span>}
                            </label>
                            {/* Placeholder dropdown button */}
                            <div className="relative">
                              <button
                                type="button"
                                onClick={() => setIsPlaceholderOpen(p => !p)}
                                className="flex items-center gap-1.5 px-3 py-1 rounded-lg border border-border-default bg-bg-surface text-[11px] font-normal text-text-secondary hover:bg-bg-surface-secondary hover:border-border-emphasis transition-colors cursor-pointer shadow-sm"
                              >
                                <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                                Placeholder
                                <ChevronDown className={`w-3.5 h-3.5 text-text-tertiary transition-transform duration-200 ${isPlaceholderOpen ? 'rotate-180' : ''}`} />
                              </button>
                              <AnimatePresence>
                                {isPlaceholderOpen && (
                                  <motion.div
                                    initial={{ opacity: 0, y: 4, scale: 0.97 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 4, scale: 0.97 }}
                                    transition={{ duration: 0.14, ease: 'easeOut' }}
                                    className="absolute right-0 top-full mt-1.5 min-w-[264px] w-max bg-bg-surface border border-border-default shadow-xl shadow-slate-900/8 rounded-xl py-1.5 z-50 overflow-hidden"
                                  >
                                    <div className="px-3 pb-1.5 pt-0.5">
                                      <span className="text-[10px] font-normal text-text-tertiary uppercase tracking-widest">Insert placeholder</span>
                                    </div>
                                    {PLACEHOLDERS.map(ph => (
                                      <button
                                        key={ph.value}
                                        type="button"
                                        onClick={() => insertPlaceholder(ph.value)}
                                        className="w-full text-left flex items-center justify-between gap-3 px-3 py-2 hover:bg-bg-surface-secondary transition-colors cursor-pointer group whitespace-nowrap"
                                      >
                                        <span className="text-[13px] font-normal text-text-secondary group-hover:text-text-primary">{ph.label}</span>
                                        <span className="text-[11px] font-sans tabular-nums text-text-tertiary bg-bg-surface-secondary px-1.5 py-0.5 rounded">{ph.value}</span>
                                      </button>
                                    ))}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                          <textarea
                            ref={captionRef}
                            value={caption}
                            onChange={e => {
                              setCaption(e.target.value);
                              const trimmed = e.target.value.trim();
                              const maxLen = postType === 'Reel' ? 220 : 2300;
                              if (postType === 'Cover Image' || (trimmed.length > 0 && trimmed.length <= maxLen)) {
                                setFormErrors(prev => {
                                  const copy = { ...prev };
                                  delete copy.caption;
                                  return copy;
                                });
                              }
                            }}
                            placeholder="Type caption copy, call-to-actions, or #hashtags here..."
                            className={`w-full h-[150px] resize-none rounded-xl border bg-bg-surface px-4 py-3 text-[14px] text-text-primary outline-none focus:border-primary focus:ring-4 focus:ring-primary-container transition-all ${
                              formErrors.caption ? 'border-error ring-2 ring-red-500/20' : 'border-border-default'
                            }`}
                          />
                          
                          {/* Form status badges */}
                          <div className="flex flex-wrap items-center justify-between gap-3 mt-1.5">
                            <div className="flex items-center gap-4 flex-wrap">
                              {/* Character Limit */}
                              <div className="flex flex-col">
                                <span className={`text-[11px] font-normal ${isOverCharLimit ? 'text-error font-normal' : 'text-text-tertiary'}`}>
                                  Chars: {currentChars} / {selectedPlatforms.includes('instagram') ? MAX_IG_CHARS : 'Unlimited'}
                                </span>
                              </div>
                              {/* Hashtags Counter */}
                              <div className="flex flex-col">
                                <span className={`text-[11px] font-normal ${isOverHashtagLimit ? 'text-error font-normal' : 'text-text-tertiary'}`}>
                                  Hashtags: {currentHashtags} / {MAX_HASHTAGS}
                                </span>
                              </div>
                              {/* Hook warning */}
                              <div className="flex items-center gap-1">
                                <span className={`text-[11px] font-normal ${currentChars > HOOK_LIMIT ? 'text-on-warning-container' : 'text-text-tertiary'}`}>
                                  Hook: {Math.min(currentChars, HOOK_LIMIT)} / {HOOK_LIMIT}
                                </span>
                                {currentChars > HOOK_LIMIT && (
                                  <div className="group relative">
                                    <Info className="w-3.5 h-3.5 text-warning cursor-pointer" />
                                    <div className="absolute left-1/2 -top-1 -translate-y-full -translate-x-1/2 w-[220px] bg-slate-800 text-white text-[10px] p-2 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 shadow-lg pointer-events-none">
                                      Texts exceeding {HOOK_LIMIT} characters are collapsed behind "more" on mobile feeds.
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                            
                            {/* Limits Error Alert */}
                            {isOverHashtagLimit && (
                              <span className="text-[10px] font-normal text-on-error-container bg-error-container px-2 py-0.5 rounded border border-error/30">Over hashtag limit</span>
                            )}
                            {isOverCharLimit && (
                              <span className="text-[10px] font-normal text-on-error-container bg-error-container px-2 py-0.5 rounded border border-error/30">Over Instagram character limit</span>
                            )}
                          </div>

                          {/* AI Hashtag Suggestions Panel (Always Visible) */}
                          <div className="mt-2 rounded-xl border border-primary/80 bg-gradient-to-br from-blue-50/60 via-white to-violet-50/40 p-3.5 shadow-2xs space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="w-6 h-6 rounded-lg bg-primary-container/80 text-primary flex items-center justify-center shrink-0">
                                  <Sparkles className={`w-3.5 h-3.5 ${isGeneratingHashtags ? 'animate-spin' : ''}`} />
                                </span>
                                <div className="min-w-0">
                                  <div className="text-[12px] font-normal text-text-primary leading-tight">
                                    AI Suggested Hashtags
                                  </div>
                                  <div className="text-[11px] text-text-secondary truncate">
                                    Based on: {aiContextSummary}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={handleRegenerateAiHashtags}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-[11px] font-normal text-text-secondary cursor-pointer"
                                  title="Generate different hashtag mix"
                                >
                                  <RotateCcw className={`w-3 h-3 ${isGeneratingHashtags ? 'animate-spin' : ''}`} />
                                  Regenerate
                                </button>
                                <button
                                  type="button"
                                  onClick={appendAllAiHashtags}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary hover:bg-primary-dark text-white text-[11px] font-normal cursor-pointer shadow-2xs"
                                >
                                  <Plus className="w-3 h-3" />
                                  Insert All
                                </button>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                              {aiSuggestedHashtags.map(tag => {
                                const isAdded = existingCaptionHashtags.includes(tag.toLowerCase());
                                return (
                                  <button
                                    key={tag}
                                    type="button"
                                    onClick={() => appendSingleHashtag(tag)}
                                    disabled={isAdded}
                                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[12px] font-normal border transition-all ${
                                      isAdded
                                        ? 'bg-primary-container border-primary/25 text-primary cursor-default'
                                        : 'bg-bg-surface border-border-default/90 text-text-secondary hover:border-primary hover:text-primary hover:bg-primary-container/40 cursor-pointer'
                                    }`}
                                  >
                                    <span>{tag}</span>
                                    {isAdded ? (
                                      <Check className="w-3 h-3" strokeWidth={3} />
                                    ) : (
                                      <Plus className="w-3 h-3 text-text-tertiary" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {formErrors.caption && (
                            <span className="text-[12px] text-error font-normal mt-1 block">{formErrors.caption}</span>
                          )}
                        </div>

                        {/* Continue Button */}
                        <div className="flex justify-between items-center pt-2 border-t border-border-default">
                          <button 
                            onClick={() => setExpandedSteps([2])}
                            className="px-4 py-2 rounded-xl text-text-secondary hover:bg-bg-surface-secondary text-[13px] font-normal transition-colors cursor-pointer"
                          >
                            Back to Media
                          </button>
                          <button 
                            onClick={() => {
                              const step3Errs = validateStep3();
                              setFormErrors(prev => ({ ...prev, ...step3Errs }));
                              if (Object.keys(step3Errs).length === 0) {
                                setFormErrors(prev => {
                                  const copy = { ...prev };
                                  delete copy.title;
                                  delete copy.caption;
                                  return copy;
                                });
                                setExpandedSteps([4]);
                              } else {
                                const firstErr = Object.values(step3Errs)[0];
                                setToast({ message: firstErr, type: 'error' });
                              }
                            }}
                            className="px-5 py-2 rounded-xl bg-primary text-white text-[13px] font-normal hover:bg-primary-dark transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm shadow-primary/10"
                          >
                            Next
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Step 4: Scheduling & Launch */}
              <div className={`bg-bg-surface rounded-xl shadow-sm border border-border-default transition-all duration-300 relative ${expandedSteps.includes(4) ? 'z-10' : 'z-10'}`}>
                <button 
                  onClick={() => toggleStep(4)}
                  className="w-full px-6 py-5 flex items-center justify-between bg-bg-surface hover:bg-bg-surface-secondary/50 transition-colors text-left outline-none cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-[11px] font-normal uppercase tracking-wider text-primary bg-primary-container px-2.5 py-1 rounded-md">Step 4</span>
                    <div>
                      <h3 className="font-bold text-text-primary text-[16px]">Scheduling & Launch</h3>
                      <p className="text-[12px] text-text-tertiary mt-0.5">
                        {publishType === 'publish-now' ? 'Publish instantly upon review' : `Scheduled for ${scheduleTime.replace('T', ' ')}`}
                      </p>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-text-tertiary transition-transform duration-300 ${expandedSteps.includes(4) ? 'rotate-180 text-primary' : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {expandedSteps.includes(4) && (
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="border-t border-border-default overflow-visible"
                    >
                      <div className="p-6 flex flex-col gap-6 bg-bg-surface">
                        
                        {/* Publishing Toggles */}
                        <div>
                          <label className="text-[13px] font-normal text-text-secondary block mb-3">Publish Timing</label>
                          <div className="flex gap-4">
                            {/* Publish Now Option */}
                            <button
                              onClick={() => {
                                setPublishType('publish-now');
                                setFormErrors(prev => {
                                  const copy = { ...prev };
                                  delete copy.schedule;
                                  return copy;
                                });
                              }}
                              className={`flex-1 flex items-center justify-between p-4 rounded-xl border-2 transition-all cursor-pointer ${
                                publishType === 'publish-now' 
                                ? 'border-primary bg-primary/5 shadow-sm font-normal' 
                                : 'border-border-default bg-bg-surface hover:border-border-emphasis'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${publishType === 'publish-now' ? 'border-primary' : 'border-border-emphasis'}`}>
                                  {publishType === 'publish-now' && <div className="h-2.5 w-2.5 rounded-full bg-primary" />}
                                </div>
                                <span className={`text-[14px] ${publishType === 'publish-now' ? 'text-primary' : 'text-text-secondary'}`}>Publish Now</span>
                              </div>
                              <CheckCircle2 className={`w-5 h-5 ${publishType === 'publish-now' ? 'text-primary' : 'text-text-tertiary'}`} />
                            </button>

                            {/* Schedule Content Option */}
                            <button
                              onClick={() => setPublishType('schedule')}
                              className={`flex-1 flex items-center justify-between p-4 rounded-xl border-2 transition-all cursor-pointer ${
                                publishType === 'schedule' 
                                ? 'border-primary bg-primary/5 shadow-sm font-normal' 
                                : 'border-border-default bg-bg-surface hover:border-border-emphasis'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${publishType === 'schedule' ? 'border-primary' : 'border-border-emphasis'}`}>
                                  {publishType === 'schedule' && <div className="h-2.5 w-2.5 rounded-full bg-primary" />}
                                </div>
                                <span className={`text-[14px] ${publishType === 'schedule' ? 'text-primary' : 'text-text-secondary'}`}>Schedule Post</span>
                              </div>
                              <Clock className={`w-5 h-5 ${publishType === 'schedule' ? 'text-primary' : 'text-text-tertiary'}`} />
                            </button>
                          </div>
                        </div>

                        {/* Calendar date picker with presets */}
                        <AnimatePresence>
                          {publishType === 'schedule' && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-visible bg-bg-surface border border-border-default rounded-xl p-5 flex flex-col gap-5 shadow-inner"
                            >
                              <div className="flex flex-col gap-4">
                                <label className="text-[13px] font-normal text-text-secondary">Select Publication Date & Time <span className="text-error">*</span></label>
                                
                                {/* Custom Inline Calendar */}
                                <div className="flex flex-col md:flex-row gap-6 items-start bg-bg-page/50 p-4 rounded-xl border border-border-default/50 custom-inline-calendar-wrapper relative">
                                  <style>{`
                                    .custom-inline-calendar-wrapper .rdp-root {
                                      margin: 0;
                                      font-family: inherit;
                                    }
                                    .custom-inline-calendar-wrapper .rdp-months {
                                      display: flex;
                                      justify-content: center;
                                    }
                                    .custom-inline-calendar-wrapper .rdp-month {
                                      display: flex;
                                      flex-direction: column;
                                      gap: 8px;
                                    }
                                    .custom-inline-calendar-wrapper .rdp-month_caption {
                                      font-size: 13.5px;
                                      font-weight: 400;
                                      color: #334155;
                                      text-align: left;
                                      margin-left: 6px;
                                      margin-bottom: 2px;
                                      text-transform: capitalize;
                                    }
                                    .custom-inline-calendar-wrapper .rdp-weekday {
                                      font-size: 10.5px;
                                      font-weight: 400;
                                      color: #94a3b8;
                                      width: 38px;
                                      height: 38px;
                                      text-align: center;
                                      text-transform: uppercase;
                                    }
                                    .custom-inline-calendar-wrapper .rdp-day {
                                      width: 38px;
                                      height: 38px;
                                      padding: 0;
                                    }
                                    .custom-inline-calendar-wrapper .rdp-day_button {
                                      font-size: 12px;
                                      font-weight: 400;
                                      color: #334155;
                                      width: 38px;
                                      height: 38px;
                                      display: flex;
                                      align-items: center;
                                      justify-content: center;
                                      background: transparent;
                                      border: none;
                                      cursor: pointer;
                                      transition: all 120ms ease;
                                      position: relative;
                                      border-radius: 9999px;
                                    }
                                    .custom-inline-calendar-wrapper .rdp-selected .rdp-day_button {
                                      background-color: #1976D2 !important;
                                      color: white !important;
                                      font-weight: 400 !important;
                                      border-radius: 9999px !important;
                                      border: none !important;
                                    }
                                    .custom-inline-calendar-wrapper .rdp-selected {
                                      background-color: transparent !important;
                                    }
                                    .custom-inline-calendar-wrapper .rdp-day_button:hover {
                                      background-color: #f1f5f9;
                                      color: #0f172a;
                                    }
                                    .custom-inline-calendar-wrapper .rdp-selected .rdp-day_button:hover {
                                      background-color: #1565C0 !important;
                                      color: white !important;
                                    }
                                    .custom-inline-calendar-wrapper .rdp-root .rdp-nav {
                                      position: absolute;
                                      right: 12px;
                                      top: 8px;
                                      display: flex;
                                      gap: 8px;
                                      z-index: 20;
                                    }
                                    .custom-inline-calendar-wrapper .rdp-button_next,
                                    .custom-inline-calendar-wrapper .rdp-button_previous {
                                      position: static !important;
                                      width: 24px !important;
                                      height: 24px !important;
                                      display: flex !important;
                                      align-items: center !important;
                                      justify-content: center !important;
                                      background: white !important;
                                      border: 1px solid #e2e8f0 !important;
                                      border-radius: 6px !important;
                                      color: #1976D2 !important;
                                      cursor: pointer !important;
                                      transition: all 120ms ease !important;
                                    }
                                    .custom-inline-calendar-wrapper .rdp-button_next:hover,
                                    .custom-inline-calendar-wrapper .rdp-button_previous:hover {
                                      background: #f8fafc !important;
                                      border-color: #cbd5e1 !important;
                                    }
                                  `}</style>
                                  <DayPicker
                                    mode="single"
                                    required
                                    selected={selectedDate}
                                    onSelect={(date) => {
                                      setSelectedDate(date);
                                      if (date) {
                                        const dateStr = format(date, 'yyyy-MM-dd');
                                        const nextVal = `${dateStr}T${selectedTime}`;
                                        setScheduleTime(nextVal);
                                        setFormErrors(prev => {
                                          const copy = { ...prev };
                                          delete copy.schedule;
                                          return copy;
                                        });
                                      }
                                    }}
                                    className="text-[13px] relative"
                                    components={{
                                      Chevron: (props) => {
                                        const Icon = props.orientation === 'left' 
                                          ? ChevronLeft 
                                          : props.orientation === 'right' 
                                            ? ChevronRight 
                                            : ChevronDown;
                                        return <Icon className={props.className} />;
                                      }
                                    }}
                                  />
                                  
                                  <div className="flex flex-col gap-4 w-full md:w-auto md:min-w-[160px] md:border-l md:border-border-default md:pl-6 pt-4 md:pt-2">
                                    <div className="flex flex-col gap-2">
                                      <span className="text-[11px] font-normal text-text-tertiary uppercase tracking-wider">Selected Date</span>
                                      <span className="text-[14px] font-normal text-text-primary">
                                        {selectedDate ? format(selectedDate, 'MMM dd, yyyy') : 'No date selected'}
                                      </span>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                      <span className="text-[11px] font-normal text-text-tertiary uppercase tracking-wider">Schedule Time</span>
                                      <input 
                                        type="time" 
                                        value={selectedTime}
                                        onChange={e => {
                                          setSelectedTime(e.target.value);
                                          if (selectedDate) {
                                            const dateStr = format(selectedDate, 'yyyy-MM-dd');
                                            const nextVal = `${dateStr}T${e.target.value}`;
                                            setScheduleTime(nextVal);
                                            setFormErrors(prev => {
                                              const copy = { ...prev };
                                              delete copy.schedule;
                                              return copy;
                                            });
                                          }
                                        }}
                                        className="w-full rounded-xl border border-border-default px-3 py-2 text-[13px] font-normal text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-bg-surface hover:bg-bg-surface-secondary transition-colors"
                                      />
                                    </div>
                                  </div>
                                </div>

                                {formErrors.schedule && (
                                  <span className="text-[12px] text-error font-normal mt-1 block">{formErrors.schedule}</span>
                                )}
                              </div>

                              {/* Presets Grid */}
                              <div>
                                <span className="text-[11px] font-normal text-text-tertiary block mb-2">QUICK SCHEDULE PRESETS</span>
                                <div className="grid grid-cols-3 gap-2">
                                  {[
                                    { label: 'Tonight (7 PM)', time: '2026-06-10T19:00' },
                                    { label: 'Tomorrow (9 AM)', time: '2026-06-11T09:00' },
                                    { label: 'Next Monday (10 AM)', time: '2026-06-15T10:00' }
                                  ].map(preset => (
                                    <button
                                      key={preset.label}
                                      onClick={() => {
                                        setScheduleTime(preset.time);
                                        setFormErrors(prev => {
                                          const copy = { ...prev };
                                          delete copy.schedule;
                                          return copy;
                                        });
                                      }}
                                      className={`px-3 py-2 rounded-lg text-[11px] font-normal border text-center transition-all cursor-pointer ${
                                        scheduleTime === preset.time 
                                        ? 'bg-primary/10 border-primary text-primary' 
                                        : 'bg-bg-surface border-border-default text-text-secondary hover:bg-bg-surface-secondary'
                                      }`}
                                    >
                                      {preset.label}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Cross-post to BAM Module */}
                        <label
                          className={`flex items-center justify-between gap-4 p-4 rounded-xl border-2 transition-all cursor-pointer select-none ${
                            postToBam
                              ? 'border-primary bg-primary/5 shadow-sm'
                              : 'border-border-default bg-bg-surface hover:border-border-emphasis'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <input
                              type="checkbox"
                              checked={postToBam}
                              onChange={(e) => setPostToBam(e.target.checked)}
                              className="sr-only"
                            />
                            <div
                              className={`flex h-5 w-5 items-center justify-center rounded-md border-2 transition-all shrink-0 ${
                                postToBam
                                  ? 'bg-primary border-primary text-white shadow-2xs'
                                  : 'border-border-emphasis bg-bg-surface'
                              }`}
                            >
                              {postToBam && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            </div>
                            <div className="min-w-0">
                              <span
                                className={`block text-[14px] font-normal leading-tight ${
                                  postToBam ? 'text-primary' : 'text-text-primary'
                                }`}
                              >
                                Also post to BAM module
                              </span>
                              <span className="block text-[12px] text-text-tertiary mt-0.5">
                                Save this same creative, caption, and hashtags into the BAM repository
                              </span>
                            </div>
                          </div>
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-normal uppercase tracking-wider shrink-0 border ${
                              postToBam
                                ? 'bg-primary text-white border-primary'
                                : 'bg-bg-surface-secondary text-text-secondary border-border-default'
                            }`}
                          >
                            BAM
                          </span>
                        </label>

                        {/* Back Button */}
                        <div className="flex justify-start pt-2 border-t border-border-default">
                          <button 
                            onClick={() => setExpandedSteps([3])}
                            className="px-4 py-2 rounded-xl text-text-secondary hover:bg-bg-surface-secondary text-[13px] font-normal transition-colors cursor-pointer"
                          >
                            Back to Content
                          </button>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

          </div>
        </div>

        {/* Right Side - Interactive Smartphone Mockup */}
        <div className="hidden lg:flex w-[420px] xl:w-[460px] shrink-0 border-l border-border-default bg-[#F8F9FA] flex-col items-center justify-center relative p-6">
          
          {/* Creative Grid Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

          {/* Theme & Platform Mockup Switcher controls */}
          <div className="mb-4 bg-bg-surface/80 backdrop-blur-sm p-1.5 rounded-xl flex items-center justify-between gap-4 border border-border-default shadow-sm z-10 w-[340px]">
            
            {/* Platform Tabs */}
            <div className="flex bg-bg-surface-secondary p-0.5 rounded-xl">
              <button 
                onClick={() => setPreviewPlatform('facebook')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-normal transition-all outline-none cursor-pointer ${
                  previewPlatform === 'facebook' 
                  ? 'bg-bg-surface text-[#1877F2] shadow-sm font-normal' 
                  : 'text-text-tertiary hover:text-text-secondary'
                }`}
              >
                <Facebook className="w-3.5 h-3.5" />
                FB Post
              </button>
              <button 
                onClick={() => setPreviewPlatform('instagram')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-normal transition-all outline-none cursor-pointer ${
                  previewPlatform === 'instagram' 
                  ? 'bg-bg-surface text-[#E1306C] shadow-sm font-normal' 
                  : 'text-text-tertiary hover:text-text-secondary'
                }`}
              >
                <Instagram className="w-3.5 h-3.5" />
                IG Preview
              </button>
            </div>

            {/* Dark Mode toggle button */}
            <div className="flex bg-bg-surface-secondary p-0.5 rounded-xl border border-border-default/50">
              <button 
                onClick={() => setPreviewTheme('light')}
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  previewTheme === 'light' ? 'bg-bg-surface text-warning shadow-sm' : 'text-text-tertiary hover:text-text-secondary'
                }`}
                title="Light Mode"
              >
                <Sun className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => setPreviewTheme('dark')}
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  previewTheme === 'dark' ? 'bg-bg-surface text-indigo-500 shadow-sm' : 'text-text-tertiary hover:text-text-secondary'
                }`}
                title="Dark Mode"
              >
                <Moon className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

          {/* Device Mockup Canvas wrapper */}
          <div className="relative z-10 scale-[0.9] lg:scale-100 transition-transform origin-center">
            
            {/* Photorealistic Bezel */}
            <div className="relative mx-auto flex w-[332px] shrink-0 flex-col overflow-hidden rounded-[42px] border-[11px] border-[#181A1F] bg-[#181A1F] shadow-2xl h-[660px] max-h-full">
              
              {/* Bezel reflections & screen glare effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 pointer-events-none z-30" />

              {/* Dynamic Island Notch */}
              <div className="absolute left-1/2 top-2 z-40 h-[26px] w-[90px] -translate-x-1/2 rounded-full bg-[#181A1F] flex items-center justify-between px-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800 shadow-inner" />
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-950/80 shadow-inner" />
              </div>

              {/* Screen Body Container */}
              <div className={`flex-1 flex flex-col overflow-hidden relative select-none ${
                previewTheme === 'dark' ? 'bg-black text-[#F5F5F5]' : 'bg-bg-surface text-text-primary'
              }`}>
                
                {/* Status Bar */}
                <div className="h-10 pt-5 px-6 flex justify-between items-center text-[10px] font-normal tracking-tight shrink-0 z-20">
                  <span className={previewTheme === 'dark' ? 'text-white' : 'text-text-primary'}>15:46</span>
                  <div className={`flex items-center gap-1.5 ${previewTheme === 'dark' ? 'text-white' : 'text-text-primary'}`}>
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.07 19.64 10.49 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/></svg>
                    <div className="w-4.5 h-2.5 border rounded-sm p-0.5 flex items-center"><div className="h-full w-full bg-current rounded-2xs" /></div>
                  </div>
                </div>

                {/* Live Feed Viewport */}
                <div className="flex-1 flex flex-col overflow-y-auto custom-scrollbar relative">
                  
                  {/* Platform 1: Facebook Mockup */}
                  {previewPlatform === 'facebook' && (
                    <div className="flex flex-col flex-1">
                      
                      {/* FB Post Card */}
                      <div className={`flex flex-col border-b ${
                        previewTheme === 'dark' ? 'border-neutral-800 bg-neutral-900/50' : 'border-border-default bg-bg-surface'
                      }`}>
                        
                        {/* Profile Info Header */}
                        <div className="p-3.5 pb-2.5 flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="h-9 w-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center font-normal text-[14px] shadow-sm select-none">
                              F
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[13px] font-normal leading-tight flex items-center gap-1">
                                {selectedOutletNames.length === 0 
                                  ? 'No Outlets' 
                                  : selectedOutletNames.length === OUTLETS_LIST.length 
                                    ? 'All Outlets' 
                                    : selectedOutletNames[0]}
                              </span>
                              <div className="flex items-center gap-1 text-[10px] text-text-tertiary mt-0.5">
                                <span>Just now</span>
                                <span className="text-text-tertiary font-normal">•</span>
                                <Globe className="h-2.5 w-2.5 text-text-tertiary" />
                              </div>
                            </div>
                          </div>
                          <button className="text-text-secondary text-[16px] font-normal h-7 w-7 rounded-full flex items-center justify-center hover:bg-bg-surface-secondary active:scale-95 cursor-pointer">⋮</button>
                        </div>

                        {/* Title (Only FB displays Title before body text) */}
                        {title.trim() && (
                          <div className="px-3.5 pb-1.5">
                            <h3 className="font-bold text-[14.5px] leading-snug">{title}</h3>
                          </div>
                        )}

                        {/* Caption Area */}
                        <div className="px-3.5 pb-3">
                          {caption.trim() ? (
                            <p className="text-[13px] leading-relaxed whitespace-pre-wrap">
                              {!isCaptionExpanded && caption.length > HOOK_LIMIT ? (
                                <>
                                  {caption.substring(0, HOOK_LIMIT)}...
                                  <button 
                                    onClick={() => setIsCaptionExpanded(true)}
                                    className="text-text-tertiary font-normal hover:underline inline ml-1 cursor-pointer"
                                  >
                                    more
                                  </button>
                                </>
                              ) : (
                                <>
                                  {caption}
                                  {isCaptionExpanded && caption.length > HOOK_LIMIT && (
                                    <button 
                                      onClick={() => setIsCaptionExpanded(false)}
                                      className="text-text-tertiary font-normal hover:underline block mt-1 cursor-pointer"
                                    >
                                      Show less
                                    </button>
                                  )}
                                </>
                              )}
                            </p>
                          ) : (
                            <p className="text-[13px] text-text-tertiary italic">Drafting caption...</p>
                          )}
                        </div>

                        {/* FB Media Frame (Strict Aspect Ratio) */}
                        <div 
                          className={`w-full flex items-center justify-center overflow-hidden relative border-y ${
                            previewTheme === 'dark' ? 'border-neutral-800 bg-[#0d0d0d]' : 'border-border-default bg-[#fafafa]'
                          }`}
                          style={{
                            aspectRatio: selectedRatio.replace(':', '/')
                          }}
                        >
                          {uploadedVideo ? (
                            <div className="w-full h-full overflow-hidden relative flex items-center justify-center">
                              <video 
                                src={uploadedVideo} 
                                controls 
                                className="w-full h-full object-cover transition-all"
                                style={videoCrop ? { 
                                  transform: `scale(${videoCrop.zoom}) translate(${videoCrop.pctX * 100}%, ${videoCrop.pctY * 100}%)`,
                                  transformOrigin: 'center'
                                } : undefined}
                              />
                            </div>
                          ) : (postType === 'Video' || postType === 'Reel') ? (
                            <div className="flex flex-col items-center gap-2 text-text-tertiary">
                              <Play className="w-8 h-8 opacity-45" />
                              <span className="text-[11px] font-normal">Video Preview (Upload in Step 2)</span>
                            </div>
                          ) : postType === 'Carousel' ? (
                            uploadedImages.length > 0 ? (
                              <div className="relative w-full h-full group/nav">
                                <img 
                                  src={uploadedImages[activeCarouselIndex] || uploadedImages[0]} 
                                  alt="Facebook Carousel preview" 
                                  className="w-full h-full object-cover"
                                />
                                {uploadedImages.length > 1 && (
                                  <>
                                    <button 
                                      onClick={() => setActiveCarouselIndex(prev => Math.max(0, prev - 1))}
                                      disabled={activeCarouselIndex === 0}
                                      className="absolute left-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/60 text-white disabled:opacity-0 transition-opacity cursor-pointer z-10"
                                    >
                                      <ChevronLeft className="w-4 h-4" />
                                    </button>
                                    <button 
                                      onClick={() => setActiveCarouselIndex(prev => Math.min(uploadedImages.length - 1, prev + 1))}
                                      disabled={activeCarouselIndex === uploadedImages.length - 1}
                                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/60 text-white disabled:opacity-0 transition-opacity cursor-pointer z-10"
                                    >
                                      <ChevronRight className="w-4 h-4" />
                                    </button>
                                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10 bg-black/40 px-2 py-1 rounded-full">
                                      {uploadedImages.map((_, i) => (
                                        <div 
                                          key={i} 
                                          className={`w-1.5 h-1.5 rounded-full transition-colors ${
                                            i === activeCarouselIndex ? 'bg-bg-surface' : 'bg-bg-surface/40'
                                          }`} 
                                        />
                                      ))}
                                    </div>
                                  </>
                                )}
                              </div>
                            ) : (
                              <div className="flex flex-col items-center gap-2 text-text-tertiary">
                                <ImageIcon className="w-8 h-8 opacity-45" />
                                <span className="text-[11px] font-normal">Gallery Preview (Upload in Step 2)</span>
                              </div>
                            )
                          ) : (
                            uploadedImages.length > 0 ? (
                              <img 
                                src={uploadedImages[0]} 
                                alt="Facebook Single preview" 
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="flex flex-col items-center gap-2 text-text-tertiary">
                                <ImageIcon className="w-8 h-8 opacity-45" />
                                <span className="text-[11px] font-normal">Image Preview (Upload in Step 2)</span>
                              </div>
                            )
                          )}
                        </div>

                        {/* FB Post Stats bar */}
                        <div className="px-3.5 py-2 flex items-center justify-between border-b border-border-default/50 text-[11px] text-text-tertiary font-normal">
                          <div className="flex items-center gap-1.5">
                            <div className="bg-[#1877F2] text-white p-0.5 rounded-full"><ThumbsUp className="w-2.5 h-2.5 fill-white" /></div>
                            <span>15 likes</span>
                          </div>
                          <span>3 comments</span>
                        </div>

                        {/* FB Interaction buttons */}
                        <div className="flex items-center justify-between border-t border-border-default/50 px-2 py-1 select-none">
                          <button className="flex flex-1 items-center justify-center gap-1.5 text-[11px] font-normal text-text-tertiary py-2 rounded-lg hover:bg-bg-surface-secondary/50 active:scale-95 transition-all cursor-pointer">
                            <ThumbsUp className="h-[15px] w-[15px]" strokeWidth={2} />
                            Like
                          </button>
                          <button className="flex flex-1 items-center justify-center gap-1.5 text-[11px] font-normal text-text-tertiary py-2 rounded-lg hover:bg-bg-surface-secondary/50 active:scale-95 transition-all cursor-pointer">
                            <MessageSquare className="h-[15px] w-[15px]" strokeWidth={2} />
                            Comment
                          </button>
                          <button className="flex flex-1 items-center justify-center gap-1.5 text-[11px] font-normal text-text-tertiary py-2 rounded-lg hover:bg-bg-surface-secondary/50 active:scale-95 transition-all cursor-pointer">
                            <Share2 className="h-[15px] w-[15px]" strokeWidth={2} />
                            Share
                          </button>
                        </div>

                      </div>

                    </div>
                  )}

                  {/* Platform 2: Instagram Mockup */}
                  {previewPlatform === 'instagram' && (
                    <div className="flex flex-col flex-1 h-full">
                      
                      {/* Case A: Story / Reels overlay (aspect-ratio 9:16 full-bleed) */}
                      {(postType === 'Story' || postType === 'Reel' || selectedRatio === '9:16') ? (
                        <div className="absolute inset-0 w-full h-full flex flex-col z-10 bg-black">
                          
                          {/* Background Full Media */}
                          {uploadedVideo ? (
                            <video 
                              src={uploadedVideo} 
                              loop 
                              muted 
                              autoPlay 
                              playsInline 
                              className="absolute inset-0 w-full h-full object-cover transition-all" 
                              style={videoCrop ? { 
                                transform: `scale(${videoCrop.zoom}) translate(${videoCrop.pctX * 100}%, ${videoCrop.pctY * 100}%)`,
                                transformOrigin: 'center'
                              } : undefined}
                            />
                          ) : uploadedImages.length > 0 ? (
                            <img 
                              src={uploadedImages[0]} 
                              alt="IG Reels Background" 
                              className="absolute inset-0 w-full h-full object-cover"
                            />
                          ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-tr from-fuchsia-950 via-slate-900 to-indigo-950 text-white/50 gap-2">
                              {postType === 'Reel' || postType === 'Video' ? (
                                <>
                                  <Play className="w-10 h-10 opacity-30" />
                                  <span className="text-xs font-normal">Upload Reel Video in Step 2</span>
                                </>
                              ) : (
                                <>
                                  <ImageIcon className="w-10 h-10 opacity-30" />
                                  <span className="text-xs font-normal">Upload Story Image in Step 2</span>
                                </>
                              )}
                            </div>
                          )}
                          
                          {/* Full Screen Gradient overlay for UI visibility */}
                          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70 pointer-events-none z-10" />

                          {/* Instagram Story Top bar */}
                          <div className="absolute top-10 left-0 right-0 z-20 px-3 flex flex-col gap-2">
                            <div className="h-0.5 bg-bg-surface/35 rounded-full w-full flex gap-1">
                              <div className="h-full bg-bg-surface w-2/5 rounded-full" />
                            </div>
                            
                            {/* Profile Tag */}
                            <div className="flex items-center justify-between w-full">
                              <div className="flex items-center gap-2">
                                <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-[#F56040] to-[#E1306C] p-0.5">
                                  <div className="h-full w-full rounded-full border border-black bg-border-default" />
                                </div>
                                <span className="text-white text-[12px] font-normal drop-shadow-md">instagram_user</span>
                                <span className="text-white/70 text-[10px] drop-shadow-sm font-normal">10m</span>
                              </div>
                              <button className="text-white text-[20px] font-normal drop-shadow-md">⋮</button>
                            </div>
                          </div>

                          {/* Reels Sidebar & bottom metadata overlays */}
                          <div className="absolute bottom-4 left-0 right-0 z-20 px-4 flex justify-between items-end pb-3">
                            
                            {/* Left content description overlay */}
                            <div className="flex flex-col text-white w-[78%] gap-2.5">
                              <div className="flex items-center gap-2">
                                <span className="text-[13px] font-normal drop-shadow-md">instagram_user</span>
                                <span className="px-2 py-0.5 bg-bg-surface/20 border border-white/20 backdrop-blur-md rounded text-[10px] font-normal uppercase tracking-wider">Follow</span>
                              </div>
                              
                              {title.trim() && (
                                <h4 className="font-bold text-[14.5px] text-white drop-shadow-sm line-clamp-1">{title}</h4>
                              )}

                              <p className="text-[12px] text-white/95 leading-normal drop-shadow-md line-clamp-3">
                                {caption.trim() ? caption : 'Drafting copy details...'}
                              </p>
                              
                              <div className="px-2.5 py-1 rounded-full bg-black/30 backdrop-blur-md w-fit text-[11px] font-normal flex items-center gap-1 border border-white/10 text-white mt-1">
                                <span className="animate-spin text-[10px]">🎵</span>
                                <span className="truncate max-w-[130px]">Original Audio • instagram_user</span>
                              </div>
                            </div>

                            {/* Right side floating action items */}
                            <div className="flex flex-col items-center gap-4.5 text-white pr-1 pb-1">
                              <div className="flex flex-col items-center gap-1 cursor-pointer">
                                <div className="w-10 h-10 rounded-full bg-black/25 backdrop-blur-md flex items-center justify-center hover:scale-105 active:scale-95 transition-all">
                                  <ThumbsUp className="w-5 h-5 fill-white" />
                                </div>
                                <span className="text-[10px] font-normal drop-shadow-md">1.4k</span>
                              </div>
                              <div className="flex flex-col items-center gap-1 cursor-pointer">
                                <div className="w-10 h-10 rounded-full bg-black/25 backdrop-blur-md flex items-center justify-center hover:scale-105 active:scale-95 transition-all">
                                  <MessageSquare className="w-5 h-5 fill-white" stroke="white" />
                                </div>
                                <span className="text-[10px] font-normal drop-shadow-md">48</span>
                              </div>
                              <div className="flex flex-col items-center gap-1 cursor-pointer">
                                <div className="w-10 h-10 rounded-full bg-black/25 backdrop-blur-md flex items-center justify-center hover:scale-105 active:scale-95 transition-all">
                                  <Share2 className="w-5 h-5" />
                                </div>
                                <span className="text-[10px] font-normal drop-shadow-md">Share</span>
                              </div>
                              <div className="w-8 h-8 rounded-lg border-2 border-white/80 overflow-hidden shadow-md mt-1 scale-95 cursor-pointer">
                                {uploadedVideo ? (
                                  <div className="w-full h-full bg-[#1e1e1e] flex items-center justify-center"><Play className="w-4 h-4 text-white" /></div>
                                ) : uploadedImages.length > 0 ? (
                                  <img src={uploadedImages[0]} alt="audio disc" className="w-full h-full object-cover animate-[spin_8s_linear_infinite]" />
                                ) : (
                                  <div className="w-full h-full bg-gradient-to-tr from-fuchsia-600 to-indigo-600 animate-[spin_8s_linear_infinite]" />
                                )}
                              </div>
                            </div>

                          </div>

                        </div>
                      ) : (
                        // Case B: Standard IG Feed layout (aspect ratios 4:5, 1:1, 1.91:1)
                        <div className="flex flex-col flex-1">
                          
                          {/* Profile header bar */}
                          <div className="p-3.5 pb-2.5 flex items-center justify-between border-b border-border-default/25">
                            <div className="flex items-center gap-2.5">
                              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-[#F56040] to-[#E1306C] p-0.5">
                                <div className="h-full w-full rounded-full border border-white bg-border-default" />
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[13px] font-normal leading-tight">instagram_user</span>
                                <span className="text-[10px] text-text-tertiary">Wynwood, Miami</span>
                              </div>
                            </div>
                            <button className="text-text-secondary text-[16px] font-normal cursor-pointer">⋮</button>
                          </div>

                          {/* Image / Video / Carousel Box */}
                          <div 
                            className={`w-full flex items-center justify-center overflow-hidden relative border-y ${
                              previewTheme === 'dark' ? 'border-neutral-800 bg-[#0d0d0d]' : 'border-border-default bg-[#fafafa]'
                            }`}
                            style={{
                              aspectRatio: selectedRatio.replace(':', '/')
                            }}
                          >
                            {uploadedVideo ? (
                              <div className="w-full h-full overflow-hidden relative flex items-center justify-center">
                                <video 
                                  src={uploadedVideo} 
                                  controls 
                                  className="w-full h-full object-cover transition-all"
                                  style={videoCrop ? { 
                                    transform: `scale(${videoCrop.zoom}) translate(${videoCrop.pctX * 100}%, ${videoCrop.pctY * 100}%)`,
                                    transformOrigin: 'center'
                                  } : undefined}
                                />
                              </div>
                            ) : postType === 'Video' ? (
                              <div className="flex flex-col items-center gap-2 text-text-tertiary">
                                <Play className="w-8 h-8 opacity-45" />
                                <span className="text-[11px] font-normal">Video Preview (Upload in Step 2)</span>
                              </div>
                            ) : postType === 'Carousel' ? (
                              uploadedImages.length > 0 ? (
                                <div className="relative w-full h-full group/nav">
                                  <img 
                                    src={uploadedImages[activeCarouselIndex] || uploadedImages[0]} 
                                    alt="Instagram Carousel item" 
                                    className="w-full h-full object-cover"
                                  />
                                  {uploadedImages.length > 1 && (
                                    <>
                                      <button 
                                        onClick={() => setActiveCarouselIndex(prev => Math.max(0, prev - 1))}
                                        disabled={activeCarouselIndex === 0}
                                        className="absolute left-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/60 text-white disabled:opacity-0 transition-opacity cursor-pointer z-10"
                                      >
                                        <ChevronLeft className="w-4 h-4" />
                                      </button>
                                      <button 
                                        onClick={() => setActiveCarouselIndex(prev => Math.min(uploadedImages.length - 1, prev + 1))}
                                        disabled={activeCarouselIndex === uploadedImages.length - 1}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/60 text-white disabled:opacity-0 transition-opacity cursor-pointer z-10"
                                      >
                                        <ChevronRight className="w-4 h-4" />
                                      </button>
                                    </>
                                  )}
                                </div>
                              ) : (
                                <div className="flex flex-col items-center gap-2 text-text-tertiary">
                                  <ImageIcon className="w-8 h-8 opacity-45" />
                                  <span className="text-[11px] font-normal">Gallery Preview (Upload in Step 2)</span>
                                </div>
                              )
                            ) : (
                              uploadedImages.length > 0 ? (
                                <img 
                                  src={uploadedImages[0]} 
                                  alt="Instagram single preview" 
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="flex flex-col items-center gap-2 text-text-tertiary">
                                  <ImageIcon className="w-8 h-8 opacity-45" />
                                  <span className="text-[11px] font-normal">Image Preview (Upload in Step 2)</span>
                                </div>
                              )
                            )}
                          </div>

                          {/* Action items bar */}
                          <div className="px-3.5 py-2.5 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <ThumbsUp className="h-[21px] w-[21px] cursor-pointer hover:scale-110 active:scale-95 transition-transform" strokeWidth={1.75} />
                              <MessageSquare className="h-[21px] w-[21px] cursor-pointer hover:scale-110 active:scale-95 transition-transform" strokeWidth={1.75} />
                              <Share2 className="h-[21px] w-[21px] cursor-pointer hover:scale-110 active:scale-95 transition-transform" strokeWidth={1.75} />
                            </div>
                            <Bookmark className="h-[21px] w-[21px] cursor-pointer hover:scale-110 active:scale-95 transition-transform" strokeWidth={1.75} />
                          </div>

                          {/* Dots indicator for carousel inside mockup */}
                          {postType === 'Carousel' && uploadedImages.length > 1 && (
                            <div className="flex justify-center gap-1 pb-1.5 -mt-1">
                              {uploadedImages.map((_, i) => (
                                <div 
                                  key={i} 
                                  className={`w-1 h-1 rounded-full ${
                                    i === activeCarouselIndex 
                                      ? 'bg-primary' 
                                      : 'bg-text-tertiary/40'
                                  }`} 
                                />
                              ))}
                            </div>
                          )}

                          {/* Likes description */}
                          <div className="px-3.5 pb-1">
                            <span className="text-[12px] font-normal">1,248 likes</span>
                          </div>

                          {/* Caption Copy Details */}
                          <div className="px-3.5 pb-4 leading-normal">
                            <p className="text-[13px] text-text-primary">
                              <span className="font-normal mr-1.5">instagram_user</span>
                              {caption.trim() ? (
                                !isCaptionExpanded && caption.length > HOOK_LIMIT ? (
                                  <>
                                    {caption.substring(0, HOOK_LIMIT)}...
                                    <button 
                                      onClick={() => setIsCaptionExpanded(true)}
                                      className="text-text-tertiary font-normal hover:underline inline ml-1 cursor-pointer"
                                    >
                                      more
                                    </button>
                                  </>
                                ) : (
                                  <>
                                    {caption}
                                    {isCaptionExpanded && caption.length > HOOK_LIMIT && (
                                      <button 
                                        onClick={() => setIsCaptionExpanded(false)}
                                        className="text-text-tertiary font-normal hover:underline block mt-1 cursor-pointer"
                                      >
                                        Show less
                                      </button>
                                    )}
                                  </>
                                )
                              ) : (
                                <span className="text-text-tertiary italic font-normal">Drafting caption...</span>
                              )}
                            </p>
                            <span className="text-[10px] text-text-tertiary uppercase tracking-tight mt-1.5 block">10 minutes ago</span>
                          </div>

                          {/* Fake Comments Input */}
                          <div className="mt-auto border-t border-border-default/40 p-3 px-3.5 flex items-center justify-between text-[12px] text-text-tertiary">
                            <span>Add a comment...</span>
                            <span>❤️ 👏 🙌</span>
                          </div>

                        </div>
                      )}

                    </div>
                  )}

                </div>

                {/* iPhone Home Indicator */}
                <div className="h-5 flex items-center justify-center shrink-0 z-20 pb-1.5">
                  <div className={`w-[110px] h-[4px] rounded-full ${previewTheme === 'dark' ? 'bg-bg-surface/45' : 'bg-black/35'}`} />
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Advanced Outlet Filters Drawer */}
      <AnimatePresence>
        {isOutletFilterOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOutletFilterOpen(false)}
              className="fixed inset-0 z-50 bg-black/25 backdrop-blur-[2px] transition-opacity pointer-events-auto"
            />
            {/* Slide-over Drawer */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="fixed right-0 top-0 bottom-0 w-[360px] bg-bg-surface shadow-xl z-50 flex flex-col pointer-events-auto border-l border-border-default font-sans"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-border-default shrink-0 bg-bg-surface">
                <h3 className="text-[16px] font-bold text-text-primary">Filters</h3>
                <button 
                  onClick={() => setIsOutletFilterOpen(false)}
                  className="p-1 rounded-full text-text-tertiary hover:bg-bg-surface-secondary hover:text-text-secondary transition-colors cursor-pointer"
                >
                  <X className="w-[18px] h-[18px]" />
                </button>
              </div>

              {/* Scrollable Filters Content */}
              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5 custom-scrollbar">
                <FilterDropdown
                  label="Outlet Category"
                  options={['Premium', 'Non Premium', 'Bike Zone']}
                  selected={selectedOutletCategories}
                  onChange={setSelectedOutletCategories}
                />
                <FilterDropdown
                  label="Channel"
                  options={['NADA']}
                  selected={selectedChannels}
                  onChange={setSelectedChannels}
                />
                <FilterDropdown
                  label="Zone"
                  options={['EAST', 'NORTH', 'WEST', 'SOUTH']}
                  selected={selectedZones}
                  onChange={setSelectedZones}
                />
                <FilterDropdown
                  label="Regions"
                  options={['PENNSYLVANIA', 'MICHIGAN', 'ARIZONA', 'NORTH CAROLINA', 'NEVADA']}
                  selected={selectedRegions}
                  onChange={setSelectedRegions}
                  searchPlaceholder="Search regions..."
                />
                <FilterDropdown
                  label="Cities"
                  options={['ALLENTOWN', 'LINCOLN PARK', 'MESA', 'BALLANTYNE', 'MIDTOWN']}
                  selected={selectedCities}
                  onChange={setSelectedCities}
                  searchPlaceholder="Search cities..."
                />
              </div>

              {/* Footer Actions */}
              <div className="p-6 border-t border-border-default bg-bg-surface shrink-0 flex gap-4">
                <button 
                  type="button"
                  onClick={handleApplyFilters}
                  className="bg-primary hover:bg-primary-dark text-white font-normal px-6 py-3 rounded-lg text-[13px] flex-1 tracking-wide shadow-md shadow-primary/10 cursor-pointer active:scale-[0.98] transition-all"
                >
                  APPLY
                </button>
                <button 
                  type="button"
                  onClick={handleClearFilters}
                  className="border border-primary text-primary hover:bg-primary-container/50 font-normal px-6 py-3 rounded-lg text-[13px] flex-1 tracking-wide cursor-pointer active:scale-[0.98] transition-all"
                >
                  CLEAR
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Selected Outlets Popup Modal */}
      {selectedOutletsModalOpen && (
        <div 
          onClick={() => setSelectedOutletsModalOpen(false)}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-bg-surface rounded-xl border border-border-default shadow-2xl max-w-md w-full overflow-hidden flex flex-col max-h-[80vh]"
          >
            {/* Modal Header */}
            <div className="flex h-14 items-center justify-between px-6 border-b border-border-default">
              <span className="font-normal text-[14px] text-text-primary">Selected Outlets ({selectedOutletNames.length})</span>
              <button 
                type="button"
                onClick={() => setSelectedOutletsModalOpen(false)}
                className="p-1 rounded-full hover:bg-bg-surface-secondary transition-colors text-text-tertiary hover:text-text-primary cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 flex flex-col gap-4 bg-bg-page overflow-y-auto max-h-[50vh]">
              {selectedOutletNames.length > 0 ? (
                <div className="flex flex-col gap-2">
                  {selectedOutletNames.map((name) => (
                    <div 
                      key={name}
                      className="flex items-center justify-between bg-bg-surface text-text-primary px-4 py-2.5 rounded-xl border border-border-default shadow-2xs"
                    >
                      <span className="text-xs font-normal text-text-primary truncate max-w-[320px]">{name}</span>
                      <button
                        type="button"
                        onClick={() => toggleOutletSelection(name)}
                        className="bg-bg-surface-secondary hover:bg-error-container text-text-tertiary hover:text-error rounded-full p-1 transition-colors focus:outline-none cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 text-text-tertiary font-normal">
                  No outlets selected
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end px-6 py-4 border-t border-border-default bg-bg-surface">
              <button
                type="button"
                onClick={() => setSelectedOutletsModalOpen(false)}
                className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-normal shadow-sm transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BAM Asset Picker Modal */}
      {isBamModalOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[998] flex items-center justify-center p-4"
          onClick={() => setIsBamModalOpen(false)}
        >
          <div
            className="bg-bg-surface rounded-xl border border-border-default shadow-2xl max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Select Creative from BAM"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-border-default flex items-center justify-between gap-3 bg-bg-surface shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-primary-container border border-primary-container flex items-center justify-center text-primary shrink-0">
                  <FolderOpen className="w-4.5 h-4.5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[14.5px] font-bold text-text-primary leading-tight">
                    Select Creative from BAM
                  </h3>
                  <p className="text-[12px] text-text-tertiary mt-0.5 truncate">
                    {postType === 'Carousel'
                      ? 'Choose one or more images from Brand Asset Management'
                      : 'Choose an approved asset from Brand Asset Management'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsBamModalOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-bg-surface-secondary flex items-center justify-center text-text-tertiary hover:text-text-primary transition-colors cursor-pointer"
                aria-label="Close BAM picker"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Search & Filters Bar */}
            <div className="px-6 py-3.5 border-b border-border-default bg-bg-page/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={bamSearch}
                  onChange={(e) => setBamSearch(e.target.value)}
                  placeholder="Search BAM assets by name or tag..."
                  className="w-full h-9 pl-9 pr-3 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <select
                  value={bamFolderFilter}
                  onChange={(e) => setBamFolderFilter(e.target.value)}
                  className="h-9 px-3 rounded-xl border border-border-default bg-bg-surface text-[12px] font-normal text-text-secondary outline-none focus:border-primary cursor-pointer"
                >
                  <option value="all">All Folders</option>
                  <option value="root">Root Library</option>
                  {BAM_INITIAL_FOLDERS.filter(f => bamCatalog.some(c => c.folderId === f.id)).map(f => (
                    <option key={f.id} value={f.id}>{f.name}</option>
                  ))}
                </select>

                <div className="flex items-center bg-bg-surface border border-border-default rounded-xl p-0.5">
                  {([
                    { key: 'all', label: 'All' },
                    { key: 'image', label: 'Images' },
                    { key: 'video', label: 'Videos' }
                  ] as const).map(tab => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setBamTypeFilter(tab.key)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-normal transition-colors cursor-pointer ${
                        bamTypeFilter === tab.key
                          ? 'bg-primary text-white'
                          : 'text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Assets Grid */}
            <div className="p-5 overflow-y-auto custom-scrollbar flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {(() => {
                const filteredBam = bamCatalog.filter(asset => {
                  if (bamTypeFilter !== 'all' && asset.category !== bamTypeFilter) return false;
                  if (bamFolderFilter === 'root' && asset.folderId !== null) return false;
                  if (bamFolderFilter !== 'all' && bamFolderFilter !== 'root' && asset.folderId !== bamFolderFilter) return false;
                  if (bamSearch.trim()) {
                    const q = bamSearch.toLowerCase();
                    const hit =
                      asset.name.toLowerCase().includes(q) ||
                      asset.description.toLowerCase().includes(q) ||
                      asset.tags.some(t => t.toLowerCase().includes(q));
                    if (!hit) return false;
                  }
                  return true;
                });

                if (filteredBam.length === 0) {
                  return (
                    <div className="col-span-full py-12 text-center text-text-tertiary text-[13px] font-normal">
                      No matching assets found in BAM.
                    </div>
                  );
                }

                return filteredBam.map(asset => {
                  const isPicked = bamSelectedIds.includes(asset.id);
                  const folderName = asset.folderId
                    ? BAM_INITIAL_FOLDERS.find(f => f.id === asset.folderId)?.name || 'Library'
                    : 'Root Library';
                  return (
                    <button
                      key={asset.id}
                      type="button"
                      onClick={() => toggleBamAsset(asset)}
                      className={`group text-left rounded-xl border overflow-hidden transition-all flex flex-col cursor-pointer bg-bg-surface ${
                        isPicked
                          ? 'border-primary ring-2 ring-primary/20 shadow-sm'
                          : 'border-border-default/90 hover:border-border-emphasis hover:shadow-xs'
                      }`}
                    >
                      <div className="relative w-full aspect-square bg-bg-surface-secondary overflow-hidden">
                        {asset.category === 'video' ? (
                          <div className="w-full h-full bg-slate-900 relative flex items-center justify-center">
                            <video
                              src={asset.imageUrl}
                              muted
                              playsInline
                              className="w-full h-full object-cover opacity-85"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-xs">
                                <Play className="w-4 h-4 ml-0.5" fill="currentColor" />
                              </div>
                            </div>
                          </div>
                        ) : (
                          <img
                            src={asset.imageUrl}
                            alt={asset.name}
                            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                          />
                        )}

                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-normal uppercase backdrop-blur-xs">
                          {asset.fileExtension.replace('.', '')}
                        </span>

                        <span
                          className={`absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center border transition-colors ${
                            isPicked
                              ? 'bg-primary border-primary text-white shadow-xs'
                              : 'bg-bg-surface/90 border-border-emphasis text-transparent'
                          }`}
                        >
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                      </div>

                      <div className="p-3 flex flex-col gap-1 flex-1">
                        <div className="text-[13px] font-normal text-text-primary truncate">{asset.name}</div>
                        <div className="flex items-center justify-between text-[11px] text-text-tertiary">
                          <span className="truncate">{folderName}</span>
                          <span className="shrink-0 font-sans tabular-nums">{asset.dimension}</span>
                        </div>
                      </div>
                    </button>
                  );
                });
              })()}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-border-default bg-bg-page/60 flex items-center justify-between gap-3 shrink-0">
              <span className="text-[12px] font-normal text-text-secondary">
                {bamSelectedIds.length > 0 ? `${bamSelectedIds.length} asset selected` : 'Select an asset to continue'}
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsBamModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-[13px] font-normal text-text-secondary cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmBamSelection}
                  disabled={bamSelectedIds.length === 0}
                  className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-dark disabled:opacity-45 disabled:cursor-not-allowed text-white text-[13px] font-normal shadow-xs transition-all cursor-pointer"
                >
                  Use Selected
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ImageCropperModal
        isOpen={cropModalOpen}
        imageSrc={cropQueue[currentCropQueueIndex]?.src || ''}
        isVideo={cropQueue[currentCropQueueIndex]?.type === 'video'}
        aspectRatio={selectedRatio}
        onAspectRatioChange={setSelectedRatio}
        title={
          isEditingCropIndex !== null 
            ? cropQueue[currentCropQueueIndex]?.type === 'video' ? 'Adjust Video Crop' : 'Adjust Image Crop' 
            : cropQueue.length > 1 
              ? `Crop Media (${currentCropQueueIndex + 1} of ${cropQueue.length})` 
              : cropQueue[currentCropQueueIndex]?.type === 'video' ? 'Crop Uploaded Video' : 'Crop Uploaded Image'
        }
        onCancel={() => {
          setCropModalOpen(false);
          setCropQueue([]);
          setCurrentCropQueueIndex(0);
          setIsEditingCropIndex(null);
        }}
        onSave={handleCropSave}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </motion.div>
  );
}

// ==========================================
// ImageCropperModal Component (Canvas-based)
// ==========================================
interface ImageCropperModalProps {
  isOpen: boolean;
  imageSrc: string;
  isVideo: boolean;
  aspectRatio: string;
  onAspectRatioChange?: (ratio: string) => void;
  title: string;
  onCancel: () => void;
  onSave: (croppedSrc: string, cropParams?: { zoom: number; pctX: number; pctY: number }) => void;
}

export function ImageCropperModal({
  isOpen,
  imageSrc,
  isVideo,
  aspectRatio,
  onAspectRatioChange,
  title,
  onCancel,
  onSave,
}: ImageCropperModalProps) {
  const [localRatio, setLocalRatio] = useState(aspectRatio);
  useEffect(() => {
    setLocalRatio(aspectRatio);
  }, [aspectRatio]);
  const activeRatioStr = onAspectRatioChange ? aspectRatio : localRatio;
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [imageSize, setImageSize] = useState({ w: 0, h: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [dragStartOffset, setDragStartOffset] = useState({ x: 0, y: 0 });

  const imgRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Parse aspect ratio float
  const ratio = (() => {
    if (activeRatioStr === '1.91:1') return 1.91;
    const parts = activeRatioStr.split(':');
    if (parts.length === 2) {
      const num = parseFloat(parts[0]);
      const den = parseFloat(parts[1]);
      if (num && den) return num / den;
    }
    return 1;
  })();

  // Calculate mask dimensions to fit in 340x340 box
  const maxBoxSize = 340;
  const maskW = ratio > 1 ? maxBoxSize : maxBoxSize * ratio;
  const maskH = ratio > 1 ? maxBoxSize / ratio : maxBoxSize;

  // Cover scale calculations
  const R_img = imageSize.w / (imageSize.h || 1);
  const S_fit = imageSize.w > 0 
    ? (R_img > ratio ? maskH / imageSize.h : maskW / imageSize.w)
    : 1;

  const dispW = imageSize.w * S_fit * zoom;
  const dispH = imageSize.h * S_fit * zoom;

  const getConstrainedOffset = (x: number, y: number, currentZoom: number) => {
    const activeDispW = imageSize.w * S_fit * currentZoom;
    const activeDispH = imageSize.h * S_fit * currentZoom;
    const maxX = Math.max(0, (activeDispW - maskW) / 2);
    const maxY = Math.max(0, (activeDispH - maskH) / 2);
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y))
    };
  };

  // Adjust offsets when zoom or aspect ratio changes
  useEffect(() => {
    if (imageSize.w > 0) {
      setOffset(prev => getConstrainedOffset(prev.x, prev.y, zoom));
    }
  }, [zoom, imageSize, activeRatioStr]);

  // Reset states when image source changes
  useEffect(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setImageSize({ w: 0, h: 0 });
  }, [imageSrc]);

  // Load and cache handler for video/image metadata
  useEffect(() => {
    const img = imgRef.current;
    const vid = videoRef.current;

    const handleImgLoad = () => {
      if (img && img.naturalWidth > 0) {
        setImageSize({ w: img.naturalWidth, h: img.naturalHeight });
      }
    };

    const handleVidLoad = () => {
      if (vid && vid.videoWidth > 0) {
        setImageSize({ w: vid.videoWidth, h: vid.videoHeight });
      }
    };

    if (isVideo) {
      if (vid) {
        if (vid.readyState >= 1) {
          handleVidLoad();
        } else {
          vid.addEventListener('loadedmetadata', handleVidLoad);
        }
      }
    } else {
      if (img) {
        if (img.complete) {
          handleImgLoad();
        } else {
          img.addEventListener('load', handleImgLoad);
        }
      }
    }

    return () => {
      if (vid) vid.removeEventListener('loadedmetadata', handleVidLoad);
      if (img) img.removeEventListener('load', handleImgLoad);
    };
  }, [imageSrc, isOpen, isVideo]);

  // Pointer dragging handlers
  const handlePointerDown = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    setIsDragging(true);
    setDragStart({ x: clientX, y: clientY });
    setDragStartOffset({ x: offset.x, y: offset.y });
  };

  useEffect(() => {
    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const dx = clientX - dragStart.x;
      const dy = clientY - dragStart.y;
      const newOffset = getConstrainedOffset(dragStartOffset.x + dx, dragStartOffset.y + dy, zoom);
      setOffset(newOffset);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handlePointerMove);
      window.addEventListener('mouseup', handlePointerUp);
      window.addEventListener('touchmove', handlePointerMove);
      window.addEventListener('touchend', handlePointerUp);
    }

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseup', handlePointerUp);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerUp);
    };
  }, [isDragging, dragStart, dragStartOffset, zoom, imageSize]);

  const handleCropSave = () => {
    if (isVideo) {
      onSave(imageSrc, {
        zoom,
        pctX: offset.x / maskW,
        pctY: offset.y / maskH,
      });
    } else {
      const img = imgRef.current;
      if (!img || imageSize.w === 0) return;

      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = Math.round(1080 / ratio);

      const scale = imageSize.w / dispW;
      const srcX = ((dispW - maskW) / 2 - offset.x) * scale;
      const srcY = ((dispH - maskH) / 2 - offset.y) * scale;
      const srcW = maskW * scale;
      const srcH = maskH * scale;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, srcX, srcY, srcW, srcH, 0, 0, canvas.width, canvas.height);

        try {
          const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.92);
          onSave(croppedDataUrl);
        } catch {
          onSave(imageSrc);
        }
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
      <div className="bg-bg-surface rounded-xl border border-border-default shadow-2xl max-w-md w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex h-14 items-center justify-between px-6 border-b border-border-default">
          <span className="font-normal text-[14px] text-text-primary">{title}</span>
          <button 
            type="button"
            onClick={onCancel}
            className="p-1 rounded-full hover:bg-bg-surface-secondary transition-colors text-text-tertiary hover:text-text-primary cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 flex flex-col items-center gap-5 bg-bg-page">
          <div 
            className="bg-slate-900 rounded-xl flex items-center justify-center overflow-hidden relative select-none w-full shadow-inner border border-border-default"
            style={{ height: `${maxBoxSize + 40}px` }}
          >
            {imageSize.w === 0 && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60 z-10 backdrop-blur-xs">
                <div className="w-8 h-8 rounded-full border-4 border-white/20 border-t-white animate-spin"></div>
              </div>
            )}
            {/* Aspect ratio bounding box */}
            <div 
              onMouseDown={handlePointerDown}
              onTouchStart={handlePointerDown}
              className="relative overflow-hidden cursor-move shadow-lg border-2 border-white/95"
              style={{ width: `${maskW}px`, height: `${maskH}px` }}
            >
              {isVideo ? (
                /* Video element */
                <video 
                  ref={videoRef}
                  src={imageSrc} 
                  loop
                  muted
                  autoPlay
                  playsInline
                  onLoadedMetadata={(e) => {
                    const target = e.currentTarget;
                    setImageSize({ w: target.videoWidth, h: target.videoHeight });
                  }}
                  className="absolute origin-center pointer-events-none select-none"
                  style={{ 
                    width: `${dispW}px`, 
                    height: `${dispH}px`,
                    left: '50%',
                    top: '50%',
                    transform: `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px)`,
                    maxWidth: 'none',
                    maxHeight: 'none',
                  }}
                />
              ) : (
                /* Image element */
                <img 
                  ref={imgRef}
                  src={imageSrc} 
                  crossOrigin="anonymous"
                  alt="Image to crop" 
                  onLoad={(e) => {
                    const target = e.currentTarget;
                    setImageSize({ w: target.naturalWidth, h: target.naturalHeight });
                  }}
                  className="absolute origin-center pointer-events-none select-none"
                  style={{ 
                    width: `${dispW}px`, 
                    height: `${dispH}px`,
                    left: '50%',
                    top: '50%',
                    transform: `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px)`,
                    maxWidth: 'none',
                    maxHeight: 'none',
                  }}
                />
              )}
              {/* Crop Grid (Rule of Thirds) */}
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 border border-white/20 pointer-events-none">
                <div className="border-r border-b border-white/25"></div>
                <div className="border-r border-b border-white/25"></div>
                <div className="border-b border-white/25"></div>
                <div className="border-r border-b border-white/25"></div>
                <div className="border-r border-b border-white/25"></div>
                <div className="border-b border-white/25"></div>
                <div className="border-r border-white/25"></div>
                <div className="border-r border-white/25"></div>
                <div></div>
              </div>
            </div>
          </div>

          {/* Ratio Selector Bar */}
          <div className="w-full flex items-center justify-between gap-2 bg-bg-surface border border-border-default/90 rounded-xl px-3 py-2">
            <span className="text-[11px] font-normal text-text-tertiary uppercase tracking-wider shrink-0">
              Ratio
            </span>
            <div className="flex items-center gap-1.5">
              {[
                { value: '1:1', label: '1:1 Square', boxClass: 'w-3 h-3' },
                { value: '9:16', label: '9:16 Vertical', boxClass: 'w-2 h-3.5' }
              ].map(opt => {
                const isActive = activeRatioStr === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setLocalRatio(opt.value);
                      onAspectRatioChange?.(opt.value);
                      setOffset({ x: 0, y: 0 });
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[12px] font-normal border transition-all cursor-pointer ${
                      isActive
                        ? 'border-primary bg-primary/10 text-primary shadow-2xs'
                        : 'border-border-default bg-bg-page text-text-secondary hover:bg-bg-surface-secondary'
                    }`}
                  >
                    <span className={`${opt.boxClass} rounded-[2px] border-2 border-current inline-block shrink-0`} />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Zoom controls */}
          <div className="w-full flex items-center gap-3 px-1">
            <span className="text-[11px] font-normal text-text-tertiary uppercase tracking-wider shrink-0">Zoom</span>
            <input 
              type="range"
              min={1}
              max={3}
              step={0.01}
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              className="flex-1 h-1 bg-border-default rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <span className="text-xs font-normal text-text-secondary w-11 text-right shrink-0 whitespace-nowrap tabular-nums">{Math.round(zoom * 100)}%</span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex h-16 items-center justify-between px-6 border-t border-border-default bg-bg-surface">
          <button 
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-border-default rounded-xl hover:bg-bg-surface-secondary transition-colors text-text-secondary text-xs font-normal cursor-pointer"
          >
            Cancel
          </button>
          <button 
            type="button"
            onClick={handleCropSave}
            className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-normal hover:bg-primary-dark transition-colors shadow-sm cursor-pointer"
          >
            Crop &amp; Apply
          </button>
        </div>
      </div>
    </div>
  );
}
