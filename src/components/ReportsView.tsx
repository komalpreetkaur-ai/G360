import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Search, 
  ChevronDown, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight,
  FileSpreadsheet,
  Calendar,
  BarChart3,
  Activity,
  Heart,
  MessageCircle,
  Share2,
  Eye,
  Users,
  Building2,
  MapPin,
  Globe,
  RotateCcw,
  SlidersHorizontal,
  X,
  TrendingUp,
  TrendingDown,
  Check,
  Layers,
  Sparkles,
  ArrowUpDown,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { DayPicker, DateRange } from 'react-day-picker';
import 'react-day-picker/style.css';
import { format } from 'date-fns';
import { SocionixSingleFilter } from './SocionixFilterDropdown';

export interface ReportRow {
  sNo: number;
  dealerOutlet: string;
  dealerName: string;
  dealerCode: string;
  vertical?: string;
  dealerGroup?: string;
  zone: 'North' | 'South' | 'East' | 'West';
  region: string;
  state: string;
  platform: 'Facebook' | 'Instagram';
  pageId: string;
  status: 'Active' | 'Inactive';
  period: string;
  publishedPost: number;
  publishedStaticPost: number;
  publishedVideoPost: number;
  publishedStoryPost: number;
  dealerPublishedPosts: number;
  adminPublishedPosts: number;
  sentForApproval: number;
  rejectedPost: number;
  approvedPost: number;
  awaitingApproval: number;
  totalPagePost: number;
  totalFailedPost: number;
  totalFollowers: number;
  netFollowers: number;
  reach: number;
  engagements: number;
  likes: number;
  comments: number;
  shares: number;
  prevMonthPosts: number;
  prevMonthEngagements: number;
  prevMonthLikes: number;
  prevMonthComments: number;
  prevMonthShares: number;
  prevMonthReach: number;
  prevMonthFollowers: number;
  newFollowersPaid: string | number;
  newFollowersOrganic: string | number;
  reachPaid: number;
  reachOrganic: number;
}

const mockReportData: ReportRow[] = [
  {
    sNo: 1,
    dealerOutlet: 'RDB Suzuki - Naraina',
    dealerName: 'RDB Suzuki',
    dealerCode: '97109',
    vertical: 'Two Wheelers',
    dealerGroup: 'RDB Suzuki',
    zone: 'North',
    region: 'Delhi',
    state: 'Delhi NCR',
    platform: 'Facebook',
    pageId: '113225871604210',
    status: 'Active',
    period: "Jun' 2026",
    publishedPost: 26,
    publishedStaticPost: 4,
    publishedVideoPost: 22,
    publishedStoryPost: 0,
    dealerPublishedPosts: 0,
    adminPublishedPosts: 26,
    sentForApproval: 0,
    rejectedPost: 0,
    approvedPost: 0,
    awaitingApproval: 0,
    totalPagePost: 26,
    totalFailedPost: 0,
    totalFollowers: 4519,
    netFollowers: 48,
    reach: 18450,
    engagements: 2184,
    likes: 1352,
    comments: 468,
    shares: 364,
    prevMonthPosts: 22,
    prevMonthEngagements: 1840,
    prevMonthLikes: 1140,
    prevMonthComments: 390,
    prevMonthShares: 310,
    prevMonthReach: 15800,
    prevMonthFollowers: 4120,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 4200,
    reachOrganic: 14250
  },
  {
    sNo: 2,
    dealerOutlet: 'Rohan Suzuki - Connaught Place',
    dealerName: 'Rohan Suzuki',
    dealerCode: '97129',
    vertical: 'Two Wheelers',
    dealerGroup: 'Rohan Suzuki',
    zone: 'North',
    region: 'Delhi',
    state: 'Delhi NCR',
    platform: 'Instagram',
    pageId: '101915096086305',
    status: 'Active',
    period: "Jun' 2026",
    publishedPost: 26,
    publishedStaticPost: 4,
    publishedVideoPost: 22,
    publishedStoryPost: 0,
    dealerPublishedPosts: 0,
    adminPublishedPosts: 26,
    sentForApproval: 0,
    rejectedPost: 0,
    approvedPost: 0,
    awaitingApproval: 0,
    totalPagePost: 26,
    totalFailedPost: 0,
    totalFollowers: 5394,
    netFollowers: 62,
    reach: 19800,
    engagements: 2310,
    likes: 1420,
    comments: 490,
    shares: 400,
    prevMonthPosts: 24,
    prevMonthEngagements: 1950,
    prevMonthLikes: 1220,
    prevMonthComments: 410,
    prevMonthShares: 320,
    prevMonthReach: 16900,
    prevMonthFollowers: 4980,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 5100,
    reachOrganic: 14700
  },
  {
    sNo: 3,
    dealerOutlet: 'Sagar Suzuki - Okhla',
    dealerName: 'Sagar Suzuki',
    dealerCode: '97130',
    vertical: 'Four Wheelers',
    dealerGroup: 'Sagar Suzuki',
    zone: 'North',
    region: 'Delhi',
    state: 'Delhi NCR',
    platform: 'Facebook',
    pageId: '108626515403459',
    status: 'Active',
    period: "Jun' 2026",
    publishedPost: 36,
    publishedStaticPost: 9,
    publishedVideoPost: 27,
    publishedStoryPost: 0,
    dealerPublishedPosts: 10,
    adminPublishedPosts: 26,
    sentForApproval: 13,
    rejectedPost: 0,
    approvedPost: 10,
    awaitingApproval: 3,
    totalPagePost: 39,
    totalFailedPost: 0,
    totalFollowers: 3881,
    netFollowers: 54,
    reach: 26400,
    engagements: 3150,
    likes: 1980,
    comments: 680,
    shares: 490,
    prevMonthPosts: 30,
    prevMonthEngagements: 2600,
    prevMonthLikes: 1640,
    prevMonthComments: 550,
    prevMonthShares: 410,
    prevMonthReach: 22100,
    prevMonthFollowers: 3520,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 6800,
    reachOrganic: 19600
  },
  {
    sNo: 4,
    dealerOutlet: 'GI Suzuki - Lajpat Nagar',
    dealerName: 'GI Suzuki',
    dealerCode: '97701',
    vertical: 'Four Wheelers',
    dealerGroup: 'GI Suzuki',
    zone: 'North',
    region: 'Delhi',
    state: 'Delhi NCR',
    platform: 'Instagram',
    pageId: '918762091309203',
    status: 'Active',
    period: "Jun' 2026",
    publishedPost: 26,
    publishedStaticPost: 4,
    publishedVideoPost: 22,
    publishedStoryPost: 0,
    dealerPublishedPosts: 0,
    adminPublishedPosts: 26,
    sentForApproval: 0,
    rejectedPost: 0,
    approvedPost: 0,
    awaitingApproval: 0,
    totalPagePost: 26,
    totalFailedPost: 0,
    totalFollowers: 2840,
    netFollowers: 32,
    reach: 16800,
    engagements: 1940,
    likes: 1210,
    comments: 420,
    shares: 310,
    prevMonthPosts: 20,
    prevMonthEngagements: 1520,
    prevMonthLikes: 950,
    prevMonthComments: 320,
    prevMonthShares: 250,
    prevMonthReach: 13400,
    prevMonthFollowers: 2590,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 3900,
    reachOrganic: 12900
  },
  {
    sNo: 5,
    dealerOutlet: 'Dwarka Suzuki - Sector 10',
    dealerName: 'Dwarka Suzuki',
    dealerCode: '97201',
    vertical: 'Two Wheelers',
    dealerGroup: 'Dwarka Suzuki',
    zone: 'North',
    region: 'Delhi',
    state: 'Delhi NCR',
    platform: 'Facebook',
    pageId: '250786148127982',
    status: 'Active',
    period: "Jun' 2026",
    publishedPost: 26,
    publishedStaticPost: 4,
    publishedVideoPost: 22,
    publishedStoryPost: 0,
    dealerPublishedPosts: 0,
    adminPublishedPosts: 26,
    sentForApproval: 0,
    rejectedPost: 0,
    approvedPost: 0,
    awaitingApproval: 0,
    totalPagePost: 26,
    totalFailedPost: 0,
    totalFollowers: 3150,
    netFollowers: 39,
    reach: 17200,
    engagements: 2050,
    likes: 1290,
    comments: 440,
    shares: 320,
    prevMonthPosts: 22,
    prevMonthEngagements: 1720,
    prevMonthLikes: 1080,
    prevMonthComments: 370,
    prevMonthShares: 270,
    prevMonthReach: 14500,
    prevMonthFollowers: 2890,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 4400,
    reachOrganic: 12800
  },
  {
    sNo: 6,
    dealerOutlet: 'Dwarka Suzuki - Sector 21',
    dealerName: 'Dwarka Suzuki',
    dealerCode: '97209',
    vertical: 'Two Wheelers',
    dealerGroup: 'Dwarka Suzuki',
    zone: 'North',
    region: 'Delhi',
    state: 'Delhi NCR',
    platform: 'Instagram',
    pageId: '32080237112312',
    status: 'Active',
    period: "Jun' 2026",
    publishedPost: 26,
    publishedStaticPost: 4,
    publishedVideoPost: 22,
    publishedStoryPost: 0,
    dealerPublishedPosts: 0,
    adminPublishedPosts: 26,
    sentForApproval: 0,
    rejectedPost: 0,
    approvedPost: 0,
    awaitingApproval: 0,
    totalPagePost: 26,
    totalFailedPost: 0,
    totalFollowers: 2680,
    netFollowers: 34,
    reach: 16900,
    engagements: 2100,
    likes: 1310,
    comments: 450,
    shares: 340,
    prevMonthPosts: 23,
    prevMonthEngagements: 1810,
    prevMonthLikes: 1120,
    prevMonthComments: 390,
    prevMonthShares: 300,
    prevMonthReach: 14200,
    prevMonthFollowers: 2450,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 4100,
    reachOrganic: 12800
  },
  {
    sNo: 7,
    dealerOutlet: 'RDB Suzuki - Mayapuri',
    dealerName: 'RDB Suzuki',
    dealerCode: '97204',
    vertical: 'Two Wheelers',
    dealerGroup: 'RDB Suzuki',
    zone: 'North',
    region: 'Delhi',
    state: 'Delhi NCR',
    platform: 'Facebook',
    pageId: '288826664320656',
    status: 'Active',
    period: "Jun' 2026",
    publishedPost: 26,
    publishedStaticPost: 4,
    publishedVideoPost: 22,
    publishedStoryPost: 0,
    dealerPublishedPosts: 0,
    adminPublishedPosts: 26,
    sentForApproval: 0,
    rejectedPost: 0,
    approvedPost: 0,
    awaitingApproval: 0,
    totalPagePost: 26,
    totalFailedPost: 0,
    totalFollowers: 3420,
    netFollowers: 41,
    reach: 17500,
    engagements: 2120,
    likes: 1320,
    comments: 460,
    shares: 340,
    prevMonthPosts: 24,
    prevMonthEngagements: 1890,
    prevMonthLikes: 1190,
    prevMonthComments: 410,
    prevMonthShares: 290,
    prevMonthReach: 14800,
    prevMonthFollowers: 3120,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 4500,
    reachOrganic: 13000
  },
  {
    sNo: 8,
    dealerOutlet: 'Rohini Suzuki - Sector 7',
    dealerName: 'Rohini Suzuki',
    dealerCode: '97123',
    vertical: 'Two Wheelers',
    dealerGroup: 'Rohini Suzuki',
    zone: 'North',
    region: 'Delhi',
    state: 'Delhi NCR',
    platform: 'Instagram',
    pageId: '106165358985592',
    status: 'Active',
    period: "Jun' 2026",
    publishedPost: 36,
    publishedStaticPost: 9,
    publishedVideoPost: 27,
    publishedStoryPost: 0,
    dealerPublishedPosts: 10,
    adminPublishedPosts: 26,
    sentForApproval: 13,
    rejectedPost: 0,
    approvedPost: 10,
    awaitingApproval: 3,
    totalPagePost: 39,
    totalFailedPost: 0,
    totalFollowers: 2178,
    netFollowers: 29,
    reach: 25100,
    engagements: 3240,
    likes: 2040,
    comments: 710,
    shares: 490,
    prevMonthPosts: 31,
    prevMonthEngagements: 2710,
    prevMonthLikes: 1710,
    prevMonthComments: 580,
    prevMonthShares: 420,
    prevMonthReach: 21200,
    prevMonthFollowers: 1980,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 6500,
    reachOrganic: 18600
  },
  {
    sNo: 9,
    dealerOutlet: 'Dharam Suzuki - Preet Vihar',
    dealerName: 'Dharam Suzuki',
    dealerCode: '97120',
    vertical: 'Two Wheelers',
    dealerGroup: 'Dharam Suzuki',
    zone: 'North',
    region: 'Delhi',
    state: 'Delhi NCR',
    platform: 'Facebook',
    pageId: '105674662382352',
    status: 'Active',
    period: "Jun' 2026",
    publishedPost: 34,
    publishedStaticPost: 12,
    publishedVideoPost: 22,
    publishedStoryPost: 0,
    dealerPublishedPosts: 8,
    adminPublishedPosts: 26,
    sentForApproval: 10,
    rejectedPost: 2,
    approvedPost: 8,
    awaitingApproval: 0,
    totalPagePost: 36,
    totalFailedPost: 0,
    totalFollowers: 4633,
    netFollowers: 58,
    reach: 24200,
    engagements: 2980,
    likes: 1880,
    comments: 640,
    shares: 460,
    prevMonthPosts: 28,
    prevMonthEngagements: 2420,
    prevMonthLikes: 1520,
    prevMonthComments: 510,
    prevMonthShares: 390,
    prevMonthReach: 20100,
    prevMonthFollowers: 4250,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 5900,
    reachOrganic: 18300
  },
  {
    sNo: 10,
    dealerOutlet: 'Apex Suzuki - Indiranagar',
    dealerName: 'Apex Suzuki',
    dealerCode: '97305',
    vertical: 'Premium Motorcycles',
    dealerGroup: 'Apex Suzuki',
    zone: 'South',
    region: 'Bangalore',
    state: 'Karnataka',
    platform: 'Instagram',
    pageId: '438761209381023',
    status: 'Active',
    period: "Jun' 2026",
    publishedPost: 18,
    publishedStaticPost: 6,
    publishedVideoPost: 12,
    publishedStoryPost: 2,
    dealerPublishedPosts: 4,
    adminPublishedPosts: 14,
    sentForApproval: 5,
    rejectedPost: 1,
    approvedPost: 4,
    awaitingApproval: 1,
    totalPagePost: 18,
    totalFailedPost: 0,
    totalFollowers: 2901,
    netFollowers: 42,
    reach: 14200,
    engagements: 1620,
    likes: 1010,
    comments: 340,
    shares: 270,
    prevMonthPosts: 15,
    prevMonthEngagements: 1320,
    prevMonthLikes: 820,
    prevMonthComments: 270,
    prevMonthShares: 230,
    prevMonthReach: 11800,
    prevMonthFollowers: 2650,
    newFollowersPaid: 10,
    newFollowersOrganic: 32,
    reachPaid: 3200,
    reachOrganic: 11000
  },
  {
    sNo: 11,
    dealerOutlet: 'Zenith Suzuki - Park Street',
    dealerName: 'Zenith Suzuki',
    dealerCode: '97402',
    vertical: 'Four Wheelers',
    dealerGroup: 'Zenith Suzuki',
    zone: 'East',
    region: 'Kolkata',
    state: 'West Bengal',
    platform: 'Facebook',
    pageId: '298710382910239',
    status: 'Active',
    period: "Jun' 2026",
    publishedPost: 20,
    publishedStaticPost: 5,
    publishedVideoPost: 15,
    publishedStoryPost: 1,
    dealerPublishedPosts: 2,
    adminPublishedPosts: 18,
    sentForApproval: 3,
    rejectedPost: 0,
    approvedPost: 2,
    awaitingApproval: 1,
    totalPagePost: 20,
    totalFailedPost: 1,
    totalFollowers: 1540,
    netFollowers: -5,
    reach: 15100,
    engagements: 1780,
    likes: 1120,
    comments: 380,
    shares: 280,
    prevMonthPosts: 18,
    prevMonthEngagements: 1540,
    prevMonthLikes: 960,
    prevMonthComments: 320,
    prevMonthShares: 260,
    prevMonthReach: 12900,
    prevMonthFollowers: 1410,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 3600,
    reachOrganic: 11500
  },
  {
    sNo: 12,
    dealerOutlet: 'West End Suzuki - Bandra',
    dealerName: 'West End Suzuki',
    dealerCode: '97509',
    vertical: 'Four Wheelers',
    dealerGroup: 'West End Suzuki',
    zone: 'West',
    region: 'Mumbai',
    state: 'Maharashtra',
    platform: 'Instagram',
    pageId: '908123981203918',
    status: 'Inactive',
    period: "Jun' 2026",
    publishedPost: 24,
    publishedStaticPost: 6,
    publishedVideoPost: 18,
    publishedStoryPost: 0,
    dealerPublishedPosts: 4,
    adminPublishedPosts: 20,
    sentForApproval: 4,
    rejectedPost: 0,
    approvedPost: 4,
    awaitingApproval: 0,
    totalPagePost: 24,
    totalFailedPost: 0,
    totalFollowers: 3850,
    netFollowers: 35,
    reach: 18900,
    engagements: 2140,
    likes: 1340,
    comments: 460,
    shares: 340,
    prevMonthPosts: 20,
    prevMonthEngagements: 1750,
    prevMonthLikes: 1090,
    prevMonthComments: 380,
    prevMonthShares: 280,
    prevMonthReach: 15200,
    prevMonthFollowers: 3560,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 4800,
    reachOrganic: 14100
  }
];

const parsePeriod = (periodStr: string): Date => {
  const parts = periodStr.replace("'", "").split(' ');
  const monthName = parts[0]?.toLowerCase();
  const year = parseInt(parts[1] || '2026', 10);
  const monthMap: Record<string, number> = {
    jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
    jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11
  };
  const month = monthMap[monthName] !== undefined ? monthMap[monthName] : 5;
  return new Date(year, month, 1);
};

export function ReportsView() {
  // Required Filters state:
  // 1. Date Range
  const [range, setRange] = useState<DateRange | undefined>();
  const [datePreset, setDatePreset] = useState<string>('Select Period');
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  // Staged filter states (matching the dropdowns in filter sequence)
  const [stagedZone, setStagedZone] = useState<string>('All');
  const [stagedRegion, setStagedRegion] = useState<string>('All');
  const [stagedDealerGroup, setStagedDealerGroup] = useState<string>('All');
  const [stagedDealer, setStagedDealer] = useState<string>('All');
  const [stagedPlatform, setStagedPlatform] = useState<string>('All');

  // Applied filter states (committed when user clicks "Apply")
  const [appliedFilters, setAppliedFilters] = useState({
    zone: 'All',
    region: 'All',
    dealerGroup: 'All',
    dealer: 'All',
    platform: 'All',
  });

  // Search state
  const [searchName, setSearchName] = useState<string>('');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // Sorting state
  type ReportSortKey = keyof ReportRow;
  const [sortKey, setSortKey] = useState<ReportSortKey>('sNo');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const handleSort = (key: ReportSortKey) => {
    if (sortKey === key) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
    setCurrentPage(1);
  };

  // Active platform tab inside the ER by format section (Instagram vs Facebook only)
  const [formatPlatformTab, setFormatPlatformTab] = useState<'Instagram' | 'Facebook'>('Instagram');

  // Sync formatPlatformTab with appliedFilters.platform if specific platform filtered
  useEffect(() => {
    if (appliedFilters.platform === 'Facebook') {
      setFormatPlatformTab('Facebook');
    } else if (appliedFilters.platform === 'Instagram') {
      setFormatPlatformTab('Instagram');
    }
  }, [appliedFilters.platform]);

  // Click outside listener for date picker popover
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setIsCalendarOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter Option Lists
  const zoneOptions = ['All', 'North', 'South', 'East', 'West'];
  const regionOptions = ['All', 'Delhi', 'Bangalore', 'Kolkata', 'Mumbai'];
  const dealerGroupOptions = useMemo(() => {
    const list = Array.from(new Set(mockReportData.map(r => r.dealerGroup || r.dealerName))).sort();
    return ['All', ...list];
  }, []);
  const dealerOptions = useMemo(() => {
    const list = Array.from(new Set(mockReportData.map(r => r.dealerOutlet))).sort();
    return ['All', ...list];
  }, []);
  const platformOptions = ['All', 'Facebook', 'Instagram'];

  // Check if any filter is active
  const hasActiveFilters = Boolean(
    range?.from || 
    datePreset !== 'Select Period' ||
    appliedFilters.zone !== 'All' || 
    appliedFilters.region !== 'All' || 
    appliedFilters.dealerGroup !== 'All' || 
    appliedFilters.dealer !== 'All' || 
    appliedFilters.platform !== 'All' || 
    searchName
  );

  // Apply filters handler
  const handleApplyFilters = () => {
    setAppliedFilters({
      zone: stagedZone,
      region: stagedRegion,
      dealerGroup: stagedDealerGroup,
      dealer: stagedDealer,
      platform: stagedPlatform,
    });
    setCurrentPage(1);
  };

  // Clear all filters handler
  const handleClearFilters = () => {
    setStagedZone('All');
    setStagedRegion('All');
    setStagedDealerGroup('All');
    setStagedDealer('All');
    setStagedPlatform('All');
    setAppliedFilters({
      zone: 'All',
      region: 'All',
      dealerGroup: 'All',
      dealer: 'All',
      platform: 'All',
    });
    setSearchName('');
    setRange(undefined);
    setDatePreset('Select Period');
    setCurrentPage(1);
  };

  // Date Preset selection helper
  const handleSelectDatePreset = (preset: string) => {
    const now = new Date();
    setDatePreset(preset);
    if (preset === 'All Time') {
      setRange(undefined);
    } else if (preset === 'Today') {
      setRange({ from: now, to: now });
    } else if (preset === 'Last 7 Days') {
      const from = new Date();
      from.setDate(now.getDate() - 7);
      setRange({ from, to: now });
    } else if (preset === 'Last 30 Days') {
      const from = new Date();
      from.setDate(now.getDate() - 30);
      setRange({ from, to: now });
    } else if (preset === 'Jun\' 2026') {
      setRange({ from: new Date(2026, 5, 1), to: new Date(2026, 5, 30) });
    }
    setCurrentPage(1);
    setIsCalendarOpen(false);
  };

  // Filter Data Logic
  const filteredData = useMemo(() => {
    // Determine date range multiplier and label
    let daysMultiplier = 1.0;
    let periodLabel = "Jun' 2026";

    if (datePreset === 'Today' || (range?.from && !range.to && range.from.toDateString() === new Date().toDateString())) {
      daysMultiplier = 1 / 30;
      periodLabel = 'Today';
    } else if (datePreset === 'Last 7 Days') {
      daysMultiplier = 7 / 30;
      periodLabel = 'Last 7 Days';
    } else if (datePreset === 'Last 30 Days') {
      daysMultiplier = 1.0;
      periodLabel = 'Last 30 Days';
    } else if (datePreset === 'Jun\' 2026') {
      daysMultiplier = 1.0;
      periodLabel = "Jun' 2026";
    } else if (range?.from) {
      if (range.to) {
        const diffMs = Math.abs(range.to.getTime() - range.from.getTime());
        const days = Math.max(1, Math.round(diffMs / (1000 * 60 * 60 * 24)) + 1);
        daysMultiplier = days / 30;
        periodLabel = `${format(range.from, 'dd MMM')} - ${format(range.to, 'dd MMM yyyy')}`;
      } else {
        daysMultiplier = 1 / 30;
        periodLabel = format(range.from, 'dd MMM yyyy');
      }
    }

    return mockReportData
      .filter(row => {
        // 1. Zones
        if (appliedFilters.zone !== 'All' && row.zone !== appliedFilters.zone) {
          return false;
        }
        // 3. Regions
        if (appliedFilters.region !== 'All' && row.region !== appliedFilters.region) {
          return false;
        }
        // 4. Dealer Group
        if (appliedFilters.dealerGroup !== 'All' && (row.dealerGroup || row.dealerName) !== appliedFilters.dealerGroup) {
          return false;
        }
        // 5. Dealer
        if (appliedFilters.dealer !== 'All' && row.dealerOutlet !== appliedFilters.dealer) {
          return false;
        }
        // 6. Platform Filter
        if (appliedFilters.platform !== 'All' && row.platform !== appliedFilters.platform) {
          return false;
        }
        // 7. Search Filter (Matches dealerName, dealerOutlet, or dealerCode)
        if (searchName) {
          const query = searchName.toLowerCase();
          const matchesName = row.dealerName.toLowerCase().includes(query);
          const matchesOutlet = row.dealerOutlet.toLowerCase().includes(query);
          const matchesCode = row.dealerCode.toLowerCase().includes(query);
          if (!matchesName && !matchesOutlet && !matchesCode) {
            return false;
          }
        }
        return true;
      })
      .map(row => {
        // Adapt metrics dynamically when date range is selected
        if (daysMultiplier !== 1.0 || (periodLabel !== "Jun' 2026" && datePreset !== 'Select Period')) {
          return {
            ...row,
            period: periodLabel,
            publishedPost: Math.max(1, Math.round(row.publishedPost * daysMultiplier)),
            publishedStaticPost: Math.round(row.publishedStaticPost * daysMultiplier),
            publishedVideoPost: Math.round(row.publishedVideoPost * daysMultiplier),
            totalPagePost: Math.max(1, Math.round(row.totalPagePost * daysMultiplier)),
            reach: Math.round(row.reach * daysMultiplier),
            engagements: Math.round(row.engagements * daysMultiplier),
            likes: Math.round(row.likes * daysMultiplier),
            comments: Math.round(row.comments * daysMultiplier),
            shares: Math.round(row.shares * daysMultiplier),
            reachPaid: Math.round(row.reachPaid * daysMultiplier),
            reachOrganic: Math.round(row.reachOrganic * daysMultiplier),
            prevMonthPosts: Math.round(row.prevMonthPosts * daysMultiplier),
            prevMonthEngagements: Math.round(row.prevMonthEngagements * daysMultiplier),
            prevMonthReach: Math.round(row.prevMonthReach * daysMultiplier)
          };
        }
        return row;
      });
  }, [appliedFilters, searchName, range, datePreset]);

  // Active period display label for the ER by format section
  const periodBadgeText = useMemo(() => {
    if (datePreset === 'Today') return 'Today';
    if (datePreset === 'Last 7 Days') return 'Last 7 Days';
    if (datePreset === 'Last 30 Days') return 'Last 30 Days';
    if (datePreset === 'Jun\' 2026') return "Jun' 2026";
    if (range?.from) {
      if (range.to) {
        return `${format(range.from, 'dd MMM')} - ${format(range.to, 'dd MMM yyyy')}`;
      }
      return format(range.from, 'dd MMM yyyy');
    }
    return datePreset !== 'Select Period' ? datePreset : "Jun' 2026";
  }, [datePreset, range]);

  // ER by Format calculation responding dynamically to Date Range, Platform & Outlet filters
  const erByFormatData = useMemo(() => {
    // 1. Calculate time window factor based on selected date range / preset
    let daysFactor = 1.0;
    if (datePreset === 'Today' || (range?.from && !range.to && range.from.toDateString() === new Date().toDateString())) {
      daysFactor = 1 / 30;
    } else if (datePreset === 'Last 7 Days') {
      daysFactor = 7 / 30;
    } else if (datePreset === 'Last 30 Days' || datePreset === "Jun' 2026" || datePreset === 'All Time' || datePreset === 'Select Period') {
      daysFactor = 1.0;
    } else if (range?.from) {
      if (range.to) {
        const diffMs = Math.abs(range.to.getTime() - range.from.getTime());
        const days = Math.max(1, Math.round(diffMs / (1000 * 60 * 60 * 24)) + 1);
        daysFactor = days / 30;
      } else {
        daysFactor = 1 / 30;
      }
    }

    // 2. Calculate filter ratio (outlets filtered vs total)
    const totalOutlets = mockReportData.length || 12;
    const activeOutlets = filteredData.length;
    const filterRatio = activeOutlets > 0 ? (activeOutlets / totalOutlets) : 1.0;

    // 3. Compute ER adjustment based on engagement rate in current filtered data vs baseline
    let erFactor = 1.0;
    if (activeOutlets > 0) {
      const totalEng = filteredData.reduce((acc, r) => acc + (r.engagements || 0), 0);
      const totalRch = filteredData.reduce((acc, r) => acc + (r.reach || 0), 0);
      if (totalRch > 0 && totalEng > 0) {
        const currentAvgEr = (totalEng / totalRch) * 100;
        // Smoothly adjust centered at 10.34% baseline
        erFactor = Math.max(0.75, Math.min(1.35, currentAvgEr / 10.34));
      }
    }

    // Slight recency boost for shorter date windows (active engagement momentum)
    const recencyBoost = daysFactor < 0.1 ? 1.04 : daysFactor < 0.3 ? 1.02 : 1.0;

    // Base items for Instagram & Facebook only matching the exact post types:
    // Image Post, Carousel Post, Video Post, Reels, Story, Cover Image
    const baseItems = [
      {
        id: 'ig-reels',
        platform: 'Instagram',
        platformBadge: 'IG',
        badgeBg: 'bg-[#e1306c]',
        format: 'Reels',
        baseCount: 95,
        baseRate: 5.39,
        color: '#e1306c'
      },
      {
        id: 'ig-video-post',
        platform: 'Instagram',
        platformBadge: 'IG',
        badgeBg: 'bg-[#e1306c]',
        format: 'Video Post',
        baseCount: 64,
        baseRate: 4.85,
        color: '#e1306c'
      },
      {
        id: 'ig-carousel-post',
        platform: 'Instagram',
        platformBadge: 'IG',
        badgeBg: 'bg-[#e1306c]',
        format: 'Carousel Post',
        baseCount: 44,
        baseRate: 3.97,
        color: '#e1306c'
      },
      {
        id: 'ig-image-post',
        platform: 'Instagram',
        platformBadge: 'IG',
        badgeBg: 'bg-[#e1306c]',
        format: 'Image Post',
        baseCount: 47,
        baseRate: 3.63,
        color: '#e1306c'
      },
      {
        id: 'ig-story',
        platform: 'Instagram',
        platformBadge: 'IG',
        badgeBg: 'bg-[#e1306c]',
        format: 'Story',
        baseCount: 58,
        baseRate: 2.84,
        color: '#e1306c'
      },
      {
        id: 'fb-reels',
        platform: 'Facebook',
        platformBadge: 'FB',
        badgeBg: 'bg-[#1877f2]',
        format: 'Reels',
        baseCount: 82,
        baseRate: 2.28,
        color: '#1877f2'
      },
      {
        id: 'ig-cover-image',
        platform: 'Instagram',
        platformBadge: 'IG',
        badgeBg: 'bg-[#e1306c]',
        format: 'Cover Image',
        baseCount: 14,
        baseRate: 2.15,
        color: '#e1306c'
      },
      {
        id: 'fb-video-post',
        platform: 'Facebook',
        platformBadge: 'FB',
        badgeBg: 'bg-[#1877f2]',
        format: 'Video Post',
        baseCount: 109,
        baseRate: 1.81,
        color: '#1877f2'
      },
      {
        id: 'fb-carousel-post',
        platform: 'Facebook',
        platformBadge: 'FB',
        badgeBg: 'bg-[#1877f2]',
        format: 'Carousel Post',
        baseCount: 68,
        baseRate: 1.78,
        color: '#1877f2'
      },
      {
        id: 'fb-image-post',
        platform: 'Facebook',
        platformBadge: 'FB',
        badgeBg: 'bg-[#1877f2]',
        format: 'Image Post',
        baseCount: 97,
        baseRate: 1.31,
        color: '#1877f2'
      },
      {
        id: 'fb-story',
        platform: 'Facebook',
        platformBadge: 'FB',
        badgeBg: 'bg-[#1877f2]',
        format: 'Story',
        baseCount: 36,
        baseRate: 1.12,
        color: '#1877f2'
      },
      {
        id: 'fb-cover-image',
        platform: 'Facebook',
        platformBadge: 'FB',
        badgeBg: 'bg-[#1877f2]',
        format: 'Cover Image',
        baseCount: 18,
        baseRate: 0.85,
        color: '#1877f2'
      }
    ];

    // Filter by active platform tab selection (Instagram vs Facebook only)
    const platformFiltered = baseItems.filter(item => item.platform === formatPlatformTab);

    // Compute dynamic count & rate
    const isDefaultPeriod = (datePreset === "Jun' 2026" || datePreset === "Select Period" || datePreset === "All Time") && !range?.from;
    const isDefaultFilters = filterRatio === 1.0 && appliedFilters.zone === 'All' && appliedFilters.region === 'All' && appliedFilters.dealer === 'All' && !searchName;

    return platformFiltered.map(item => {
      // If default baseline and full outlet set, keep exact numbers from reference design
      if (isDefaultPeriod && isDefaultFilters) {
        return {
          ...item,
          count: item.baseCount,
          rate: item.baseRate
        };
      }

      const calculatedCount = Math.max(1, Math.round(item.baseCount * daysFactor * filterRatio));
      const calculatedRate = Number((item.baseRate * erFactor * recencyBoost).toFixed(2));

      return {
        ...item,
        count: calculatedCount,
        rate: calculatedRate
      };
    });
  }, [datePreset, range, filteredData, formatPlatformTab, appliedFilters.zone, appliedFilters.region, appliedFilters.dealer, searchName]);

  // Canonical Socionix dropdown helper
  const renderFilterDropdown = (
    label: string, 
    value: string, 
    options: string[], 
    type: 'zone' | 'region' | 'dealerGroup' | 'dealer' | 'platform',
    setValue: (val: string) => void
  ) => {
    const formattedOptions = options.map((option) => ({
      value: option,
      label: option === 'All' ? (label === 'Platform' ? 'All Platforms' : `All ${label}`) : option,
      dotColor: option === 'Facebook' ? '#1877F2' : option === 'Instagram' ? '#E4405F' : undefined
    }));
    const widthClass = 'flex-1 min-w-[115px]';
    const align = type === 'dealerGroup' || type === 'dealer' ? 'right' : 'left';

    return (
      <SocionixSingleFilter
        label={label}
        value={value}
        options={formattedOptions}
        onChange={setValue}
        className={widthClass}
        align={align}
      />
    );
  };

  // Aggregate Dashboard KPIs (7 required metrics with previous month comparison)
  const kpiStats = useMemo(() => {
    const totalPosts = filteredData.reduce((acc, r) => acc + (r.publishedPost || 0), 0);
    const prevPosts = filteredData.reduce((acc, r) => acc + (r.prevMonthPosts || 0), 0);

    const totalEngagements = filteredData.reduce((acc, r) => acc + (r.engagements || 0), 0);
    const prevEngagements = filteredData.reduce((acc, r) => acc + (r.prevMonthEngagements || 0), 0);

    const postLikes = filteredData.reduce((acc, r) => acc + (r.likes || 0), 0);
    const prevLikes = filteredData.reduce((acc, r) => acc + (r.prevMonthLikes || 0), 0);

    const postComments = filteredData.reduce((acc, r) => acc + (r.comments || 0), 0);
    const prevComments = filteredData.reduce((acc, r) => acc + (r.prevMonthComments || 0), 0);

    const postShares = filteredData.reduce((acc, r) => acc + (r.shares || 0), 0);
    const prevShares = filteredData.reduce((acc, r) => acc + (r.prevMonthShares || 0), 0);

    const postReach = filteredData.reduce((acc, r) => acc + (r.reach || 0), 0);
    const prevReach = filteredData.reduce((acc, r) => acc + (r.prevMonthReach || 0), 0);

    const totalFollowers = filteredData.reduce((acc, r) => acc + (r.totalFollowers || 0), 0);
    const prevFollowers = filteredData.reduce((acc, r) => acc + (r.prevMonthFollowers || 0), 0);

    return {
      totalPosts,
      prevPosts,
      totalEngagements,
      prevEngagements,
      postLikes,
      prevLikes,
      postComments,
      prevComments,
      postShares,
      prevShares,
      postReach,
      prevReach,
      totalFollowers,
      prevFollowers
    };
  }, [filteredData]);

  const getPercentageChange = (curr: number, prev: number) => {
    if (prev === 0) return curr > 0 ? '+100%' : '0%';
    const diff = ((curr - prev) / prev) * 100;
    return `${diff >= 0 ? '+' : ''}${diff.toFixed(1)}%`;
  };

  // Sorting Logic
  const sortedData = useMemo(() => {
    const copy = [...filteredData];
    copy.sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (aVal === bVal) return a.sNo - b.sNo;
      if (aVal === undefined || aVal === null || aVal === '-') return 1;
      if (bVal === undefined || bVal === null || bVal === '-') return -1;

      let cmp = 0;
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        cmp = aVal - bVal;
      } else {
        cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true, sensitivity: 'base' });
      }
      if (cmp === 0) return a.sNo - b.sNo;
      return sortDirection === 'asc' ? cmp : -cmp;
    });
    return copy;
  }, [filteredData, sortKey, sortDirection]);

  // Pagination Logic
  const totalPages = Math.ceil(sortedData.length / itemsPerPage) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedData.slice(start, start + itemsPerPage);
  }, [sortedData, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Reports table column metadata (single source of truth for sortable headers)
  const reportColumns: Array<{
    key: ReportSortKey;
    label: string;
    thClassName: string;
    align?: 'center' | 'left';
  }> = [
    { key: 'sNo', label: 'S.No', thClassName: 'sticky left-0 bg-bg-page px-2.5 py-4 font-normal text-text-secondary w-[60px] min-w-[60px] max-w-[60px] text-center border-r border-border-default z-30', align: 'center' },
    { key: 'dealerOutlet', label: 'Dealer Outlet', thClassName: 'sticky left-[60px] bg-bg-page px-6 py-4 font-normal text-text-secondary w-[260px] min-w-[260px] max-w-[260px] border-r border-border-default z-30' },
    { key: 'dealerCode', label: 'Dealer Code', thClassName: 'sticky left-[320px] bg-bg-page px-2.5 py-4 font-normal text-text-secondary w-[110px] min-w-[110px] max-w-[110px] border-r border-border-default z-30' },
    { key: 'zone', label: 'Zone', thClassName: 'sticky left-[430px] bg-bg-page px-5 py-4 font-normal text-text-secondary w-[100px] min-w-[100px] max-w-[100px] border-r border-border-default z-30' },
    { key: 'region', label: 'Region', thClassName: 'sticky left-[530px] bg-bg-page px-5 py-4 font-normal text-text-secondary w-[110px] min-w-[110px] max-w-[110px] border-r-2 border-border-emphasis z-30 shadow-[4px_0_8px_-4px_rgba(0,0,0,0.08)]' },
    { key: 'state', label: 'State', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[140px] border-r border-border-default' },
    { key: 'platform', label: 'Platform', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[130px] border-r border-border-default' },
    { key: 'pageId', label: 'Page Id', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[160px] border-r border-border-default' },
    { key: 'status', label: 'Status', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[110px] border-r border-border-default' },
    { key: 'period', label: 'Period', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[110px] border-r border-border-default' },
    { key: 'publishedPost', label: 'Published Post', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[155px] border-r border-border-default text-center', align: 'center' },
    { key: 'publishedStaticPost', label: 'Static Posts', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[160px] border-r border-border-default text-center', align: 'center' },
    { key: 'publishedVideoPost', label: 'Video Posts', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[160px] border-r border-border-default text-center', align: 'center' },
    { key: 'publishedStoryPost', label: 'Story Posts', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[160px] border-r border-border-default text-center', align: 'center' },
    { key: 'dealerPublishedPosts', label: 'Dealer Posts', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[170px] border-r border-border-default text-center', align: 'center' },
    { key: 'adminPublishedPosts', label: 'Admin Posts', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[170px] border-r border-border-default text-center', align: 'center' },
    { key: 'sentForApproval', label: 'Sent For Approval', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[175px] border-r border-border-default text-center', align: 'center' },
    { key: 'rejectedPost', label: 'Rejected Post', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[145px] border-r border-border-default text-center', align: 'center' },
    { key: 'approvedPost', label: 'Approved Post', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[150px] border-r border-border-default text-center', align: 'center' },
    { key: 'awaitingApproval', label: 'Awaiting Approval', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[175px] border-r border-border-default text-center', align: 'center' },
    { key: 'totalPagePost', label: 'Total Page Post', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[160px] border-r border-border-default text-center', align: 'center' },
    { key: 'totalFailedPost', label: 'Total Failed Post', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[165px] border-r border-border-default text-center', align: 'center' },
    { key: 'totalFollowers', label: 'Total Followers', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[160px] border-r border-border-default text-center', align: 'center' },
    { key: 'netFollowers', label: 'Net Followers', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[150px] border-r border-border-default text-center', align: 'center' },
    { key: 'reach', label: 'Post Reach', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[145px] border-r border-border-default text-center', align: 'center' },
    { key: 'engagements', label: 'Total Engagements', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[180px] border-r border-border-default text-center', align: 'center' },
    { key: 'likes', label: 'Likes & Reactions', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[170px] border-r border-border-default text-center', align: 'center' },
    { key: 'comments', label: 'Comments', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[135px] border-r border-border-default text-center', align: 'center' },
    { key: 'shares', label: 'Shares', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[130px] border-r border-border-default text-center', align: 'center' },
    { key: 'prevMonthPosts', label: 'Prev. Month Posts', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[175px] border-r border-border-default text-center', align: 'center' },
    { key: 'newFollowersPaid', label: 'New Followers Paid', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[180px] border-r border-border-default text-center', align: 'center' },
    { key: 'newFollowersOrganic', label: 'New Followers Organic', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[200px] border-r border-border-default text-center', align: 'center' },
    { key: 'reachPaid', label: 'Reach Paid', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[135px] border-r border-border-default text-center', align: 'center' },
    { key: 'reachOrganic', label: 'Reach Organic', thClassName: 'px-6 py-4 font-normal text-text-secondary min-w-[145px] text-center', align: 'center' }
  ];

  // CSV Export
  const handleDownloadCSV = () => {
    const headers = [
      'S.No', 'Dealer Outlet', 'Dealer Name', 'Dealer Code', 'Zone', 'Region', 'State', 'Platform',
      'Page Id', 'Status', 'Period', 'Published Post', 'Published Static Post', 'Published Video Post',
      'Published Story Post', 'Dealer Published Posts', 'Admin Published Posts', 'Sent For Approval',
      'Rejected Post', 'Approved Post', 'Awaiting Approval', 'Total Page Post', 'Total Failed Post',
      'Total Followers', 'Net Followers', 'Reach', 'Engagements', 'Likes', 'Comments', 'Shares',
      'Prev Month Posts', 'Prev Month Engagements', 'Prev Month Reach', 'Prev Month Followers',
      'New Followers Paid', 'New Followers Organic', 'Reach Paid', 'Reach Organic'
    ];

    const rows = sortedData.map(row => [
      row.sNo,
      `"${row.dealerOutlet}"`,
      `"${row.dealerName}"`,
      row.dealerCode,
      row.zone,
      row.region,
      row.state,
      row.platform,
      row.pageId,
      row.status,
      row.period,
      row.publishedPost,
      row.publishedStaticPost,
      row.publishedVideoPost,
      row.publishedStoryPost,
      row.dealerPublishedPosts,
      row.adminPublishedPosts,
      row.sentForApproval,
      row.rejectedPost,
      row.approvedPost,
      row.awaitingApproval,
      row.totalPagePost,
      row.totalFailedPost,
      row.totalFollowers,
      row.netFollowers,
      row.reach,
      row.engagements,
      row.likes,
      row.comments,
      row.shares,
      row.prevMonthPosts,
      row.prevMonthEngagements,
      row.prevMonthReach,
      row.prevMonthFollowers,
      row.newFollowersPaid,
      row.newFollowersOrganic,
      row.reachPaid,
      row.reachOrganic
    ]);

    const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Socionix_Reports_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-bg-page overflow-hidden select-none font-sans">
      <style dangerouslySetInnerHTML={{ __html: `
        .reports-table {
          border-collapse: separate !important;
          border-spacing: 0 !important;
        }
        .reports-table th,
        .reports-table td {
          border-bottom: 1px solid #E2E8F0 !important;
          box-sizing: border-box !important;
        }
        .reports-table .sticky {
          position: sticky !important;
          background-clip: padding-box;
        }
        .reports-table th.sticky {
          z-index: 30 !important;
          background-color: #F8FAFC !important;
        }
        .reports-table th.sticky:hover {
          background-color: #F1F5F9 !important;
        }
        .reports-table td.sticky {
          z-index: 10 !important;
          background-color: #FFFFFF !important;
        }
        .reports-table tr:hover td.sticky {
          background-color: #F8FAFC !important;
        }

        .table-scroll-container::-webkit-scrollbar {
          height: 8px;
        }
        .table-scroll-container::-webkit-scrollbar-track {
          background: #F1F5F9;
          border-radius: 4px;
        }
        .table-scroll-container::-webkit-scrollbar-thumb {
          background: #CBD5E1;
          border-radius: 4px;
        }
        .table-scroll-container::-webkit-scrollbar-thumb:hover {
          background: #94A3B8;
        }

        /* custom-calendar-wrapper styling */
        .custom-calendar-wrapper .rdp-root {
          margin: 0;
          font-family: inherit;
          --rdp-accent-color: #1867FF;
          --rdp-accent-background-color: #eff6ff;
        }
        .custom-calendar-wrapper .rdp-months {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .custom-calendar-wrapper .rdp-month {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .custom-calendar-wrapper .rdp-month_caption {
          font-size: 13.5px;
          font-weight: 400;
          color: #334155;
          text-align: left;
          margin-left: 10px;
          margin-bottom: 2px;
          text-transform: capitalize;
        }
        .custom-calendar-wrapper .rdp-weekday {
          font-size: 10.5px;
          font-weight: 400;
          color: #94a3b8;
          width: 36px;
          height: 36px;
          text-align: center;
          text-transform: uppercase;
        }
        .custom-calendar-wrapper .rdp-day {
          width: 36px;
          height: 36px;
          padding: 0;
        }
        .custom-calendar-wrapper .rdp-day_button {
          font-size: 12px;
          font-weight: 400;
          color: #334155;
          width: 36px;
          height: 36px;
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
        .custom-calendar-wrapper .rdp-range_middle .rdp-day_button {
          background-color: #eff6ff !important;
          color: #1d4ed8 !important;
          border-radius: 0px !important;
        }
        .custom-calendar-wrapper .rdp-range_start .rdp-day_button {
          background-color: #1867FF !important;
          color: white !important;
          border-radius: 9999px !important;
          font-weight: 400 !important;
          border: none !important;
        }
        .custom-calendar-wrapper .rdp-range_end .rdp-day_button {
          background-color: #1867FF !important;
          color: white !important;
          border-radius: 9999px !important;
          font-weight: 400 !important;
          border: none !important;
        }
        .custom-calendar-wrapper .rdp-selected .rdp-day_button {
          background-color: #1867FF !important;
          color: white !important;
          font-weight: 400 !important;
          border-radius: 9999px !important;
          border: none !important;
        }
        .custom-calendar-wrapper .rdp-selected {
          background-color: transparent !important;
        }
        .custom-calendar-wrapper .rdp-day_button:hover:not(.rdp-range_start):not(.rdp-range_end):not(.rdp-range_middle) {
          background-color: #f1f5f9;
          color: #0f172a;
        }
        .custom-calendar-wrapper .rdp-root .rdp-nav {
          position: absolute;
          right: 12px;
          top: 8px;
          display: flex;
          gap: 8px;
          z-index: 20;
        }
        .custom-calendar-wrapper .rdp-button_next,
        .custom-calendar-wrapper .rdp-button_previous {
          position: static !important;
          width: 28px !important;
          height: 28px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          background: white !important;
          border: 1px solid #e2e8f0 !important;
          border-radius: 8px !important;
          color: #1867FF !important;
          cursor: pointer !important;
          transition: all 120ms ease !important;
        }
        .custom-calendar-wrapper .rdp-button_next:hover,
        .custom-calendar-wrapper .rdp-button_previous:hover {
          background: #f8fafc !important;
          border-color: #cbd5e1 !important;
        }
      `}} />

      {/* Top Header */}
      <header className="min-h-[64px] lg:h-[72px] px-4 sm:px-6 lg:px-8 py-3 lg:py-0 flex flex-wrap items-center bg-bg-surface justify-between gap-3 shrink-0 border-b border-border-default z-20 relative">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <h1 className="text-[24px] leading-[30px] sm:text-[24px] leading-[30px] font-normal tracking-tight text-text-primary">Reports</h1>
        </div>
        <button 
          onClick={handleDownloadCSV}
          className="flex h-[40px] items-center gap-1.5 rounded-full bg-primary px-4 sm:px-5 text-[13px] sm:text-[14px] font-normal text-white transition-all hover:bg-primary-dark active:scale-95 cursor-pointer shadow-sm shadow-primary/10 hover:shadow-md shrink-0 whitespace-nowrap"
          title="Download complete CSV report"
        >
          <Download className="w-4 h-4" />
          <span>Download report</span>
        </button>
      </header>

      {/* Main Body */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-5 sm:gap-6 custom-scrollbar">
        
        {/* ─── SECTION 1: SEARCH & FILTER BAR (Canonical Socionix Design) ─────────────── */}
        <div className="bg-bg-surface border border-border-default/90 rounded-[20px] p-3 px-3.5 sm:px-4 shadow-2xs relative z-40 flex flex-col gap-3">
          
          {/* Top Row: Search (Above Filters) + Date Range */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border-default">
            
            {/* Search Dealer Name or Code */}
            <div className="relative flex-1 min-w-[200px] sm:min-w-[240px] max-w-[440px]">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
              <input
                type="text"
                placeholder="Search dealer name or code..."
                value={searchName}
                onChange={(e) => { setSearchName(e.target.value); setCurrentPage(1); }}
                className={`w-full h-[40px] pl-10 pr-8 text-[13px] font-normal rounded-xl border outline-none transition-all placeholder:text-text-tertiary ${
                  searchName
                    ? 'border-primary/40 text-primary bg-primary-container/40 ring-2 ring-primary/10'
                    : 'border-border-default/80 text-text-primary bg-bg-surface hover:border-border-emphasis focus:border-primary focus:ring-2 focus:ring-primary/10'
                }`}
              />
              {searchName && (
                <button 
                  type="button"
                  onClick={() => setSearchName('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-secondary p-0.5 rounded cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Right: Date Range Selector */}
            <div className="flex items-center gap-2.5 shrink-0">
              
              {/* Date Range Button */}
              <div className="relative" ref={calendarRef}>
                <button
                  type="button"
                  onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                  className={`flex h-[40px] items-center justify-between gap-2.5 px-3.5 rounded-xl border socionix-filter-font transition-all cursor-pointer select-none whitespace-nowrap ${
                    range?.from || datePreset !== 'Select Period'
                      ? 'bg-primary-container/90 border-primary/40 text-primary shadow-2xs'
                      : 'bg-bg-surface border-border-default/80 text-text-primary hover:bg-bg-surface-secondary/80 hover:border-border-emphasis'
                  }`}
                >
                  <Calendar className="w-4 h-4 text-primary shrink-0" />
                  <span className="font-normal socionix-filter-font">
                    {range?.from ? (
                      range.to ? (
                        `${format(range.from, 'dd MMM yyyy')} - ${format(range.to, 'dd MMM yyyy')}`
                      ) : (
                        format(range.from, 'dd MMM yyyy')
                      )
                    ) : (
                      datePreset === 'Select Period' ? 'Date Range: All Time' : datePreset
                    )}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 text-text-tertiary shrink-0 transition-transform duration-200 ${isCalendarOpen ? 'rotate-180 text-primary' : ''}`} />
                </button>

                {/* Calendar Dropdown Popover */}
                {isCalendarOpen && (
                  <div className="absolute top-full left-0 sm:left-auto sm:right-0 mt-2 bg-bg-surface border border-border-default shadow-lg rounded-[20px] z-50 p-4 custom-calendar-wrapper flex flex-col w-[min(340px,calc(100vw-2rem))] sm:min-w-[340px]">
                    <div className="flex items-center justify-between pb-3 mb-2 border-b border-border-default">
                      <span className="text-[13px] font-normal text-text-primary uppercase tracking-wider">Select Date Range</span>
                      <button 
                        type="button"
                        onClick={() => setIsCalendarOpen(false)}
                        className="text-text-tertiary hover:text-text-secondary p-1 rounded cursor-pointer"
                      >
                        <X size={15} />
                      </button>
                    </div>

                    {/* Quick Presets */}
                    <div className="flex flex-wrap gap-1.5 mb-3.5">
                      {['Jun\' 2026', 'Last 30 Days', 'Last 7 Days', 'All Time'].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleSelectDatePreset(preset)}
                          className={`px-3 py-1.5 rounded-lg text-[12px] font-normal transition-all cursor-pointer ${
                            datePreset === preset && !range
                              ? 'bg-primary-light text-white shadow-xs'
                              : 'bg-bg-surface-secondary text-text-secondary hover:bg-border-default'
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>

                    <DayPicker
                      mode="range"
                      selected={range}
                      onSelect={(newRange) => {
                        setRange(newRange);
                        setDatePreset('Custom Range');
                        setCurrentPage(1);
                      }}
                      numberOfMonths={1}
                      pagedNavigation
                      className="text-[13px]"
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
                    
                    <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-border-default shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setRange(undefined);
                          setDatePreset('Select Period');
                          setIsCalendarOpen(false);
                          setCurrentPage(1);
                        }}
                        className="px-3.5 py-1.5 text-[12px] font-normal text-text-secondary hover:bg-bg-surface-secondary rounded-lg cursor-pointer transition-colors"
                      >
                        Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsCalendarOpen(false)}
                        className="px-4 py-1.5 bg-primary-light text-white text-[12px] font-normal rounded-lg hover:bg-[#2563EB] cursor-pointer transition-colors shadow-sm"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>

          {/* Bottom Row: Filter Sequence (Platform -> Zones -> Regions -> Dealer Group -> Dealer -> Apply -> Clear) */}
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-2.5 w-full">
            
            {/* 1. Platform (First) */}
            {renderFilterDropdown('Platform', stagedPlatform, platformOptions, 'platform', setStagedPlatform)}
            
            {/* 2. Zones */}
            {renderFilterDropdown('Zones', stagedZone, zoneOptions, 'zone', setStagedZone)}
            
            {/* 4. Regions */}
            {renderFilterDropdown('Regions', stagedRegion, regionOptions, 'region', setStagedRegion)}
            
            {/* 5. Dealer Group */}
            {renderFilterDropdown('Dealer Group', stagedDealerGroup, dealerGroupOptions, 'dealerGroup', setStagedDealerGroup)}
            
            {/* 6. Dealer */}
            {renderFilterDropdown('Dealer', stagedDealer, dealerOptions, 'dealer', setStagedDealer)}

            {/* Action Buttons: Apply & Clear */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleApplyFilters}
                className="h-[40px] px-4 bg-primary hover:bg-primary-dark active:scale-[0.98] text-white socionix-filter-font rounded-xl shadow-2xs transition-all cursor-pointer"
              >
                Apply
              </button>
              <button
                type="button"
                onClick={handleClearFilters}
                className="h-[40px] px-4 bg-bg-surface border border-border-default/80 hover:bg-bg-surface-secondary hover:border-border-emphasis active:scale-[0.98] text-text-secondary socionix-filter-font rounded-xl transition-all cursor-pointer"
              >
                Clear
              </button>
            </div>

          </div>

        </div>

        {/* ─── SECTION 2: CLEAN, SPACIOUS & UNDERSTANDABLE KPI SECTION ───────── */}
        <div className="flex flex-col gap-3.5">
          
          {/* Tier 1: 4 Core Performance Metrics (Roomy 4-Column Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* KPI 1: Total Posts */}
            <div className="bg-bg-surface border border-border-default rounded-[20px] p-5 shadow-xs hover:shadow-md hover:border-primary/25 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-normal text-text-secondary uppercase tracking-wider">
                    Total Posts
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-primary-container text-primary flex items-center justify-center border border-primary-container group-hover:scale-110 transition-transform">
                    <BarChart3 size={18} />
                  </div>
                </div>
                <div className="text-[25px] font-normal text-text-primary leading-none tracking-tight">
                  {kpiStats.totalPosts.toLocaleString()}
                </div>
              </div>
              {/* Previous Month data in small font size - clean single line */}
              <div className="mt-4 pt-3 border-t border-border-default flex items-center justify-between text-[12px]">
                <span className="text-text-tertiary font-normal">vs Prev. Month:</span>
                <div className="flex items-center gap-2 font-normal text-text-secondary">
                  <span>{kpiStats.prevPosts.toLocaleString()}</span>
                  <span className="text-[11px] font-normal text-on-success-container bg-success-container border border-success/25 px-2 py-0.5 rounded-full">
                    {getPercentageChange(kpiStats.totalPosts, kpiStats.prevPosts)}
                  </span>
                </div>
              </div>
            </div>

            {/* KPI 2: Total Reach */}
            <div className="bg-bg-surface border border-border-default rounded-[20px] p-5 shadow-xs hover:shadow-md hover:border-warning/30 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-normal text-text-secondary uppercase tracking-wider">
                    Post Reach
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-warning-container text-on-warning-container flex items-center justify-center border border-warning-container group-hover:scale-110 transition-transform">
                    <Eye size={18} />
                  </div>
                </div>
                <div className="text-[25px] font-normal text-text-primary leading-none tracking-tight">
                  {kpiStats.postReach.toLocaleString()}
                </div>
              </div>
              {/* Previous Month data in small font size - clean single line */}
              <div className="mt-4 pt-3 border-t border-border-default flex items-center justify-between text-[12px]">
                <span className="text-text-tertiary font-normal">vs Prev. Month:</span>
                <div className="flex items-center gap-2 font-normal text-text-secondary">
                  <span>{kpiStats.prevReach.toLocaleString()}</span>
                  <span className="text-[11px] font-normal text-on-success-container bg-success-container border border-success/25 px-2 py-0.5 rounded-full">
                    {getPercentageChange(kpiStats.postReach, kpiStats.prevReach)}
                  </span>
                </div>
              </div>
            </div>

            {/* KPI 3: Total Engagements */}
            <div className="bg-bg-surface border border-border-default rounded-[20px] p-5 shadow-xs hover:shadow-md hover:border-purple-200 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-normal text-text-secondary uppercase tracking-wider">
                    Total Engagements
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100 group-hover:scale-110 transition-transform">
                    <Activity size={18} />
                  </div>
                </div>
                <div className="text-[25px] font-normal text-text-primary leading-none tracking-tight">
                  {kpiStats.totalEngagements.toLocaleString()}
                </div>
              </div>
              {/* Previous Month data in small font size - clean single line */}
              <div className="mt-4 pt-3 border-t border-border-default flex items-center justify-between text-[12px]">
                <span className="text-text-tertiary font-normal">vs Prev. Month:</span>
                <div className="flex items-center gap-2 font-normal text-text-secondary">
                  <span>{kpiStats.prevEngagements.toLocaleString()}</span>
                  <span className="text-[11px] font-normal text-on-success-container bg-success-container border border-success/25 px-2 py-0.5 rounded-full">
                    {getPercentageChange(kpiStats.totalEngagements, kpiStats.prevEngagements)}
                  </span>
                </div>
              </div>
            </div>

            {/* KPI 4: Total Followers */}
            <div className="bg-bg-surface border border-border-default rounded-[20px] p-5 shadow-xs hover:shadow-md hover:border-cyan-200 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-normal text-text-secondary uppercase tracking-wider">
                    Total Followers
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center border border-cyan-100 group-hover:scale-110 transition-transform">
                    <Users size={18} />
                  </div>
                </div>
                <div className="text-[25px] font-normal text-text-primary leading-none tracking-tight">
                  {kpiStats.totalFollowers.toLocaleString()}
                </div>
              </div>
              {/* Previous Month data in small font size - clean single line */}
              <div className="mt-4 pt-3 border-t border-border-default flex items-center justify-between text-[12px]">
                <span className="text-text-tertiary font-normal">vs Prev. Month:</span>
                <div className="flex items-center gap-2 font-normal text-text-secondary">
                  <span>{kpiStats.prevFollowers.toLocaleString()}</span>
                  <span className="text-[11px] font-normal text-on-success-container bg-success-container border border-success/25 px-2 py-0.5 rounded-full">
                    {getPercentageChange(kpiStats.totalFollowers, kpiStats.prevFollowers)}
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Tier 2: 3 Engagement Interaction Breakdown Metrics (Spacious 3-Column Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* KPI 5: Likes & Reactions */}
            <div className="bg-bg-surface border border-border-default rounded-[20px] p-5 shadow-xs hover:shadow-md hover:border-error/30 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-normal text-text-secondary uppercase tracking-wider">
                    Post Likes & Reactions
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-error-container text-error flex items-center justify-center border border-error-container group-hover:scale-110 transition-transform">
                    <Heart size={18} />
                  </div>
                </div>
                <div className="text-[25px] font-normal text-text-primary leading-none tracking-tight">
                  {kpiStats.postLikes.toLocaleString()}
                </div>
              </div>
              {/* Previous Month data in small font size - clean single line */}
              <div className="mt-4 pt-3 border-t border-border-default flex items-center justify-between text-[12px]">
                <span className="text-text-tertiary font-normal">vs Prev. Month:</span>
                <div className="flex items-center gap-2 font-normal text-text-secondary">
                  <span>{kpiStats.prevLikes.toLocaleString()}</span>
                  <span className="text-[11px] font-normal text-on-success-container bg-success-container border border-success/25 px-2 py-0.5 rounded-full">
                    {getPercentageChange(kpiStats.postLikes, kpiStats.prevLikes)}
                  </span>
                </div>
              </div>
            </div>

            {/* KPI 6: Post Comments */}
            <div className="bg-bg-surface border border-border-default rounded-[20px] p-5 shadow-xs hover:shadow-md hover:border-success/25 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-normal text-text-secondary uppercase tracking-wider">
                    Post Comments
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-success-container text-success-dark flex items-center justify-center border border-success-container group-hover:scale-110 transition-transform">
                    <MessageCircle size={18} />
                  </div>
                </div>
                <div className="text-[25px] font-normal text-text-primary leading-none tracking-tight">
                  {kpiStats.postComments.toLocaleString()}
                </div>
              </div>
              {/* Previous Month data in small font size - clean single line */}
              <div className="mt-4 pt-3 border-t border-border-default flex items-center justify-between text-[12px]">
                <span className="text-text-tertiary font-normal">vs Prev. Month:</span>
                <div className="flex items-center gap-2 font-normal text-text-secondary">
                  <span>{kpiStats.prevComments.toLocaleString()}</span>
                  <span className="text-[11px] font-normal text-on-success-container bg-success-container border border-success/25 px-2 py-0.5 rounded-full">
                    {getPercentageChange(kpiStats.postComments, kpiStats.prevComments)}
                  </span>
                </div>
              </div>
            </div>

            {/* KPI 7: Post Shares */}
            <div className="bg-bg-surface border border-border-default rounded-[20px] p-5 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-normal text-text-secondary uppercase tracking-wider">
                    Post Shares
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100 group-hover:scale-110 transition-transform">
                    <Share2 size={18} />
                  </div>
                </div>
                <div className="text-[25px] font-normal text-text-primary leading-none tracking-tight">
                  {kpiStats.postShares.toLocaleString()}
                </div>
              </div>
              {/* Previous Month data in small font size - clean single line */}
              <div className="mt-4 pt-3 border-t border-border-default flex items-center justify-between text-[12px]">
                <span className="text-text-tertiary font-normal">vs Prev. Month:</span>
                <div className="flex items-center gap-2 font-normal text-text-secondary">
                  <span>{kpiStats.prevShares.toLocaleString()}</span>
                  <span className="text-[11px] font-normal text-on-success-container bg-success-container border border-success/25 px-2 py-0.5 rounded-full">
                    {getPercentageChange(kpiStats.postShares, kpiStats.prevShares)}
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* ─── SECTION 3: ENGAGEMENT RATE BREAKDOWN (Above Data Table) ─────────── */}
        <div className="bg-bg-surface border border-border-default rounded-[20px] p-6 shadow-xs flex flex-col gap-5">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <h2 className="text-[16px] font-normal text-text-primary tracking-tight">Engagement rate</h2>
              <span className="text-[12px] font-normal text-primary bg-primary-container px-2.5 py-0.5 rounded-full border border-primary/25">
                {periodBadgeText}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Platform Switcher (Instagram and Facebook tabs only) */}
              <div className="flex items-center p-0.5 bg-bg-surface-secondary rounded-lg border border-border-default text-[12px] font-normal">
                <button
                  type="button"
                  onClick={() => setFormatPlatformTab('Instagram')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all cursor-pointer ${
                    formatPlatformTab === 'Instagram' 
                      ? 'bg-bg-surface text-[#e1306c] shadow-2xs font-normal' 
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e1306c]" />
                  <span>Instagram</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormatPlatformTab('Facebook')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all cursor-pointer ${
                    formatPlatformTab === 'Facebook' 
                      ? 'bg-bg-surface text-[#1877f2] shadow-2xs font-normal' 
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1877f2]" />
                  <span>Facebook</span>
                </button>
              </div>
            </div>
          </div>

          {/* Formats Progress Rows */}
          <div className="flex flex-col gap-3.5">
            {erByFormatData.map((item) => {
              // Calculate width against standard 6.0% ceiling so 5.39% reaches ~90%
              const maxRate = Math.max(...erByFormatData.map(f => f.rate), 6.0);
              const barWidthPercent = Math.min((item.rate / maxRate) * 100, 100);

              return (
                <div 
                  key={item.id} 
                  className="flex items-center gap-4 text-[13px] py-1 px-2 rounded-xl hover:bg-bg-surface-secondary/80 transition-colors group"
                  title={`${item.platformBadge} ${item.format} • Count: ${item.count} • ER: ${item.rate.toFixed(2)}%`}
                >
                  {/* Left Label: Platform Badge + Format Name + Count */}
                  <div className="flex items-center gap-2.5 w-[170px] sm:w-[195px] shrink-0">
                    <span 
                      className={`w-[22px] h-[22px] rounded-md flex items-center justify-center text-[10px] font-normal text-white shrink-0 shadow-2xs ${item.badgeBg}`}
                    >
                      {item.platformBadge}
                    </span>
                    <span className="font-normal text-text-primary text-[14px]">
                      {item.format}
                    </span>
                    <span className="text-[12px] text-text-tertiary font-normal ml-0.5">
                      {item.count}
                    </span>
                  </div>

                  {/* Middle Progress Track & Bar */}
                  <div className="flex-1 h-[8px] bg-bg-surface-secondary rounded-full overflow-hidden relative border border-border-default/50">
                    <div 
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{ 
                        width: `${barWidthPercent}%`, 
                        backgroundColor: item.color 
                      }} 
                    />
                  </div>

                  {/* Right Percentage */}
                  <div className="w-[60px] text-right text-[14px] font-normal text-text-primary shrink-0 font-mono">
                    {item.rate.toFixed(2)}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ─── SECTION 4: EXPANDED COLUMNS & ROOMY DATA TABLE ───────────────── */}
        <div className="bg-bg-surface border border-border-default rounded-[20px] shadow-sm overflow-hidden flex flex-col shrink-0 min-h-[580px]">
          <div className="w-full overflow-x-auto relative flex-1 min-h-[500px] table-scroll-container">
            <table className="w-full reports-table text-left text-[13px] min-w-max">
              
              {/* Table Header with Roomy Sortable Columns & No Truncation */}
              <thead className="bg-bg-page border-b border-border-default sticky top-0 z-20">
                <tr>
                  {reportColumns.map((col) => {
                    const isActive = sortKey === col.key;
                    return (
                      <th
                        key={col.key}
                        onClick={() => handleSort(col.key)}
                        aria-sort={isActive ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'}
                        title={`Sort by ${col.label}`}
                        className={`${col.thClassName} cursor-pointer select-none hover:bg-bg-surface-secondary/90 transition-colors group/th`}
                      >
                        <div className={`inline-flex items-center gap-1 whitespace-nowrap ${col.align === 'center' ? 'justify-center' : ''}`}>
                          <span className={isActive ? 'text-primary' : ''}>{col.label}</span>
                          {isActive ? (
                            sortDirection === 'asc' ? (
                              <ArrowUp className="w-3.5 h-3.5 text-primary shrink-0" />
                            ) : (
                              <ArrowDown className="w-3.5 h-3.5 text-primary shrink-0" />
                            )
                          ) : (
                            <ArrowUpDown className="w-3 h-3 text-text-tertiary/80 group-hover/th:text-text-secondary shrink-0 transition-colors" />
                          )}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              
              {/* Table Body with Roomy Columns & Full Text Display */}
              <tbody className="divide-y divide-[#E2E8F0] text-text-secondary font-normal">
                {paginatedData.length > 0 ? (
                  paginatedData.map((row) => (
                    <tr key={row.sNo} className="group hover:bg-bg-surface-secondary transition-colors">
                      {/* Sticky columns: S.No, Dealer Outlet, Dealer Code, Zone, Region */}
                      <td className="sticky left-0 bg-bg-surface group-hover:bg-bg-page transition-colors px-4 py-4 text-center border-r border-border-default text-text-tertiary font-normal z-10 w-[60px] min-w-[60px] max-w-[60px]">
                        {row.sNo}
                      </td>
                      <td className="sticky left-[60px] bg-bg-surface group-hover:bg-bg-page transition-colors px-6 py-4 border-r border-border-default text-text-primary font-normal z-10 whitespace-nowrap w-[260px] min-w-[260px] max-w-[260px]">
                        {row.dealerOutlet}
                      </td>
                      <td className="sticky left-[320px] bg-bg-surface group-hover:bg-bg-page transition-colors px-6 py-4 border-r border-border-default text-text-secondary z-10 font-mono text-[13px] w-[110px] min-w-[110px] max-w-[110px]">
                        {row.dealerCode}
                      </td>
                      <td className="sticky left-[430px] bg-bg-surface group-hover:bg-bg-page transition-colors px-6 py-4 border-r border-border-default text-text-secondary z-10 w-[100px] min-w-[100px] max-w-[100px]">
                        {row.zone}
                      </td>
                      <td className="sticky left-[530px] bg-bg-surface group-hover:bg-bg-page transition-colors px-6 py-4 border-r-2 border-border-emphasis text-text-secondary z-10 shadow-[4px_0_8px_-4px_rgba(0,0,0,0.08)] font-normal w-[110px] min-w-[110px] max-w-[110px]">
                        {row.region}
                      </td>

                      {/* State & Platform Columns */}
                      <td className="px-6 py-4 border-r border-border-default text-text-secondary font-normal whitespace-nowrap">{row.state}</td>
                      <td className="px-6 py-4 border-r border-border-default whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-normal ${
                          row.platform === 'Facebook'
                            ? 'bg-primary-container text-primary border border-primary/25'
                            : 'bg-pink-50 text-pink-700 border border-pink-200'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${row.platform === 'Facebook' ? 'bg-primary' : 'bg-pink-600'}`} />
                          {row.platform}
                        </span>
                      </td>

                      {/* Horizontally scrolling data cells */}
                      <td className="px-6 py-4 border-r border-border-default font-mono text-[12px] text-text-secondary">{row.pageId}</td>
                      <td className="px-6 py-4 border-r border-border-default">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-normal ${
                          row.status === 'Active' 
                            ? 'bg-success-container text-on-success-container border border-success/25' 
                            : 'bg-bg-surface-secondary text-text-secondary border border-border-default'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 border-r border-border-default text-text-secondary whitespace-nowrap">{row.period}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center font-normal text-text-primary">{row.publishedPost}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.publishedStaticPost}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.publishedVideoPost}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.publishedStoryPost}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.dealerPublishedPosts}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.adminPublishedPosts}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.sentForApproval}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.rejectedPost}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.approvedPost}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.awaitingApproval}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center font-normal text-text-primary">{row.totalPagePost}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-error font-normal">{row.totalFailedPost}</td>
                      
                      {/* Metric Values */}
                      <td className="px-6 py-4 border-r border-border-default text-center font-normal text-text-primary">{row.totalFollowers.toLocaleString()}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.netFollowers}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center font-normal text-text-primary">{row.reach.toLocaleString()}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center font-normal text-text-primary">{row.engagements.toLocaleString()}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.likes.toLocaleString()}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.comments.toLocaleString()}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.shares.toLocaleString()}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary font-normal">{row.prevMonthPosts}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.newFollowersPaid}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.newFollowersOrganic}</td>
                      <td className="px-6 py-4 border-r border-border-default text-center text-text-secondary">{row.reachPaid.toLocaleString()}</td>
                      <td className="px-6 py-4 border-r border-transparent text-center text-text-secondary">{row.reachOrganic.toLocaleString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={35} className="py-20 text-center text-text-tertiary">
                      <div className="flex flex-col items-center justify-center">
                        <FileSpreadsheet className="w-10 h-10 text-text-tertiary mb-3" />
                        <h4 className="text-[14px] font-normal text-text-secondary">No matching reports found</h4>
                        <p className="text-[12px] text-text-tertiary mt-1">Try relaxing your search terms or filter selection.</p>
                        <button
                          onClick={handleClearAllFilters}
                          className="mt-4 px-4 py-2 bg-primary-container text-primary text-[12px] font-normal rounded-xl border border-primary/25 hover:bg-primary-container transition-colors cursor-pointer"
                        >
                          Clear All Filters
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="h-[64px] px-6 border-t border-border-default bg-bg-surface flex items-center justify-between shrink-0">
            <div className="text-[12px] text-text-secondary font-normal">
              Showing <span className="font-normal text-text-primary">{filteredData.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}</span> to <span className="font-normal text-text-primary">{Math.min(currentPage * itemsPerPage, filteredData.length)}</span> of <span className="font-normal text-text-primary">{filteredData.length}</span> reports
            </div>

            <div className="flex items-center gap-1.5">
              {/* First Page */}
              <button
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
                className="w-8 h-8 rounded-lg border border-border-default flex items-center justify-center text-text-secondary hover:bg-bg-surface-secondary hover:text-text-secondary disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-text-secondary transition-colors cursor-pointer"
                title="First page"
              >
                <ChevronsLeft className="w-4 h-4" />
              </button>

              {/* Prev Page */}
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="w-8 h-8 rounded-lg border border-border-default flex items-center justify-center text-text-secondary hover:bg-bg-surface-secondary hover:text-text-secondary disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-text-secondary transition-colors cursor-pointer"
                title="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Page Number Buttons */}
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                const active = pageNum === currentPage;
                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-8 h-8 rounded-lg text-[13px] font-normal transition-all cursor-pointer ${
                      active 
                        ? 'bg-primary text-white shadow-md shadow-[#1867FF]/20 border border-primary' 
                        : 'border border-border-default text-text-secondary hover:bg-bg-surface-secondary hover:text-text-primary'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {/* Next Page */}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="w-8 h-8 rounded-lg border border-border-default flex items-center justify-center text-text-secondary hover:bg-bg-surface-secondary hover:text-text-secondary disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-text-secondary transition-colors cursor-pointer"
                title="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Last Page */}
              <button
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
                className="w-8 h-8 rounded-lg border border-border-default flex items-center justify-center text-text-secondary hover:bg-bg-surface-secondary hover:text-text-secondary disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-text-secondary transition-colors cursor-pointer"
                title="Last page"
              >
                <ChevronsRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
