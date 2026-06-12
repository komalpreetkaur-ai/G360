import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Search, 
  Download, 
  ChevronUp, 
  ChevronDown, 
  ChevronLeft,
  ChevronRight,
  Filter,
  Calendar,
  X,
  Check,
  Eye,
  FileCheck
} from 'lucide-react';
import { DayPicker, DateRange } from 'react-day-picker';
import 'react-day-picker/style.css';
import { format, isWithinInterval, parse } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';

interface ActivityLog {
  sNo: number;
  dateTime: string; // "DD/MM/YYYY, HH:mm:ss"
  platform: 'facebook' | 'instagram' | 'twitter' | 'linkedin';
  user: string;
  postPreview: string; // image url
  postCount: string; // e.g. "1/1"
  postType: 'Image' | 'Carousel' | 'Video';
  actionType: 'Approval Pending' | 'Rejected' | 'Approved' | 'Published';
  caption: string;
}

interface ActivityLogViewProps {
  setToast: (toast: { message: string; type: 'success' | 'info' | 'error' } | null) => void;
}

// Custom platform icons matching ApprovalsView/Sidebar
function PlatformIcon({ platform, size = 18 }: { platform: string; size?: number }) {
  switch (platform) {
    case 'instagram':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="shrink-0">
          <defs>
            <linearGradient id="ig-grad-log" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f09433" />
              <stop offset="25%" stopColor="#e6683c" />
              <stop offset="50%" stopColor="#dc2743" />
              <stop offset="75%" stopColor="#cc2366" />
              <stop offset="100%" stopColor="#bc1888" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" rx="6" fill="url(#ig-grad-log)" />
          <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="1.8" fill="none" />
          <circle cx="17.2" cy="6.8" r="1.1" fill="white" />
        </svg>
      );
    case 'facebook':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="shrink-0">
          <rect width="24" height="24" rx="6" fill="#1877F2" />
          <path d="M13.5 8.5H15V6h-1.5C12.1 6 11 7.1 11 8.5V10H9.5v2.5H11V18h2.5v-5.5H15l.5-2.5h-2V8.5z" fill="white" />
        </svg>
      );
    case 'twitter':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="shrink-0">
          <rect width="24" height="24" rx="6" fill="#000" />
          <path d="M17.5 6h-2.2l-3.3 4-3-4H6l4.5 6L6 18h2.2l3.6-4.3L15.2 18H18l-4.8-6.3L17.5 6z" fill="white" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="shrink-0">
          <rect width="24" height="24" rx="6" fill="#0A66C2" />
          <rect x="6" y="9.5" width="2.5" height="8.5" fill="white" />
          <circle cx="7.25" cy="7" r="1.5" fill="white" />
          <path d="M11 9.5h2.5v1.2c.5-.8 1.5-1.4 2.5-1.4 2 0 3 1.2 3 3.3V18H16.5v-4.8c0-1-.4-1.7-1.3-1.7-.9 0-1.7.7-1.7 1.8V18H11V9.5z" fill="white" />
        </svg>
      );
    default:
      return null;
  }
}

// Status Badges styled per design spec
function ActionTypeBadge({ status }: { status: ActivityLog['actionType'] }) {
  const config: Record<ActivityLog['actionType'], { bg: string; text: string; dot: string }> = {
    'Approval Pending': { bg: 'bg-warning-container/85 border-warning/15', text: 'text-on-warning-container', dot: 'bg-warning' },
    'Rejected': { bg: 'bg-bg-surface-secondary border-border-emphasis/25', text: 'text-text-secondary', dot: 'bg-text-tertiary' },
    'Approved': { bg: 'bg-success-container/80 border-success-dark/15', text: 'text-on-success-container', dot: 'bg-success' },
    'Published': { bg: 'bg-primary-container/80 border-primary-light/15', text: 'text-primary', dot: 'bg-primary-light' },
  };

  const c = config[status];

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${c.bg} ${c.text} leading-none whitespace-nowrap`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      <span>{status}</span>
    </span>
  );
}

// 30 high-fidelity activity logs based exactly on the user mockup and expanded realistically
const mockActivityLogs: ActivityLog[] = [
  {
    sNo: 1,
    dateTime: '11/06/2026, 12:19:34',
    platform: 'facebook',
    user: 'andrewcollins@gmail.com',
    postPreview: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Approval Pending',
    caption: 'Experience the ultimate thrill of the new KTM Adventure 390. Unleash the adventurer inside you! #KTM #ReadyToRace #AdventureBikes'
  },
  {
    sNo: 2,
    dateTime: '11/06/2026, 12:16:34',
    platform: 'facebook',
    user: 'binay.kumar@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Rejected',
    caption: 'Discover premium automotive craftsmanship with our latest vehicle lineup. Schedule a dealer test drive today. #PremiumCars'
  },
  {
    sNo: 3,
    dateTime: '11/06/2026, 12:15:21',
    platform: 'facebook',
    user: 'binay.kumar@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Approved',
    caption: 'Style meets performance. The stunning new Porsche 911 GT3 RS available for order at select outlets. #Porsche #GT3RS'
  },
  {
    sNo: 4,
    dateTime: '15/05/2026, 16:37:05',
    platform: 'instagram',
    user: 'superadmin@glocal360.ai',
    postPreview: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Carousel',
    actionType: 'Published',
    caption: 'Extreme Offroad Tour 2026. Join the pack as we scale the toughest terrains. #Offroad #Adventure #ExtremeSports'
  },
  {
    sNo: 5,
    dateTime: '15/05/2026, 16:32:15',
    platform: 'instagram',
    user: 'superadmin@glocal360.ai',
    postPreview: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Carousel',
    actionType: 'Approved',
    caption: 'Extreme Offroad Tour 2026. Draft review by admin team. #Offroad #Adventure #ExtremeSports'
  },
  {
    sNo: 6,
    dateTime: '14/05/2026, 15:52:41',
    platform: 'instagram',
    user: 'giriraj.vyas@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Carousel',
    actionType: 'Published',
    caption: 'Purity, Adventure, Extreme! KTM adventure sports line-up. Book yours today. #KTMAdventure #ReadyToRace'
  },
  {
    sNo: 7,
    dateTime: '14/05/2026, 15:48:18',
    platform: 'instagram',
    user: 'giriraj.vyas@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Carousel',
    actionType: 'Approved',
    caption: 'Purity, Adventure, Extreme! Draft review by giriraj.vyas. #KTMAdventure #ReadyToRace'
  },
  {
    sNo: 8,
    dateTime: '14/05/2026, 15:39:24',
    platform: 'instagram',
    user: 'giriraj.vyas@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Published',
    caption: 'Pushing the boundaries of design. Say hello to our new superbike class. #Superbike #Bikelife'
  },
  {
    sNo: 9,
    dateTime: '14/05/2026, 12:30:10',
    platform: 'twitter',
    user: 'andrewcollins@gmail.com',
    postPreview: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Published',
    caption: 'Cruising through the city in absolute comfort. Discover the new Chevy Camaro. #Chevy #Camaro #MuscleCar'
  },
  {
    sNo: 10,
    dateTime: '13/05/2026, 11:15:45',
    platform: 'linkedin',
    user: 'superadmin@glocal360.ai',
    postPreview: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Carousel',
    actionType: 'Published',
    caption: 'Glocal360 expands its dealer integration to 50 key metropolitan nodes. Read the corporate announcement here. #AdTech #Dealers'
  },
  {
    sNo: 11,
    dateTime: '12/05/2026, 18:22:11',
    platform: 'facebook',
    user: 'sarah.jones@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Rejected',
    caption: 'Track performance redefined. Speed, power, elegance. Test drive yours this weekend! #SportsCars'
  },
  {
    sNo: 12,
    dateTime: '12/05/2026, 14:05:30',
    platform: 'instagram',
    user: 'binay.kumar@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Published',
    caption: 'Breathtaking engineering. Unrivalled efficiency. #SportsCar #AutoInnovation'
  },
  {
    sNo: 13,
    dateTime: '11/05/2026, 09:44:12',
    platform: 'twitter',
    user: 'superadmin@glocal360.ai',
    postPreview: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Approved',
    caption: 'Ready for delivery. Pre-orders are officially open for our premium EV sedan range. #EV #GoGreen'
  },
  {
    sNo: 14,
    dateTime: '10/05/2026, 17:33:50',
    platform: 'linkedin',
    user: 'giriraj.vyas@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Carousel',
    actionType: 'Published',
    caption: 'Honored to receive the Automotive Innovation Award for 2026. A massive thank you to all our retail partners! #Automotive #Milestone'
  },
  {
    sNo: 15,
    dateTime: '09/05/2026, 15:20:10',
    platform: 'facebook',
    user: 'andrewcollins@gmail.com',
    postPreview: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Published',
    caption: 'Cruising through the sunset. Experience the pure joy of open-air driving. #MuscleCar #WeekendVibes'
  },
  {
    sNo: 16,
    dateTime: '08/05/2026, 16:15:00',
    platform: 'instagram',
    user: 'binay.kumar@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Carousel',
    actionType: 'Published',
    caption: 'The future is here. Smart digital cockpits, responsive controls. #AutomotiveLuxury #SmartCars'
  },
  {
    sNo: 17,
    dateTime: '07/05/2026, 13:10:45',
    platform: 'facebook',
    user: 'superadmin@glocal360.ai',
    postPreview: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Rejected',
    caption: 'Uncompromising performance. Reserve your exclusive track session today. #Hypercars'
  },
  {
    sNo: 18,
    dateTime: '06/05/2026, 10:25:30',
    platform: 'twitter',
    user: 'giriraj.vyas@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Published',
    caption: 'Built to dominate. Experience precision handling at every turn. #SupercarClass'
  },
  {
    sNo: 19,
    dateTime: '05/05/2026, 14:12:15',
    platform: 'linkedin',
    user: 'sarah.jones@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Carousel',
    actionType: 'Published',
    caption: 'Welcoming the new members to our advisory board. Excited to shape the next chapter of digital marketing. #Leadership #BoardMeeting'
  },
  {
    sNo: 20,
    dateTime: '04/05/2026, 11:05:40',
    platform: 'instagram',
    user: 'andrewcollins@gmail.com',
    postPreview: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Approved',
    caption: 'Electric utility, unmatched performance. Redefining your daily commute. #ElectricVehicles #SmartDrive'
  },
  {
    sNo: 21,
    dateTime: '03/05/2026, 16:50:22',
    platform: 'facebook',
    user: 'binay.kumar@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Published',
    caption: 'Timeless luxury. Drive your dream. Discover the heritage collection. #PorscheClassic'
  },
  {
    sNo: 22,
    dateTime: '02/05/2026, 15:35:10',
    platform: 'instagram',
    user: 'superadmin@glocal360.ai',
    postPreview: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Carousel',
    actionType: 'Published',
    caption: 'Step inside the cockpit of the new high-performance series. Craftsmanship in every detail. #Luxury #Cockpit'
  },
  {
    sNo: 23,
    dateTime: '01/05/2026, 12:20:05',
    platform: 'twitter',
    user: 'giriraj.vyas@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Rejected',
    caption: 'Speed, power, precision. What else do you need? Reserve yours today! #Sportscar'
  },
  {
    sNo: 24,
    dateTime: '30/04/2026, 10:15:30',
    platform: 'linkedin',
    user: 'andrewcollins@gmail.com',
    postPreview: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Carousel',
    actionType: 'Approved',
    caption: 'Highlighting our corporate sustainability commitments. Targeting 100% net zero operations by 2030. #Sustainability #NetZero'
  },
  {
    sNo: 25,
    dateTime: '29/04/2026, 14:45:12',
    platform: 'facebook',
    user: 'sarah.jones@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Published',
    caption: 'Elegance in motion. Master the elements with standard all-wheel drive. #LuxuryCar'
  },
  {
    sNo: 26,
    dateTime: '28/04/2026, 11:30:45',
    platform: 'instagram',
    user: 'binay.kumar@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Carousel',
    actionType: 'Published',
    caption: 'Take the scenic route. Adventure is waiting. #OffroadTour #DirtRider'
  },
  {
    sNo: 27,
    dateTime: '27/04/2026, 09:22:15',
    platform: 'twitter',
    user: 'superadmin@glocal360.ai',
    postPreview: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Published',
    caption: 'A fresh aesthetic. Reimagined from the ground up for maximum safety and style. #NextGenEV'
  },
  {
    sNo: 28,
    dateTime: '26/04/2026, 16:10:50',
    platform: 'linkedin',
    user: 'giriraj.vyas@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Published',
    caption: 'A proud milestone. 10,000 active EV deliveries completed this quarter. Thank you to our customers! #EVCommute #Milestone'
  },
  {
    sNo: 29,
    dateTime: '25/04/2026, 13:05:22',
    platform: 'facebook',
    user: 'andrewcollins@gmail.com',
    postPreview: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Carousel',
    actionType: 'Published',
    caption: 'Ultimate performance in any weather condition. Take it out for a spin. #Chevrolet #Camaro'
  },
  {
    sNo: 30,
    dateTime: '24/04/2026, 10:02:11',
    platform: 'instagram',
    user: 'sarah.jones@adglobal360.com',
    postPreview: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=200',
    postCount: '1/1',
    postType: 'Image',
    actionType: 'Approved',
    caption: 'Pure racing DNA. Engineered for the ultimate track experience. #RacingBMW #Performance'
  }
];

export function ActivityLogView({ setToast }: ActivityLogViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Date filter state
  // By default, the mockup shows "Date Range : 12 May - 11 Jun"
  // Let's model a date range state:
  const defaultFrom = new Date(2026, 4, 12); // May 12, 2026
  const defaultTo = new Date(2026, 5, 11); // Jun 11, 2026
  const [range, setRange] = useState<DateRange | undefined>({ from: defaultFrom, to: defaultTo });
  const [dateFilterLabel, setDateFilterLabel] = useState<string>('12 May - 11 Jun');
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const datePickerRef = useRef<HTMLDivElement>(null);

  // Column header filter popover state ( funnel filter icon)
  const [isFilterPopoverOpen, setIsFilterPopoverOpen] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedPostTypes, setSelectedPostTypes] = useState<string[]>([]);
  const [selectedActionTypes, setSelectedActionTypes] = useState<string[]>([]);
  const filterRef = useRef<HTMLDivElement>(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [isPageDropdownOpen, setIsPageDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sorting states
  const [sortKey, setSortKey] = useState<keyof ActivityLog>('sNo');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Preview Post Modal State
  const [previewLog, setPreviewLog] = useState<ActivityLog | null>(null);

  // Close drop-downs on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsPageDropdownOpen(false);
      }
      if (datePickerRef.current && !datePickerRef.current.contains(event.target as Node)) {
        setIsDatePickerOpen(false);
      }
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsFilterPopoverOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reset page when queries / filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, range, selectedPlatforms, selectedPostTypes, selectedActionTypes, sortKey, sortDirection]);

  // Parse logs date string for date filtering
  const parseLogDate = (dateTimeStr: string): Date => {
    // Format is "DD/MM/YYYY, HH:mm:ss"
    const [datePart] = dateTimeStr.split(', ');
    const [day, month, year] = datePart.split('/').map(Number);
    return new Date(year, month - 1, day);
  };

  // Predefined date periods selection
  const handleSelectPreset = (preset: string) => {
    const today = new Date(2026, 5, 11); // Treating June 11, 2026 as current system date
    let from: Date | undefined;
    let to: Date | undefined = today;

    if (preset === 'Today') {
      from = today;
    } else if (preset === 'Last 7 Days') {
      from = new Date(today);
      from.setDate(today.getDate() - 7);
    } else if (preset === 'Last 30 Days') {
      from = new Date(today);
      from.setDate(today.getDate() - 30);
    } else if (preset === 'Last 90 Days') {
      from = new Date(today);
      from.setDate(today.getDate() - 90);
    } else if (preset === 'All Time') {
      from = undefined;
      to = undefined;
    }

    setRange({ from, to });
    if (from && to) {
      setDateFilterLabel(`${format(from, 'dd MMM')} - ${format(to, 'dd MMM')}`);
    } else {
      setDateFilterLabel('All Time');
    }
    setIsDatePickerOpen(false);
  };

  const handleApplyCustomRange = () => {
    if (range?.from && range?.to) {
      setDateFilterLabel(`${format(range.from, 'dd MMM')} - ${format(range.to, 'dd MMM')}`);
    } else if (range?.from) {
      setDateFilterLabel(`${format(range.from, 'dd MMM')} - ...`);
    } else {
      setDateFilterLabel('All Time');
    }
    setIsDatePickerOpen(false);
  };

  // Sort handler
  const handleSort = (key: keyof ActivityLog) => {
    if (sortKey === key) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  // Export CSV handler
  const handleDownloadCSV = () => {
    try {
      const headers = ['S.No', 'Date & Time', 'Platform', 'User', 'Post Count', 'Post Type', 'Action Type', 'Caption'];
      const rows = processedLogs.map(log => [
        log.sNo,
        `"${log.dateTime}"`,
        `"${log.platform.toUpperCase()}"`,
        `"${log.user}"`,
        `"${log.postCount}"`,
        `"${log.postType}"`,
        `"${log.actionType}"`,
        `"${log.caption.replace(/"/g, '""')}"`
      ]);

      const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `SOCIONIX_Activity_Log_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setToast({ message: `Activity log CSV (${processedLogs.length} rows) downloaded successfully`, type: 'success' });
    } catch (e) {
      setToast({ message: 'Failed to generate activity log CSV export', type: 'error' });
    }
  };

  // Main processing pipeline: Search + Date Range + Category Filters + Sorting
  const processedLogs = useMemo(() => {
    let result = [...mockActivityLogs];

    // 1. Text Search query filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(log => 
        log.user.toLowerCase().includes(query) ||
        log.platform.toLowerCase().includes(query) ||
        log.postType.toLowerCase().includes(query) ||
        log.actionType.toLowerCase().includes(query) ||
        log.caption.toLowerCase().includes(query)
      );
    }

    // 2. Date Range filter
    if (range?.from) {
      const start = range.from;
      const end = range.to || todayPlaceholder();
      result = result.filter(log => {
        const logDate = parseLogDate(log.dateTime);
        return logDate >= start && logDate <= end;
      });
    }

    // 3. Multi-Select filters ( funnel icon filter popover)
    if (selectedPlatforms.length > 0) {
      result = result.filter(log => selectedPlatforms.includes(log.platform));
    }
    if (selectedPostTypes.length > 0) {
      result = result.filter(log => selectedPostTypes.includes(log.postType));
    }
    if (selectedActionTypes.length > 0) {
      result = result.filter(log => selectedActionTypes.includes(log.actionType));
    }

    // 4. Sort logic
    result.sort((a, b) => {
      let valA = a[sortKey];
      let valB = b[sortKey];

      if (sortKey === 'dateTime') {
        const dateA = parseLogDate(a.dateTime).getTime();
        const dateB = parseLogDate(b.dateTime).getTime();
        return sortDirection === 'asc' ? dateA - dateB : dateB - dateA;
      }

      if (typeof valA === 'string' && typeof valB === 'string') {
        return sortDirection === 'asc' 
          ? valA.localeCompare(valB) 
          : valB.localeCompare(valA);
      }

      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortDirection === 'asc' ? valA - valB : valB - valA;
      }

      return 0;
    });

    return result;
  }, [searchQuery, range, selectedPlatforms, selectedPostTypes, selectedActionTypes, sortKey, sortDirection]);

  // Page index slicing
  const visibleLogs = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return processedLogs.slice(start, start + pageSize);
  }, [processedLogs, currentPage, pageSize]);

  // Total page calculation
  const totalPages = useMemo(() => {
    return Math.ceil(processedLogs.length / pageSize);
  }, [processedLogs, pageSize]);

  // Helper date placeholder for EV mockup date boundary
  function todayPlaceholder() {
    const d = new Date(2026, 5, 11);
    d.setHours(23, 59, 59, 999);
    return d;
  }

  const renderSortIcon = (key: keyof ActivityLog) => {
    if (sortKey !== key) return null;
    return sortDirection === 'asc'
      ? <ChevronUp className="w-3.5 h-3.5 text-primary ml-1" />
      : <ChevronDown className="w-3.5 h-3.5 text-primary ml-1" />;
  };

  const handleTogglePlatformFilter = (platform: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(platform) ? prev.filter(p => p !== platform) : [...prev, platform]
    );
  };

  const handleTogglePostTypeFilter = (type: string) => {
    setSelectedPostTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const handleToggleActionTypeFilter = (action: string) => {
    setSelectedActionTypes(prev => 
      prev.includes(action) ? prev.filter(a => a !== action) : [...prev, action]
    );
  };

  const clearAllFilters = () => {
    setSelectedPlatforms([]);
    setSelectedPostTypes([]);
    setSelectedActionTypes([]);
    setRange({ from: defaultFrom, to: defaultTo });
    setDateFilterLabel('12 May - 11 Jun');
    setSearchQuery('');
  };

  const hasAnyFilters = selectedPlatforms.length > 0 || selectedPostTypes.length > 0 || selectedActionTypes.length > 0 || searchQuery !== '' || range?.from !== defaultFrom;

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-bg-page overflow-hidden font-sans">
      
      {/* ─── Header ───────────────────────────────────────────────────────────── */}
      <header className="h-[72px] px-8 flex items-center justify-between bg-white shrink-0 border-b border-border-default z-20 relative select-none">
        <h1 className="text-[20px] font-medium tracking-tight text-text-primary">Activity log</h1>
        
        {/* Right side controls: Date Picker + Filter Funnel + Download CSV */}
        <div className="flex items-center gap-3">
          
          {/* 1. Date Range Picker Dropdown Button */}
          <div className="relative" ref={datePickerRef}>
            <button
              onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
              className={`flex h-10 items-center gap-2 border px-4 rounded-xl text-[12.5px] font-semibold transition-all cursor-pointer shadow-sm ${
                isDatePickerOpen 
                  ? 'border-primary bg-primary-container/10 text-primary' 
                  : 'border-border-default bg-white text-text-secondary hover:bg-bg-surface-secondary'
              }`}
            >
              <Calendar size={14} className="text-text-tertiary" />
              <span>Date Range : {dateFilterLabel}</span>
              <ChevronDown size={14} className="text-text-tertiary transition-transform duration-200" style={{ transform: isDatePickerOpen ? 'rotate(180deg)' : '' }} />
            </button>

            <AnimatePresence>
              {isDatePickerOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute top-full right-0 mt-2 bg-white border border-border-default shadow-2xl rounded-[18px] z-50 overflow-hidden flex flex-col md:flex-row w-[560px]"
                >
                  {/* Presets List */}
                  <div className="w-[180px] bg-bg-surface-secondary/70 py-4 flex flex-col shrink-0 border-r border-border-default">
                    <div className="px-4 pb-2 text-[9px] font-extrabold text-text-tertiary uppercase tracking-widest">
                      Presets
                    </div>
                    {['Today', 'Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'All Time'].map(preset => (
                      <button
                        key={preset}
                        onClick={() => handleSelectPreset(preset)}
                        className="px-4 py-2.5 text-left text-[12.5px] font-medium text-text-secondary hover:bg-bg-surface-secondary hover:text-text-primary transition-colors cursor-pointer"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>

                  {/* Calendar Widget */}
                  <div className="p-4 flex flex-col bg-white flex-1" onClick={(e) => e.stopPropagation()}>
                    <h4 className="text-[13.5px] font-bold text-text-primary mb-1">Custom range</h4>
                    <p className="text-[11px] text-text-tertiary mb-3">Select start and end dates</p>
                    
                    <div className="flex justify-center border border-border-default/50 rounded-xl p-2 bg-bg-surface-secondary/30">
                      <DayPicker
                        mode="range"
                        selected={range}
                        onSelect={setRange}
                        className="text-[12px]"
                      />
                    </div>

                    <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-border-default shrink-0">
                      <button
                        type="button"
                        onClick={() => { setRange(undefined); setDateFilterLabel('All Time'); setIsDatePickerOpen(false); }}
                        className="px-3 py-1.5 rounded-lg text-[12px] font-semibold text-text-secondary hover:bg-bg-surface-secondary cursor-pointer"
                      >
                        Clear
                      </button>
                      <button
                        type="button"
                        onClick={handleApplyCustomRange}
                        disabled={!range?.from}
                        className="bg-primary hover:bg-primary-dark disabled:bg-slate-200 disabled:text-text-tertiary disabled:cursor-not-allowed text-white px-4 py-1.5 rounded-lg text-[12px] font-bold transition-all shadow-sm cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 2. Filter Funnel Popover Button */}
          <div className="relative" ref={filterRef}>
            <button
              onClick={() => setIsFilterPopoverOpen(!isFilterPopoverOpen)}
              className={`flex h-10 w-10 items-center justify-center border rounded-xl transition-all cursor-pointer shadow-sm ${
                isFilterPopoverOpen || selectedPlatforms.length > 0 || selectedPostTypes.length > 0 || selectedActionTypes.length > 0
                  ? 'border-primary bg-primary-container/15 text-primary' 
                  : 'border-border-default bg-white text-text-secondary hover:bg-bg-surface-secondary'
              }`}
              title="Filter logs"
            >
              <Filter size={15} />
            </button>

            <AnimatePresence>
              {isFilterPopoverOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute top-full right-0 mt-2 bg-white border border-border-default shadow-2xl rounded-[18px] z-50 p-5 w-80 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between border-b border-border-default pb-2.5">
                    <span className="text-[13.5px] font-bold text-text-primary">Filters</span>
                    <button 
                      onClick={clearAllFilters}
                      className="text-[11px] font-bold text-primary hover:underline cursor-pointer"
                    >
                      Reset All
                    </button>
                  </div>

                  {/* Filter Groups */}
                  <div className="flex flex-col gap-4 overflow-y-auto max-h-[300px] pr-1">
                    {/* Platforms group */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-wider">Platform</span>
                      <div className="flex flex-wrap gap-1.5">
                        {['facebook', 'instagram', 'twitter', 'linkedin'].map(p => {
                          const active = selectedPlatforms.includes(p);
                          return (
                            <button
                              key={p}
                              onClick={() => handleTogglePlatformFilter(p)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer capitalize ${
                                active 
                                  ? 'bg-primary-container text-primary border-primary/25' 
                                  : 'bg-white text-text-secondary border-border-default hover:bg-bg-surface-secondary'
                              }`}
                            >
                              {p}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Post Types group */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-wider">Post Type</span>
                      <div className="flex flex-wrap gap-1.5">
                        {['Image', 'Carousel', 'Video'].map(t => {
                          const active = selectedPostTypes.includes(t);
                          return (
                            <button
                              key={t}
                              onClick={() => handleTogglePostTypeFilter(t)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                                active 
                                  ? 'bg-primary-container text-primary border-primary/25' 
                                  : 'bg-white text-text-secondary border-border-default hover:bg-bg-surface-secondary'
                              }`}
                            >
                              {t}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Action Types group */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-wider">Action Type</span>
                      <div className="flex flex-col gap-1">
                        {['Approval Pending', 'Rejected', 'Approved', 'Published'].map(a => {
                          const active = selectedActionTypes.includes(a);
                          return (
                            <button
                              key={a}
                              onClick={() => handleToggleActionTypeFilter(a)}
                              className={`flex items-center justify-between px-3 py-1.5 w-full rounded-lg text-[11.5px] font-semibold border transition-all text-left cursor-pointer ${
                                active 
                                  ? 'bg-primary-container/60 text-primary border-primary/20' 
                                  : 'bg-white text-text-secondary border-border-default hover:bg-bg-surface-secondary/50'
                              }`}
                            >
                              <span>{a}</span>
                              {active && <Check size={12} className="text-primary" strokeWidth={2.5} />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex border-t border-border-default pt-3 mt-1.5 justify-end">
                    <button
                      onClick={() => setIsFilterPopoverOpen(false)}
                      className="bg-primary hover:bg-primary-dark text-white text-[12px] font-bold px-4 py-1.5 rounded-xl transition-all shadow-sm cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 3. Export CSV Button */}
          <button
            type="button"
            onClick={handleDownloadCSV}
            className="flex h-10 items-center gap-2 border border-border-default bg-white px-4 rounded-xl text-[12.5px] font-semibold text-text-secondary hover:bg-bg-surface-secondary shadow-sm cursor-pointer transition-all active:scale-[0.98]"
            title="Download CSV log report"
          >
            <Download size={14} className="text-text-tertiary" />
            <span>Download</span>
          </button>
        </div>
      </header>

      {/* ─── Main Content Workspace ───────────────────────────────────────────── */}
      <div className="flex-1 overflow-hidden p-8 flex flex-col gap-6 min-h-0 select-none">
        
        {/* Search Bar Row */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search logs by User, Platform, Post Type or action words..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-11 pr-4 bg-white border border-border-default rounded-xl text-[13px] font-medium placeholder-text-tertiary focus:border-primary focus:outline-none transition-all shadow-sm"
            />
            <Search className="w-4 h-4 text-text-tertiary absolute left-4 top-1/2 -translate-y-1/2" />
          </div>

          {/* Reset Filters Quick Button */}
          {hasAnyFilters && (
            <button
              onClick={clearAllFilters}
              className="h-11 px-4 text-[12.5px] font-semibold text-primary bg-primary-container/40 hover:bg-primary-container/70 rounded-xl transition-colors cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Activity Log Table Container */}
        <div className="flex-1 min-h-[350px] bg-white border border-border-default rounded-[20px] shadow-sm overflow-hidden flex flex-col">
          
          {/* Scroll container */}
          <div className="flex-1 overflow-auto">
            <table className="w-full border-collapse text-left min-w-[1000px]">
              
              {/* Table Header */}
              <thead className="sticky top-0 z-10 border-b border-border-default select-none">
                <tr className="bg-bg-surface-secondary border-b border-border-default text-[10.5px] font-bold text-text-tertiary uppercase tracking-widest">
                  {[
                    { key: 'sNo', label: 'S.No', width: 'w-16 text-center' },
                    { key: 'dateTime', label: 'Date & Time', width: 'w-44' },
                    { key: 'platform', label: 'Platform', width: 'w-32' },
                    { key: 'user', label: 'User', width: 'w-64' },
                    { key: 'postPreview', label: 'Post Preview', width: 'w-36 text-center', sortable: false },
                    { key: 'postCount', label: 'Post Count', width: 'w-28 text-center' },
                    { key: 'postType', label: 'Post Type', width: 'w-32' },
                    { key: 'actionType', label: 'Action Type', width: 'w-40' }
                  ].map(col => {
                    const isSortable = col.sortable !== false;
                    return (
                      <th
                        key={col.key}
                        onClick={() => isSortable && handleSort(col.key as keyof ActivityLog)}
                        className={`${col.width} px-4 py-3 bg-bg-surface-secondary align-middle ${
                          isSortable ? 'cursor-pointer hover:bg-border-default/50 transition-colors' : ''
                        }`}
                      >
                        <div className={`flex items-center ${
                          col.key === 'sNo' || col.key === 'postPreview' || col.key === 'postCount' ? 'justify-center' : ''
                        }`}>
                          <span>{col.label}</span>
                          {isSortable && renderSortIcon(col.key as keyof ActivityLog)}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              {/* Table Body */}
              <tbody>
                {visibleLogs.length > 0 ? (
                  visibleLogs.map(log => (
                    <tr
                      key={log.sNo}
                      className="group border-b border-border-default bg-white transition-colors hover:bg-bg-surface-secondary"
                    >
                      {/* S.No */}
                      <td className="px-4 py-3 text-center font-medium text-text-tertiary text-[12.5px] align-middle select-none">
                        {log.sNo}
                      </td>

                      {/* Date & Time */}
                      <td className="px-4 py-3 text-[12.5px] font-medium text-text-secondary align-middle whitespace-nowrap">
                        {log.dateTime}
                      </td>

                      {/* Platform */}
                      <td className="px-4 py-3 text-[12.5px] font-medium text-text-secondary align-middle">
                        <div className="flex items-center gap-2">
                          <PlatformIcon platform={log.platform} />
                          <span className="capitalize">{log.platform}</span>
                        </div>
                      </td>

                      {/* User */}
                      <td className="px-4 py-3 text-[12.5px] font-medium text-text-secondary align-middle truncate max-w-[200px]">
                        {log.user}
                      </td>

                      {/* Post Preview Image Thumbnail */}
                      <td className="px-4 py-3 text-center align-middle">
                        <div className="flex justify-center select-none">
                          <button
                            onClick={() => setPreviewLog(log)}
                            className="relative w-[54px] h-[34px] rounded-md overflow-hidden border border-border-default/80 group/thumb shadow-sm hover:border-primary cursor-pointer active:scale-95 transition-all"
                          >
                            <img
                              src={log.postPreview}
                              alt="Thumbnail"
                              className="w-full h-full object-cover group-hover/thumb:scale-110 transition-transform duration-200"
                            />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/thumb:opacity-100 flex items-center justify-center transition-opacity duration-150">
                              <Eye size={11} className="text-white" />
                            </div>
                          </button>
                        </div>
                      </td>

                      {/* Post Count */}
                      <td className="px-4 py-3 text-center font-medium text-text-secondary text-[12.5px] align-middle select-none">
                        {log.postCount}
                      </td>

                      {/* Post Type */}
                      <td className="px-4 py-3 text-[12.5px] font-medium text-text-secondary align-middle select-none">
                        {log.postType}
                      </td>

                      {/* Action Type Badge */}
                      <td className="px-4 py-3 align-middle select-none">
                        <ActionTypeBadge status={log.actionType} />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="py-24 text-center">
                      <div className="flex flex-col items-center justify-center text-text-tertiary select-none">
                        <div className="w-16 h-16 rounded-2xl bg-bg-surface-secondary flex items-center justify-center mb-4">
                          <FileCheck className="w-7 h-7 text-text-tertiary" />
                        </div>
                        <h3 className="text-[14.5px] font-bold text-text-primary">No activity logs found</h3>
                        <p className="text-[12px] text-text-tertiary mt-1">Try resetting the date range or checking your search query.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

          {/* Interactive Pagination Footer */}
          <div className="h-16 px-6 border-t border-border-default flex items-center justify-between select-none shrink-0 bg-white text-[13px] font-medium text-text-secondary">
            
            {/* Counter */}
            <span className="text-[11px] font-bold text-text-tertiary uppercase tracking-wider">
              Showing {processedLogs.length > 0 ? (currentPage - 1) * pageSize + 1 : 0} – {Math.min(currentPage * pageSize, processedLogs.length)} of {processedLogs.length} logs
            </span>

            {/* Pagination Button Layout */}
            <div className="flex items-center gap-4 relative" ref={dropdownRef}>
              
              {/* Previous page chevron */}
              <button 
                type="button" 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="w-8 h-8 flex items-center justify-center border border-border-default rounded-lg text-text-tertiary hover:bg-bg-surface-secondary disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors bg-white shadow-sm"
                title="Previous Page"
              >
                <ChevronLeft size={16} />
              </button>

              {/* Active page index */}
              <span className="w-8 h-8 flex items-center justify-center border border-primary rounded-lg text-primary text-[12.5px] font-semibold bg-primary/5 shadow-sm">
                {currentPage}
              </span>

              {/* Next page chevron */}
              <button 
                type="button" 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages || totalPages === 0}
                className="w-8 h-8 flex items-center justify-center border border-border-default rounded-lg text-text-tertiary hover:bg-bg-surface-secondary disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors bg-white shadow-sm"
                title="Next Page"
              >
                <ChevronRight size={16} />
              </button>

              {/* Items per page selector dropdown */}
              <div className="relative">
                <button 
                  type="button"
                  onClick={() => setIsPageDropdownOpen(!isPageDropdownOpen)}
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-border-default rounded-lg text-[12px] font-medium text-text-secondary bg-white hover:bg-bg-surface-secondary cursor-pointer transition-colors shadow-sm"
                >
                  <span>{pageSize} / page</span>
                  <ChevronDown size={14} className="text-text-tertiary" />
                </button>

                {/* Dropdown Options List */}
                {isPageDropdownOpen && (
                  <div className="absolute bottom-full right-0 mb-1 w-28 bg-white border border-border-default shadow-lg rounded-xl py-1 z-30 flex flex-col">
                    {[10, 25, 50].map(size => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => {
                          setPageSize(size);
                          setCurrentPage(1);
                          setIsPageDropdownOpen(false);
                        }}
                        className={`px-3 py-1.5 text-left text-[12px] font-medium hover:bg-bg-surface-secondary transition-colors cursor-pointer ${pageSize === size ? 'text-primary bg-primary-container/20 font-semibold' : 'text-text-secondary'}`}
                      >
                        {size} / page
                      </button>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ─── Detail Slide-over / Modal for Post Preview ────────────────────── */}
      <AnimatePresence>
        {previewLog && (
          <>
            {/* Backdrop */}
            <motion.div
              key="log-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewLog(null)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[3px]"
            />
            {/* Panel */}
            <motion.div
              key="log-modal-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 240 }}
              className="fixed top-0 right-0 h-full w-full max-w-[500px] bg-white shadow-2xl z-50 flex flex-col border-l border-border-default font-sans"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-border-default shrink-0">
                <h2 className="text-[16px] font-bold text-text-primary">Post Activity Audit</h2>
                <button
                  onClick={() => setPreviewLog(null)}
                  className="w-8 h-8 flex items-center justify-center rounded-full text-text-tertiary hover:bg-bg-surface-secondary hover:text-text-primary transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scroll Content */}
              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                
                {/* Image Preview */}
                <div className="relative aspect-video rounded-xl overflow-hidden border border-border-default bg-slate-50 flex items-center justify-center shadow-inner">
                  <img
                    src={previewLog.postPreview}
                    alt="Audit Preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <PlatformIcon platform={previewLog.platform} size={24} />
                  </div>
                </div>

                {/* Audit Meta Grid */}
                <div className="grid grid-cols-2 gap-4 border-b border-border-default/50 pb-5">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-wider">Log S.No</span>
                    <span className="text-[14px] font-bold text-text-primary mt-1">#{previewLog.sNo}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-wider">Status</span>
                    <div className="mt-1">
                      <ActionTypeBadge status={previewLog.actionType} />
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-wider">User Account</span>
                    <span className="text-[13px] font-semibold text-text-secondary mt-1 truncate">{previewLog.user}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-wider">Timestamp</span>
                    <span className="text-[13px] font-semibold text-text-secondary mt-1">{previewLog.dateTime}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-wider">Post Type</span>
                    <span className="text-[13px] font-semibold text-text-secondary mt-1">{previewLog.postType}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-wider">Post Count</span>
                    <span className="text-[13px] font-semibold text-text-secondary mt-1">{previewLog.postCount}</span>
                  </div>
                </div>

                {/* Caption Details */}
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-wider">Caption Text</span>
                  <div className="bg-bg-surface-secondary/70 p-4 rounded-xl border border-border-default/80 text-[12.5px] text-text-secondary font-medium leading-relaxed italic">
                    "{previewLog.caption}"
                  </div>
                </div>

              </div>

              {/* Footer */}
              <div className="p-4 border-t border-border-default shrink-0 flex justify-end">
                <button
                  onClick={() => setPreviewLog(null)}
                  className="bg-primary hover:bg-primary-dark text-white font-bold text-[13px] px-6 py-2 rounded-xl transition-all shadow-md active:scale-98 cursor-pointer"
                >
                  Close Audit Panel
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
