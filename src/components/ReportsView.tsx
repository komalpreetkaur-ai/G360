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
  Calendar
} from 'lucide-react';
import { DayPicker, DateRange } from 'react-day-picker';
import 'react-day-picker/style.css';
import { format } from 'date-fns';

interface ReportRow {
  sNo: number;
  dealerOutlet: string;
  dealerCode: string;
  zone: 'North' | 'South' | 'East' | 'West';
  region: string;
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
  newFollowersPaid: string | number;
  newFollowersOrganic: string | number;
  reachPaid: number;
  reachOrganic: number;
}

const mockReportData: ReportRow[] = [
  {
    sNo: 1,
    dealerOutlet: 'RDB Suzuki',
    dealerCode: '97109',
    zone: 'North',
    region: 'Delhi',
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
    netFollowers: 0,
    reach: 0,
    engagements: 0,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 0,
    reachOrganic: 0
  },
  {
    sNo: 2,
    dealerOutlet: 'Rohan Suzuki',
    dealerCode: '97129',
    zone: 'North',
    region: 'Delhi',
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
    netFollowers: 0,
    reach: 0,
    engagements: 0,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 0,
    reachOrganic: 0
  },
  {
    sNo: 3,
    dealerOutlet: 'Sagar Suzuki',
    dealerCode: '97130',
    zone: 'North',
    region: 'Delhi',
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
    netFollowers: 0,
    reach: 0,
    engagements: 0,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 0,
    reachOrganic: 0
  },
  {
    sNo: 4,
    dealerOutlet: 'GI Suzuki',
    dealerCode: '97701',
    zone: 'North',
    region: 'Delhi',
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
    totalFollowers: 2,
    netFollowers: 0,
    reach: 0,
    engagements: 0,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 0,
    reachOrganic: 0
  },
  {
    sNo: 5,
    dealerOutlet: 'Dwarka Suzuki',
    dealerCode: '97201',
    zone: 'North',
    region: 'Delhi',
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
    totalFollowers: 30,
    netFollowers: 0,
    reach: 0,
    engagements: 0,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 0,
    reachOrganic: 0
  },
  {
    sNo: 6,
    dealerOutlet: 'Dwarka Suzuki',
    dealerCode: '97209',
    zone: 'North',
    region: 'Delhi',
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
    totalFollowers: 0,
    netFollowers: 0,
    reach: 0,
    engagements: 0,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 0,
    reachOrganic: 0
  },
  {
    sNo: 7,
    dealerOutlet: 'RDB Suzuki',
    dealerCode: '97204',
    zone: 'North',
    region: 'Delhi',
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
    totalFollowers: 18,
    netFollowers: 0,
    reach: 0,
    engagements: 0,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 0,
    reachOrganic: 0
  },
  {
    sNo: 8,
    dealerOutlet: 'Rohini Suzuki',
    dealerCode: '97123',
    zone: 'North',
    region: 'Delhi',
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
    netFollowers: 0,
    reach: 0,
    engagements: 0,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 0,
    reachOrganic: 0
  },
  {
    sNo: 9,
    dealerOutlet: 'Dharam Suzuki',
    dealerCode: '97120',
    zone: 'North',
    region: 'Delhi',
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
    netFollowers: 0,
    reach: 0,
    engagements: 0,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 0,
    reachOrganic: 0
  },
  // Page 2 Mock Data (Different regions/zones to test filters)
  {
    sNo: 10,
    dealerOutlet: 'Apex Suzuki',
    dealerCode: '97305',
    zone: 'South',
    region: 'Bangalore',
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
    reach: 1200,
    engagements: 450,
    newFollowersPaid: 10,
    newFollowersOrganic: 32,
    reachPaid: 300,
    reachOrganic: 900
  },
  {
    sNo: 11,
    dealerOutlet: 'Zenith Suzuki',
    dealerCode: '97402',
    zone: 'East',
    region: 'Kolkata',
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
    reach: 800,
    engagements: 120,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 0,
    reachOrganic: 800
  },
  {
    sNo: 12,
    dealerOutlet: 'West End Suzuki',
    dealerCode: '97509',
    zone: 'West',
    region: 'Mumbai',
    pageId: '908123981203918',
    status: 'Inactive',
    period: "Jun' 2026",
    publishedPost: 0,
    publishedStaticPost: 0,
    publishedVideoPost: 0,
    publishedStoryPost: 0,
    dealerPublishedPosts: 0,
    adminPublishedPosts: 0,
    sentForApproval: 0,
    rejectedPost: 0,
    approvedPost: 0,
    awaitingApproval: 0,
    totalPagePost: 0,
    totalFailedPost: 0,
    totalFollowers: 85,
    netFollowers: 0,
    reach: 0,
    engagements: 0,
    newFollowersPaid: '-',
    newFollowersOrganic: '-',
    reachPaid: 0,
    reachOrganic: 0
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
  const [searchName, setSearchName] = useState('');
  const [searchCode, setSearchCode] = useState('');
  const [range, setRange] = useState<DateRange | undefined>();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);
  const [selectedZone, setSelectedZone] = useState('Zone');
  const [selectedRegion, setSelectedRegion] = useState('City');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setIsCalendarOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const itemsPerPage = 9;

  // Dropdown lists
  const zoneOptions = ['Zone', 'North', 'South', 'East', 'West'];
  const regionOptions = ['City', 'Delhi', 'Bangalore', 'Kolkata', 'Mumbai'];

  // Handle Zone Change: Reset region to City or first valid option
  const handleZoneChange = (zone: string) => {
    setSelectedZone(zone);
    setSelectedRegion('City');
    setCurrentPage(1);
  };

  // Filter Logic
  const filteredData = useMemo(() => {
    return mockReportData.filter(row => {
      // 1. Dealer Name Filter
      if (searchName && !row.dealerOutlet.toLowerCase().includes(searchName.toLowerCase())) {
        return false;
      }
      // 2. Dealer Code Filter
      if (searchCode && !row.dealerCode.includes(searchCode)) {
        return false;
      }
      // 3. Date Range / Period Filter (Calendar)
      if (range && range.from) {
        const periodDate = parsePeriod(row.period);
        const periodTime = periodDate.getTime();
        
        // Normalize selected range boundaries to start of month for clean monthly comparison
        const fromDate = new Date(range.from.getFullYear(), range.from.getMonth(), 1);
        const fromTime = fromDate.getTime();
        
        if (range.to) {
          const toDate = new Date(range.to.getFullYear(), range.to.getMonth(), 1);
          const toTime = toDate.getTime();
          if (periodTime < fromTime || periodTime > toTime) {
            return false;
          }
        } else {
          // If only from is selected, match that month/year exactly
          if (periodTime !== fromTime) {
            return false;
          }
        }
      }
      // 4. Zone Filter
      if (selectedZone !== 'Zone' && row.zone !== selectedZone) {
        return false;
      }
      // 5. Region Filter
      if (selectedRegion !== 'City' && row.region !== selectedRegion) {
        return false;
      }
      return true;
    });
  }, [searchName, searchCode, range, selectedZone, selectedRegion]);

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

  // Mock CSV Export
  const handleDownloadCSV = () => {
    const headers = [
      'S.No', 'Dealer Outlet', 'Dealer Code', 'Zone', 'Region', 'Page Id', 'Status', 'Period',
      'Published Post', 'Published Static Post', 'Published Video Post', 'Published Story Post',
      'Dealer Published Posts', 'Admin Published Posts', 'Sent For Approval', 'Rejected Post',
      'Approved Post', 'Awaiting Approval', 'Total Page Post', 'Total Failed Post',
      'Total Followers', 'Net Followers', 'Reach', 'Engagements', 'New Followers Paid',
      'New Followers Organic', 'Reach Paid', 'Reach Organic'
    ];

    const rows = filteredData.map(row => [
      row.sNo,
      `"${row.dealerOutlet}"`,
      row.dealerCode,
      row.zone,
      row.region,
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
    link.setAttribute('download', `Glocal360_Reports_Export_${new Date().toISOString().split('T')[0]}.csv`);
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
          background-color: #F8FAFC !important;
        }
        .reports-table tr:hover td.sticky {
          background-color: #F1F5F9 !important;
        }

        /* custom-calendar-wrapper styling */
        .custom-calendar-wrapper .rdp-root {
          margin: 0;
          font-family: inherit;
          --rdp-accent-color: #1976D2;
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
          background-color: #1976D2 !important;
          color: white !important;
          border-radius: 9999px !important;
          font-weight: 700 !important;
          border: none !important;
        }
        .custom-calendar-wrapper .rdp-range_end .rdp-day_button {
          background-color: #1976D2 !important;
          color: white !important;
          border-radius: 9999px !important;
          font-weight: 700 !important;
          border: none !important;
        }
        .custom-calendar-wrapper .rdp-selected .rdp-day_button {
          background-color: #1976D2 !important;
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
          color: #1976D2 !important;
          cursor: pointer !important;
          transition: all 120ms ease !important;
        }
        .custom-calendar-wrapper .rdp-button_next:hover,
        .custom-calendar-wrapper .rdp-button_previous:hover {
          background: #f8fafc !important;
          border-color: #cbd5e1 !important;
        }
      `}} />
      {/* Header */}
      <header className="h-[72px] px-8 flex items-center bg-white justify-between shrink-0 border-b border-[#E2E8F0] z-20 relative">
        <h1 className="text-[20px] font-medium tracking-tight text-[#0F172A]">Reports</h1>
        <button 
          onClick={handleDownloadCSV}
          className="flex items-center gap-2 px-4.5 py-2.5 bg-primary text-white text-[13px] font-semibold rounded-xl hover:brightness-110 active:scale-[0.97] transition-all shadow-sm cursor-pointer shrink-0"
          title="Download CSV report"
        >
          <Download className="w-4 h-4" />
          <span>Download report</span>
        </button>
      </header>

      {/* Main Body */}
      <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6">
        
        {/* Filter Bar Card */}
        <div className="bg-white border border-[#E2E8F0] rounded-[18px] p-5 shadow-sm relative z-40">
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Search Dealer Name */}
            <div className="relative w-full sm:w-[220px]">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text"
                placeholder="Search dealer name"
                value={searchName}
                onChange={(e) => { setSearchName(e.target.value); setCurrentPage(1); }}
                className="w-full pl-10 pr-4 py-2 text-[13px] border border-[#E2E8F0] rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 bg-white font-medium text-slate-700 placeholder-slate-400 transition-all"
              />
            </div>

            {/* Dealer Code */}
            <div className="w-full sm:w-[150px]">
              <input 
                type="text"
                placeholder="Dealer code"
                value={searchCode}
                onChange={(e) => { setSearchCode(e.target.value); setCurrentPage(1); }}
                className="w-full px-4 py-2 text-[13px] border border-[#E2E8F0] rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 bg-white font-medium text-slate-700 placeholder-slate-400 transition-all"
              />
            </div>

            {/* Calendar Date Filter (Filter Pill style) */}
            <div className="relative z-40" ref={calendarRef}>
              <button
                type="button"
                onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                className="flex items-center gap-2.5 text-[12px] font-semibold text-slate-650 cursor-pointer hover:text-primary transition-all bg-white border border-[#E2E8F0] rounded-full px-4.5 py-2 hover:border-primary shadow-sm hover:shadow focus:outline-none"
              >
                <Calendar className="w-4 h-4 text-primary shrink-0" />
                <span className="truncate max-w-[150px]">
                  {range?.from ? (
                    range.to ? (
                      `${format(range.from, 'dd/MM/yy')} - ${format(range.to, 'dd/MM/yy')}`
                    ) : (
                      format(range.from, 'dd/MM/yyyy')
                    )
                  ) : (
                    'Select Period'
                  )}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${isCalendarOpen ? 'rotate-180 text-primary' : ''}`} />
              </button>

              {isCalendarOpen && (
                <div className="absolute top-full left-0 mt-2 bg-white border border-[#E2E8F0] shadow-2xl rounded-[18px] z-50 p-4 custom-calendar-wrapper flex flex-col">
                  <DayPicker
                    mode="range"
                    selected={range}
                    onSelect={(newRange) => {
                      setRange(newRange);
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
                  
                  {/* Popover actions */}
                  <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-[#E2E8F0] shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setRange(undefined);
                        setIsCalendarOpen(false);
                        setCurrentPage(1);
                      }}
                      className="px-3 py-1.5 text-[12px] font-semibold text-slate-500 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors"
                    >
                      Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsCalendarOpen(false)}
                      className="px-3.5 py-1.5 bg-primary text-white text-[12px] font-semibold rounded-lg hover:brightness-110 cursor-pointer transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Zone Dropdown */}
            <div className="relative w-full sm:w-[150px]">
              <select 
                value={selectedZone}
                onChange={(e) => handleZoneChange(e.target.value)}
                className="w-full appearance-none px-4 py-2 pr-10 text-[13px] border border-[#E2E8F0] rounded-xl outline-none focus:border-primary bg-white font-medium text-slate-700 cursor-pointer transition-all"
              >
                {zoneOptions.map(z => (
                  <option key={z} value={z}>{z}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>

            {/* Region Dropdown */}
            <div className="relative w-full sm:w-[150px]">
              <select 
                value={selectedRegion}
                onChange={(e) => { setSelectedRegion(e.target.value); setCurrentPage(1); }}
                className="w-full appearance-none px-4 py-2 pr-10 text-[13px] border border-[#E2E8F0] rounded-xl outline-none focus:border-primary bg-white font-medium text-slate-700 cursor-pointer transition-all"
              >
                {regionOptions.map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Table Container Card */}
        <div className="bg-white border border-[#E2E8F0] rounded-[18px] shadow-sm overflow-hidden flex flex-col flex-1">
          <div className="flex-1 overflow-x-auto relative">
            <table className="w-full reports-table text-left text-[13px] min-w-max">
              
              {/* Header */}
              <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] sticky top-0 z-20">
                <tr>
                  {/* Sticky columns in header: S.No (0px), Dealer Outlet (60px), Dealer Code (220px), Zone (320px), Region (420px) */}
                  <th className="sticky left-0 bg-[#F8FAFC] px-4 py-4 font-bold text-slate-600 w-[60px] text-center border-r border-[#E2E8F0] z-30">S.No</th>
                  <th className="sticky left-[60px] bg-[#F8FAFC] px-6 py-4 font-bold text-slate-600 w-[160px] border-r border-[#E2E8F0] z-30">Dealer Outlet</th>
                  <th className="sticky left-[220px] bg-[#F8FAFC] px-6 py-4 font-bold text-slate-600 w-[100px] border-r border-[#E2E8F0] z-30">Dealer Code</th>
                  <th className="sticky left-[320px] bg-[#F8FAFC] px-6 py-4 font-bold text-slate-600 w-[100px] border-r border-[#E2E8F0] z-30">Zone</th>
                  <th className="sticky left-[420px] bg-[#F8FAFC] px-6 py-4 font-bold text-slate-600 w-[100px] border-r-2 border-slate-300 z-30 shadow-[4px_0_8px_-4px_rgba(0,0,0,0.08)]">Region</th>
                  
                  {/* Horizontally scrolling headers */}
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[150px] border-r border-[#E2E8F0]">Page Id</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[100px] border-r border-[#E2E8F0]">Status</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[100px] border-r border-[#E2E8F0]">Period</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[130px] border-r border-[#E2E8F0] text-center">Published Post</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[160px] border-r border-[#E2E8F0] text-center">Published Static Post</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[160px] border-r border-[#E2E8F0] text-center">Published Video Post</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[160px] border-r border-[#E2E8F0] text-center">Published Story Post</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[180px] border-r border-[#E2E8F0] text-center">Dealer Published Posts</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[180px] border-r border-[#E2E8F0] text-center">Admin Published Posts</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[150px] border-r border-[#E2E8F0] text-center">Sent For Approval</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[120px] border-r border-[#E2E8F0] text-center">Rejected Post</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[130px] border-r border-[#E2E8F0] text-center">Approved Post</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[150px] border-r border-[#E2E8F0] text-center">Awaiting Approval</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[140px] border-r border-[#E2E8F0] text-center">Total Page Post</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[140px] border-r border-[#E2E8F0] text-center">Total Failed Post</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[130px] border-r border-[#E2E8F0] text-center">Total Followers</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[130px] border-r border-[#E2E8F0] text-center">Net Followers</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[120px] border-r border-[#E2E8F0] text-center">Reach</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[120px] border-r border-[#E2E8F0] text-center">Engagements</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[160px] border-r border-[#E2E8F0] text-center">New Followers Paid</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[180px] border-r border-[#E2E8F0] text-center">New Followers Organic</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[120px] border-r border-[#E2E8F0] text-center">Reach Paid</th>
                  <th className="px-6 py-4 font-bold text-slate-600 min-w-[120px] text-center">Reach Organic</th>
                </tr>
              </thead>
              
              {/* Body */}
              <tbody className="divide-y divide-[#E2E8F0] text-[#334155] font-medium">
                {paginatedData.length > 0 ? (
                  paginatedData.map((row) => (
                    <tr key={row.sNo} className="group hover:bg-slate-50 transition-colors">
                      {/* Sticky columns: S.No, Dealer Outlet, Dealer Code, Zone, Region */}
                      <td className="sticky left-0 bg-[#F8FAFC] group-hover:bg-[#F1F5F9] transition-colors px-4 py-3.5 text-center border-r border-[#E2E8F0] text-slate-400 font-semibold z-10">{row.sNo}</td>
                      <td className="sticky left-[60px] bg-[#F8FAFC] group-hover:bg-[#F1F5F9] transition-colors px-6 py-3.5 border-r border-[#E2E8F0] text-[#0F172A] z-10 truncate max-w-[160px]">{row.dealerOutlet}</td>
                      <td className="sticky left-[220px] bg-[#F8FAFC] group-hover:bg-[#F1F5F9] transition-colors px-6 py-3.5 border-r border-[#E2E8F0] text-slate-500 z-10 font-mono text-[12px]">{row.dealerCode}</td>
                      <td className="sticky left-[320px] bg-[#F8FAFC] group-hover:bg-[#F1F5F9] transition-colors px-6 py-3.5 border-r border-[#E2E8F0] text-slate-600 z-10">{row.zone}</td>
                      <td className="sticky left-[420px] bg-[#F8FAFC] group-hover:bg-[#F1F5F9] transition-colors px-6 py-3.5 border-r-2 border-slate-300 text-slate-600 z-10 shadow-[4px_0_8px_-4px_rgba(0,0,0,0.08)]">{row.region}</td>

                      {/* Horizontally scrolling columns */}
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] font-mono text-[12px] text-slate-500">{row.pageId}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0]">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          row.status === 'Active' 
                            ? 'bg-success-container text-success-dark' 
                            : 'bg-slate-100 text-slate-500'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-slate-500">{row.period}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-700 font-bold">{row.publishedPost}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-600">{row.publishedStaticPost}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-600">{row.publishedVideoPost}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-600">{row.publishedStoryPost}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-600">{row.dealerPublishedPosts}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-600">{row.adminPublishedPosts}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-600">{row.sentForApproval}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-600">{row.rejectedPost}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-600">{row.approvedPost}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-600">{row.awaitingApproval}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-700 font-bold">{row.totalPagePost}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-[#EF5350]">{row.totalFailedPost}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-700 font-bold">{row.totalFollowers.toLocaleString()}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-600">{row.netFollowers}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-600">{row.reach.toLocaleString()}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-600">{row.engagements.toLocaleString()}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-600">{row.newFollowersPaid}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-600">{row.newFollowersOrganic}</td>
                      <td className="px-6 py-3.5 border-r border-[#E2E8F0] text-center text-slate-600">{row.reachPaid.toLocaleString()}</td>
                      <td className="px-6 py-3.5 text-center text-slate-600">{row.reachOrganic.toLocaleString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={28} className="py-20 text-center text-text-tertiary">
                      <div className="flex flex-col items-center justify-center">
                        <FileSpreadsheet className="w-10 h-10 text-slate-300 mb-3" />
                        <h4 className="text-[14px] font-bold text-slate-700">No matching reports found</h4>
                        <p className="text-[12px] text-slate-400 mt-1">Try relaxing your search terms or filter selection.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="h-[64px] px-6 border-t border-[#E2E8F0] bg-white flex items-center justify-center shrink-0">
            <div className="flex items-center gap-1.5">
              {/* First Page */}
              <button
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
                className="w-8 h-8 rounded-lg border border-[#E2E8F0] flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-slate-500 transition-colors cursor-pointer"
                title="First page"
              >
                <ChevronsLeft className="w-4 h-4" />
              </button>

              {/* Prev Page */}
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="w-8 h-8 rounded-lg border border-[#E2E8F0] flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-slate-500 transition-colors cursor-pointer"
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
                        ? 'bg-primary-container text-primary border border-primary-light/20 shadow-sm' 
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
                className="w-8 h-8 rounded-lg border border-[#E2E8F0] flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-slate-500 transition-colors cursor-pointer"
                title="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Last Page */}
              <button
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
                className="w-8 h-8 rounded-lg border border-[#E2E8F0] flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-slate-500 transition-colors cursor-pointer"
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
