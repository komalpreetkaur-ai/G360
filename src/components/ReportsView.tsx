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
  Hash,
  RotateCcw,
  SlidersHorizontal,
  X,
  TrendingUp,
  TrendingDown,
  Check,
  Layers,
  Sparkles
} from 'lucide-react';
import { DayPicker, DateRange } from 'react-day-picker';
import 'react-day-picker/style.css';
import { format } from 'date-fns';

export interface ReportRow {
  sNo: number;
  dealerOutlet: string;
  dealerName: string;
  dealerCode: string;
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

  // 2. Outlet Name
  const [selectedOutlet, setSelectedOutlet] = useState<string>('All Outlets');

  // 3. Region
  const [selectedRegion, setSelectedRegion] = useState<string>('All Regions');

  // 4. State
  const [selectedState, setSelectedState] = useState<string>('All States');

  // 5. Dealer Code
  const [searchCode, setSearchCode] = useState<string>('');

  // 6. Dealer Name
  const [searchName, setSearchName] = useState<string>('');

  // 7. Platform (Facebook, Instagram, etc.)
  const [selectedPlatform, setSelectedPlatform] = useState<string>('All Platforms');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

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
  const outletOptions = useMemo(() => {
    const list = Array.from(new Set(mockReportData.map(r => r.dealerOutlet))).sort();
    return ['All Outlets', ...list];
  }, []);

  const regionOptions = ['All Regions', 'Delhi', 'Bangalore', 'Kolkata', 'Mumbai'];
  const stateOptions = ['All States', 'Delhi NCR', 'Karnataka', 'West Bengal', 'Maharashtra'];
  const platformOptions = ['All Platforms', 'Facebook', 'Instagram'];

  // Check if any filter is active
  const hasActiveFilters = Boolean(
    range?.from || 
    datePreset !== 'Select Period' ||
    selectedOutlet !== 'All Outlets' || 
    selectedRegion !== 'All Regions' || 
    selectedState !== 'All States' || 
    searchCode || 
    searchName || 
    selectedPlatform !== 'All Platforms'
  );

  // Clear all filters handler
  const handleClearAllFilters = () => {
    setRange(undefined);
    setDatePreset('Select Period');
    setSelectedOutlet('All Outlets');
    setSelectedRegion('All Regions');
    setSelectedState('All States');
    setSearchCode('');
    setSearchName('');
    setSelectedPlatform('All Platforms');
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
    return mockReportData.filter(row => {
      // 1. Dealer Name Filter (Matches dealerName or dealerOutlet)
      if (searchName && !row.dealerName.toLowerCase().includes(searchName.toLowerCase()) && !row.dealerOutlet.toLowerCase().includes(searchName.toLowerCase())) {
        return false;
      }
      // 2. Dealer Code Filter
      if (searchCode && !row.dealerCode.includes(searchCode)) {
        return false;
      }
      // 3. Outlet Name Filter
      if (selectedOutlet !== 'All Outlets' && row.dealerOutlet !== selectedOutlet) {
        return false;
      }
      // 4. Region Filter
      if (selectedRegion !== 'All Regions' && row.region !== selectedRegion) {
        return false;
      }
      // 5. State Filter
      if (selectedState !== 'All States' && row.state !== selectedState) {
        return false;
      }
      // 6. Platform Filter
      if (selectedPlatform !== 'All Platforms' && row.platform !== selectedPlatform) {
        return false;
      }
      // 7. Date Range Filter
      if (range && range.from) {
        const periodDate = parsePeriod(row.period);
        const periodTime = periodDate.getTime();
        const fromDate = new Date(range.from.getFullYear(), range.from.getMonth(), 1);
        const fromTime = fromDate.getTime();
        
        if (range.to) {
          const toDate = new Date(range.to.getFullYear(), range.to.getMonth(), 1);
          const toTime = toDate.getTime();
          if (periodTime < fromTime || periodTime > toTime) {
            return false;
          }
        } else {
          if (periodTime !== fromTime) {
            return false;
          }
        }
      }
      return true;
    });
  }, [searchName, searchCode, selectedOutlet, selectedRegion, selectedState, selectedPlatform, range]);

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

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [filteredData, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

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

    const rows = filteredData.map(row => [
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
    <div className="flex-1 flex flex-col min-w-0 bg-[#F8FAFC] overflow-hidden select-none font-sans">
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
          font-weight: 700;
          color: #334155;
          text-align: left;
          margin-left: 10px;
          margin-bottom: 2px;
          text-transform: capitalize;
        }
        .custom-calendar-wrapper .rdp-weekday {
          font-size: 10.5px;
          font-weight: 700;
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
          font-weight: 500;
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
          font-weight: 700 !important;
          border: none !important;
        }
        .custom-calendar-wrapper .rdp-range_end .rdp-day_button {
          background-color: #1867FF !important;
          color: white !important;
          border-radius: 9999px !important;
          font-weight: 700 !important;
          border: none !important;
        }
        .custom-calendar-wrapper .rdp-selected .rdp-day_button {
          background-color: #1867FF !important;
          color: white !important;
          font-weight: 700 !important;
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
      <header className="h-[72px] px-8 flex items-center bg-white justify-between shrink-0 border-b border-[#E2E8F0] z-20 relative">
        <div className="flex items-center gap-3">
          <h1 className="text-[20px] font-bold tracking-tight text-[#0F172A]">Reports</h1>
          <span className="text-[11.5px] font-bold px-3 py-1 rounded-full bg-blue-50 text-[#1867FF] border border-blue-200">
            Performance Overview
          </span>
        </div>
        <button 
          onClick={handleDownloadCSV}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#1867FF] hover:bg-[#0E57E8] text-white text-[13px] font-semibold rounded-xl active:scale-[0.98] transition-all shadow-md shadow-[#1867FF]/20 cursor-pointer shrink-0"
          title="Download complete CSV report"
        >
          <Download className="w-4 h-4" />
          <span>Download report</span>
        </button>
      </header>

      {/* Main Body */}
      <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6 custom-scrollbar">
        
        {/* ─── SECTION 1: CLEAN & SPACIOUS FILTERS CARD ─────────────────────── */}
        <div className="bg-white border border-[#E2E8F0] rounded-[22px] p-5 shadow-xs relative z-40">
          <div className="flex flex-col gap-4">
            
            {/* Top Toolbar: Search Filters + Date Range + Reset */}
            <div className="flex flex-wrap items-center justify-between gap-3.5 pb-4 border-b border-slate-100">
              
              {/* Left: Search by Dealer Name and Dealer Code */}
              <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[280px]">
                
                {/* Search Dealer Name */}
                <div className="relative flex-1 min-w-[200px] max-w-[340px]">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search dealer name..."
                    value={searchName}
                    onChange={(e) => { setSearchName(e.target.value); setCurrentPage(1); }}
                    className={`w-full pl-10 pr-8 py-2.5 text-[13px] font-medium rounded-xl border outline-none transition-all placeholder-slate-400 ${
                      searchName
                        ? 'border-[#1867FF] text-[#1867FF] bg-blue-50/30 ring-2 ring-[#1867FF]/10'
                        : 'border-[#E2E8F0] text-slate-800 bg-white hover:border-slate-300 focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/10'
                    }`}
                  />
                  {searchName && (
                    <button 
                      onClick={() => setSearchName('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                {/* Search Dealer Code */}
                <div className="relative w-[180px]">
                  <Hash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Dealer code..."
                    value={searchCode}
                    onChange={(e) => { setSearchCode(e.target.value); setCurrentPage(1); }}
                    className={`w-full pl-9 pr-8 py-2.5 text-[13px] font-medium rounded-xl border outline-none transition-all placeholder-slate-400 ${
                      searchCode
                        ? 'border-[#1867FF] text-[#1867FF] bg-blue-50/30 ring-2 ring-[#1867FF]/10'
                        : 'border-[#E2E8F0] text-slate-800 bg-white hover:border-slate-300 focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/10'
                    }`}
                  />
                  {searchCode && (
                    <button 
                      onClick={() => setSearchCode('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

              </div>

              {/* Right: Date Range Selector & Action Buttons */}
              <div className="flex items-center gap-3 shrink-0">
                
                {/* Date Range Button */}
                <div className="relative" ref={calendarRef}>
                  <button
                    type="button"
                    onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                    className={`flex items-center gap-2.5 px-4 py-2.5 text-[13px] font-semibold rounded-xl border transition-all cursor-pointer bg-white ${
                      range?.from || datePreset !== 'Select Period'
                        ? 'border-[#1867FF] text-[#1867FF] bg-blue-50/40 shadow-xs ring-2 ring-[#1867FF]/10'
                        : 'border-[#E2E8F0] text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <Calendar className="w-4 h-4 text-[#1867FF] shrink-0" />
                    <span>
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
                    <ChevronDown className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform ${isCalendarOpen ? 'rotate-180 text-[#1867FF]' : ''}`} />
                  </button>

                  {/* Calendar Dropdown Popover */}
                  {isCalendarOpen && (
                    <div className="absolute top-full right-0 mt-2 bg-white border border-[#E2E8F0] shadow-2xl rounded-[20px] z-50 p-4 custom-calendar-wrapper flex flex-col min-w-[340px]">
                      <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
                        <span className="text-[12.5px] font-bold text-slate-800 uppercase tracking-wider">Select Date Range</span>
                        <button 
                          onClick={() => setIsCalendarOpen(false)}
                          className="text-slate-400 hover:text-slate-600 p-1 rounded cursor-pointer"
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
                            className={`px-3 py-1.5 rounded-lg text-[11.5px] font-bold transition-all cursor-pointer ${
                              datePreset === preset && !range
                                ? 'bg-[#1867FF] text-white shadow-xs'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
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
                      
                      <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-[#E2E8F0] shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setRange(undefined);
                            setDatePreset('Select Period');
                            setIsCalendarOpen(false);
                            setCurrentPage(1);
                          }}
                          className="px-3.5 py-1.5 text-[12px] font-semibold text-slate-500 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
                        >
                          Reset
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsCalendarOpen(false)}
                          className="px-4 py-1.5 bg-[#1867FF] text-white text-[12px] font-bold rounded-lg hover:bg-[#0E57E8] cursor-pointer transition-colors shadow-sm"
                        >
                          Apply
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Reset Filters CTA */}
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleClearAllFilters}
                    className="flex items-center gap-1.5 px-3 py-2 text-[12.5px] font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer border border-rose-200"
                    title="Clear all active filters"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}

              </div>
            </div>

            {/* Bottom Row: Categorical Filter Dropdowns with Room to Breathe */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-0.5">
              
              {/* Filter 1: Outlet Name */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Building2 size={13} className="text-[#1867FF]" />
                  <span>Outlet Name</span>
                </span>
                <div className="relative">
                  <select
                    value={selectedOutlet}
                    onChange={(e) => { setSelectedOutlet(e.target.value); setCurrentPage(1); }}
                    className={`w-full appearance-none pl-3.5 pr-8 py-2.5 text-[13px] font-semibold rounded-xl border bg-white outline-none cursor-pointer transition-all ${
                      selectedOutlet !== 'All Outlets'
                        ? 'border-[#1867FF] text-[#1867FF] bg-blue-50/40 shadow-xs'
                        : 'border-[#E2E8F0] text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {outletOptions.map(o => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Filter 2: Region */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin size={13} className="text-[#1867FF]" />
                  <span>Region</span>
                </span>
                <div className="relative">
                  <select
                    value={selectedRegion}
                    onChange={(e) => { setSelectedRegion(e.target.value); setCurrentPage(1); }}
                    className={`w-full appearance-none pl-3.5 pr-8 py-2.5 text-[13px] font-semibold rounded-xl border bg-white outline-none cursor-pointer transition-all ${
                      selectedRegion !== 'All Regions'
                        ? 'border-[#1867FF] text-[#1867FF] bg-blue-50/40 shadow-xs'
                        : 'border-[#E2E8F0] text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {regionOptions.map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Filter 3: State */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Globe size={13} className="text-[#1867FF]" />
                  <span>State</span>
                </span>
                <div className="relative">
                  <select
                    value={selectedState}
                    onChange={(e) => { setSelectedState(e.target.value); setCurrentPage(1); }}
                    className={`w-full appearance-none pl-3.5 pr-8 py-2.5 text-[13px] font-semibold rounded-xl border bg-white outline-none cursor-pointer transition-all ${
                      selectedState !== 'All States'
                        ? 'border-[#1867FF] text-[#1867FF] bg-blue-50/40 shadow-xs'
                        : 'border-[#E2E8F0] text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {stateOptions.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Filter 4: Platform */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Share2 size={13} className="text-[#1867FF]" />
                  <span>Platform</span>
                </span>
                <div className="relative">
                  <select
                    value={selectedPlatform}
                    onChange={(e) => { setSelectedPlatform(e.target.value); setCurrentPage(1); }}
                    className={`w-full appearance-none pl-3.5 pr-8 py-2.5 text-[13px] font-semibold rounded-xl border bg-white outline-none cursor-pointer transition-all ${
                      selectedPlatform !== 'All Platforms'
                        ? 'border-[#1867FF] text-[#1867FF] bg-blue-50/40 shadow-xs'
                        : 'border-[#E2E8F0] text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {platformOptions.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* ─── SECTION 2: CLEAN, SPACIOUS & UNDERSTANDABLE KPI SECTION ───────── */}
        <div className="flex flex-col gap-3.5">
          
          {/* Tier 1: 4 Core Performance Metrics (Roomy 4-Column Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* KPI 1: Total Posts */}
            <div className="bg-white border border-[#E2E8F0] rounded-[22px] p-5 shadow-xs hover:shadow-md hover:border-blue-200 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider">
                    Total Posts
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1867FF] flex items-center justify-center border border-blue-100 group-hover:scale-110 transition-transform">
                    <BarChart3 size={18} />
                  </div>
                </div>
                <div className="text-[28px] font-black text-slate-900 leading-none tracking-tight">
                  {kpiStats.totalPosts.toLocaleString()}
                </div>
              </div>
              {/* Previous Month data in small font size - clean single line */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11.5px]">
                <span className="text-slate-400 font-medium">vs Prev. Month:</span>
                <div className="flex items-center gap-2 font-bold text-slate-700">
                  <span>{kpiStats.prevPosts.toLocaleString()}</span>
                  <span className="text-[10.5px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    {getPercentageChange(kpiStats.totalPosts, kpiStats.prevPosts)}
                  </span>
                </div>
              </div>
            </div>

            {/* KPI 2: Total Reach */}
            <div className="bg-white border border-[#E2E8F0] rounded-[22px] p-5 shadow-xs hover:shadow-md hover:border-amber-200 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider">
                    Post Reach
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100 group-hover:scale-110 transition-transform">
                    <Eye size={18} />
                  </div>
                </div>
                <div className="text-[28px] font-black text-slate-900 leading-none tracking-tight">
                  {kpiStats.postReach.toLocaleString()}
                </div>
              </div>
              {/* Previous Month data in small font size - clean single line */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11.5px]">
                <span className="text-slate-400 font-medium">vs Prev. Month:</span>
                <div className="flex items-center gap-2 font-bold text-slate-700">
                  <span>{kpiStats.prevReach.toLocaleString()}</span>
                  <span className="text-[10.5px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    {getPercentageChange(kpiStats.postReach, kpiStats.prevReach)}
                  </span>
                </div>
              </div>
            </div>

            {/* KPI 3: Total Engagements */}
            <div className="bg-white border border-[#E2E8F0] rounded-[22px] p-5 shadow-xs hover:shadow-md hover:border-purple-200 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider">
                    Total Engagements
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100 group-hover:scale-110 transition-transform">
                    <Activity size={18} />
                  </div>
                </div>
                <div className="text-[28px] font-black text-slate-900 leading-none tracking-tight">
                  {kpiStats.totalEngagements.toLocaleString()}
                </div>
              </div>
              {/* Previous Month data in small font size - clean single line */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11.5px]">
                <span className="text-slate-400 font-medium">vs Prev. Month:</span>
                <div className="flex items-center gap-2 font-bold text-slate-700">
                  <span>{kpiStats.prevEngagements.toLocaleString()}</span>
                  <span className="text-[10.5px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    {getPercentageChange(kpiStats.totalEngagements, kpiStats.prevEngagements)}
                  </span>
                </div>
              </div>
            </div>

            {/* KPI 4: Total Followers */}
            <div className="bg-white border border-[#E2E8F0] rounded-[22px] p-5 shadow-xs hover:shadow-md hover:border-cyan-200 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider">
                    Total Followers
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center border border-cyan-100 group-hover:scale-110 transition-transform">
                    <Users size={18} />
                  </div>
                </div>
                <div className="text-[28px] font-black text-slate-900 leading-none tracking-tight">
                  {kpiStats.totalFollowers.toLocaleString()}
                </div>
              </div>
              {/* Previous Month data in small font size - clean single line */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11.5px]">
                <span className="text-slate-400 font-medium">vs Prev. Month:</span>
                <div className="flex items-center gap-2 font-bold text-slate-700">
                  <span>{kpiStats.prevFollowers.toLocaleString()}</span>
                  <span className="text-[10.5px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    {getPercentageChange(kpiStats.totalFollowers, kpiStats.prevFollowers)}
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Tier 2: 3 Engagement Interaction Breakdown Metrics (Spacious 3-Column Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* KPI 5: Likes & Reactions */}
            <div className="bg-white border border-[#E2E8F0] rounded-[22px] p-5 shadow-xs hover:shadow-md hover:border-rose-200 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider">
                    Post Likes & Reactions
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center border border-rose-100 group-hover:scale-110 transition-transform">
                    <Heart size={18} />
                  </div>
                </div>
                <div className="text-[28px] font-black text-slate-900 leading-none tracking-tight">
                  {kpiStats.postLikes.toLocaleString()}
                </div>
              </div>
              {/* Previous Month data in small font size - clean single line */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11.5px]">
                <span className="text-slate-400 font-medium">vs Prev. Month:</span>
                <div className="flex items-center gap-2 font-bold text-slate-700">
                  <span>{kpiStats.prevLikes.toLocaleString()}</span>
                  <span className="text-[10.5px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    {getPercentageChange(kpiStats.postLikes, kpiStats.prevLikes)}
                  </span>
                </div>
              </div>
            </div>

            {/* KPI 6: Post Comments */}
            <div className="bg-white border border-[#E2E8F0] rounded-[22px] p-5 shadow-xs hover:shadow-md hover:border-emerald-200 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider">
                    Post Comments
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 group-hover:scale-110 transition-transform">
                    <MessageCircle size={18} />
                  </div>
                </div>
                <div className="text-[28px] font-black text-slate-900 leading-none tracking-tight">
                  {kpiStats.postComments.toLocaleString()}
                </div>
              </div>
              {/* Previous Month data in small font size - clean single line */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11.5px]">
                <span className="text-slate-400 font-medium">vs Prev. Month:</span>
                <div className="flex items-center gap-2 font-bold text-slate-700">
                  <span>{kpiStats.prevComments.toLocaleString()}</span>
                  <span className="text-[10.5px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    {getPercentageChange(kpiStats.postComments, kpiStats.prevComments)}
                  </span>
                </div>
              </div>
            </div>

            {/* KPI 7: Post Shares */}
            <div className="bg-white border border-[#E2E8F0] rounded-[22px] p-5 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider">
                    Post Shares
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100 group-hover:scale-110 transition-transform">
                    <Share2 size={18} />
                  </div>
                </div>
                <div className="text-[28px] font-black text-slate-900 leading-none tracking-tight">
                  {kpiStats.postShares.toLocaleString()}
                </div>
              </div>
              {/* Previous Month data in small font size - clean single line */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11.5px]">
                <span className="text-slate-400 font-medium">vs Prev. Month:</span>
                <div className="flex items-center gap-2 font-bold text-slate-700">
                  <span>{kpiStats.prevShares.toLocaleString()}</span>
                  <span className="text-[10.5px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    {getPercentageChange(kpiStats.postShares, kpiStats.prevShares)}
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* ─── SECTION 3: EXPANDED COLUMNS & ROOMY DATA TABLE ───────────────── */}
        <div className="bg-white border border-[#E2E8F0] rounded-[22px] shadow-sm overflow-hidden flex flex-col shrink-0 min-h-[580px]">
          <div className="w-full overflow-x-auto relative flex-1 min-h-[500px] table-scroll-container">
            <table className="w-full reports-table text-left text-[13px] min-w-max">
              
              {/* Table Header with Roomy Columns & No Truncation */}
              <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] sticky top-0 z-20">
                <tr>
                  {/* Sticky columns in header: S.No (0px), Dealer Outlet (60px), Dealer Code (320px), Zone (430px), Region (530px) */}
                  <th className="sticky left-0 bg-[#F8FAFC] px-4 py-4 font-bold text-slate-600 w-[60px] min-w-[60px] max-w-[60px] text-center border-r border-[#E2E8F0] z-30">
                    S.No
                  </th>
                  <th className="sticky left-[60px] bg-[#F8FAFC] px-6 py-4 font-bold text-slate-700 w-[260px] min-w-[260px] max-w-[260px] border-r border-[#E2E8F0] z-30">
                    Dealer Outlet
                  </th>
                  <th className="sticky left-[320px] bg-[#F8FAFC] px-6 py-4 font-bold text-slate-600 w-[110px] min-w-[110px] max-w-[110px] border-r border-[#E2E8F0] z-30">
                    Dealer Code
                  </th>
                  <th className="sticky left-[430px] bg-[#F8FAFC] px-6 py-4 font-bold text-slate-600 w-[100px] min-w-[100px] max-w-[100px] border-r border-[#E2E8F0] z-30">
                    Zone
                  </th>
                  <th className="sticky left-[530px] bg-[#F8FAFC] px-6 py-4 font-bold text-slate-600 w-[110px] min-w-[110px] max-w-[110px] border-r-2 border-slate-300 z-30 shadow-[4px_0_8px_-4px_rgba(0,0,0,0.08)]">
                    Region
                  </th>
                  
                  {/* Expanded Horizontally Scrolling Columns */}
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[140px] border-r border-[#E2E8F0]">State</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[130px] border-r border-[#E2E8F0]">Platform</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[160px] border-r border-[#E2E8F0]">Page Id</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[110px] border-r border-[#E2E8F0]">Status</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[110px] border-r border-[#E2E8F0]">Period</th>
                  <th className="px-6 py-4 font-bold text-slate-700 min-w-[140px] border-r border-[#E2E8F0] text-center">Published Post</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[160px] border-r border-[#E2E8F0] text-center">Static Posts</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[160px] border-r border-[#E2E8F0] text-center">Video Posts</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[160px] border-r border-[#E2E8F0] text-center">Story Posts</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[170px] border-r border-[#E2E8F0] text-center">Dealer Posts</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[170px] border-r border-[#E2E8F0] text-center">Admin Posts</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[160px] border-r border-[#E2E8F0] text-center">Sent For Approval</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[130px] border-r border-[#E2E8F0] text-center">Rejected Post</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[140px] border-r border-[#E2E8F0] text-center">Approved Post</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[150px] border-r border-[#E2E8F0] text-center">Awaiting Approval</th>
                  <th className="px-6 py-4 font-bold text-slate-700 min-w-[140px] border-r border-[#E2E8F0] text-center">Total Page Post</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[140px] border-r border-[#E2E8F0] text-center">Total Failed Post</th>
                  
                  {/* Expanded Engagement & KPI Specific Columns */}
                  <th className="px-6 py-4 font-bold text-slate-700 min-w-[150px] border-r border-[#E2E8F0] text-center">Total Followers</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[130px] border-r border-[#E2E8F0] text-center">Net Followers</th>
                  <th className="px-6 py-4 font-bold text-slate-700 min-w-[140px] border-r border-[#E2E8F0] text-center">Post Reach</th>
                  <th className="px-6 py-4 font-bold text-slate-700 min-w-[160px] border-r border-[#E2E8F0] text-center">Total Engagements</th>
                  <th className="px-6 py-4 font-bold text-slate-700 min-w-[140px] border-r border-[#E2E8F0] text-center">Likes & Reactions</th>
                  <th className="px-6 py-4 font-bold text-slate-700 min-w-[130px] border-r border-[#E2E8F0] text-center">Comments</th>
                  <th className="px-6 py-4 font-bold text-slate-700 min-w-[130px] border-r border-[#E2E8F0] text-center">Shares</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[150px] border-r border-[#E2E8F0] text-center">Prev. Month Posts</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[160px] border-r border-[#E2E8F0] text-center">New Followers Paid</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[180px] border-r border-[#E2E8F0] text-center">New Followers Organic</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[130px] border-r border-[#E2E8F0] text-center">Reach Paid</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[130px] text-center">Reach Organic</th>
                </tr>
              </thead>
              
              {/* Table Body with Roomy Columns & Full Text Display */}
              <tbody className="divide-y divide-[#E2E8F0] text-[#334155] font-normal">
                {paginatedData.length > 0 ? (
                  paginatedData.map((row) => (
                    <tr key={row.sNo} className="group hover:bg-slate-50 transition-colors">
                      {/* Sticky columns: S.No, Dealer Outlet, Dealer Code, Zone, Region */}
                      <td className="sticky left-0 bg-white group-hover:bg-[#F8FAFC] transition-colors px-4 py-4 text-center border-r border-[#E2E8F0] text-slate-400 font-normal z-10 w-[60px] min-w-[60px] max-w-[60px]">
                        {row.sNo}
                      </td>
                      <td className="sticky left-[60px] bg-white group-hover:bg-[#F8FAFC] transition-colors px-6 py-4 border-r border-[#E2E8F0] text-[#0F172A] font-bold z-10 whitespace-nowrap w-[260px] min-w-[260px] max-w-[260px]">
                        {row.dealerOutlet}
                      </td>
                      <td className="sticky left-[320px] bg-white group-hover:bg-[#F8FAFC] transition-colors px-6 py-4 border-r border-[#E2E8F0] text-slate-500 z-10 font-mono text-[12.5px] w-[110px] min-w-[110px] max-w-[110px]">
                        {row.dealerCode}
                      </td>
                      <td className="sticky left-[430px] bg-white group-hover:bg-[#F8FAFC] transition-colors px-6 py-4 border-r border-[#E2E8F0] text-slate-600 z-10 w-[100px] min-w-[100px] max-w-[100px]">
                        {row.zone}
                      </td>
                      <td className="sticky left-[530px] bg-white group-hover:bg-[#F8FAFC] transition-colors px-6 py-4 border-r-2 border-slate-300 text-slate-600 z-10 shadow-[4px_0_8px_-4px_rgba(0,0,0,0.08)] font-medium w-[110px] min-w-[110px] max-w-[110px]">
                        {row.region}
                      </td>

                      {/* State & Platform Columns */}
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-slate-600 font-medium whitespace-nowrap">{row.state}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-bold ${
                          row.platform === 'Facebook'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-pink-50 text-pink-700 border border-pink-200'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${row.platform === 'Facebook' ? 'bg-blue-600' : 'bg-pink-600'}`} />
                          {row.platform}
                        </span>
                      </td>

                      {/* Horizontally scrolling data cells */}
                      <td className="px-6 py-4 border-r border-[#E2E8F0] font-mono text-[12px] text-slate-500">{row.pageId}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0]">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-bold ${
                          row.status === 'Active' 
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                            : 'bg-slate-100 text-slate-500 border border-slate-200'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-slate-500 whitespace-nowrap">{row.period}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center font-bold text-slate-900">{row.publishedPost}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-600">{row.publishedStaticPost}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-600">{row.publishedVideoPost}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-600">{row.publishedStoryPost}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-600">{row.dealerPublishedPosts}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-600">{row.adminPublishedPosts}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-600">{row.sentForApproval}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-600">{row.rejectedPost}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-600">{row.approvedPost}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-600">{row.awaitingApproval}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center font-bold text-slate-900">{row.totalPagePost}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-rose-500 font-bold">{row.totalFailedPost}</td>
                      
                      {/* Metric Values */}
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center font-bold text-slate-900">{row.totalFollowers.toLocaleString()}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-600">{row.netFollowers}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center font-bold text-slate-900">{row.reach.toLocaleString()}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center font-bold text-slate-900">{row.engagements.toLocaleString()}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-700">{row.likes.toLocaleString()}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-700">{row.comments.toLocaleString()}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-700">{row.shares.toLocaleString()}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-500 font-medium">{row.prevMonthPosts}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-600">{row.newFollowersPaid}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-600">{row.newFollowersOrganic}</td>
                      <td className="px-6 py-4 border-r border-[#E2E8F0] text-center text-slate-600">{row.reachPaid.toLocaleString()}</td>
                      <td className="px-6 py-4 border-r border-transparent text-center text-slate-600">{row.reachOrganic.toLocaleString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={35} className="py-20 text-center text-text-tertiary">
                      <div className="flex flex-col items-center justify-center">
                        <FileSpreadsheet className="w-10 h-10 text-slate-300 mb-3" />
                        <h4 className="text-[14px] font-bold text-slate-700">No matching reports found</h4>
                        <p className="text-[12px] text-slate-400 mt-1">Try relaxing your search terms or filter selection.</p>
                        <button
                          onClick={handleClearAllFilters}
                          className="mt-4 px-4 py-2 bg-blue-50 text-[#1867FF] text-[12px] font-bold rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors cursor-pointer"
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
          <div className="h-[64px] px-6 border-t border-[#E2E8F0] bg-white flex items-center justify-between shrink-0">
            <div className="text-[12px] text-slate-500 font-medium">
              Showing <span className="font-bold text-slate-800">{filteredData.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}</span> to <span className="font-bold text-slate-800">{Math.min(currentPage * itemsPerPage, filteredData.length)}</span> of <span className="font-bold text-slate-800">{filteredData.length}</span> reports
            </div>

            <div className="flex items-center gap-1.5">
              {/* First Page */}
              <button
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
                className="w-8 h-8 rounded-lg border border-[#E2E8F0] flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate-500 transition-colors cursor-pointer"
                title="First page"
              >
                <ChevronsLeft className="w-4 h-4" />
              </button>

              {/* Prev Page */}
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="w-8 h-8 rounded-lg border border-[#E2E8F0] flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate-500 transition-colors cursor-pointer"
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
                    className={`w-8 h-8 rounded-lg text-[13px] font-bold transition-all cursor-pointer ${
                      active 
                        ? 'bg-[#1867FF] text-white shadow-md shadow-[#1867FF]/20 border border-[#1867FF]' 
                        : 'border border-[#E2E8F0] text-slate-600 hover:bg-slate-50 hover:text-slate-800'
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
                className="w-8 h-8 rounded-lg border border-[#E2E8F0] flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate-500 transition-colors cursor-pointer"
                title="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Last Page */}
              <button
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
                className="w-8 h-8 rounded-lg border border-[#E2E8F0] flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate-500 transition-colors cursor-pointer"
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
