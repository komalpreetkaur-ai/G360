import { DayPicker } from 'react-day-picker';
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Globe, 
  MessageSquare, 
  Star, 
  Phone, 
  Navigation, 
  FileText, 
  Store, 
  Calendar as CalendarIcon, 
  ChevronDown, 
  ChevronLeft, 
  Camera, 
  ChevronRight, 
  Folder, 
  FolderOpen, 
  Check, 
  Download, 
  SlidersHorizontal, 
  Filter, 
  CheckCircle2, 
  XCircle,
  Clock,
  AlertTriangle,
  HelpCircle,
  X,
  FileSpreadsheet,
  ArrowUpDown,
  MapPin,
  Box,
  Upload,
  FileSearch,
  RotateCcw,
  RotateCw,
  MoreVertical,
  Layers,
  Building2, 
  Wrench,
  Compass,
  Tag,
  TrendingUp,
  Laptop,
  Smartphone,
  Plus,
  ArrowLeft,
  Send,
  Edit3,
  Trash2,
  ExternalLink
} from 'lucide-react';

interface FolderItem {
  id: string;
  name: string;
  checked: boolean;
}

interface FolderCategory {
  id: string;
  name: string;
  expanded: boolean;
  items: FolderItem[];
}

interface MetricCardData {
  id: string;
  label: string;
  value: string;
  numValue: number;
  icon: any;
  color: string;
  chartData: number[];
}

interface StoreRecord {
  id: string;
  business: string;
  storeCode: string;
  verified: boolean;
  search: number;
  websiteClicks: number;
  reviews: number;
  ratings: number;
  call: number;
  directions: number;
  brand: string;
  zone?: string;
  region?: string;
  city?: string;
}

interface StatusRecord {
  id: string;
  businessName: string;
  storeCode: string;
  address: string;
  status: 'Verified' | 'Unverified' | 'In Verification' | 'Action Needed' | 'Unknown';
  matchStatus: boolean;
  category: string;
  phoneNumber: string;
  openingHours: string;
  websiteUrl: string;
}

interface GeoBizViewProps {
  activeTab?: string;
}

const initialFolders: FolderCategory[] = [
  {
    id: 'bajaj',
    name: 'Bajaj',
    expanded: true,
    items: [
      { id: 'bajaj-mc', name: 'bajaj mc', checked: true },
      { id: 'chetak', name: 'chetak', checked: true },
      { id: 'ktm', name: 'ktm', checked: true },
      { id: 'triumph', name: 'triumph', checked: true },
    ]
  },
  {
    id: 'triumph-india',
    name: 'Triumph Dealers',
    expanded: false,
    items: [
      { id: 'triumph-whitefield', name: 'triumph whitefield', checked: true },
      { id: 'triumph-electronic-city', name: 'triumph electronic city', checked: true },
      { id: 'triumph-jp-nagar', name: 'triumph jp nagar', checked: true },
    ]
  },
  {
    id: 'ktm-network',
    name: 'KTM Network',
    expanded: false,
    items: [
      { id: 'ktm-bangaon', name: 'ktm bangaon', checked: true },
      { id: 'ktm-ranchi', name: 'ktm ranchi', checked: true },
    ]
  }
];

const mockStores: StoreRecord[] = [
  { id: 'st-1', business: 'Triumph Imphal', storeCode: '14390', verified: true, search: 348, websiteClicks: 0, reviews: 12, ratings: 5.0, call: 16, directions: 61, brand: 'triumph', zone: 'EAST', region: 'MANIPUR', city: 'IMPHAL' },
  { id: 'st-2', business: 'KTM BANGAON', storeCode: 'A12406', verified: true, search: 1856, websiteClicks: 0, reviews: 11, ratings: 5.0, call: 102, directions: 150, brand: 'ktm', zone: 'NORTH', region: 'WEST BENGAL', city: 'BANGAON' },
  { id: 'st-3', business: 'Triumph Nagaon', storeCode: '14248', verified: true, search: 66, websiteClicks: 0, reviews: 0, ratings: 0.0, call: 6, directions: 23, brand: 'triumph', zone: 'EAST', region: 'ASSAM', city: 'NAGAON' },
  { id: 'st-4', business: 'JSB Bajaj, Sector 14, Gurugram', storeCode: '13565', verified: true, search: 20401, websiteClicks: 22, reviews: 491, ratings: 4.7, call: 969, directions: 1069, brand: 'bajaj mc', zone: 'NORTH', region: 'DELHI NCR', city: 'GURUGRAM' },
  { id: 'st-5', business: 'Malpani Bajaj, Suyog Colony, Sangamner', storeCode: '13334', verified: true, search: 2970, websiteClicks: 30, reviews: 466, ratings: 4.1, call: 572, directions: 336, brand: 'bajaj mc', zone: 'WEST', region: 'MAHARASHTRA', city: 'SANGAMNER' },
  { id: 'st-6', business: 'Sai Service Bajaj, Wakdewadi, Pune', storeCode: 'A10347', verified: true, search: 137, websiteClicks: 0, reviews: 1, ratings: 1.0, call: 4, directions: 82, brand: 'bajaj mc', zone: 'WEST', region: 'MAHARASHTRA', city: 'PUNE' },
  { id: 'st-7', business: 'Triumph Devanahalli', storeCode: 'S14192', verified: true, search: 47, websiteClicks: 1, reviews: 0, ratings: 0.0, call: 3, directions: 48, brand: 'triumph', zone: 'SOUTH', region: 'KARNATAKA', city: 'BANGALORE' },
  { id: 'st-8', business: 'Siddhi Bajaj, Deep Nagar, Satana', storeCode: '13056', verified: true, search: 2225, websiteClicks: 5, reviews: 86, ratings: 3.7, call: 365, directions: 149, brand: 'bajaj mc', zone: 'WEST', region: 'MAHARASHTRA', city: 'SATANA' },
  { id: 'st-9', business: 'JSB Bajaj, Tilak Nagar, Delhi', storeCode: 'B13586', verified: true, search: 13179, websiteClicks: 59, reviews: 211, ratings: 4.7, call: 395, directions: 1239, brand: 'bajaj mc', zone: 'NORTH', region: 'DELHI NCR', city: 'DELHI' },
  { id: 'st-10', business: 'Chetak Experience Center, Indiranagar', storeCode: 'CH8801', verified: true, search: 18450, websiteClicks: 112, reviews: 340, ratings: 4.8, call: 412, directions: 1070, brand: 'chetak', zone: 'SOUTH', region: 'KARNATAKA', city: 'BANGALORE' },
];

const mockStatusRecords: StatusRecord[] = [
  {
    id: 'stat-1',
    businessName: 'Triumph Imphal',
    storeCode: '14390',
    address: '1st Floor NH-2 Airport Road opposite Shivz Mahindra Showroom, Imphal, Manipur, 795001',
    status: 'Verified',
    matchStatus: true,
    category: 'Two Wheeler Dealer',
    phoneNumber: '092333 93927',
    openingHours: 'Open Hours',
    websiteUrl: 'https://www.triumphmotorcycles.in/'
  },
  {
    id: 'stat-2',
    businessName: 'KTM BANGAON',
    storeCode: 'A12406',
    address: 'Subhas Pally Rd, Bangaon, West Bengal 743235, BANGAON, West Bengal, 743235',
    status: 'Verified',
    matchStatus: true,
    category: 'Two Wheeler Dealer',
    phoneNumber: '090642 18120',
    openingHours: 'Open Hours',
    websiteUrl: 'https://www.ktm.com/in/'
  },
  {
    id: 'stat-3',
    businessName: 'Triumph Nagaon',
    storeCode: '14248',
    address: 'AT Road Nagaon, Sensuwa, Assam, 782002',
    status: 'Verified',
    matchStatus: true,
    category: 'Two Wheeler Dealer',
    phoneNumber: '070025 22815',
    openingHours: 'Open Hours',
    websiteUrl: 'https://www.triumphmotorcycles.in/'
  },
  {
    id: 'stat-4',
    businessName: 'JSB Bajaj, Sector 14, Gurugram',
    storeCode: '13565',
    address: 'GROUND FLOOR, Surya Kiran Complex, Anamika Enclave, Sector 14, Gurugram, Haryana, 122007',
    status: 'Verified',
    matchStatus: true,
    category: 'Two Wheeler Dealer',
    phoneNumber: '091671 60828',
    openingHours: 'Open Hours',
    websiteUrl: 'https://www.jsb-bajaj-sec-14-gurgaon.com/?utm_source=gmb&utm_medium=google&utm_campaign=seo-local'
  },
  {
    id: 'stat-5',
    businessName: 'Malpani Bajaj, Suyog Colony, Sangamner',
    storeCode: '13334',
    address: 'Nashik - Pune Hwy, opposite Market Yard, Sangamner, Maharashtra, 422605',
    status: 'Verified',
    matchStatus: true,
    category: 'Two Wheeler Dealer',
    phoneNumber: '091670 99387',
    openingHours: 'Open Hours',
    websiteUrl: 'https://www.malpani-bajaj-suyog-colony-sangamner.com/?utm_source=gmb&utm_medium=google&utm_campaign=seo-local'
  },
  {
    id: 'stat-6',
    businessName: 'Sai Service Bajaj, Wakdewadi, Pune',
    storeCode: 'A10347',
    address: 'Mumbai Pune Hwy, Wakdewadi, Pune, Maharashtra 411003',
    status: 'Unverified',
    matchStatus: false,
    category: 'Two Wheeler Dealer',
    phoneNumber: '098220 12345',
    openingHours: 'Open Hours',
    websiteUrl: 'https://www.saiservice.com/'
  },
  {
    id: 'stat-7',
    businessName: 'Siddhi Bajaj, Deep Nagar, Satana',
    storeCode: '13056',
    address: 'Tahsil Road, Deep Nagar, Satana, Maharashtra 423301',
    status: 'Action Needed',
    matchStatus: false,
    category: 'Two Wheeler Dealer',
    phoneNumber: '094222 56789',
    openingHours: 'Closed Temporarily',
    websiteUrl: 'https://www.siddhibajaj.com/'
  },
  {
    id: 'stat-8',
    businessName: 'Chetak Experience Center, Indiranagar',
    storeCode: 'CH8801',
    address: '100 Feet Rd, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038',
    status: 'Verified',
    matchStatus: true,
    category: 'EV Experience Center',
    phoneNumber: '080252 11223',
    openingHours: 'Open Hours',
    websiteUrl: 'https://www.chetak.com/'
  }
];

export function GeoBizView({ activeTab = 'recent' }: GeoBizViewProps) {
  // Folder tree state
  const [folders, setFolders] = useState<FolderCategory[]>(initialFolders);
  const [folderSearch, setFolderSearch] = useState('');

  // Selected Insight Metric Card state (defaults to 'search')
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);

  // Date range picker state
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateRange, setDateRange] = useState('16 MAY - 15 JUL');

  // Time granularity for line chart
  const [chartGranularity, setChartGranularity] = useState<'Daily' | 'Weekly' | 'Monthly'>('Daily');

  // Table search query
  const [tableSearch, setTableSearch] = useState('');

  // Table sorting
  const [sortField, setSortField] = useState<keyof StoreRecord>('search');
  const [sortAsc, setSortAsc] = useState(false);

  // Selected table rows
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  // Column customization modal
  const [showCustomizeModal, setShowCustomizeModal] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState({
    search: true,
    websiteClicks: true,
    call: true,
    directions: true,
    googleSearchDesktop: false,
    googleSearchMobile: false,
    googleMapsDesktop: false,
    googleMapsMobile: false,
    reviews: false,
    ratings: false,
    business: true,
    storeCode: true,
    verificationStatus: true
  });
  const [tempVisibleColumns, setTempVisibleColumns] = useState(visibleColumns);
  const [columnSearchText, setColumnSearchText] = useState('');

  // QUICK FILTERS STATE (INITIALIZED AS EMPTY ARRAYS SO NOTHING SELECTED IN START)
  const [filters, setFilters] = useState<{
    channel: string[];
    zone: string[];
    region: string[];
    city: string[];
    parentDealer: string[];
    serviceType: string[];
    outlet: string[];
  }>({
    channel: [],
    zone: [],
    region: [],
    city: [],
    parentDealer: [],
    serviceType: [],
    outlet: []
  });

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // STATUS SCREEN STATE
  const [statusTab, setStatusTab] = useState<'VERIFIED' | 'UNVERIFIED' | 'IN VERIFICATION' | 'ACTION NEEDED' | 'UNKNOWN'>('VERIFIED');
  const [statusSearch, setStatusSearch] = useState('');
  const [selectedStatusRows, setSelectedStatusRows] = useState<string[]>([]);

  // SETUP CTA DROPDOWN & MODALS STATE
  const [showSetupDropdown, setShowSetupDropdown] = useState(false);
  const [showMoreStatusDropdown, setShowMoreStatusDropdown] = useState(false);
  const [showSingleBusinessModal, setShowSingleBusinessModal] = useState(false);
  const [showBulkImportModal, setShowBulkImportModal] = useState(false);

  // Single Business Form Inputs
  const [singleBusinessName, setSingleBusinessName] = useState('');
  const [singleStoreCode, setSingleStoreCode] = useState('');
  const [singleCategory, setSingleCategory] = useState('Motorcycle Dealer');
  const [singlePhone, setSinglePhone] = useState('');
  const [singleAddress, setSingleAddress] = useState('');

  // REVIEWS SUB-TABS STATE
  const [reviewsSubTab, setReviewsSubTab] = useState<'REVIEW' | 'DASHBOARD_REVIEW'>('DASHBOARD_REVIEW');
  const [reviewsGranularity, setReviewsGranularity] = useState<'Daily' | 'Weekly' | 'Monthly'>('Daily');
  const [reviewsMetricType, setReviewsMetricType] = useState<'Average Rating' | 'Review Count'>('Average Rating');
  const [reviewsDateRange, setReviewsDateRange] = useState('23 MAY - 22 JUL');
  const [showReviewsDatePicker, setShowReviewsDatePicker] = useState(false);
  const [reviewsSearchInput, setReviewsSearchInput] = useState('Triumph Imphal - 14390');
  const [autoResponderActive, setAutoResponderActive] = useState(false);
  const [reviewsSortBy, setReviewsSortBy] = useState('Latest');
  const [showQrModal, setShowQrModal] = useState(false);
  const [replyTarget, setReplyTarget] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [collaborativeTab, setCollaborativeTab] = useState<'cards' | 'feed'>('cards');

  // REVIEWS FEED MOCK DATA LIST
  const [reviewsFeedList, setReviewsFeedList] = useState([
    { id: 'tr-1', author: 'joy salam', date: 'Wed, Jul 01, 2026, 6:25 PM', stars: 5.0, comment: 'Well trained and friendly staffs.', replies: [] as string[] },
    { id: 'tr-2', author: 'Roshan Naoroi', date: 'Fri, Jun 05, 2026, 3:38 PM', stars: 5.0, comment: 'Wow Triumph', replies: [] as string[] },
    { id: 'tr-3', author: 'Ingudam Badal Singh', date: 'Fri, Jun 05, 2026, 3:37 PM', stars: 5.0, comment: 'Quality top-notch', replies: [] as string[] },
    { id: 'tr-4', author: 'Raphael HEIGRUJAM', date: 'Fri, Jun 05, 2026, 3:36 PM', stars: 5.0, comment: 'Well maintained, clean, and customer friendly. The staff are professional, helpful, and explain all the vehicle and finance options clearly.', replies: [] as string[] },
    { id: 'tr-5', author: 'Nanao Singh', date: 'Thu, Jun 04, 2026, 12:45 PM', stars: 5.0, comment: 'Amazing service and great team.', replies: [] as string[] },
    { id: 'tr-6', author: 'Thoi Devi', date: 'Wed, Jun 03, 2026, 10:15 AM', stars: 5.0, comment: 'Very satisfied with the bike purchase.', replies: [] as string[] },
    { id: 'tr-7', author: 'Biren Luwang', date: 'Mon, Jun 01, 2026, 2:30 PM', stars: 5.0, comment: 'Best Triumph dealer in the region.', replies: [] as string[] },
    { id: 'tr-8', author: 'Sana Sharma', date: 'Fri, May 29, 2026, 4:20 PM', stars: 5.0, comment: 'Clean workshop and highly trained technicians.', replies: [] as string[] },
    { id: 'tr-9', author: 'Ramesh Singh', date: 'Thu, May 28, 2026, 9:10 AM', stars: 5.0, comment: 'Awesome staff response and showroom environment.', replies: [] as string[] },
    { id: 'tr-10', author: 'Pooja Devi', date: 'Tue, May 26, 2026, 1:15 PM', stars: 5.0, comment: 'Had a smooth finance processing experience.', replies: [] as string[] },
    { id: 'tr-11', author: 'Sanjoy Meitei', date: 'Sun, May 24, 2026, 11:00 AM', stars: 5.0, comment: 'Highly cooperative and knowledgeable sales executives.', replies: [] as string[] },
    { id: 'tr-12', author: 'Yaiphaba Luwang', date: 'Sat, May 23, 2026, 5:40 PM', stars: 5.0, comment: 'Great experience from test ride to delivery!', replies: [] as string[] }
  ]);

  // CREATE REPORT VIEW & MODAL STATE
  const [isCreateReportView, setIsCreateReportView] = useState(false);
  const [reportModalType, setReportModalType] = useState<string>('Custom');
  const [showReportModal, setShowReportModal] = useState(false);

  const [reportFormName, setReportFormName] = useState('');
  const [reportModalSearch, setReportModalSearch] = useState('');
  const [selectedBrandFilter, setSelectedBrandFilter] = useState('All');
  const [selectedGmbIds, setSelectedGmbIds] = useState<string[]>(['st-1', 'st-2', 'st-3', 'st-4', 'st-5']);
  const [exportFormat, setExportFormat] = useState<'PDF' | 'CSV' | 'EMAIL'>('PDF');

  const [reportLogsTab, setReportLogsTab] = useState<'Scheduled' | 'Sent'>('Scheduled');
  const [sentReportLogs, setSentReportLogs] = useState([
    { id: 'log-1', name: 'Monthly Performance Report - June 2026', type: 'Performance Report', date: '2026-07-01 (10:30 AM)', stores: 683, format: 'PDF', size: '2.4 MB' },
    { id: 'log-2', name: 'Executive Review Summary', type: 'Review Report', date: '2026-06-15 (04:15 PM)', stores: 45, format: 'CSV', size: '420 KB' },
    { id: 'log-3', name: 'South Zone Mobile Traffic Update', type: 'Performance Mobile', date: '2026-06-01 (09:00 AM)', stores: 12, format: 'PDF', size: '1.1 MB' }
  ]);

  const handleOpenReportModal = (type: string) => {
    setReportModalType(type);
    const dateStr = 'July 2026';
    if (type === 'Custom') setReportFormName(`Custom GMB Report - ${dateStr}`);
    else if (type === 'Performance') setReportFormName(`Performance Report - ${dateStr}`);
    else if (type === 'Review') setReportFormName(`Review & Rating Report - ${dateStr}`);
    else if (type === 'Performance Desktop') setReportFormName(`Desktop Performance Report - ${dateStr}`);
    else if (type === 'Performance Mobile') setReportFormName(`Mobile Performance Report - ${dateStr}`);
    else setReportFormName(`${type} Report - ${dateStr}`);

    setShowReportModal(true);
  };

  const handleGenerateReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportFormName.trim()) {
      showToast('Please enter a valid report name.');
      return;
    }
    if (selectedGmbIds.length === 0) {
      showToast('Please select at least 1 GMB location.');
      return;
    }

    const newLog = {
      id: `log-${Date.now()}`,
      name: reportFormName,
      type: `${reportModalType} Report`,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      stores: selectedGmbIds.length,
      format: exportFormat,
      size: exportFormat === 'CSV' ? '180 KB' : '1.8 MB'
    };

    setSentReportLogs(prev => [newLog, ...prev]);
    setShowReportModal(false);
    showToast(`Successfully generated "${reportFormName}" (${exportFormat}) for ${selectedGmbIds.length} GMBs!`);
  };

  // Filter option definitions matching your shared panel
  const filterOptions = {
    channel: ['All', 'Google Search', 'Google Maps', 'Direct Web', 'Social GMB'],
    zone: ['NORTH', 'SOUTH', 'EAST', 'WEST', 'CENTRAL'],
    region: ['DELHI NCR', 'MAHARASHTRA', 'KARNATAKA', 'MANIPUR', 'WEST BENGAL', 'ASSAM', 'FLORIDA', 'CALIFORNIA'],
    city: ['GURUGRAM', 'DELHI', 'PUNE', 'BANGALORE', 'SANGAMNER', 'SATANA', 'IMPHAL', 'BANGAON', 'MIAMI'],
    parentDealer: ['JSB Bajaj', 'Malpani Bajaj', 'Sai Service', 'Siddhi Bajaj', 'Kin Automotive', 'Highway Motors', 'Triumph India'],
    serviceType: ['Sales & Showroom', 'Service & Spares', 'EV Charging Hub', 'Experience Center', 'Body Shop'],
    outlet: ['Wakdewadi Main Outlet', 'Tilak Nagar Branch', 'Indiranagar Experience Center', 'CP Flagship Outlet', 'Imphal Dealer Outlet', 'Bangaon Service Hub']
  };

  const filterLabels: Record<string, string> = {
    channel: 'Channel',
    zone: 'Zone',
    region: 'Region',
    city: 'City',
    parentDealer: 'Parent Dealer Name',
    serviceType: 'Service Type',
    outlet: 'Outlet'
  };

  const activeFilterCount = useMemo(() => {
    return Object.values(filters).filter(arr => Array.isArray(arr) && arr.length > 0).length;
  }, [filters]);

  const handleClearFilters = () => {
    setFilters({
      channel: [],
      zone: [],
      region: [],
      city: [],
      parentDealer: [],
      serviceType: [],
      outlet: []
    });
    showToast('Reset all quick filters.');
  };

  // GeoBiz Updates Tab States (Starts BLANK by default as requested)
  const [updatesSubTab, setUpdatesSubTab] = useState<'UPLOADS' | 'OFFER' | 'EVENT'>('UPLOADS');
  const [postTargetStore, setPostTargetStore] = useState<string>('Select Business Name');
  const [postImage, setPostImage] = useState<string | null>(null);
  const [postCaption, setPostCaption] = useState<string>('');
  const [postCta, setPostCta] = useState<string>('NONE');

  // Offer Tab States (Blank Form Default)
  const [offerTitle, setOfferTitle] = useState<string>('');
  const [offerStartDate, setOfferStartDate] = useState<string>('');
  const [offerEndDate, setOfferEndDate] = useState<string>('');
  const [offerDetails, setOfferDetails] = useState<string>('');
  const [offerVoucherCode, setOfferVoucherCode] = useState<string>('');
  const [offerRedeemLink, setOfferRedeemLink] = useState<string>('');
  const [offerTerms, setOfferTerms] = useState<string>('');

  // Event Tab States (Blank Form Default)
  const [eventTitle, setEventTitle] = useState<string>('');
  const [eventStartDate, setEventStartDate] = useState<string>('');
  const [eventEndDate, setEventEndDate] = useState<string>('');
  const [eventStartTime, setEventStartTime] = useState<string>('');
  const [eventEndTime, setEventEndTime] = useState<string>('');
  const [eventDetails, setEventDetails] = useState<string>('');
  const [eventCta, setEventCta] = useState<string>('NONE');

  // Inline Updates Location Filter & Applied Tags States
  const [showInlineUpdatesFilter, setShowInlineUpdatesFilter] = useState<boolean>(false);

  // Array-based multi-select state (empty array = nothing selected / "All")
  const [tempUpdatesFilters, setTempUpdatesFilters] = useState<{
    channel: string[];
    zone: string[];
    region: string[];
    city: string[];
    parentDealer: string[];
    serviceType: string[];
    outlet: string[];
  }>({
    channel: [],
    zone: [],
    region: [],
    city: [],
    parentDealer: [],
    serviceType: [],
    outlet: []
  });

  const [appliedUpdatesFilters, setAppliedUpdatesFilters] = useState<{
    channel: string[];
    zone: string[];
    region: string[];
    city: string[];
    parentDealer: string[];
    serviceType: string[];
    outlet: string[];
  }>({
    channel: [],
    zone: [],
    region: [],
    city: [],
    parentDealer: [],
    serviceType: [],
    outlet: []
  });

  // Open dropdown state for inline filter pills
  const [inlineOpenDropdown, setInlineOpenDropdown] = useState<string | null>(null);

  // Active filter tags for Updates tab — one tag per selected value in each array
  const activeUpdatesFilterTags = useMemo(() => {
    const labels: Record<string, string> = {
      channel: 'Channel',
      zone: 'Zone',
      region: 'Region',
      city: 'City',
      parentDealer: 'Parent Dealer',
      serviceType: 'Service Type',
      outlet: 'Outlet'
    };
    const tags: Array<{ key: string; val: string; label: string }> = [];
    Object.keys(appliedUpdatesFilters).forEach(k => {
      const arr = appliedUpdatesFilters[k as keyof typeof appliedUpdatesFilters];
      if (Array.isArray(arr)) {
        arr.forEach(val => {
          tags.push({ key: k, val, label: labels[k] || k });
        });
      }
    });
    return tags;
  }, [appliedUpdatesFilters]);

  const handleRemoveUpdatesFilterTag = (key: string, val: string) => {
    setAppliedUpdatesFilters(prev => ({ ...prev, [key]: (prev[key as keyof typeof prev] as string[]).filter(v => v !== val) }));
    setTempUpdatesFilters(prev => ({ ...prev, [key]: (prev[key as keyof typeof prev] as string[]).filter(v => v !== val) }));
    showToast('Removed filter.');
  };

  const handleClearUpdatesFilters = () => {
    const cleared = { channel: [], zone: [], region: [], city: [], parentDealer: [], serviceType: [], outlet: [] };
    setAppliedUpdatesFilters(cleared);
    setTempUpdatesFilters(cleared);
    setPostTargetStore('Select Business Name');
    showToast('Cleared all location filters.');
  };

  // Dynamic Audit Stores Data List with location tags for real filtering
  const auditStoresList = [
    {
      name: 'Triumph Imphal',
      code: '14390',
      zone: 'EAST',
      region: 'MANIPUR',
      city: 'IMPHAL',
      parentDealer: 'Triumph India',
      serviceType: 'Sales & Showroom',
      outlet: 'Imphal Dealer Outlet',
      grade: 'Grade C',
      percent: 65,
      verified: 'Yes',
      website: 'No',
      rating: '5.00',
      resp: '0.00%',
      rev7: '0',
      rev15: '0',
      rev30: '2',
      post: 'No',
      address: '1st Floor NH-2 Airport Road opposite Shivz Mahindra Showroom, Imphal, Manipur, 795001',
      channel: 'Google Search'
    },
    {
      name: 'Sai Service Bajaj',
      code: '10001',
      zone: 'WEST',
      region: 'MAHARASHTRA',
      city: 'PUNE',
      parentDealer: 'Sai Service',
      serviceType: 'Service & Spares',
      outlet: 'Wakdewadi Main Outlet',
      grade: 'Grade A',
      percent: 94,
      verified: 'Yes',
      website: 'Yes',
      rating: '4.80',
      resp: '95.00%',
      rev7: '4',
      rev15: '12',
      rev30: '32',
      post: 'Yes',
      address: 'Orange City Hospital Square, Kamala Chowk, Nagpur, Maharashtra 440025',
      channel: 'Google Search'
    },
    {
      name: 'JSB Bajaj',
      code: '10057',
      zone: 'NORTH',
      region: 'DELHI NCR',
      city: 'DELHI',
      parentDealer: 'JSB Bajaj',
      serviceType: 'Sales & Showroom',
      outlet: 'Tilak Nagar Branch',
      grade: 'Grade B',
      percent: 82,
      verified: 'Yes',
      website: 'Yes',
      rating: '4.20',
      resp: '80.00%',
      rev7: '1',
      rev15: '3',
      rev30: '8',
      post: 'Yes',
      address: '392, 100 Feet Road, Gandhipuram, Coimbatore',
      channel: 'Google Search'
    },
    {
      name: 'KTM Central',
      code: '10177',
      zone: 'CENTRAL',
      region: 'DELHI NCR',
      city: 'GURUGRAM',
      parentDealer: 'JSB Bajaj',
      serviceType: 'Sales & Showroom',
      outlet: 'CP Flagship Outlet',
      grade: 'Grade B',
      percent: 79,
      verified: 'Yes',
      website: 'No',
      rating: '4.50',
      resp: '50.00%',
      rev7: '0',
      rev15: '2',
      rev30: '5',
      post: 'No',
      address: 'Badnera Rd, behind Bhartiya College, Sharda Nagar, Amravati, Maharashtra 444605',
      channel: 'Google Search'
    }
  ];

  // Audit Report Sub-View States
  const [auditSubTab, setAuditSubTab] = useState<'SCORES' | 'PROFILE CRAWLER'>('SCORES');
  const [auditStoreSelect, setAuditStoreSelect] = useState<string>('Triumph Imphal - 14390');
  // Filter auditStoresList dynamically based on active filters
  const filteredAuditStores = useMemo(() => {
    return auditStoresList.filter(store => {
      if (filters.channel && filters.channel.length > 0 && !filters.channel.includes(store.channel || 'Google Search')) return false;
      if (filters.zone && filters.zone.length > 0 && !filters.zone.map(z => z.toUpperCase()).includes(store.zone.toUpperCase())) return false;
      if (filters.region && filters.region.length > 0 && !filters.region.map(r => r.toUpperCase()).includes(store.region.toUpperCase())) return false;
      if (filters.city && filters.city.length > 0 && !filters.city.map(c => c.toUpperCase()).includes(store.city.toUpperCase())) return false;
      if (filters.parentDealer && filters.parentDealer.length > 0 && !filters.parentDealer.map(d => d.toLowerCase()).some(d => store.parentDealer.toLowerCase().includes(d))) return false;
      if (filters.serviceType && filters.serviceType.length > 0 && !filters.serviceType.map(s => s.toUpperCase()).includes(store.serviceType.toUpperCase())) return false;
      if (filters.outlet && filters.outlet.length > 0 && !filters.outlet.map(o => o.toUpperCase()).includes(store.outlet.toUpperCase())) return false;
      return true;
    });
  }, [filters]);

  // Keep auditStoreSelect pointing to a valid store in the filtered list
  useEffect(() => {
    if (filteredAuditStores.length > 0) {
      const exists = filteredAuditStores.some(s => `${s.name} - ${s.code}` === auditStoreSelect);
      if (!exists) {
        setAuditStoreSelect(`${filteredAuditStores[0].name} - ${filteredAuditStores[0].code}`);
      }
    } else {
      setAuditStoreSelect('No stores match filters');
    }
  }, [filteredAuditStores, auditStoreSelect]);

  // Selected audit store record
  const selectedAuditStoreObj = useMemo(() => {
    return auditStoresList.find(s => `${s.name} - ${s.code}` === auditStoreSelect) || auditStoresList[0];
  }, [auditStoreSelect]);
  const [crawlerSearch, setCrawlerSearch] = useState<string>('');
  const [hideMatchedRecords, setHideMatchedRecords] = useState<boolean>(false);

  // Hover state for line chart tooltip
  const [chartTooltip, setChartTooltip] = useState<{ x: number; y: number; date: string; val: number } | null>(null);

  // Toast / Report notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const mockCrawlerRows = [
    {
      code: '10001',
      masterName: 'bajaj auto - arun bajaj',
      crawledName: 'arun bajaj, khamla chowk, nagpur',
      masterAddress: 'Orange City Hospital Square, Kamala Chowk, Khamla, Nagpur, Maharashtra 440025',
      crawledAddress: 'Patni Plaza Orange City Hospital Square Kamala Chowk, Khamla',
      masterPhone: '9167030860',
      crawledPhone: 'Matched',
      masterUrl: 'arun-bajaj-khamla-nagpur.com',
      crawledUrl: 'Matched',
      matched: true
    },
    {
      code: '10057',
      masterName: 'jaikrishnaa bajaj coimbatore',
      crawledName: 'jaikrishnaa bajaj, saibaba colony, coimbatore',
      masterAddress: '392, 100 Feet Road, Gandhipuram, Coimbatore',
      crawledAddress: 'Shop No. 7 & 8, Gowtham Complex Mettupalayam Road Saibaba Colony',
      masterPhone: '9619295288',
      crawledPhone: 'Crawled data not available',
      masterUrl: 'jaikrishnaa-bajaj-gandhipuram-coimbatore.com',
      crawledUrl: 'Matched',
      matched: false
    },
    {
      code: '10177',
      masterName: 'kushal bajaj',
      crawledName: 'kushal bajaj, sharda nagar, amravati',
      masterAddress: 'Badnera Rd, behind Bhartiya College, Sharda Nagar, Amravati, Maharashtra 444605',
      crawledAddress: 'Badnera Road behind Bhartiya College Sharda Nagar',
      masterPhone: '8879941698',
      crawledPhone: '8291014295',
      masterUrl: 'kushal-bajaj-sharda-nagar-amravati.com',
      crawledUrl: 'Matched',
      matched: true
    },
    {
      code: '10187',
      masterName: 'k p mutha sales & service',
      crawledName: 'k p mutha bajaj, prabhavati nagar, parbhani',
      masterAddress: 'Parbhani-Jintur Rd, Prabhavati Nagar, Parbhani, Maharashtra 431401',
      crawledAddress: 'Parbhani - Jintur Road Prabhavati Nagar',
      masterPhone: 'No data found in the Master',
      crawledPhone: '8879937717',
      masterUrl: 'kpmutha-bajaj-prabhavati-nagar-parbhani.com',
      crawledUrl: 'Matched',
      matched: true
    },
    {
      code: '10219',
      masterName: 'No data found in the Master',
      crawledName: 'mgb bajaj automobiles',
      masterAddress: 'Plot No .11, Rithwik Enclave, Current Office Centre, Nellore DT',
      crawledAddress: 'Ground Floor, Flat Number 11, GNT Road beside Nanda Orbit, Mall Rithwik Enclave',
      masterPhone: '8291898769',
      crawledPhone: 'Matched',
      masterUrl: 'No data found in the Master',
      crawledUrl: 'mgbrothers.com',
      matched: false
    },
    {
      code: '10257',
      masterName: 'pagariya bajaj',
      crawledName: 'pagariya auto centre bajaj, mehrun, jalgaon',
      masterAddress: 'Nehru Chowk, Station Road, Jalgaon, Maharashtra, 425001',
      crawledAddress: 'Nehru Chowk Station Road',
      masterPhone: '9167085970',
      crawledPhone: 'Matched',
      masterUrl: 'pagariya-bajaj-midc-road-jalgaon.com',
      crawledUrl: 'Matched',
      matched: true
    },
    {
      code: '10268',
      masterName: 'bajaj auto (pagariya auto centre, aurangabad, adalat road)',
      crawledName: 'pagariya auto centre bajaj, adalat road, chhatrapati sambhajinagar',
      masterAddress: 'C/o Pagariya Tower Adalat Road, Opp: Dist Court, Chhatrapati Sambhajinagar, Maharashtra 431005',
      crawledAddress: 'C/o Pagariya Tower Adalat Road, Opp: Dist Court',
      masterPhone: '9167086697',
      crawledPhone: 'Matched',
      masterUrl: 'pagariya-bajaj-man-mandir-aurangbad.com',
      crawledUrl: 'Matched',
      matched: true
    }
  ];

  // Metric cards definitions with dynamic data generator based on filters
  const metrics: MetricCardData[] = useMemo(() => {
    const isFiltered = activeFilterCount > 0;
    const filterFactor = activeFilterCount > 0 ? Math.max(0.2, 1 - activeFilterCount * 0.15) : 1;
    const factor = filterFactor;

    return [
      {
        id: 'search',
        label: 'Search',
        value: Math.round(4241879 * factor).toLocaleString(),
        numValue: Math.round(4241879 * factor),
        icon: Search,
        color: 'text-blue-600 bg-blue-50 border-blue-200',
        chartData: [68000, 66000, 78000, 67000, 68000, 77000, 68000, 72000, 82000, 73000, 76000, 70000, 65000, 72000, 64426, 74000, 63000, 71000]
      },
      {
        id: 'websiteClicks',
        label: 'Website Clicks',
        value: Math.round(14196 * factor).toLocaleString(),
        numValue: Math.round(14196 * factor),
        icon: Globe,
        color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
        chartData: [420, 480, 510, 490, 530, 620, 580, 610, 720, 690, 640, 590, 610, 680, 650, 710, 580, 640]
      },
      {
        id: 'reviews',
        label: 'Reviews',
        value: Math.round(212190 * factor).toLocaleString(),
        numValue: Math.round(212190 * factor),
        icon: MessageSquare,
        color: 'text-amber-600 bg-amber-50 border-amber-200',
        chartData: [3200, 3100, 3800, 3500, 3900, 4200, 3950, 4100, 4600, 4300, 4100, 3900, 4050, 4400, 4150, 4500, 3800, 4200]
      },
      {
        id: 'ratings',
        label: 'Ratings',
        value: '4.08',
        numValue: 4.08,
        icon: Star,
        color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
        chartData: [4.1, 4.0, 4.2, 4.1, 4.1, 4.2, 4.0, 4.1, 4.3, 4.2, 4.1, 4.0, 4.1, 4.2, 4.1, 4.2, 4.0, 4.1]
      },
      {
        id: 'call',
        label: 'Call',
        value: Math.round(251094 * factor).toLocaleString(),
        numValue: Math.round(251094 * factor),
        icon: Phone,
        color: 'text-rose-600 bg-rose-50 border-rose-200',
        chartData: [3800, 3600, 4200, 3900, 4100, 4800, 4300, 4600, 5200, 4900, 4700, 4200, 4400, 4900, 4600, 5100, 4300, 4700]
      },
      {
        id: 'directions',
        label: 'Directions',
        value: Math.round(342884 * factor).toLocaleString(),
        numValue: Math.round(342884 * factor),
        icon: Navigation,
        color: 'text-purple-600 bg-purple-50 border-purple-200',
        chartData: [5200, 5000, 5800, 5400, 5700, 6400, 6100, 6300, 7100, 6800, 6500, 6100, 6300, 6900, 6400, 7200, 6100, 6600]
      },
      {
        id: 'postCount',
        label: 'Post Count',
        value: Math.round(53403 * factor).toLocaleString(),
        numValue: Math.round(53403 * factor),
        icon: FileText,
        color: 'text-teal-600 bg-teal-50 border-teal-200',
        chartData: [850, 820, 950, 890, 920, 1050, 980, 1010, 1150, 1080, 1040, 970, 990, 1100, 1030, 1140, 960, 1020]
      },
      {
        id: 'gmbCount',
        label: 'GMB Count',
        value: Math.round(683 * factor).toLocaleString(),
        numValue: Math.round(683 * factor),
        icon: Store,
        color: 'text-cyan-600 bg-cyan-50 border-cyan-200',
        chartData: [683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683, 683]
      }
    ];
  }, [activeFilterCount]);

  // Active selected metric objects for multi-metric chart (shows all data when 0 cards selected)
  const activeMetrics = useMemo(() => {
    if (selectedMetrics.length === 0) {
      return metrics; // When no cards selected, return all metrics
    }
    return metrics.filter(m => selectedMetrics.includes(m.id));
  }, [metrics, selectedMetrics]);

  // Filtered stores table list
  const filteredStores = useMemo(() => {
    return mockStores.filter(store => {
      if (filters.zone && filters.zone.length > 0 && store.zone && !filters.zone.map(z => z.toUpperCase()).includes(store.zone.toUpperCase())) return false;
      if (filters.region && filters.region.length > 0 && store.region && !filters.region.map(r => r.toUpperCase()).includes(store.region.toUpperCase())) return false;
      if (filters.city && filters.city.length > 0 && store.city && !filters.city.map(c => c.toUpperCase()).includes(store.city.toUpperCase())) return false;
      if (filters.parentDealer && filters.parentDealer.length > 0 && !filters.parentDealer.map(d => d.toLowerCase()).some(d => store.business.toLowerCase().includes(d))) return false;
      
      if (tableSearch.trim() !== '') {
        const q = tableSearch.toLowerCase();
        return store.business.toLowerCase().includes(q) || store.storeCode.toLowerCase().includes(q);
      }
      return true;
    });
  }, [tableSearch, filters]);

  // Dynamic status tab counts based on quick filters
  const statusCounts = useMemo(() => {
    const counts = {
      VERIFIED: 0,
      UNVERIFIED: 0,
      'IN VERIFICATION': 0,
      'ACTION NEEDED': 0,
      UNKNOWN: 0
    };

    mockStatusRecords.forEach(row => {
      // Find matching store to apply quick filters
      const matchingStore = mockStores.find(s => s.storeCode === row.storeCode);
      if (matchingStore) {
        if (filters.zone && filters.zone.length > 0 && matchingStore.zone && !filters.zone.map(z => z.toUpperCase()).includes(matchingStore.zone.toUpperCase())) return;
        if (filters.region && filters.region.length > 0 && matchingStore.region && !filters.region.map(r => r.toUpperCase()).includes(matchingStore.region.toUpperCase())) return;
        if (filters.city && filters.city.length > 0 && matchingStore.city && !filters.city.map(c => c.toUpperCase()).includes(matchingStore.city.toUpperCase())) return;
        if (filters.parentDealer && filters.parentDealer.length > 0 && !filters.parentDealer.map(d => d.toLowerCase()).some(d => matchingStore.business.toLowerCase().includes(d))) return;
      } else if (activeFilterCount > 0) {
        return;
      }

      if (row.status === 'Verified') counts.VERIFIED++;
      else if (row.status === 'Unverified') counts.UNVERIFIED++;
      else if (row.status === 'In Verification') counts['IN VERIFICATION']++;
      else if (row.status === 'Action Needed') counts['ACTION NEEDED']++;
      else if (row.status === 'Unknown') counts.UNKNOWN++;
    });

    // Fallback to initial standard counts if no active filters
    if (activeFilterCount === 0) {
      return {
        VERIFIED: 657,
        UNVERIFIED: 20,
        'IN VERIFICATION': 0,
        'ACTION NEEDED': 4,
        UNKNOWN: 77
      };
    }

    return counts;
  }, [filters, activeFilterCount]);

  // Filtered status records for Status sub-view matching tab selection, search, and quick filters
  const filteredStatusRecords = useMemo(() => {
    return mockStatusRecords.filter(row => {
      if (statusTab === 'VERIFIED' && row.status !== 'Verified') return false;
      if (statusTab === 'UNVERIFIED' && row.status !== 'Unverified') return false;
      if (statusTab === 'IN VERIFICATION' && row.status !== 'In Verification') return false;
      if (statusTab === 'ACTION NEEDED' && row.status !== 'Action Needed') return false;
      if (statusTab === 'UNKNOWN' && row.status !== 'Unknown') return false;

      // Find matching store to apply quick filters
      const matchingStore = mockStores.find(s => s.storeCode === row.storeCode);
      if (matchingStore) {
        if (filters.zone && filters.zone.length > 0 && matchingStore.zone && !filters.zone.map(z => z.toUpperCase()).includes(matchingStore.zone.toUpperCase())) return false;
        if (filters.region && filters.region.length > 0 && matchingStore.region && !filters.region.map(r => r.toUpperCase()).includes(matchingStore.region.toUpperCase())) return false;
        if (filters.city && filters.city.length > 0 && matchingStore.city && !filters.city.map(c => c.toUpperCase()).includes(matchingStore.city.toUpperCase())) return false;
        if (filters.parentDealer && filters.parentDealer.length > 0 && !filters.parentDealer.map(d => d.toLowerCase()).some(d => matchingStore.business.toLowerCase().includes(d))) return false;
      } else if (activeFilterCount > 0) {
        return false;
      }

      if (statusSearch.trim() !== '') {
        const q = statusSearch.toLowerCase();
        return row.businessName.toLowerCase().includes(q) || 
               row.storeCode.toLowerCase().includes(q) || 
               row.address.toLowerCase().includes(q) ||
               row.phoneNumber.includes(q);
      }
      return true;
    });
  }, [statusTab, statusSearch, filters, activeFilterCount]);

  // Sorted stores list
  const sortedStores = useMemo(() => {
    return [...filteredStores].sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];

      if (typeof valA === 'string') valA = (valA as string).toLowerCase();
      if (typeof valB === 'string') valB = (valB as string).toLowerCase();

      if (valA < valB) return sortAsc ? -1 : 1;
      if (valA > valB) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [filteredStores, sortField, sortAsc]);

  // Table sort trigger
  const handleSort = (field: keyof StoreRecord) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  // Select all table rows
  const handleSelectAllRows = () => {
    if (selectedRows.length === sortedStores.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(sortedStores.map(s => s.id));
    }
  };

  // Toggle single row selection
  const handleToggleRow = (id: string) => {
    setSelectedRows(prev => prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]);
  };

  // Chart dates label mock
  const chartDates = [
    'May 21', 'May 24', 'May 27', 'Jun 1', 'Jun 6', 'Jun 11', 'Jun 16', 'Jun 21', 
    'Jun 26', 'Jul 1', 'Jul 5', 'Jul 6', 'Jul 8', 'Jul 9', 'Jul 11', 'Jul 13', 'Jul 14', 'Jul 15'
  ];

  return (
    <div className="flex-1 flex min-w-0 bg-[#F8FAFC] font-sans h-screen overflow-hidden select-none relative">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-slide-up border border-slate-700 text-[13px] font-bold">
          <CheckCircle2 size={16} className="text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MAIN GEOBIZ CONTENT CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto custom-scrollbar p-8">
        
        {isCreateReportView || activeTab === 'geobiz-reports' ? (
          /* ========================================================================= */
          /* REDESIGNED CREATE REPORT PAGE & UX FLOW                                   */
          /* ========================================================================= */
          <div className="flex flex-col gap-6 animate-fade-in select-none">
            
            {/* 1. BREADCRUMBS & TOP CONTROLS BAR */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-border-default/60">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsCreateReportView(false)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-[12.5px] font-extrabold hover:bg-slate-50 transition-all cursor-pointer shadow-2xs"
                >
                  <ArrowLeft size={14} />
                  <span>Back to Dashboard</span>
                </button>
                <div className="flex items-center gap-2 text-[13px] font-extrabold text-text-tertiary">
                  <span className="hover:text-text-primary cursor-pointer" onClick={() => setIsCreateReportView(false)}>Dashboard</span>
                  <span>/</span>
                  <span className="text-text-primary font-black">Create Report</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-[38px] items-center gap-2 rounded-xl border border-border-default bg-white px-3.5 text-[12.5px] font-bold text-text-secondary shadow-2xs">
                  <CalendarIcon size={14} className="text-text-tertiary" />
                  <span>16 MAY - 15 JUL</span>
                </div>
              </div>
            </div>

            {/* 2. SUGGESTED REPORTS SECTION */}
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <h2 className="text-[16px] font-black text-text-primary tracking-tight">Suggested Reports</h2>
                <span className="text-[12px] font-bold text-text-tertiary">Pick a pre-configured template or build a custom report</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
                {/* Custom Report Card */}
                <div className="bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-700 text-white rounded-[22px] p-5 shadow-md flex flex-col justify-between relative overflow-hidden group hover:shadow-xl transition-all border border-blue-400/30">
                  <div className="absolute -right-4 -bottom-4 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform" />
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white mb-3">
                      <SlidersHorizontal size={20} />
                    </div>
                    <h3 className="text-[16px] font-black leading-snug">Create custom Report</h3>
                    <p className="text-[11.5px] text-blue-100 font-semibold mt-1 leading-relaxed">
                      Configure custom metric parameters, date ranges, and brand locations.
                    </p>
                  </div>
                  <button
                    onClick={() => handleOpenReportModal('Custom')}
                    className="mt-5 w-full py-2.5 rounded-xl bg-white text-blue-700 text-[12.5px] font-black hover:bg-blue-50 active:scale-95 transition-all shadow-sm cursor-pointer uppercase tracking-wider"
                  >
                    CREATE
                  </button>
                </div>

                {/* Performance Report Card */}
                <div className="bg-white rounded-[22px] p-5 border border-border-default/80 flex flex-col justify-between hover:border-blue-300 hover:shadow-md transition-all group">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                        <TrendingUp size={20} />
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-black uppercase">PDF / CSV</span>
                    </div>
                    <h3 className="text-[15px] font-black text-text-primary leading-snug">Performance Report</h3>
                    <p className="text-[11.5px] text-text-tertiary font-semibold mt-1 leading-relaxed">
                      Complete overview of search views, map traffic, calls, and direction clicks.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-5">
                    <button
                      onClick={() => handleOpenReportModal('Performance')}
                      className="flex-1 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-[11.5px] font-extrabold hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all cursor-pointer uppercase"
                    >
                      SELECT GMB
                    </button>
                    <button
                      onClick={() => showToast('Instant export of Performance Report for 683 GMBs generated.')}
                      className="p-2 rounded-xl border border-slate-200 bg-white text-text-secondary hover:text-blue-600 hover:bg-slate-50 transition-all cursor-pointer"
                      title="Quick Download"
                    >
                      <Download size={14} />
                    </button>
                  </div>
                </div>

                {/* Review Report Card */}
                <div className="bg-white rounded-[22px] p-5 border border-border-default/80 flex flex-col justify-between hover:border-amber-300 hover:shadow-md transition-all group">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100">
                        <Star size={20} />
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-black uppercase">PDF / CSV</span>
                    </div>
                    <h3 className="text-[15px] font-black text-text-primary leading-snug">Review Report</h3>
                    <p className="text-[11.5px] text-text-tertiary font-semibold mt-1 leading-relaxed">
                      Rating distribution, review counts, customer sentiment & reply speeds.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-5">
                    <button
                      onClick={() => handleOpenReportModal('Review')}
                      className="flex-1 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-[11.5px] font-extrabold hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200 transition-all cursor-pointer uppercase"
                    >
                      SELECT GMB
                    </button>
                    <button
                      onClick={() => showToast('Instant export of Review Report generated.')}
                      className="p-2 rounded-xl border border-slate-200 bg-white text-text-secondary hover:text-amber-600 hover:bg-slate-50 transition-all cursor-pointer"
                      title="Quick Download"
                    >
                      <Download size={14} />
                    </button>
                  </div>
                </div>

                {/* Performance Desktop Card */}
                <div className="bg-white rounded-[22px] p-5 border border-border-default/80 flex flex-col justify-between hover:border-indigo-300 hover:shadow-md transition-all group">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
                        <Laptop size={20} />
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase">PDF</span>
                    </div>
                    <h3 className="text-[15px] font-black text-text-primary leading-snug">Performance Desktop</h3>
                    <p className="text-[11.5px] text-text-tertiary font-semibold mt-1 leading-relaxed">
                      Desktop search queries and desktop Google Maps impressions.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-5">
                    <button
                      onClick={() => handleOpenReportModal('Performance Desktop')}
                      className="flex-1 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-[11.5px] font-extrabold hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-all cursor-pointer uppercase"
                    >
                      SELECT GMB
                    </button>
                    <button
                      onClick={() => showToast('Desktop performance dataset exported.')}
                      className="p-2 rounded-xl border border-slate-200 bg-white text-text-secondary hover:text-indigo-600 hover:bg-slate-50 transition-all cursor-pointer"
                      title="Quick Download"
                    >
                      <Download size={14} />
                    </button>
                  </div>
                </div>

                {/* Performance Mobile Card */}
                <div className="bg-white rounded-[22px] p-5 border border-border-default/80 flex flex-col justify-between hover:border-purple-300 hover:shadow-md transition-all group">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100">
                        <Smartphone size={20} />
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-black uppercase">PDF</span>
                    </div>
                    <h3 className="text-[15px] font-black text-text-primary leading-snug">Performance Mobile</h3>
                    <p className="text-[11.5px] text-text-tertiary font-semibold mt-1 leading-relaxed">
                      Mobile search impressions and mobile map navigation requests.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-5">
                    <button
                      onClick={() => handleOpenReportModal('Performance Mobile')}
                      className="flex-1 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-[11.5px] font-extrabold hover:bg-purple-50 hover:text-purple-600 hover:border-purple-200 transition-all cursor-pointer uppercase"
                    >
                      SELECT GMB
                    </button>
                    <button
                      onClick={() => showToast('Mobile performance report exported.')}
                      className="p-2 rounded-xl border border-slate-200 bg-white text-text-secondary hover:text-purple-600 hover:bg-slate-50 transition-all cursor-pointer"
                      title="Quick Download"
                    >
                      <Download size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. REPORT LOGS & HISTORY SECTION */}
            <div className="bg-white border border-border-default/80 rounded-[24px] p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border-default">
                <h3 className="text-[16px] font-black text-text-primary tracking-tight">Report Logs</h3>

                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/60">
                  <button
                    onClick={() => setReportLogsTab('Scheduled')}
                    className={`px-3.5 py-1.5 rounded-lg text-[12px] font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                      reportLogsTab === 'Scheduled' ? 'bg-white text-blue-600 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>Scheduled</span>
                    <span className="px-1.5 py-0.2 rounded-full bg-slate-200 text-slate-700 text-[10px] font-black">0</span>
                  </button>

                  <button
                    onClick={() => setReportLogsTab('Sent')}
                    className={`px-3.5 py-1.5 rounded-lg text-[12px] font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                      reportLogsTab === 'Sent' ? 'bg-white text-blue-600 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>Sent / History</span>
                    <span className="px-1.5 py-0.2 rounded-full bg-blue-100 text-blue-700 text-[10px] font-black">{sentReportLogs.length}</span>
                  </button>
                </div>
              </div>

              {reportLogsTab === 'Scheduled' ? (
                <div className="py-16 flex flex-col items-center justify-center text-center">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 mb-3">
                    <Clock size={24} />
                  </div>
                  <h4 className="text-[15px] font-extrabold text-slate-700">No scheduled reports found.</h4>
                  <p className="text-[12px] text-text-tertiary max-w-sm mt-1 mb-4">Set up recurring weekly or monthly automated report delivery to your email inbox.</p>
                  <button
                    onClick={() => handleOpenReportModal('Scheduled Automated')}
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white text-[12px] font-extrabold hover:bg-slate-800 transition-all cursor-pointer shadow-xs"
                  >
                    + Schedule Automated Report
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto custom-scrollbar mt-4">
                  <table className="w-full text-left text-[12.5px] border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold text-slate-600 uppercase tracking-wider">
                        <th className="py-3 px-4">Report Name</th>
                        <th className="py-3 px-4">Template Type</th>
                        <th className="py-3 px-4">Generated Date</th>
                        <th className="py-3 px-4">GMB Count</th>
                        <th className="py-3 px-4">Format & Size</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
                      {sentReportLogs.map(log => (
                        <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3.5 px-4 font-bold text-slate-900">{log.name}</td>
                          <td className="py-3.5 px-4 font-medium text-slate-600">{log.type}</td>
                          <td className="py-3.5 px-4 text-slate-500 font-mono text-[11.5px]">{log.date}</td>
                          <td className="py-3.5 px-4 font-bold text-blue-600">{log.stores} Stores</td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center gap-1.5 bg-slate-100 px-2.5 py-0.5 rounded-full text-[11px] font-black text-slate-700">
                              {log.format} ({log.size})
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => showToast(`Downloaded ${log.name} (${log.format})`)}
                              className="px-3 py-1.5 rounded-lg border border-blue-200 bg-blue-50 text-blue-700 text-[11.5px] font-extrabold hover:bg-blue-100 transition-colors cursor-pointer"
                            >
                              Download
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        ) : activeTab === 'geobiz-status' ? (
          /* SUB-VIEW: STATUS MATCHING YOUR SHARED SCREENSHOT EXACTLY */
          <div className="flex flex-col gap-5 bg-white rounded-[24px] border border-border-default/80 p-6 shadow-sm">
            
            {/* Header Title */}
            <div className="flex items-center justify-between">
              <h1 className="text-[18px] font-black text-slate-800 tracking-tight">Status</h1>
              <div className="flex items-center gap-2 text-[12px] font-bold text-text-tertiary">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>GMB API Connected</span>
              </div>
            </div>

            {/* ⚡ QUICK FILTERS BAR - SINGLE LINE & MULTI-SELECT WITH COUNT BADGES */}
            <div className="bg-white border border-border-default/80 rounded-[20px] p-3 mb-2 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
              <div className="flex items-center gap-2.5 w-full overflow-x-auto custom-scrollbar py-0.5">
                {Object.keys(filterOptions).map((key) => {
                  const filterKey = key as keyof typeof filterOptions;
                  const label = filterLabels[filterKey];
                  const selectedArr = filters[filterKey] || [];
                  const selectedCount = selectedArr.length;
                  const isDropdownOpen = openDropdown === filterKey;

                  return (
                    <div key={filterKey} className="relative flex-1 min-w-[135px] shrink-0">
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(isDropdownOpen ? null : filterKey)}
                        className={`w-full flex h-[38px] items-center justify-between px-3 rounded-xl border text-[12px] font-extrabold transition-all cursor-pointer select-none ${
                          selectedCount > 0 
                            ? 'bg-blue-50/90 border-blue-300 text-blue-700 shadow-2xs' 
                            : 'bg-white border-border-default text-text-primary hover:bg-slate-50'
                        }`}
                      >
                        <span className="text-slate-700 font-extrabold truncate mr-1.5">{label}</span>
                        <div className="flex items-center gap-1 shrink-0">
                          {/* SHOW NUMBER (COUNT) INSTEAD OF TEXT */}
                          <span className={`px-2 py-0.5 rounded-full text-[10.5px] font-black ${
                            selectedCount > 0 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {selectedCount > 0 ? selectedCount : 'All'}
                          </span>
                          <ChevronDown size={13} className={`text-slate-400 transition-transform ${isDropdownOpen ? 'rotate-180 text-blue-600' : ''}`} />
                        </div>
                      </button>

                      {/* Multi-Select Checkbox Dropdown Menu */}
                      {isDropdownOpen && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={() => setOpenDropdown(null)} />
                          <div className="absolute left-0 top-full mt-2 bg-white border border-border-default shadow-2xl rounded-2xl p-2 z-50 w-64 max-h-64 overflow-y-auto custom-scrollbar animate-scale-in">
                            <div className="px-2 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between">
                              <span className="text-[11px] font-black uppercase text-slate-400">Select {label}</span>
                              {selectedCount > 0 && (
                                <button
                                  type="button"
                                  onClick={() => setFilters(prev => ({ ...prev, [filterKey]: [] }))}
                                  className="text-[11px] font-black text-rose-600 hover:underline cursor-pointer"
                                >
                                  Clear
                                </button>
                              )}
                            </div>

                            {filterOptions[filterKey].filter(opt => opt !== 'All').map(opt => {
                              const isChecked = selectedArr.includes(opt);
                              return (
                                <label
                                  key={opt}
                                  className={`w-full text-left px-3 py-2 text-[12px] font-bold rounded-xl transition-all flex items-center justify-between cursor-pointer select-none ${
                                    isChecked ? 'bg-blue-50 text-blue-700 font-extrabold' : 'text-slate-700 hover:bg-slate-50'
                                  }`}
                                >
                                  <span className="truncate pr-2">{opt}</span>
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => {
                                      setFilters(prev => {
                                        const current = prev[filterKey] || [];
                                        const updated = current.includes(opt)
                                          ? current.filter(item => item !== opt)
                                          : [...current, opt];
                                        return { ...prev, [filterKey]: updated };
                                      });
                                    }}
                                    className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary cursor-pointer"
                                  />
                                </label>
                              );
                            })}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ACTIVE FILTER CHIPS BAR FOR MULTI-SELECT */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-blue-50/40 rounded-2xl border border-blue-100/80 animate-fade-in">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider mr-1">Active Filters ({activeFilterCount}):</span>
                  {Object.keys(filters).map(key => {
                    const filterKey = key as keyof typeof filters;
                    const selectedItems = filters[filterKey] || [];
                    if (selectedItems.length === 0) return null;

                    return selectedItems.map(val => (
                      <span 
                        key={`${key}-${val}`} 
                        className="inline-flex items-center gap-1.5 bg-white border border-blue-200 text-blue-700 px-3 py-1 rounded-full text-[11.5px] font-extrabold shadow-2xs"
                      >
                        <span className="text-slate-400 font-bold">{filterLabels[filterKey as string]}:</span>
                        <span>{val}</span>
                        <button 
                          type="button"
                          onClick={() => {
                            setFilters(prev => ({
                              ...prev,
                              [filterKey]: (prev[filterKey] || []).filter(i => i !== val)
                            }));
                          }}
                          className="hover:bg-blue-100 rounded-full p-0.5 transition-colors cursor-pointer text-blue-600"
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ));
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="flex h-[32px] items-center gap-1.5 px-3.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-600 text-[11.5px] font-extrabold hover:bg-rose-100 transition-all cursor-pointer shadow-2xs"
                >
                  <RotateCcw size={13} />
                  <span>Clear All Filters</span>
                </button>
              </div>
            )}

            {/* 1. TOP HORIZONTAL STATUS TAB CONTROLLER - REDESIGNED */}
            <div className="w-full bg-slate-50/70 border border-slate-200/80 rounded-2xl p-1.5 shadow-2xs">
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-2 w-full">
                {[
                  { id: 'VERIFIED', label: 'VERIFIED', count: statusCounts.VERIFIED, icon: CheckCircle2, activeClass: 'bg-white border-emerald-300 text-emerald-700 shadow-xs ring-2 ring-emerald-500/10', badgeBg: 'bg-emerald-600 text-white', iconColor: 'text-emerald-600' },
                  { id: 'UNVERIFIED', label: 'UNVERIFIED', count: statusCounts.UNVERIFIED, icon: XCircle, activeClass: 'bg-white border-rose-300 text-rose-700 shadow-xs ring-2 ring-rose-500/10', badgeBg: 'bg-rose-500 text-white', iconColor: 'text-rose-500' },
                  { id: 'IN VERIFICATION', label: 'IN VERIFICATION', count: statusCounts['IN VERIFICATION'], icon: Clock, activeClass: 'bg-white border-amber-300 text-amber-700 shadow-xs ring-2 ring-amber-500/10', badgeBg: 'bg-amber-500 text-white', iconColor: 'text-amber-500' },
                  { id: 'ACTION NEEDED', label: 'ACTION NEEDED', count: statusCounts['ACTION NEEDED'], icon: AlertTriangle, activeClass: 'bg-white border-rose-300 text-rose-700 shadow-xs ring-2 ring-rose-500/10', badgeBg: 'bg-rose-600 text-white', iconColor: 'text-rose-600' },
                  { id: 'UNKNOWN', label: 'UNKNOWN', count: statusCounts.UNKNOWN, icon: HelpCircle, activeClass: 'bg-white border-blue-300 text-blue-700 shadow-xs ring-2 ring-blue-500/10', badgeBg: 'bg-blue-600 text-white', iconColor: 'text-blue-600' },
                ].map((tab) => {
                  const isActive = statusTab === tab.id;
                  const IconComponent = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setStatusTab(tab.id as any)}
                      className={`w-full py-3 px-3.5 rounded-xl border flex items-center justify-between gap-2 text-[12px] font-extrabold transition-all duration-200 cursor-pointer select-none ${
                        isActive 
                          ? tab.activeClass 
                          : 'border-transparent text-slate-600 hover:bg-white/70 hover:text-slate-900'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <IconComponent size={16} className={isActive ? tab.iconColor : 'text-slate-400'} />
                        <span className="truncate tracking-tight">{tab.label}</span>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black shrink-0 shadow-2xs ${tab.badgeBg}`}>
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. SEARCH AND ACTION CONTROLS ROW */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="relative w-72 group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary group-focus-within:text-primary transition-colors" />
                <input
                  type="text"
                  placeholder="Search and Filter"
                  value={statusSearch}
                  onChange={(e) => setStatusSearch(e.target.value)}
                  className="w-full h-[38px] pl-9 pr-8 rounded-xl border border-slate-200 bg-white text-[12.5px] font-semibold text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-text-tertiary"
                />
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary pointer-events-none" />
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => showToast('Filtered status view records.')}
                  className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-text-secondary hover:bg-slate-50 transition-colors cursor-pointer"
                  title="Filter Status"
                >
                  <Filter size={15} />
                </button>

                {/* SETUP CTA WITH DROPDOWN OPTIONS MATCHING SCREENSHOT */}
                <div className="relative">
                  <button
                    onClick={() => setShowSetupDropdown(!showSetupDropdown)}
                    className="flex h-[38px] items-center gap-2 rounded-xl bg-[#1867FF] px-4 text-[12px] font-extrabold uppercase text-white hover:bg-[#0E57E8] active:scale-95 transition-all shadow-sm cursor-pointer select-none"
                  >
                    <RotateCw size={14} />
                    <span>SETUP</span>
                    <ChevronDown size={14} className={`transition-transform duration-200 ${showSetupDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {showSetupDropdown && (
                    <>
                      {/* Invisible backdrop to close on outside click */}
                      <div className="fixed inset-0 z-30" onClick={() => setShowSetupDropdown(false)} />

                      {/* Dropdown Card */}
                      <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-slate-200/90 shadow-2xl rounded-2xl py-2 z-40 animate-fade-in flex flex-col text-slate-800 text-[13.5px] font-bold">
                        <button
                          type="button"
                          onClick={() => {
                            setShowSetupDropdown(false);
                            setShowSingleBusinessModal(true);
                          }}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 text-left transition-colors cursor-pointer text-slate-800 hover:text-[#1867FF]"
                        >
                          <Building2 size={16} className="text-slate-400 shrink-0" />
                          <span>Add a single business</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setShowSetupDropdown(false);
                            setShowBulkImportModal(true);
                          }}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 text-left transition-colors cursor-pointer text-slate-800 hover:text-[#1867FF] border-t border-slate-100"
                        >
                          <Upload size={16} className="text-slate-400 shrink-0" />
                          <span>Bulk Import (max. 50)</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>

                {/* MORE OPTIONS 3-DOTS DROPDOWN MATCHING SCREENSHOT */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowMoreStatusDropdown(!showMoreStatusDropdown)}
                    className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-text-secondary hover:bg-slate-50 transition-colors cursor-pointer select-none"
                    title="More Options"
                  >
                    <MoreVertical size={16} />
                  </button>

                  {showMoreStatusDropdown && (
                    <>
                      {/* Invisible backdrop to close on outside click */}
                      <div className="fixed inset-0 z-30" onClick={() => setShowMoreStatusDropdown(false)} />

                      {/* Dropdown Card matching screenshot options */}
                      <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-slate-200/90 shadow-2xl rounded-2xl py-1.5 z-40 animate-fade-in flex flex-col text-slate-800 text-[13.5px] font-bold">
                        <button
                          type="button"
                          onClick={() => {
                            setShowMoreStatusDropdown(false);
                            setShowBulkImportModal(true);
                          }}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-blue-50 text-left transition-colors cursor-pointer text-[#1867FF] font-extrabold"
                        >
                          <Edit3 size={16} className="text-[#1867FF] shrink-0" />
                          <span>Bulk Upload</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setShowMoreStatusDropdown(false);
                            showToast('Downloaded status report dataset (CSV).');
                          }}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 text-left transition-colors cursor-pointer text-slate-800 hover:text-[#1867FF]"
                        >
                          <Download size={15} className="text-slate-400 shrink-0" />
                          <span>Download</span>
                        </button>

                        <button
                          type="button"
                          disabled={selectedStatusRows.length === 0}
                          onClick={() => {
                            if (selectedStatusRows.length === 0) return;
                            setShowMoreStatusDropdown(false);
                            showToast(`Deleted ${selectedStatusRows.length} selected locations.`);
                            setSelectedStatusRows([]);
                          }}
                          className={`flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                            selectedStatusRows.length > 0
                              ? 'text-rose-600 hover:bg-rose-50 cursor-pointer font-bold'
                              : 'text-slate-300 cursor-not-allowed font-medium'
                          }`}
                        >
                          <Trash2 size={15} className={selectedStatusRows.length > 0 ? 'text-rose-500 shrink-0' : 'text-slate-300 shrink-0'} />
                          <span>Delete</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setShowMoreStatusDropdown(false);
                            showToast('Opening advanced status view...');
                          }}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 text-left transition-colors cursor-pointer text-slate-800 hover:text-[#1867FF] border-t border-slate-100"
                        >
                          <ExternalLink size={15} className="text-slate-400 shrink-0" />
                          <span>Open Up...</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* 3. STATUS LOCATION TABLE MATCHING SCREENSHOT */}
            <div className="overflow-x-auto custom-scrollbar border border-slate-200/80 rounded-xl mt-2">
              <table className="w-full border-collapse text-left text-[12px]">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-extrabold text-slate-700 uppercase tracking-wider">
                    <th className="py-3.5 px-4 w-10">
                      <input 
                        type="checkbox" 
                        checked={selectedStatusRows.length === filteredStatusRecords.length && filteredStatusRecords.length > 0}
                        onChange={() => {
                          if (selectedStatusRows.length === filteredStatusRecords.length) setSelectedStatusRows([]);
                          else setSelectedStatusRows(filteredStatusRecords.map(r => r.id));
                        }}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500/20 cursor-pointer"
                      />
                    </th>
                    <th className="py-3.5 px-4 font-black text-slate-800">Business Name</th>
                    <th className="py-3.5 px-4 font-black text-slate-800">Store code</th>
                    <th className="py-3.5 px-4 font-black text-slate-800 min-w-[280px]">Business (Address)</th>
                    <th className="py-3.5 px-4 font-black text-slate-800">Status</th>
                    <th className="py-3.5 px-4 font-black text-slate-800">Match Status</th>
                    <th className="py-3.5 px-4 font-black text-slate-800">Category</th>
                    <th className="py-3.5 px-4 font-black text-slate-800">Phone Number</th>
                    <th className="py-3.5 px-4 font-black text-slate-800">Opening Hours</th>
                    <th className="py-3.5 px-4 font-black text-slate-800 min-w-[220px]">website URL</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/60 font-semibold text-slate-700">
                  {filteredStatusRecords.map((row) => {
                    const isSelected = selectedStatusRows.includes(row.id);
                    return (
                      <tr key={row.id} className={`hover:bg-slate-50/70 transition-colors ${isSelected ? 'bg-blue-50/30' : ''}`}>
                        <td className="py-4 px-4">
                          <input 
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => {
                              setSelectedStatusRows(prev => prev.includes(row.id) ? prev.filter(i => i !== row.id) : [...prev, row.id]);
                            }}
                            className="rounded border-slate-300 text-blue-600 focus:ring-blue-500/20 cursor-pointer"
                          />
                        </td>
                        <td className="py-4 px-4 font-bold text-slate-900">{row.businessName}</td>
                        <td className="py-4 px-4 font-medium text-slate-700">{row.storeCode}</td>
                        <td className="py-4 px-4 text-slate-600 leading-relaxed max-w-xs">{row.address}</td>
                        <td className="py-4 px-4">
                          <span className={`inline-flex items-center gap-1 font-bold ${
                            row.status === 'Verified' ? 'text-emerald-700' : row.status === 'Unverified' ? 'text-rose-600' : 'text-amber-600'
                          }`}>
                            {row.status}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`font-bold ${row.matchStatus ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                            {row.matchStatus ? 'True' : 'False'}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-slate-700">{row.category}</td>
                        <td className="py-4 px-4 font-medium text-slate-800">{row.phoneNumber}</td>
                        <td className="py-4 px-4">
                          <button className="flex items-center gap-1 text-slate-800 font-bold hover:text-blue-600 cursor-pointer">
                            <span>{row.openingHours}</span>
                            <ChevronDown size={13} className="text-slate-400" />
                          </button>
                        </td>
                        <td className="py-4 px-4 text-slate-600 truncate max-w-[200px]" title={row.websiteUrl}>
                          {row.websiteUrl ? (
                            <a href={row.websiteUrl} target="_blank" rel="noreferrer" className="text-slate-700 hover:text-blue-600 hover:underline flex items-center gap-1">
                              <span className="truncate">{row.websiteUrl}</span>
                            </a>
                          ) : (
                            <span className="text-slate-400 italic">-</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

          </div>
        ) : activeTab === 'geobiz-reviews' ? (
          /* SUB-VIEW: REVIEWS WITH DASHBOARD REVIEW SUB-TAB */
          <div className="flex flex-col gap-6">
            
            {/* Header bar matching user screenshot */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-[22px] font-black text-text-primary tracking-tight">Reviews</h1>
              </div>

              {/* Search bar inside header matching product screenshot */}
              <div className="relative w-80 max-w-full">
                <input
                  type="text"
                  value={reviewsSearchInput}
                  onChange={(e) => setReviewsSearchInput(e.target.value)}
                  placeholder="Search location (e.g. Triumph Imphal - 14390)"
                  className="w-full h-[40px] pl-3 pr-8 rounded-xl border border-slate-300 bg-white text-[13px] font-bold text-slate-800 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-xs"
                />
                {reviewsSearchInput && (
                  <button
                    type="button"
                    onClick={() => setReviewsSearchInput('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 font-extrabold cursor-pointer text-[12px]"
                  >
                    ✖
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                {/* Product Standard Date Range Filter for Reviews */}
                <div className="relative">
                  <button 
                    type="button"
                    onClick={() => setShowReviewsDatePicker(!showReviewsDatePicker)}
                    className="flex h-[40px] items-center gap-2.5 rounded-full border border-border-default bg-white px-4.5 text-[12.5px] font-semibold text-text-secondary hover:border-primary hover:text-primary transition-all cursor-pointer shadow-xs focus:outline-none"
                  >
                    <CalendarIcon className="w-4 h-4 text-primary shrink-0" />
                    <span className="font-bold">{reviewsDateRange}</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-text-tertiary transition-transform duration-200 ${showReviewsDatePicker ? 'rotate-180 text-primary' : ''}`} />
                  </button>

                  {showReviewsDatePicker && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowReviewsDatePicker(false)} />
                      <div className="absolute right-0 top-full mt-2 bg-white border border-border-default shadow-2xl shadow-slate-900/15 rounded-[18px] z-50 overflow-hidden date-range-popover flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-100 w-[320px] sm:w-[350px] md:w-[580px] animate-scale-in">
                        
                        {/* Left Side: Preset Periods */}
                        <div className="w-full md:w-[200px] bg-slate-50/80 py-4 flex flex-col shrink-0">
                          <div className="px-4.5 pb-2.5 text-[9.5px] font-extrabold text-text-tertiary uppercase tracking-widest">
                            Preset Periods
                          </div>
                          <div className="flex flex-col gap-0.5 shrink-0 w-full">
                            {[
                              { label: '23 MAY - 22 JUL' },
                              { label: 'Today' },
                              { label: 'Last 7 Days' },
                              { label: 'Last 30 Days' },
                              { label: 'Last 60 Days' },
                              { label: 'Last 90 Days' },
                              { label: 'Year to Date' }
                            ].map(preset => {
                              const active = reviewsDateRange === preset.label;
                              return (
                                <button
                                  key={preset.label}
                                  type="button"
                                  onClick={() => {
                                    setReviewsDateRange(preset.label);
                                    setShowReviewsDatePicker(false);
                                    showToast(`Reviews filtered for ${preset.label}`);
                                  }}
                                  className={`flex items-center justify-between py-2.5 cursor-pointer text-[12.5px] font-semibold transition-all text-left focus:outline-none ${
                                    active 
                                      ? 'bg-primary-container/70 text-primary border-l-[4px] border-primary pl-3.5 pr-4 font-bold' 
                                      : 'text-text-secondary hover:bg-slate-100/70 border-l-[4px] border-transparent pl-4.5 pr-4'
                                  }`}
                                >
                                  <span>{preset.label}</span>
                                  {active && <Check className="w-4 h-4 text-primary shrink-0" strokeWidth={2.5} />}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Right Side: Interactive DayPicker Calendar */}
                        <div className="p-4 flex flex-col bg-white flex-1 relative overflow-visible" onClick={(e) => e.stopPropagation()}>
                          
                          {/* Header with Title and Date Inputs */}
                          <div className="flex flex-col gap-2.5 mb-3 pb-3 border-b border-border-default shrink-0">
                            <div className="text-left">
                              <h4 className="text-[13px] font-extrabold text-text-primary">Select custom range</h4>
                              <p className="text-[11px] text-text-tertiary font-medium mt-0.5">Pick custom start and end dates</p>
                            </div>

                            <div className="flex items-center gap-1.5 justify-start">
                              <div className="flex flex-col gap-0.5">
                                <span className="text-[8.5px] font-extrabold text-text-tertiary uppercase tracking-wider pl-0.5">Start Date</span>
                                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-primary-light/30 bg-primary-container/20 text-primary font-bold text-[11px] w-[115px] h-8">
                                  <CalendarIcon className="w-3.5 h-3.5 text-primary shrink-0" />
                                  <span className="truncate">2026-05-23</span>
                                </div>
                              </div>
                              
                              <span className="text-slate-300 self-end mb-2 font-light text-[12px]">→</span>
                              
                              <div className="flex flex-col gap-0.5">
                                <span className="text-[8.5px] font-extrabold text-text-tertiary uppercase tracking-wider pl-0.5">End Date</span>
                                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-primary-light/30 bg-primary-container/20 text-primary font-bold text-[11px] w-[115px] h-8">
                                  <CalendarIcon className="w-3.5 h-3.5 text-primary shrink-0" />
                                  <span className="truncate">2026-07-22</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Calendar Wrapper */}
                          <div className="custom-calendar-wrapper relative">
                            <DayPicker
                              mode="range"
                              numberOfMonths={1}
                              pagedNavigation
                              className="text-[12px]"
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
                          </div>

                          {/* Footer Actions */}
                          <div className="flex justify-end w-full gap-2.5 mt-3 pt-3 border-t border-border-default shrink-0">
                            <button 
                              type="button"
                              onClick={() => setShowReviewsDatePicker(false)}
                              className="px-4 py-1.5 rounded-xl text-[12px] font-semibold text-text-secondary hover:bg-slate-100 transition-colors cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button 
                              type="button"
                              onClick={() => {
                                setReviewsDateRange('Custom Range');
                                setShowReviewsDatePicker(false);
                                showToast('Custom reviews date range applied.');
                              }}
                              className="bg-primary text-white px-5 py-1.5 rounded-xl text-[12px] font-bold hover:brightness-110 active:scale-[0.98] transition-all shadow-sm cursor-pointer"
                            >
                              Apply Range
                            </button>
                          </div>
                        </div>

                      </div>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => showToast('Initiated reviews dataset export.')}
                  className="flex h-[40px] items-center gap-2 rounded-xl bg-primary px-4 text-[13px] font-extrabold text-white hover:brightness-110 active:scale-95 transition-all shadow-sm shadow-primary/10 cursor-pointer"
                >
                  <Download size={15} />
                  <span>EXPORTS</span>
                </button>

                <button
                  type="button"
                  onClick={() => showToast('Opening historical reviews download queue...')}
                  className="flex h-[40px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-[13px] font-extrabold text-slate-700 hover:bg-slate-50 transition-all cursor-pointer shadow-xs"
                >
                  <Clock size={14} className="text-slate-400" />
                  <span>HISTORICAL DOWNLOAD</span>
                </button>
              </div>
            </div>

            {/* Sub-tab selection bar exactly like the screenshot with action triggers */}
            <div className="flex flex-wrap items-center justify-between border-b border-slate-200/80 gap-4 -mt-2">
              <div className="flex gap-6 text-[13px] font-extrabold uppercase tracking-wider">
                <button
                  type="button"
                  onClick={() => setReviewsSubTab('DASHBOARD_REVIEW')}
                  className={`py-3.5 px-1 border-b-2 transition-all cursor-pointer ${
                    reviewsSubTab === 'DASHBOARD_REVIEW'
                      ? 'border-primary text-primary font-black'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Dashboard Review
                </button>
                <button
                  type="button"
                  onClick={() => setReviewsSubTab('REVIEW')}
                  className={`py-3.5 px-1 border-b-2 transition-all cursor-pointer ${
                    reviewsSubTab === 'REVIEW'
                      ? 'border-primary text-primary font-black'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Review Feed
                </button>
              </div>

              {/* Action buttons on the right side of the sub-tabs bar */}
              <div className="flex items-center gap-2.5 pb-2.5 lg:pb-0">
                <button
                  type="button"
                  onClick={() => setShowQrModal(true)}
                  className="flex h-[34px] items-center gap-2 rounded-lg bg-primary px-4 text-[11px] font-black text-white hover:brightness-110 active:scale-95 transition-all shadow-xs cursor-pointer"
                >
                  <span>GENERATE QR CODE</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    showToast('Fetched latest Google Business Profile reviews successfully!');
                  }}
                  className="flex h-[34px] items-center gap-2 rounded-lg bg-primary px-4 text-[11px] font-black text-white hover:brightness-110 active:scale-95 transition-all shadow-xs cursor-pointer"
                >
                  <span>FETCH LATEST REVIEWS</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAutoResponderActive(!autoResponderActive)}
                  className={`flex h-[34px] items-center gap-2 rounded-lg border px-4 text-[11px] font-black transition-all cursor-pointer ${
                    autoResponderActive
                      ? 'bg-blue-50 border-blue-300 text-blue-700'
                      : 'bg-white border-slate-200 text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  <span>{autoResponderActive ? 'AUTO RESPONDER ACTIVE' : 'AUTO RESPONDER INACTIVE'}</span>
                </button>
              </div>
            </div>
            {/* TAB CONTENT: REVIEW */}
            {reviewsSubTab === 'REVIEW' && (
              <div className="flex flex-col gap-6 animate-fade-in">
                {/* Triumph Imphal Header Subtitle */}
                <div className="text-[16px] font-black text-slate-800 tracking-tight -mb-2">
                  {reviewsSearchInput ? `Location: ${reviewsSearchInput}` : 'All GMB Locations Summary'}
                </div>

                {!reviewsSearchInput ? (
                  /* COLLABORATIVE BRAND DATA (When no business is selected & no filter is applied) */
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* Left Column: Aggregated Metrics */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                      
                      {/* Reviews Summary Card (Collaborative) */}
                      <div className="bg-white border border-slate-200/80 rounded-[24px] p-6 shadow-xs flex items-center justify-between gap-6">
                        <div className="flex flex-col">
                          <span className="text-[12px] font-extrabold text-slate-400 uppercase tracking-wider">Reviews</span>
                          <span className="text-[40px] font-black text-[#1867FF] leading-none mt-1">212,190</span>
                          <span className="text-[11px] font-bold text-slate-400 mt-1">Total Reviews</span>
                        </div>
                        
                        <div className="flex-1 flex flex-col gap-3 font-bold text-[12px]">
                          {/* Manual Reply */}
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-slate-500">
                                <span className="font-extrabold text-slate-800">152,776</span> Manual Reply
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div className="h-full bg-primary rounded-full" style={{ width: '72%' }} />
                            </div>
                          </div>

                          {/* Auto Reply */}
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-slate-500">
                                <span className="font-extrabold text-slate-800">38,194</span> Auto Reply
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div className="h-full bg-emerald-500 rounded-full" style={{ width: '18%' }} />
                            </div>
                          </div>

                          {/* Un-replied */}
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-slate-500">
                                <span className="font-extrabold text-slate-800">21,220</span> Un-replied
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div className="h-full bg-[#1867FF] rounded-full" style={{ width: '10%' }} />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Ratings overview Card (Collaborative) */}
                      <div className="bg-white border border-slate-200/80 rounded-[24px] p-6 shadow-xs flex flex-col gap-4">
                        <div className="flex items-center gap-1.5 text-[14px] font-black text-slate-800">
                          <span>Ratings overview</span>
                          <HelpCircle size={14} className="text-slate-400" />
                        </div>

                        <div className="flex items-baseline gap-2">
                          <span className="text-[44px] font-black text-slate-800 leading-none">4.08</span>
                          <span className="text-[12px] font-extrabold text-slate-400">based on 212,190 ratings</span>
                        </div>

                        <div className="flex items-center gap-1 text-amber-400 -mt-1.5">
                          {[1, 2, 3, 4].map(s => <Star key={s} size={18} fill="currentColor" />)}
                          <Star size={18} fill="currentColor" className="opacity-40" />
                        </div>

                        <div className="flex flex-col gap-2.5 mt-2 text-[12px] font-bold">
                          {[
                            { label: 'Excellent', count: '152,776', pct: '72%' },
                            { label: 'Very Good', count: '38,194', pct: '18%' },
                            { label: 'Average', count: '10,609', pct: '5%' },
                            { label: 'Poor', count: '6,365', pct: '3%' },
                            { label: 'Terrible', count: '4,246', pct: '2%' }
                          ].map((row) => (
                            <div key={row.label} className="flex items-center justify-between gap-3">
                              <span className="w-16 text-slate-400">{row.label}</span>
                              <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                                <div className="h-full bg-primary rounded-full" style={{ width: row.pct }} />
                              </div>
                              <span className="w-16 text-right text-slate-800 font-extrabold">{row.count}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Right Column: Recent Multi-Location Feed */}
                    <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-[24px] p-6 shadow-xs flex flex-col gap-5">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <h2 className="text-[14.5px] font-black text-slate-800 tracking-tight">Recent Collaborative Feed</h2>
                        <span className="text-[11.5px] font-extrabold text-slate-400">Showing recent reviews across all GMB locations</span>
                      </div>

                      <div className="flex flex-col gap-4">
                        {[
                          { id: 'c-1', author: 'Rahul Sharma', date: '2 hours ago', stars: 5.0, comment: 'Excellent service and friendly staff! The service supervisor was very helpful and resolved my KTM issue quickly.', location: 'Sai Service Bajaj, Wakdewadi' },
                          { id: 'c-2', author: 'Amit Patel', date: '1 day ago', stars: 4.0, comment: 'Decent experience. Store is clean, staff is cooperative. Delivery took slightly longer than expected.', location: 'JSB Bajaj, Tilak Nagar' },
                          { id: 'c-3', author: 'Vikram Singh', date: '3 days ago', stars: 5.0, comment: 'Brilliant Chetak showroom! Extremely professional experience centers. Highly recommended.', location: 'Chetak Experience Center, Indiranagar' },
                          { id: 'c-4', author: 'Rajesh Kumar', date: '4 days ago', stars: 3.0, comment: 'Decent showroom but response time for test rides can be improved.', location: 'KTM Central, Connaught Place' },
                          { id: 'c-5', author: 'Sneha Patil', date: '5 days ago', stars: 5.0, comment: 'Very helpful staff. Got my Chetak delivered on the promised date without any hassle.', location: 'Bajaj Auto Point, Deccan' }
                        ].map((rev) => {
                          const initial = rev.author.charAt(0).toUpperCase();
                          let avatarBg = 'bg-blue-100 text-blue-700';
                          if (initial === 'V') avatarBg = 'bg-rose-100 text-rose-700';
                          if (initial === 'A') avatarBg = 'bg-emerald-100 text-emerald-700';

                          return (
                            <div key={rev.id} className="p-5 border border-slate-100 rounded-2xl flex flex-col gap-3">
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3">
                                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-[14px] font-black ${avatarBg} shrink-0`}>
                                    {initial}
                                  </div>
                                  <div className="flex flex-col">
                                    <span className="text-[13px] font-black text-slate-800">{rev.author}</span>
                                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-extrabold">
                                      <span>{rev.date}</span>
                                      <span>•</span>
                                      <span className="text-slate-500">{rev.location}</span>
                                    </div>
                                  </div>
                                </div>

                                <div className="flex items-center gap-1">
                                  {Array.from({ length: 5 }).map((_, idx) => (
                                    <Star key={idx} size={13} fill={idx < rev.stars ? 'currentColor' : 'none'} className={idx < rev.stars ? 'text-amber-400' : 'text-slate-200'} />
                                  ))}
                                </div>
                              </div>
                              <p className="text-[13px] font-medium text-slate-600 leading-relaxed pl-1">
                                {rev.comment}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                ) : (
                  /* SPECIFIC STORE FILTERED DATA */
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* Left Column: Summary Metrics & Ratings Overview */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                      
                      {/* Reviews Summary Card */}
                      <div className="bg-white border border-slate-200/80 rounded-[24px] p-6 shadow-xs flex items-center justify-between gap-6">
                        <div className="flex flex-col">
                          <span className="text-[12px] font-extrabold text-slate-400 uppercase tracking-wider">Reviews</span>
                          <span className="text-[40px] font-black text-[#1867FF] leading-none mt-1">
                            {reviewsFeedList.length}
                          </span>
                          <span className="text-[11px] font-bold text-slate-400 mt-1">Total Reviews</span>
                        </div>
                        
                        <div className="flex-1 flex flex-col gap-3 font-bold text-[12px]">
                          {/* Manual Reply */}
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-slate-500">
                                <span className="font-extrabold text-slate-800">
                                  {reviewsFeedList.filter(r => r.replies.length > 0).length}
                                </span> Manual Reply
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div 
                                className="h-full bg-primary rounded-full transition-all duration-300"
                                style={{ width: `${(reviewsFeedList.filter(r => r.replies.length > 0).length / reviewsFeedList.length) * 100}%` }}
                              />
                            </div>
                          </div>

                          {/* Auto Reply */}
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-slate-500">
                                <span className="font-extrabold text-slate-800">0</span> Auto Reply
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div className="h-full bg-emerald-500 rounded-full" style={{ width: '0%' }} />
                            </div>
                          </div>

                          {/* Un-replied */}
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-slate-500">
                                <span className="font-extrabold text-slate-800">
                                  {reviewsFeedList.filter(r => r.replies.length === 0).length}
                                </span> Un-replied
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div 
                                className="h-full bg-[#1867FF] rounded-full transition-all duration-300"
                                style={{ width: `${(reviewsFeedList.filter(r => r.replies.length === 0).length / reviewsFeedList.length) * 100}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Ratings overview Card */}
                      <div className="bg-white border border-slate-200/80 rounded-[24px] p-6 shadow-xs flex flex-col gap-4">
                        <div className="flex items-center gap-1.5 text-[14px] font-black text-slate-800">
                          <span>Ratings overview</span>
                          <HelpCircle size={14} className="text-slate-400" />
                        </div>

                        <div className="flex items-baseline gap-2">
                          <span className="text-[44px] font-black text-slate-800 leading-none">5.0</span>
                          <span className="text-[12px] font-extrabold text-slate-400">based on {reviewsFeedList.length} ratings</span>
                        </div>

                        <div className="flex items-center gap-1 text-amber-400 -mt-1.5">
                          {[1, 2, 3, 4, 5].map(s => <Star key={s} size={18} fill="currentColor" />)}
                        </div>

                        <div className="flex flex-col gap-2.5 mt-2 text-[12px] font-bold">
                          {[
                            { label: 'Excellent', count: reviewsFeedList.length, pct: '100%' },
                            { label: 'Very Good', count: 0, pct: '0%' },
                            { label: 'Average', count: 0, pct: '0%' },
                            { label: 'Poor', count: 0, pct: '0%' },
                            { label: 'Terrible', count: 0, pct: '0%' }
                          ].map((row) => (
                            <div key={row.label} className="flex items-center justify-between gap-3">
                              <span className="w-16 text-slate-400">{row.label}</span>
                              <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                                <div className="h-full bg-primary rounded-full" style={{ width: row.pct }} />
                              </div>
                              <span className="w-6 text-right text-slate-800 font-extrabold">{row.count}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Right Column: Reviews Feed */}
                    <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-[24px] p-6 shadow-xs flex flex-col gap-5">
                      
                      {/* Header bar within feed card */}
                      <div className="flex items-center justify-between">
                        <h2 className="text-[14.5px] font-black text-slate-800 tracking-tight">
                          Reviews ({reviewsFeedList.length})
                        </h2>
                        
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11.5px] font-extrabold text-slate-400">Sort By</span>
                            <select
                              value={reviewsSortBy}
                              onChange={(e) => setReviewsSortBy(e.target.value)}
                              className="h-[32px] px-2.5 rounded-lg border border-slate-200 bg-white text-[11.5px] font-extrabold text-slate-700 outline-none cursor-pointer"
                            >
                              <option value="Latest">Latest</option>
                              <option value="Highest">Highest</option>
                              <option value="Lowest">Lowest</option>
                            </select>
                          </div>

                          <button
                            type="button"
                            onClick={() => showToast('Opening advanced filters...')}
                            className="flex h-[32px] items-center gap-1.5 px-3 rounded-lg border border-slate-200 bg-white text-[11.5px] font-extrabold text-slate-700 hover:bg-slate-50 cursor-pointer transition-colors"
                          >
                            <Filter size={13} className="text-slate-400" />
                            <span>FILTER</span>
                          </button>
                        </div>
                      </div>

                      {/* Feed elements */}
                      <div className="flex flex-col gap-4">
                        {reviewsFeedList.map((rev) => {
                          const hasReplied = rev.replies.length > 0;
                          const isReplying = replyTarget === rev.id;

                          // Letter Avatar Styling
                          const initial = rev.author.charAt(0).toUpperCase();
                          let avatarBg = 'bg-blue-100 text-blue-700';
                          if (initial === 'I') avatarBg = 'bg-rose-100 text-rose-700';
                          if (initial === 'R') avatarBg = 'bg-emerald-100 text-emerald-700';

                          return (
                            <div key={rev.id} className="p-5 border border-slate-100 rounded-2xl flex flex-col gap-3.5 hover:shadow-xs transition-shadow">
                              
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3">
                                  {/* Avatar */}
                                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-[14px] font-black ${avatarBg} shrink-0`}>
                                    {initial}
                                  </div>
                                  <div className="flex flex-col">
                                    <span className="text-[13px] font-black text-slate-800">{rev.author}</span>
                                    <span className="text-[11px] font-extrabold text-slate-400">{rev.date}</span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-1.5">
                                  <div className="flex items-center gap-0.5 text-amber-400">
                                    {Array.from({ length: 5 }).map((_, idx) => (
                                      <Star key={idx} size={14} fill={idx < rev.stars ? 'currentColor' : 'none'} className={idx < rev.stars ? '' : 'text-slate-200'} />
                                    ))}
                                  </div>
                                  <span className="text-[12.5px] font-black text-slate-700">{rev.stars.toFixed(1)}</span>
                                </div>
                              </div>

                              <p className="text-[13px] font-medium text-slate-600 leading-relaxed pl-1">
                                {rev.comment}
                              </p>

                              {/* Replies feed if any exists */}
                              {hasReplied && (
                                <div className="ml-4 mt-1 pl-4 border-l-2 border-primary/20 flex flex-col gap-2">
                                  {rev.replies.map((rep, idx) => (
                                    <div key={idx} className="bg-blue-50/50 border border-blue-100/50 rounded-xl p-3 text-[12px]">
                                      <div className="flex items-center gap-1.5 mb-1 font-black text-slate-800">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        <span>Our Response</span>
                                      </div>
                                      <p className="text-slate-600 font-medium leading-relaxed">{rep}</p>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {/* Reply Action */}
                              <div className="flex flex-col gap-2.5">
                                {!isReplying ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setReplyTarget(rev.id);
                                      setReplyText('');
                                    }}
                                    className="self-start flex items-center gap-1 text-[12px] font-bold text-slate-500 hover:text-primary transition-colors cursor-pointer pl-1 mt-0.5"
                                  >
                                    <span>↩ Reply</span>
                                  </button>
                                ) : (
                                  <div className="mt-2 flex flex-col gap-2 bg-slate-50 border border-slate-100 rounded-xl p-3">
                                    <textarea
                                      value={replyText}
                                      onChange={(e) => setReplyText(e.target.value)}
                                      placeholder="Type your reply here..."
                                      rows={2}
                                      className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-[12.5px] font-medium text-slate-700 outline-none focus:border-primary transition-all resize-none"
                                    />
                                    <div className="flex items-center justify-end gap-2 text-[11px] font-extrabold">
                                      <button
                                        type="button"
                                        onClick={() => setReplyTarget(null)}
                                        className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 cursor-pointer"
                                      >
                                        Cancel
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          if (!replyText.trim()) {
                                            showToast('Please type a reply.');
                                            return;
                                          }
                                          setReviewsFeedList(prev => prev.map(r => 
                                            r.id === rev.id ? { ...r, replies: [...r.replies, replyText] } : r
                                          ));
                                          setReplyTarget(null);
                                          showToast('Reply submitted successfully!');
                                        }}
                                        className="px-3 py-1.5 rounded-lg bg-primary text-white hover:brightness-110 cursor-pointer"
                                      >
                                        Submit Reply
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>

                            </div>
                          );
                        })}
                      </div>

                    </div>

                  </div>
                )}

              </div>
            )}

            {/* TAB CONTENT: DASHBOARD REVIEW */}
            {reviewsSubTab === 'DASHBOARD_REVIEW' && (
              <div className="flex flex-col gap-6 animate-fade-in">
                
                {/* 1. Review & Rating Dashboard Card */}
                <div className="bg-white border border-border-default/80 rounded-[24px] p-6 shadow-xs">
                  <div className="text-[14px] font-black text-slate-800 mb-5 tracking-tight">Review & Rating Dashboard</div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Average Rating */}
                    <div className="p-4.5 rounded-2xl border border-slate-100 bg-slate-50/50 flex flex-col gap-1">
                      <span className="text-[12px] font-bold text-slate-505">Average Rating</span>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="text-[24px] font-black text-[#1867FF]">4.5</span>
                        <span className="text-[12px] font-extrabold text-slate-400">Out of 5 Star</span>
                      </div>
                    </div>

                    {/* Total Reviews */}
                    <div className="p-4.5 rounded-2xl border border-slate-100 bg-slate-50/50 flex flex-col gap-1">
                      <span className="text-[12px] font-bold text-slate-500">Total Reviews</span>
                      <div className="flex items-baseline gap-1 mt-1">
                        <span className="text-[24px] font-black text-[#1867FF]">9,067</span>
                      </div>
                    </div>

                    {/* Responded */}
                    <div className="p-4.5 rounded-2xl border border-slate-100 bg-slate-50/50 flex flex-col gap-1">
                      <span className="text-[12px] font-bold text-slate-500">Responded</span>
                      <div className="flex items-baseline gap-1 mt-1">
                        <span className="text-[24px] font-black text-emerald-600">2,425</span>
                      </div>
                    </div>

                    {/* Unresponded */}
                    <div className="p-4.5 rounded-2xl border border-slate-100 bg-slate-50/50 flex flex-col gap-1">
                      <span className="text-[12px] font-bold text-slate-500">Unresponded</span>
                      <div className="flex items-baseline gap-1 mt-1">
                        <span className="text-[24px] font-black text-[#1867FF]">6,642</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Graphical Analysis Bar */}
                <div className="flex items-center justify-between -mb-2">
                  <h2 className="text-[14px] font-black text-slate-800 tracking-tight">Graphical Analysis</h2>
                  <div className="flex items-center gap-2">
                    <select
                      value={reviewsGranularity}
                      onChange={(e) => setReviewsGranularity(e.target.value as any)}
                      className="h-[34px] px-3.5 rounded-xl border border-slate-200 bg-white text-[12px] font-extrabold text-slate-700 cursor-pointer outline-none"
                    >
                      <option value="Daily">Daily</option>
                      <option value="Weekly">Weekly</option>
                      <option value="Monthly">Monthly</option>
                    </select>
                  </div>
                </div>

                {/* 3. Visual Grid: Donut + Line Graph */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Column: Response Status Distribution Donut Chart */}
                  <div className="lg:col-span-4 bg-white border border-border-default/80 rounded-[24px] p-6 shadow-xs flex flex-col gap-4">
                    <div className="text-[13.5px] font-black text-slate-800 tracking-tight">Response Status Distribution</div>
                    
                    <div className="flex flex-col items-center justify-center py-4 relative">
                      {/* Premium Donut Chart */}
                      <svg width="180" height="180" className="transform -rotate-90">
                        {/* Red Ring: Total Reviews */}
                        <circle
                          cx="90"
                          cy="90"
                          r="70"
                          fill="transparent"
                          stroke="#F43F5E"
                          strokeWidth="20"
                        />
                        {/* Orange Ring: Unresponded */}
                        <circle
                          cx="90"
                          cy="90"
                          r="70"
                          fill="transparent"
                          stroke="#F59E0B"
                          strokeWidth="20"
                          strokeDasharray="439.8"
                          strokeDashoffset={110}
                        />
                        {/* Green Ring: Responded */}
                        <circle
                          cx="90"
                          cy="90"
                          r="70"
                          fill="transparent"
                          stroke="#16A34A"
                          strokeWidth="20"
                          strokeDasharray="439.8"
                          strokeDashoffset={320}
                        />
                      </svg>
                      {/* Center labels */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-2">
                        <span className="text-[20px] font-black text-slate-800">26.7%</span>
                        <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Response Rate</span>
                      </div>
                    </div>

                    {/* Donut breakdown legend */}
                    <div className="flex flex-col gap-3 mt-2 border-t border-slate-100 pt-4">
                      {/* Responded */}
                      <div className="flex items-center justify-between text-[12px] font-bold">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-md bg-[#16A34A] shrink-0" />
                          <span className="text-slate-500">Responded</span>
                        </div>
                        <span className="text-slate-800 font-black">2,425</span>
                      </div>

                      {/* UnResponded */}
                      <div className="flex items-center justify-between text-[12px] font-bold">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-md bg-[#F59E0B] shrink-0" />
                          <span className="text-slate-500">UnResponded</span>
                        </div>
                        <span className="text-slate-800 font-black">6,642</span>
                      </div>

                      {/* Total Reviews */}
                      <div className="flex items-center justify-between text-[12px] font-bold border-t border-slate-50 pt-2.5">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-md bg-[#F43F5E] shrink-0" />
                          <span className="text-slate-600">Total Reviews</span>
                        </div>
                        <span className="text-slate-800 font-black">9,067</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Review Trends Line Graph */}
                  <div className="lg:col-span-8 bg-white border border-border-default/80 rounded-[24px] p-6 shadow-xs flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="text-[13.5px] font-black text-slate-800 tracking-tight">Review Trends (Line Graph)</div>
                      
                      <div className="flex items-center gap-2.5">
                        <select
                          value={reviewsMetricType}
                          onChange={(e) => setReviewsMetricType(e.target.value as any)}
                          className="h-[30px] px-2.5 rounded-lg border border-slate-200 bg-white text-[11px] font-extrabold text-slate-700 cursor-pointer outline-none"
                        >
                          <option value="Average Rating">Average Rating</option>
                          <option value="Review Count">Review Count</option>
                        </select>
                        <button 
                          type="button"
                          onClick={() => showToast('Downloading review trend data...')}
                          className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-400 hover:text-slate-700 cursor-pointer transition-colors"
                          title="Export Chart Data"
                        >
                          <Download size={14} />
                        </button>
                      </div>
                    </div>

                    {/* SVG Trend Line Chart */}
                    <div className="w-full h-64 mt-2">
                      <svg viewBox="0 0 600 220" className="w-full h-full overflow-visible">
                        {/* Grid lines */}
                        <line x1="40" y1="20" x2="580" y2="20" stroke="#f1f5f9" strokeDasharray="3,3" />
                        <line x1="40" y1="60" x2="580" y2="60" stroke="#f1f5f9" strokeDasharray="3,3" />
                        <line x1="40" y1="100" x2="580" y2="100" stroke="#f1f5f9" strokeDasharray="3,3" />
                        <line x1="40" y1="140" x2="580" y2="140" stroke="#f1f5f9" strokeDasharray="3,3" />
                        <line x1="40" y1="180" x2="580" y2="180" stroke="#cbd5e1" strokeWidth="1" />

                        {/* Y-axis labels */}
                        <text x="25" y="24" textAnchor="end" className="text-[10px] font-extrabold fill-slate-400">8</text>
                        <text x="25" y="64" textAnchor="end" className="text-[10px] font-extrabold fill-slate-400">6</text>
                        <text x="25" y="104" textAnchor="end" className="text-[10px] font-extrabold fill-slate-400">4</text>
                        <text x="25" y="144" textAnchor="end" className="text-[10px] font-extrabold fill-slate-400">2</text>
                        <text x="25" y="184" textAnchor="end" className="text-[10px] font-extrabold fill-slate-400">0</text>

                        {/* X-axis labels */}
                        <text x="50" y="200" textAnchor="middle" className="text-[10px] font-extrabold fill-slate-400">May 24</text>
                        <text x="120" y="200" textAnchor="middle" className="text-[10px] font-extrabold fill-slate-400">May 30</text>
                        <text x="190" y="200" textAnchor="middle" className="text-[10px] font-extrabold fill-slate-400">Jun 4</text>
                        <text x="260" y="200" textAnchor="middle" className="text-[10px] font-extrabold fill-slate-400">Jun 8</text>
                        <text x="330" y="200" textAnchor="middle" className="text-[10px] font-extrabold fill-slate-400">Jun 13</text>
                        <text x="400" y="200" textAnchor="middle" className="text-[10px] font-extrabold fill-slate-400">Jun 18</text>
                        <text x="470" y="200" textAnchor="middle" className="text-[10px] font-extrabold fill-slate-400">Jun 23</text>
                        <text x="540" y="200" textAnchor="middle" className="text-[10px] font-extrabold fill-slate-400">Jun 28</text>

                        {/* Chart Line Path */}
                        <path
                          d="M 50,90 L 90,85 L 130,95 L 170,88 L 210,84 L 250,92 L 290,75 L 330,88 L 370,92 L 410,81 L 450,86 L 490,90 L 530,82 L 570,88"
                          fill="none"
                          stroke="#1867FF"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />

                        {/* Chart dots */}
                        {[
                          { x: 50, y: 90 }, { x: 90, y: 85 }, { x: 130, y: 95 }, { x: 170, y: 88 },
                          { x: 210, y: 84 }, { x: 250, y: 92 }, { x: 290, y: 75 }, { x: 330, y: 88 },
                          { x: 370, y: 92 }, { x: 410, y: 81 }, { x: 450, y: 86 }, { x: 490, y: 90 },
                          { x: 530, y: 82 }, { x: 570, y: 88 }
                        ].map((pt, index) => (
                          <circle
                            key={index}
                            cx={pt.x}
                            cy={pt.y}
                            r="3.5"
                            fill="#white"
                            stroke="#1867FF"
                            strokeWidth="2"
                            className="cursor-pointer hover:r-5 transition-all"
                            onClick={() => showToast(`${reviewsMetricType}: ${reviewsMetricType === 'Average Rating' ? '4.5 Star' : '124 reviews'} on this date`)}
                          />
                        ))}
                      </svg>
                    </div>

                    {/* Legend */}
                    <div className="flex items-center justify-center gap-2 mt-1 text-[11px] font-extrabold text-slate-500">
                      <span className="w-3 h-0.5 bg-[#1867FF] shrink-0 inline-block" />
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1867FF]" />
                        <span>{reviewsMetricType}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* REDESIGNED GMB LOCATIONS CARDS DIRECTORY IN DASHBOARD VIEW */}
                <div className="flex flex-col gap-6 mt-4 border-t border-slate-100 pt-6">
                  <div className="text-[16px] font-black text-slate-800 tracking-tight">
                    All GMB Locations Summary
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* Left Column: Aggregated Metrics */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                      
                      {/* Reviews Summary Card (Collaborative) */}
                      <div className="bg-white border border-slate-200/80 rounded-[24px] p-6 shadow-xs flex items-center justify-between gap-6">
                        <div className="flex flex-col">
                          <span className="text-[12px] font-extrabold text-slate-400 uppercase tracking-wider">Reviews</span>
                          <span className="text-[40px] font-black text-[#1867FF] leading-none mt-1">212,190</span>
                          <span className="text-[11px] font-bold text-slate-400 mt-1">Total Reviews</span>
                        </div>
                        
                        <div className="flex-1 flex flex-col gap-3 font-bold text-[12px]">
                          {/* Manual Reply */}
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-slate-500">
                                <span className="font-extrabold text-slate-800">152,776</span> Manual Reply
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div className="h-full bg-primary rounded-full" style={{ width: '72%' }} />
                            </div>
                          </div>

                          {/* Auto Reply */}
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-slate-500">
                                <span className="font-extrabold text-slate-800">38,194</span> Auto Reply
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div className="h-full bg-emerald-500 rounded-full" style={{ width: '18%' }} />
                            </div>
                          </div>

                          {/* Un-replied */}
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-slate-500">
                                <span className="font-extrabold text-slate-800">21,220</span> Un-replied
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div className="h-full bg-[#1867FF] rounded-full" style={{ width: '10%' }} />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Ratings overview Card (Collaborative) */}
                      <div className="bg-white border border-slate-200/80 rounded-[24px] p-6 shadow-xs flex flex-col gap-4">
                        <div className="flex items-center gap-1.5 text-[14px] font-black text-slate-800">
                          <span>Ratings overview</span>
                          <HelpCircle size={14} className="text-slate-400" />
                        </div>

                        <div className="flex items-baseline gap-2">
                          <span className="text-[44px] font-black text-slate-800 leading-none">4.08</span>
                          <span className="text-[12px] font-extrabold text-slate-400">based on 212,190 ratings</span>
                        </div>

                        <div className="flex items-center gap-1 text-amber-400 -mt-1.5">
                          {[1, 2, 3, 4].map(s => <Star key={s} size={18} fill="currentColor" />)}
                          <Star size={18} fill="currentColor" className="opacity-40" />
                        </div>

                        <div className="flex flex-col gap-2.5 mt-2 text-[12px] font-bold">
                          {[
                            { label: 'Excellent', count: '152,776', pct: '72%' },
                            { label: 'Very Good', count: '38,194', pct: '18%' },
                            { label: 'Average', count: '10,609', pct: '5%' },
                            { label: 'Poor', count: '6,365', pct: '3%' },
                            { label: 'Terrible', count: '4,246', pct: '2%' }
                          ].map((row) => (
                            <div key={row.label} className="flex items-center justify-between gap-3">
                              <span className="w-16 text-slate-400">{row.label}</span>
                              <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                                <div className="h-full bg-primary rounded-full" style={{ width: row.pct }} />
                              </div>
                              <span className="w-16 text-right text-slate-800 font-extrabold">{row.count}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Right Column: Collaborative Content */}
                    <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-[24px] p-6 shadow-xs flex flex-col gap-5">
                      
                      {/* Tab toggles exactly like premium Glocal design */}
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <div className="flex gap-4">
                          <button
                            type="button"
                            onClick={() => setCollaborativeTab('cards')}
                            className={`pb-2.5 px-1 border-b-2 text-[13px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                              collaborativeTab === 'cards'
                                ? 'border-primary text-primary'
                                : 'border-transparent text-slate-400 hover:text-slate-700'
                            }`}
                          >
                            GMB Locations Cards ({mockStatusRecords.length})
                          </button>
                          <button
                            type="button"
                            onClick={() => setCollaborativeTab('feed')}
                            className={`pb-2.5 px-1 border-b-2 text-[13px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                              collaborativeTab === 'feed'
                                ? 'border-primary text-primary'
                                : 'border-transparent text-slate-400 hover:text-slate-700'
                            }`}
                          >
                            Recent Reviews Feed
                          </button>
                        </div>
                        
                        <span className="text-[11.5px] font-extrabold text-slate-400">
                          {collaborativeTab === 'cards' ? 'Network Directory & Insights' : 'Showing recent reviews across all GMB locations'}
                        </span>
                      </div>

                      {collaborativeTab === 'cards' ? (
                        /* GMB LOCATIONS CARDS GRID */
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4.5 animate-fade-in">
                          {mockStatusRecords.map((store) => {
                            // Assign mock review insights based on store code/name
                            let rating = 4.5;
                            let count = 340;
                            let responseRate = 85;
                            let unreplied = 51;

                            if (store.businessName.includes('Triumph Imphal')) {
                              rating = 5.0;
                              count = reviewsFeedList.length;
                              unreplied = reviewsFeedList.filter(r => r.replies.length === 0).length;
                              responseRate = count > 0 ? Math.round(((count - unreplied) / count) * 100) : 0;
                            } else if (store.businessName.includes('KTM BANGAON')) {
                              rating = 4.5; count = 980; responseRate = 82; unreplied = 176;
                            } else if (store.businessName.includes('Triumph Nagaon')) {
                              rating = 4.7; count = 245; responseRate = 90; unreplied = 25;
                            } else if (store.businessName.includes('Sector 14')) {
                              rating = 4.2; count = 1520; responseRate = 75; unreplied = 380;
                            } else if (store.businessName.includes('Malpani')) {
                              rating = 4.6; count = 412; responseRate = 95; unreplied = 21;
                            } else if (store.businessName.includes('Sai Service')) {
                              rating = 4.1; count = 2180; responseRate = 60; unreplied = 872;
                            }

                            return (
                              <div key={store.id} className="border border-slate-100 rounded-2xl p-4.5 flex flex-col justify-between gap-4 hover:border-primary/35 hover:shadow-sm transition-all bg-white relative">
                                <div className="flex flex-col gap-1">
                                  <div className="flex items-start justify-between gap-2">
                                    <h4 className="text-[13.5px] font-black text-slate-800 tracking-tight leading-snug">
                                      {store.businessName}
                                    </h4>
                                    <span className="text-[10px] font-black text-slate-400 bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded shrink-0">
                                      #{store.storeCode}
                                    </span>
                                  </div>
                                  <p className="text-[11.5px] text-slate-400 font-semibold line-clamp-1">
                                    {store.address}
                                  </p>
                                </div>

                                {/* Review Insights metrics inside the card */}
                                <div className="grid grid-cols-2 gap-3 bg-slate-50/50 border border-slate-100/50 rounded-xl p-3 text-[11.5px] font-extrabold text-slate-500">
                                  <div className="flex flex-col gap-0.5">
                                    <span className="text-[10.5px] text-slate-400 uppercase tracking-wide">Rating</span>
                                    <div className="flex items-center gap-1 mt-0.5">
                                      <span className="text-[13px] font-black text-slate-800">{rating.toFixed(1)}</span>
                                      <span className="text-amber-500">★</span>
                                      <span className="text-[10.5px] text-slate-400 font-semibold">({count})</span>
                                    </div>
                                  </div>

                                  <div className="flex flex-col gap-0.5">
                                    <span className="text-[10.5px] text-slate-400 uppercase tracking-wide">Unreplied</span>
                                    <div className="flex items-center gap-1.5 mt-0.5">
                                      <span className={`text-[13px] font-black ${unreplied > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                                        {unreplied}
                                      </span>
                                      <span className="text-[10px] font-bold bg-rose-50 text-rose-500 px-1 rounded">
                                        Pending
                                      </span>
                                    </div>
                                  </div>

                                  <div className="col-span-2 flex flex-col gap-1 mt-0.5">
                                    <div className="flex items-center justify-between text-[10px]">
                                      <span className="text-slate-400 uppercase tracking-wide">Response Rate</span>
                                      <span className="text-slate-700 font-black">{responseRate}%</span>
                                    </div>
                                    <div className="w-full h-1 bg-slate-200/60 rounded-full overflow-hidden">
                                      <div 
                                        className="h-full bg-primary rounded-full" 
                                        style={{ width: `${responseRate}%` }} 
                                      />
                                    </div>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setReviewsSearchInput(`${store.businessName} - ${store.storeCode}`);
                                    setReviewsSubTab('REVIEW');
                                    showToast(`Viewing reviews for ${store.businessName}`);
                                  }}
                                  className="w-full h-[32px] rounded-lg border border-primary/20 text-primary text-[12px] font-black hover:bg-primary/5 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-1"
                                >
                                  <span>View Reviews</span>
                                  <span className="text-[10px]">➔</span>
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        /* RECENT COLLABORATIVE FEED */
                        <div className="flex flex-col gap-4">
                          {[
                            { id: 'c-1', author: 'Rahul Sharma', date: '2 hours ago', stars: 5.0, comment: 'Excellent service and friendly staff! The service supervisor was very helpful and resolved my KTM issue quickly.', location: 'Sai Service Bajaj, Wakdewadi' },
                            { id: 'c-2', author: 'Amit Patel', date: '1 day ago', stars: 4.0, comment: 'Decent experience. Store is clean, staff is cooperative. Delivery took slightly longer than expected.', location: 'JSB Bajaj, Tilak Nagar' },
                            { id: 'c-3', author: 'Vikram Singh', date: '3 days ago', stars: 5.0, comment: 'Brilliant Chetak showroom! Extremely professional experience centers. Highly recommended.', location: 'Chetak Experience Center, Indiranagar' },
                            { id: 'c-4', author: 'Rajesh Kumar', date: '4 days ago', stars: 3.0, comment: 'Decent showroom but response time for test rides can be improved.', location: 'KTM Central, Connaught Place' },
                            { id: 'c-5', text: 'Sneha Patil', date: '5 days ago', stars: 5.0, comment: 'Very helpful staff. Got my Chetak delivered on the promised date without any hassle.', location: 'Bajaj Auto Point, Deccan' }
                          ].map((rev) => {
                            const author = rev.author || 'Anonymous';
                            const initial = author.charAt(0).toUpperCase();
                            let avatarBg = 'bg-blue-100 text-blue-700';
                            if (initial === 'V') avatarBg = 'bg-rose-100 text-rose-700';
                            if (initial === 'A') avatarBg = 'bg-emerald-100 text-emerald-700';

                            return (
                              <div key={rev.id} className="p-5 border border-slate-100 rounded-2xl flex flex-col gap-3">
                                <div className="flex items-start justify-between gap-4">
                                  <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-[14px] font-black ${avatarBg} shrink-0`}>
                                      {initial}
                                    </div>
                                    <div className="flex flex-col">
                                      <span className="text-[13px] font-black text-slate-800">{author}</span>
                                      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-extrabold">
                                        <span>{rev.date}</span>
                                        <span>•</span>
                                        <span className="text-slate-500">{rev.location}</span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-1">
                                    {Array.from({ length: 5 }).map((_, idx) => (
                                      <Star key={idx} size={13} fill={idx < rev.stars ? 'currentColor' : 'none'} className={idx < rev.stars ? 'text-amber-400' : 'text-slate-200'} />
                                    ))}
                                  </div>
                                </div>
                                <p className="text-[13px] font-medium text-slate-600 leading-relaxed pl-1">
                                  {rev.comment}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                  </div>
                </div>
              </div>
            )}
          </div>
        ) : activeTab === 'geobiz-updates' ? (
          /* SUB-VIEW: UPDATES WITH INLINE FILTERS & APPLIED TAGS */
          <div className="flex flex-col gap-6 animate-fade-in">
            
            {/* Header Title & Bulk Uploads Action */}
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
              <h1 className="text-[20px] font-black text-slate-800 tracking-tight">Uploads</h1>
              <button 
                type="button"
                onClick={() => showToast('Opening Bulk Uploads Manager...')}
                className="px-5 py-2 rounded-xl bg-primary text-white text-[13px] font-extrabold shadow-sm hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                Bulk Uploads
              </button>
            </div>

            {/* Sub-Tabs Selection Bar (UPLOADS | OFFER | EVENT) */}
            <div className="flex items-center gap-8 border-b border-slate-200/80 -mt-2">
              {[
                { id: 'UPLOADS', label: 'UPLOADS' },
                { id: 'OFFER', label: 'OFFER' },
                { id: 'EVENT', label: 'EVENT' }
              ].map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setUpdatesSubTab(tab.id as any)}
                  className={`pb-3.5 px-1 text-[13px] font-extrabold tracking-wider transition-all cursor-pointer relative ${
                    updatesSubTab === tab.id 
                      ? 'text-primary font-black' 
                      : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  <span>{tab.label}</span>
                  {updatesSubTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-primary rounded-t-full" />
                  )}
                </button>
              ))}
            </div>

            {/* TAB 1: UPLOADS SCREENSHOT MATCH */}
            {updatesSubTab === 'UPLOADS' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Left Column: Form Controls */}
                <div className="lg:col-span-8 flex flex-col gap-5">
                  
                  {/* Post to * Field with Inline Filters and Applied Tags */}
                  <div className="bg-white border border-slate-200/80 rounded-[20px] p-5 shadow-xs flex flex-col gap-3.5 relative">
                    <div className="flex items-center justify-between">
                      <label className="text-[13px] font-extrabold text-slate-800 flex items-center gap-1">
                        <span>Post to</span>
                        <span className="text-rose-500">*</span>
                      </label>
                      
                      <button 
                        type="button"
                        onClick={() => setShowInlineUpdatesFilter(!showInlineUpdatesFilter)}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-[12px] font-extrabold transition-all cursor-pointer ${
                          showInlineUpdatesFilter || activeUpdatesFilterTags.length > 0
                            ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs' 
                            : 'text-slate-400 hover:text-slate-700 hover:bg-slate-50'
                        }`}
                        title="Filter Locations"
                      >
                        <Filter size={15} />
                        <span>Filter</span>
                        {activeUpdatesFilterTags.length > 0 && (
                          <span className="bg-blue-600 text-white w-4.5 h-4.5 rounded-full text-[9.5px] font-black flex items-center justify-center ml-0.5">
                            {activeUpdatesFilterTags.length}
                          </span>
                        )}
                      </button>
                    </div>

                    <select
                      value={postTargetStore}
                      onChange={(e) => setPostTargetStore(e.target.value)}
                      className="w-full h-[42px] px-4 rounded-xl border border-slate-200 bg-white text-[13px] font-semibold text-slate-700 outline-none focus:border-primary transition-all cursor-pointer"
                    >
                      <option value="Select Business Name">Select Business Name</option>
                      <option value="All Business Locations (12)">All Business Locations (12)</option>
                      <option value="Sai Service Bajaj - Wakdewadi">Sai Service Bajaj - Wakdewadi</option>
                      <option value="JSB Bajaj - Tilak Nagar">JSB Bajaj - Tilak Nagar</option>
                      <option value="Chetak Experience Center - Indiranagar">Chetak Experience Center - Indiranagar</option>
                      <option value="KTM Central - CP">KTM Central - CP</option>
                      <option value="Triumph Imphal">Triumph Imphal</option>
                    </select>

                    {/* APPLIED FILTERS TAGS STRIP */}
                    {activeUpdatesFilterTags.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100 mt-1 animate-fade-in">
                        <span className="text-[10.5px] font-black text-slate-400 uppercase tracking-wider">Applied Filters ({activeUpdatesFilterTags.length}):</span>
                        {activeUpdatesFilterTags.map(tag => (
                          <span 
                            key={`${tag.key}-${tag.val}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11.5px] font-extrabold shadow-2xs"
                          >
                            <span className="text-slate-400 font-bold">{tag.label}:</span>
                            <span className="font-black">{tag.val}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveUpdatesFilterTag(tag.key, tag.val)}
                              className="hover:bg-blue-100 rounded-full p-0.5 text-blue-600 transition-colors cursor-pointer ml-0.5"
                            >
                              <X size={12} />
                            </button>
                          </span>
                        ))}
                        <button
                          type="button"
                          onClick={handleClearUpdatesFilters}
                          className="text-[11px] font-black text-rose-600 hover:underline cursor-pointer ml-1"
                        >
                          Clear All
                        </button>
                      </div>
                    )}

                    {/* INLINE FILTERS EXPANDABLE POPOVER (SINGLE LINE + MULTI-SELECT + NUMBER COUNT BADGES) */}
                    {showInlineUpdatesFilter && (
                      <div className="mt-2 p-4 bg-white border border-slate-200/90 rounded-2xl shadow-xl flex flex-col gap-3 animate-scale-in z-30">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <h3 className="text-[13px] font-black text-slate-800 tracking-wide uppercase">FILTERS (MULTI-SELECT)</h3>
                          <button
                            type="button"
                            onClick={() => setShowInlineUpdatesFilter(false)}
                            className="text-slate-400 hover:text-slate-700 cursor-pointer"
                          >
                            <X size={16} />
                          </button>
                        </div>

                        {/* SINGLE LINE HORIZONTAL SCROLLABLE FILTER BAR */}
                        <div className="flex items-center gap-2.5 w-full overflow-x-auto custom-scrollbar py-1">
                          {Object.keys(filterOptions).map((key) => {
                            const filterKey = key as keyof typeof filterOptions;
                            const label = filterLabels[filterKey];
                            const selectedArr = tempUpdatesFilters[filterKey] || [];
                            const selectedCount = selectedArr.length;
                            const isOpen = inlineOpenDropdown === filterKey;

                            return (
                              <div key={filterKey} className="relative flex-1 min-w-[135px] shrink-0">
                                <button
                                  type="button"
                                  onClick={() => setInlineOpenDropdown(isOpen ? null : filterKey)}
                                  className={`w-full flex h-[38px] items-center justify-between px-3 rounded-xl border text-[12px] font-extrabold transition-all cursor-pointer select-none ${
                                    selectedCount > 0 
                                      ? 'bg-blue-50/90 border-blue-300 text-blue-700 shadow-2xs' 
                                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                                  }`}
                                >
                                  <span className="text-slate-700 font-extrabold truncate mr-1.5">{label}</span>
                                  <div className="flex items-center gap-1 shrink-0">
                                    {/* SHOW NUMBER (COUNT) INSTEAD OF TEXT */}
                                    <span className={`px-2 py-0.5 rounded-full text-[10.5px] font-black ${
                                      selectedCount > 0 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                                    }`}>
                                      {selectedCount > 0 ? selectedCount : 'All'}
                                    </span>
                                    <ChevronDown size={13} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-blue-600' : ''}`} />
                                  </div>
                                </button>

                                {/* Multi-Select Checkbox Menu */}
                                {isOpen && (
                                  <>
                                    <div className="fixed inset-0 z-40" onClick={() => setInlineOpenDropdown(null)} />
                                    <div className="absolute left-0 top-full mt-2 bg-white border border-slate-200 shadow-2xl rounded-2xl p-2 z-50 w-64 max-h-60 overflow-y-auto custom-scrollbar animate-scale-in">
                                      <div className="px-2 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between">
                                        <span className="text-[11px] font-black uppercase text-slate-400">Select {label}</span>
                                        {selectedCount > 0 && (
                                          <button
                                            type="button"
                                            onClick={() => setTempUpdatesFilters(prev => ({ ...prev, [filterKey]: [] }))}
                                            className="text-[11px] font-black text-rose-600 hover:underline cursor-pointer"
                                          >
                                            Clear
                                          </button>
                                        )}
                                      </div>

                                      {filterOptions[filterKey].filter(opt => opt !== 'All').map(opt => {
                                        const isChecked = selectedArr.includes(opt);
                                        return (
                                          <label
                                            key={opt}
                                            className={`w-full text-left px-3 py-2 text-[12px] font-bold rounded-xl transition-all flex items-center justify-between cursor-pointer select-none ${
                                              isChecked ? 'bg-blue-50 text-blue-700 font-extrabold' : 'text-slate-700 hover:bg-slate-50'
                                            }`}
                                          >
                                            <span className="truncate pr-2">{opt}</span>
                                            <input
                                              type="checkbox"
                                              checked={isChecked}
                                              onChange={() => {
                                                setTempUpdatesFilters(prev => {
                                                  const current = prev[filterKey] || [];
                                                  const updated = current.includes(opt)
                                                    ? current.filter(i => i !== opt)
                                                    : [...current, opt];
                                                  return { ...prev, [filterKey]: updated };
                                                });
                                              }}
                                              className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary cursor-pointer"
                                            />
                                          </label>
                                        );
                                      })}
                                    </div>
                                  </>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2.5 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => {
                              handleClearUpdatesFilters();
                              setShowInlineUpdatesFilter(false);
                            }}
                            className="px-5 py-1.5 rounded-xl border border-primary text-primary text-[12px] font-extrabold hover:bg-blue-50 transition-all cursor-pointer bg-white"
                          >
                            Clear
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setAppliedUpdatesFilters(tempUpdatesFilters);
                              setShowInlineUpdatesFilter(false);
                              showToast('Applied location filters!');
                            }}
                            className="px-6 py-1.5 rounded-xl bg-primary text-white text-[12px] font-extrabold hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer"
                          >
                            Apply
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Media * Field */}
                  <div className="bg-white border border-slate-200/80 rounded-[20px] p-5 shadow-xs flex flex-col gap-3">
                    <label className="text-[13px] font-extrabold text-slate-800">
                      Media <span className="text-rose-500">*</span>
                    </label>
                    <p className="text-[12px] font-semibold text-slate-400">
                      Share photos. Google posts can not exceed 1 photos.
                    </p>

                    <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl p-6 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                      {postImage ? (
                        <div className="relative w-full max-w-sm h-44 rounded-xl overflow-hidden border border-slate-200 group">
                          <img src={postImage} alt="Post Upload" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setPostImage(null)}
                            className="absolute top-2 right-2 bg-slate-900/80 text-white p-1.5 rounded-full hover:bg-rose-600 transition-colors cursor-pointer"
                            title="Remove Photo"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ) : (
                        <label className="flex flex-col items-center gap-3 cursor-pointer">
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                const url = URL.createObjectURL(e.target.files[0]);
                                setPostImage(url);
                                showToast('Photo uploaded successfully!');
                              }
                            }}
                          />
                          <span className="px-5 py-2.5 rounded-xl bg-primary text-white text-[13px] font-bold shadow-xs hover:brightness-110 transition-all flex items-center gap-2">
                            <Camera size={16} />
                            ADD PHOTOS
                          </span>
                        </label>
                      )}
                    </div>
                  </div>

                  {/* Caption * & CTA Fields */}
                  <div className="bg-white border border-slate-200/80 rounded-[20px] p-5 shadow-xs flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="text-[13px] font-extrabold text-slate-800">
                        Caption<span className="text-rose-500">*</span>
                      </label>
                      <textarea
                        value={postCaption}
                        onChange={(e) => setPostCaption(e.target.value)}
                        placeholder="Write your post caption..."
                        rows={4}
                        className="w-full p-4 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-700 outline-none focus:border-primary transition-all resize-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[13px] font-extrabold text-slate-800">CTA</label>
                      <select
                        value={postCta}
                        onChange={(e) => setPostCta(e.target.value)}
                        className="w-full h-[42px] px-4 rounded-xl border border-slate-200 bg-white text-[13px] font-semibold text-slate-700 outline-none focus:border-primary transition-all cursor-pointer"
                      >
                        <option value="NONE">NONE</option>
                        <option value="BOOK">BOOK</option>
                        <option value="ORDER">ORDER</option>
                        <option value="BUY">BUY</option>
                        <option value="LEARN_MORE">LEARN MORE</option>
                        <option value="SIGN_UP">SIGN UP</option>
                        <option value="CALL">CALL</option>
                      </select>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => showToast('Opening Post Scheduler calendar...')}
                        className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-[12.5px] font-extrabold hover:bg-slate-50 transition-all cursor-pointer"
                      >
                        SCHEDULE POST
                      </button>
                      <button
                        type="button"
                        onClick={() => showToast('GMB Post published successfully!')}
                        className="px-6 py-2.5 rounded-xl bg-primary text-white text-[12.5px] font-black hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer"
                      >
                        POST
                      </button>
                    </div>
                  </div>

                </div>

                {/* Right Column: Live Google Business Profile Preview */}
                <div className="lg:col-span-4 bg-white border border-slate-200/80 rounded-[24px] p-5 shadow-xs flex flex-col gap-4 min-h-[500px]">
                  <h3 className="text-[14px] font-black text-slate-800 border-b border-slate-100 pb-3">Preview</h3>
                  
                  {/* Google Business Post Mock Preview Card */}
                  <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs flex flex-col">
                    <div className="p-3.5 flex items-center gap-3 bg-slate-50/60 border-b border-slate-100">
                      <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-black text-[14px] shrink-0">
                        G
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[12.5px] font-black text-slate-800 truncate">
                          {postTargetStore === 'Select Business Name' ? 'Sai Service Bajaj' : postTargetStore}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">Google Business Post &middot; Just now</span>
                      </div>
                    </div>

                    {postImage ? (
                      <div className="w-full h-48 bg-slate-100 overflow-hidden">
                        <img src={postImage} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-full h-44 bg-slate-50 flex items-center justify-center text-slate-300 font-extrabold text-[12px]">
                        No Image Selected
                      </div>
                    )}

                    <div className="p-4 flex flex-col gap-3">
                      <p className="text-[12.5px] font-medium text-slate-700 leading-relaxed whitespace-pre-wrap">
                        {postCaption || 'Your post caption preview will appear here...'}
                      </p>

                      {postCta !== 'NONE' && (
                        <button
                          type="button"
                          className="self-start px-4 py-1.5 rounded-lg bg-primary text-white text-[11.5px] font-extrabold shadow-2xs hover:brightness-110 transition-all cursor-pointer"
                        >
                          {postCta.replace('_', ' ')}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: OFFER SCREENSHOT MATCH */}
            {updatesSubTab === 'OFFER' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in">
                
                {/* Left Column: Offer Form Controls */}
                <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-[24px] p-6 shadow-xs flex flex-col gap-6">
                  <h2 className="text-[16px] font-black text-slate-800 border-b border-slate-100 pb-3">Add Offer</h2>

                  {/* Post to * Field with Inline Filters and Applied Tags */}
                  <div className="bg-white border border-slate-200/80 rounded-[20px] p-5 shadow-xs flex flex-col gap-3.5 relative">
                    <div className="flex items-center justify-between">
                      <label className="text-[13px] font-extrabold text-slate-800 flex items-center gap-1">
                        <span>Post to</span>
                        <span className="text-rose-500">*</span>
                      </label>
                      
                      <button 
                        type="button"
                        onClick={() => setShowInlineUpdatesFilter(!showInlineUpdatesFilter)}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-[12px] font-extrabold transition-all cursor-pointer ${
                          showInlineUpdatesFilter || activeUpdatesFilterTags.length > 0
                            ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs' 
                            : 'text-slate-400 hover:text-slate-700 hover:bg-slate-50'
                        }`}
                        title="Filter Locations"
                      >
                        <Filter size={15} />
                        <span>Filter</span>
                        {activeUpdatesFilterTags.length > 0 && (
                          <span className="bg-blue-600 text-white w-4.5 h-4.5 rounded-full text-[9.5px] font-black flex items-center justify-center ml-0.5">
                            {activeUpdatesFilterTags.length}
                          </span>
                        )}
                      </button>
                    </div>

                    <select
                      value={postTargetStore}
                      onChange={(e) => setPostTargetStore(e.target.value)}
                      className="w-full h-[42px] px-4 rounded-xl border border-slate-200 bg-white text-[13px] font-semibold text-slate-700 outline-none focus:border-primary transition-all cursor-pointer"
                    >
                      <option value="Select Business Name">Select Business Name</option>
                      <option value="All Business Locations (12)">All Business Locations (12)</option>
                      <option value="Sai Service Bajaj - Wakdewadi">Sai Service Bajaj - Wakdewadi</option>
                      <option value="JSB Bajaj - Tilak Nagar">JSB Bajaj - Tilak Nagar</option>
                    </select>

                    {/* APPLIED FILTERS TAGS STRIP */}
                    {activeUpdatesFilterTags.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100 mt-1 animate-fade-in">
                        <span className="text-[10.5px] font-black text-slate-400 uppercase tracking-wider">Applied Filters ({activeUpdatesFilterTags.length}):</span>
                        {activeUpdatesFilterTags.map(tag => (
                          <span 
                            key={`${tag.key}-${tag.val}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11.5px] font-extrabold shadow-2xs"
                          >
                            <span className="text-slate-400 font-bold">{tag.label}:</span>
                            <span className="font-black">{tag.val}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveUpdatesFilterTag(tag.key, tag.val)}
                              className="hover:bg-blue-100 rounded-full p-0.5 text-blue-600 transition-colors cursor-pointer ml-0.5"
                            >
                              <X size={12} />
                            </button>
                          </span>
                        ))}
                        <button
                          type="button"
                          onClick={handleClearUpdatesFilters}
                          className="text-[11px] font-black text-rose-600 hover:underline cursor-pointer ml-1"
                        >
                          Clear All
                        </button>
                      </div>
                    )}
                    {/* INLINE FILTERS EXPANDABLE POPOVER (MULTI-SELECT PILL BAR) */}
                    {showInlineUpdatesFilter && (
                      <div className="mt-2 p-4 bg-white border border-slate-200/90 rounded-2xl shadow-xl flex flex-col gap-3 animate-scale-in z-30">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <h3 className="text-[13px] font-black text-slate-800 tracking-wide uppercase">FILTERS (MULTI-SELECT)</h3>
                          <button
                            type="button"
                            onClick={() => setShowInlineUpdatesFilter(false)}
                            className="text-slate-400 hover:text-slate-700 cursor-pointer"
                          >
                            <X size={16} />
                          </button>
                        </div>

                        {/* SINGLE LINE HORIZONTAL SCROLLABLE FILTER BAR */}
                        <div className="flex items-center gap-2.5 w-full overflow-x-auto custom-scrollbar py-1">
                          {Object.keys(filterOptions).map((key) => {
                            const filterKey = key as keyof typeof filterOptions;
                            const label = filterLabels[filterKey];
                            const selectedArr = tempUpdatesFilters[filterKey] || [];
                            const selectedCount = selectedArr.length;
                            const isOpen = inlineOpenDropdown === filterKey;

                            return (
                              <div key={filterKey} className="relative flex-1 min-w-[135px] shrink-0">
                                <button
                                  type="button"
                                  onClick={() => setInlineOpenDropdown(isOpen ? null : filterKey)}
                                  className={`w-full flex h-[38px] items-center justify-between px-3 rounded-xl border text-[12px] font-extrabold transition-all cursor-pointer select-none ${
                                    selectedCount > 0
                                      ? 'bg-blue-50/90 border-blue-300 text-blue-700 shadow-2xs'
                                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                                  }`}
                                >
                                  <span className="text-slate-700 font-extrabold truncate mr-1.5">{label}</span>
                                  <div className="flex items-center gap-1 shrink-0">
                                    <span className={`px-2 py-0.5 rounded-full text-[10.5px] font-black ${
                                      selectedCount > 0 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                                    }`}>
                                      {selectedCount > 0 ? selectedCount : 'All'}
                                    </span>
                                    <ChevronDown size={13} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-blue-600' : ''}`} />
                                  </div>
                                </button>

                                {/* Multi-Select Checkbox Menu */}
                                {isOpen && (
                                  <>
                                    <div className="fixed inset-0 z-40" onClick={() => setInlineOpenDropdown(null)} />
                                    <div className="absolute left-0 top-full mt-2 bg-white border border-slate-200 shadow-2xl rounded-2xl p-2 z-50 w-64 max-h-60 overflow-y-auto custom-scrollbar animate-scale-in">
                                      <div className="px-2 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between">
                                        <span className="text-[11px] font-black uppercase text-slate-400">Select {label}</span>
                                        {selectedCount > 0 && (
                                          <button
                                            type="button"
                                            onClick={() => setTempUpdatesFilters(prev => ({ ...prev, [filterKey]: [] }))}
                                            className="text-[11px] font-black text-rose-600 hover:underline cursor-pointer"
                                          >
                                            Clear
                                          </button>
                                        )}
                                      </div>

                                      {filterOptions[filterKey].filter(opt => opt !== 'All').map(opt => {
                                        const isChecked = selectedArr.includes(opt);
                                        return (
                                          <label
                                            key={opt}
                                            className={`w-full text-left px-3 py-2 text-[12px] font-bold rounded-xl transition-all flex items-center justify-between cursor-pointer select-none ${
                                              isChecked ? 'bg-blue-50 text-blue-700 font-extrabold' : 'text-slate-700 hover:bg-slate-50'
                                            }`}
                                          >
                                            <span className="truncate pr-2">{opt}</span>
                                            <input
                                              type="checkbox"
                                              checked={isChecked}
                                              onChange={() => {
                                                setTempUpdatesFilters(prev => {
                                                  const current = prev[filterKey] || [];
                                                  const updated = current.includes(opt)
                                                    ? current.filter(i => i !== opt)
                                                    : [...current, opt];
                                                  return { ...prev, [filterKey]: updated };
                                                });
                                              }}
                                              className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary cursor-pointer"
                                            />
                                          </label>
                                        );
                                      })}
                                    </div>
                                  </>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2.5 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => {
                              handleClearUpdatesFilters();
                              setShowInlineUpdatesFilter(false);
                            }}
                            className="px-5 py-1.5 rounded-xl border border-primary text-primary text-[12px] font-extrabold hover:bg-blue-50 transition-all cursor-pointer bg-white"
                          >
                            Clear
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setAppliedUpdatesFilters(tempUpdatesFilters);
                              setShowInlineUpdatesFilter(false);
                              showToast('Applied location filters!');
                            }}
                            className="px-6 py-1.5 rounded-xl bg-primary text-white text-[12px] font-extrabold hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer"
                          >
                            Apply
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Media Dropzone */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[13px] font-extrabold text-slate-800">
                        Media <span className="text-rose-500">*</span>
                      </label>
                      <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 bg-slate-50/50 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 transition-colors h-44">
                        {postImage ? (
                          <div className="relative w-full h-full rounded-xl overflow-hidden group">
                            <img src={postImage} alt="Offer Upload" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => setPostImage(null)}
                              className="absolute top-2 right-2 bg-slate-900/80 text-white p-1 rounded-full hover:bg-rose-600 transition-colors cursor-pointer"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ) : (
                          <label className="flex flex-col items-center gap-2 cursor-pointer w-full h-full justify-center">
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  setPostImage(URL.createObjectURL(e.target.files[0]));
                                  showToast('Offer photo uploaded!');
                                }
                              }}
                            />
                            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-primary flex items-center justify-center">
                              <Upload size={20} />
                            </div>
                            <span className="text-[12.5px] font-black text-slate-800">Click or drag file to upload</span>
                            <span className="text-[10.5px] font-semibold text-slate-400">Single image upload support.</span>
                          </label>
                        )}
                      </div>
                    </div>

                    {/* Dates & Details */}
                    <div className="flex flex-col gap-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[12.5px] font-extrabold text-slate-800">
                            Start Date <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="date"
                            value={offerStartDate}
                            onChange={(e) => setOfferStartDate(e.target.value)}
                            className="h-[40px] px-3.5 rounded-xl border border-slate-200 text-[12.5px] font-semibold text-slate-700 outline-none focus:border-primary cursor-pointer"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[12.5px] font-extrabold text-slate-800">
                            End Date <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="date"
                            value={offerEndDate}
                            onChange={(e) => setOfferEndDate(e.target.value)}
                            className="h-[40px] px-3.5 rounded-xl border border-slate-200 text-[12.5px] font-semibold text-slate-700 outline-none focus:border-primary cursor-pointer"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between">
                          <label className="text-[12.5px] font-extrabold text-slate-800">Add more details (Optional)</label>
                          <span className="text-[11px] font-bold text-slate-400">{offerDetails.length}/1500</span>
                        </div>
                        <textarea
                          value={offerDetails}
                          onChange={(e) => setOfferDetails(e.target.value)}
                          rows={3}
                          className="w-full p-3.5 rounded-xl border border-slate-200 bg-white text-[12.5px] font-medium text-slate-700 outline-none focus:border-primary resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Offer Title & Voucher Code */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <label className="text-[12.5px] font-extrabold text-slate-800">
                          Offer Title <span className="text-rose-500">*</span>
                        </label>
                        <span className="text-[11px] font-bold text-slate-400">{offerTitle.length}/58</span>
                      </div>
                      <input
                        type="text"
                        value={offerTitle}
                        onChange={(e) => setOfferTitle(e.target.value)}
                        placeholder="Example: 20% off in store"
                        className="h-[40px] px-4 rounded-xl border border-slate-200 text-[13px] font-semibold text-slate-700 outline-none focus:border-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12.5px] font-extrabold text-slate-800">Voucher Code (Optional)</label>
                      <input
                        type="text"
                        value={offerVoucherCode}
                        onChange={(e) => setOfferVoucherCode(e.target.value)}
                        className="h-[40px] px-4 rounded-xl border border-slate-200 text-[13px] font-semibold text-slate-700 outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  {/* Redeem Link & Terms */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12.5px] font-extrabold text-slate-800">Link to redeem offer (Optional)</label>
                      <input
                        type="text"
                        value={offerRedeemLink}
                        onChange={(e) => setOfferRedeemLink(e.target.value)}
                        className="h-[40px] px-4 rounded-xl border border-slate-200 text-[13px] font-semibold text-slate-700 outline-none focus:border-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12.5px] font-extrabold text-slate-800">Terms and Conditions (Optional)</label>
                      <textarea
                        value={offerTerms}
                        onChange={(e) => setOfferTerms(e.target.value)}
                        rows={2}
                        className="w-full p-3 rounded-xl border border-slate-200 text-[12.5px] font-medium text-slate-700 outline-none focus:border-primary resize-none"
                      />
                    </div>
                  </div>

                  {/* Footer Buttons (SCHEDULE POST & POST) */}
                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => showToast('Opening Offer Scheduler calendar...')}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-[12.5px] font-extrabold hover:bg-slate-50 transition-all cursor-pointer"
                    >
                      SCHEDULE POST
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast('Offer published successfully!')}
                      className="px-6 py-2.5 rounded-xl bg-primary text-white text-[12.5px] font-black hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer"
                    >
                      POST
                    </button>
                  </div>

                </div>

                {/* Right Column: Live Offer Preview Panel */}
                <div className="lg:col-span-4 bg-white border border-slate-200/80 rounded-[24px] p-5 shadow-xs flex flex-col gap-4 min-h-[500px]">
                  <h3 className="text-[14px] font-black text-slate-800 border-b border-slate-100 pb-3">Preview</h3>
                  
                  {/* Google Business Offer Preview Card */}
                  <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs flex flex-col">
                    <div className="p-3.5 flex items-center gap-3 bg-slate-50/60 border-b border-slate-100">
                      <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black text-[14px] shrink-0">
                        G
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[12.5px] font-black text-slate-800 truncate">
                          {postTargetStore === 'Select Business Name' ? 'Sai Service Bajaj' : postTargetStore}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">Google Business Offer &middot; Just now</span>
                      </div>
                    </div>

                    {postImage ? (
                      <div className="w-full h-44 bg-slate-100 overflow-hidden">
                        <img src={postImage} alt="Offer Preview" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-full h-40 bg-slate-50 flex items-center justify-center text-slate-300 font-extrabold text-[12px]">
                        No Offer Media Selected
                      </div>
                    )}

                    <div className="p-4 flex flex-col gap-2.5">
                      <div className="inline-flex items-center gap-1.5 self-start px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10.5px] font-black uppercase">
                        <span>Special Offer</span>
                      </div>

                      <h4 className="text-[14px] font-black text-slate-800 leading-snug">
                        {offerTitle || 'Your Offer Title Preview'}
                      </h4>

                      {(offerStartDate || offerEndDate) && (
                        <div className="text-[11px] font-extrabold text-slate-500 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                          Valid: {offerStartDate || 'Start Date'} &ndash; {offerEndDate || 'End Date'}
                        </div>
                      )}

                      <p className="text-[12px] font-medium text-slate-600 leading-relaxed whitespace-pre-wrap mt-0.5">
                        {offerDetails || 'Offer details preview will appear here...'}
                      </p>

                      {offerVoucherCode && (
                        <div className="p-2.5 bg-amber-50 border border-dashed border-amber-300 rounded-xl text-center">
                          <span className="text-[10px] font-black uppercase text-amber-600 block">Voucher Code</span>
                          <span className="text-[13px] font-black text-amber-800">{offerVoucherCode}</span>
                        </div>
                      )}

                      <button
                        type="button"
                        className="w-full mt-2 py-2 rounded-xl bg-primary text-white text-[12px] font-extrabold shadow-2xs hover:brightness-110 transition-all cursor-pointer"
                      >
                        REDEEM OFFER
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {updatesSubTab === 'EVENT' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in">
                
                {/* Left Column: Event Form Controls */}
                <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-[24px] p-6 shadow-xs flex flex-col gap-6">
                  <h2 className="text-[16px] font-black text-slate-800 border-b border-slate-100 pb-3">Add Event</h2>

                  {/* Post to * Field with Inline Filters and Applied Tags */}
                  <div className="bg-white border border-slate-200/80 rounded-[20px] p-5 shadow-xs flex flex-col gap-3.5 relative">
                    <div className="flex items-center justify-between">
                      <label className="text-[13px] font-extrabold text-slate-800 flex items-center gap-1">
                        <span>Post to</span>
                        <span className="text-rose-500">*</span>
                      </label>
                      
                      <button 
                        type="button"
                        onClick={() => setShowInlineUpdatesFilter(!showInlineUpdatesFilter)}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-[12px] font-extrabold transition-all cursor-pointer ${
                          showInlineUpdatesFilter || activeUpdatesFilterTags.length > 0
                            ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs' 
                            : 'text-slate-400 hover:text-slate-700 hover:bg-slate-50'
                        }`}
                        title="Filter Locations"
                      >
                        <Filter size={15} />
                        <span>Filter</span>
                        {activeUpdatesFilterTags.length > 0 && (
                          <span className="bg-blue-600 text-white w-4.5 h-4.5 rounded-full text-[9.5px] font-black flex items-center justify-center ml-0.5">
                            {activeUpdatesFilterTags.length}
                          </span>
                        )}
                      </button>
                    </div>

                    <select
                      value={postTargetStore}
                      onChange={(e) => setPostTargetStore(e.target.value)}
                      className="w-full h-[42px] px-4 rounded-xl border border-slate-200 bg-white text-[13px] font-semibold text-slate-700 outline-none focus:border-primary transition-all cursor-pointer"
                    >
                      <option value="Select Business Name">Select Business Name</option>
                      <option value="All Business Locations (12)">All Business Locations (12)</option>
                      <option value="Sai Service Bajaj - Wakdewadi">Sai Service Bajaj - Wakdewadi</option>
                      <option value="JSB Bajaj - Tilak Nagar">JSB Bajaj - Tilak Nagar</option>
                    </select>

                    {/* APPLIED FILTERS TAGS STRIP */}
                    {activeUpdatesFilterTags.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100 mt-1 animate-fade-in">
                        <span className="text-[10.5px] font-black text-slate-400 uppercase tracking-wider">Applied Filters ({activeUpdatesFilterTags.length}):</span>
                        {activeUpdatesFilterTags.map(tag => (
                          <span 
                            key={`${tag.key}-${tag.val}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11.5px] font-extrabold shadow-2xs"
                          >
                            <span className="text-slate-400 font-bold">{tag.label}:</span>
                            <span className="font-black">{tag.val}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveUpdatesFilterTag(tag.key, tag.val)}
                              className="hover:bg-blue-100 rounded-full p-0.5 text-blue-600 transition-colors cursor-pointer ml-0.5"
                            >
                              <X size={12} />
                            </button>
                          </span>
                        ))}
                        <button
                          type="button"
                          onClick={handleClearUpdatesFilters}
                          className="text-[11px] font-black text-rose-600 hover:underline cursor-pointer ml-1"
                        >
                          Clear All
                        </button>
                      </div>
                    )}

                    {/* INLINE FILTERS EXPANDABLE POPOVER (MULTI-SELECT PILL BAR) */}
                    {showInlineUpdatesFilter && (
                      <div className="mt-2 p-4 bg-white border border-slate-200/90 rounded-2xl shadow-xl flex flex-col gap-3 animate-scale-in z-30">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <h3 className="text-[13px] font-black text-slate-800 tracking-wide uppercase">FILTERS (MULTI-SELECT)</h3>
                          <button
                            type="button"
                            onClick={() => setShowInlineUpdatesFilter(false)}
                            className="text-slate-400 hover:text-slate-700 cursor-pointer"
                          >
                            <X size={16} />
                          </button>
                        </div>

                        {/* SINGLE LINE HORIZONTAL SCROLLABLE FILTER BAR */}
                        <div className="flex items-center gap-2.5 w-full overflow-x-auto custom-scrollbar py-1">
                          {Object.keys(filterOptions).map((key) => {
                            const filterKey = key as keyof typeof filterOptions;
                            const label = filterLabels[filterKey];
                            const selectedArr = tempUpdatesFilters[filterKey] || [];
                            const selectedCount = selectedArr.length;
                            const isOpen = inlineOpenDropdown === filterKey;

                            return (
                              <div key={filterKey} className="relative flex-1 min-w-[135px] shrink-0">
                                <button
                                  type="button"
                                  onClick={() => setInlineOpenDropdown(isOpen ? null : filterKey)}
                                  className={`w-full flex h-[38px] items-center justify-between px-3 rounded-xl border text-[12px] font-extrabold transition-all cursor-pointer select-none ${
                                    selectedCount > 0
                                      ? 'bg-blue-50/90 border-blue-300 text-blue-700 shadow-2xs'
                                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                                  }`}
                                >
                                  <span className="text-slate-700 font-extrabold truncate mr-1.5">{label}</span>
                                  <div className="flex items-center gap-1 shrink-0">
                                    <span className={`px-2 py-0.5 rounded-full text-[10.5px] font-black ${
                                      selectedCount > 0 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                                    }`}>
                                      {selectedCount > 0 ? selectedCount : 'All'}
                                    </span>
                                    <ChevronDown size={13} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-blue-600' : ''}`} />
                                  </div>
                                </button>

                                {/* Multi-Select Checkbox Menu */}
                                {isOpen && (
                                  <>
                                    <div className="fixed inset-0 z-40" onClick={() => setInlineOpenDropdown(null)} />
                                    <div className="absolute left-0 top-full mt-2 bg-white border border-slate-200 shadow-2xl rounded-2xl p-2 z-50 w-64 max-h-60 overflow-y-auto custom-scrollbar animate-scale-in">
                                      <div className="px-2 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between">
                                        <span className="text-[11px] font-black uppercase text-slate-400">Select {label}</span>
                                        {selectedCount > 0 && (
                                          <button
                                            type="button"
                                            onClick={() => setTempUpdatesFilters(prev => ({ ...prev, [filterKey]: [] }))}
                                            className="text-[11px] font-black text-rose-600 hover:underline cursor-pointer"
                                          >
                                            Clear
                                          </button>
                                        )}
                                      </div>

                                      {filterOptions[filterKey].filter(opt => opt !== 'All').map(opt => {
                                        const isChecked = selectedArr.includes(opt);
                                        return (
                                          <label
                                            key={opt}
                                            className={`w-full text-left px-3 py-2 text-[12px] font-bold rounded-xl transition-all flex items-center justify-between cursor-pointer select-none ${
                                              isChecked ? 'bg-blue-50 text-blue-700 font-extrabold' : 'text-slate-700 hover:bg-slate-50'
                                            }`}
                                          >
                                            <span className="truncate pr-2">{opt}</span>
                                            <input
                                              type="checkbox"
                                              checked={isChecked}
                                              onChange={() => {
                                                setTempUpdatesFilters(prev => {
                                                  const current = prev[filterKey] || [];
                                                  const updated = current.includes(opt)
                                                    ? current.filter(i => i !== opt)
                                                    : [...current, opt];
                                                  return { ...prev, [filterKey]: updated };
                                                });
                                              }}
                                              className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary cursor-pointer"
                                            />
                                          </label>
                                        );
                                      })}
                                    </div>
                                  </>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2.5 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => {
                              handleClearUpdatesFilters();
                              setShowInlineUpdatesFilter(false);
                            }}
                            className="px-5 py-1.5 rounded-xl border border-primary text-primary text-[12px] font-extrabold hover:bg-blue-50 transition-all cursor-pointer bg-white"
                          >
                            Clear
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setAppliedUpdatesFilters(tempUpdatesFilters);
                              setShowInlineUpdatesFilter(false);
                              showToast('Applied location filters!');
                            }}
                            className="px-6 py-1.5 rounded-xl bg-primary text-white text-[12px] font-extrabold hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer"
                          >
                            Apply
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Media Dropzone */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[13px] font-extrabold text-slate-800">
                        Media <span className="text-rose-500">*</span>
                      </label>
                      <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 bg-slate-50/50 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 transition-colors h-44">
                        {postImage ? (
                          <div className="relative w-full h-full rounded-xl overflow-hidden group">
                            <img src={postImage} alt="Event Upload" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => setPostImage(null)}
                              className="absolute top-2 right-2 bg-slate-900/80 text-white p-1 rounded-full hover:bg-rose-600 transition-colors cursor-pointer"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ) : (
                          <label className="flex flex-col items-center gap-2 cursor-pointer w-full h-full justify-center">
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  setPostImage(URL.createObjectURL(e.target.files[0]));
                                  showToast('Event photo uploaded!');
                                }
                              }}
                            />
                            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                              <Upload size={20} />
                            </div>
                            <span className="text-[12.5px] font-black text-slate-800">Click or drag file to upload</span>
                            <span className="text-[10.5px] font-semibold text-slate-400">Single image upload support.</span>
                          </label>
                        )}
                      </div>
                    </div>

                    {/* Dates & Times */}
                    <div className="flex flex-col gap-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[12.5px] font-extrabold text-slate-800">
                            Start Date <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="date"
                            value={eventStartDate}
                            onChange={(e) => setEventStartDate(e.target.value)}
                            className="h-[40px] px-3.5 rounded-xl border border-slate-200 text-[12.5px] font-semibold text-slate-700 outline-none focus:border-primary cursor-pointer"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[12.5px] font-extrabold text-slate-800">
                            End Date <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="date"
                            value={eventEndDate}
                            onChange={(e) => setEventEndDate(e.target.value)}
                            className="h-[40px] px-3.5 rounded-xl border border-slate-200 text-[12.5px] font-semibold text-slate-700 outline-none focus:border-primary cursor-pointer"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[12.5px] font-extrabold text-slate-800">Start Time</label>
                          <input
                            type="text"
                            value={eventStartTime}
                            onChange={(e) => setEventStartTime(e.target.value)}
                            placeholder="e.g. 10:00 AM"
                            className="h-[40px] px-3.5 rounded-xl border border-slate-200 text-[12.5px] font-semibold text-slate-700 outline-none focus:border-primary"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[12.5px] font-extrabold text-slate-800">End Time</label>
                          <input
                            type="text"
                            value={eventEndTime}
                            onChange={(e) => setEventEndTime(e.target.value)}
                            placeholder="e.g. 06:00 PM"
                            className="h-[40px] px-3.5 rounded-xl border border-slate-200 text-[12.5px] font-semibold text-slate-700 outline-none focus:border-primary"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Event Title & Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12.5px] font-extrabold text-slate-800">
                        Event Title <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={eventTitle}
                        onChange={(e) => setEventTitle(e.target.value)}
                        placeholder="e.g. Test Ride Camp"
                        className="h-[40px] px-4 rounded-xl border border-slate-200 text-[13px] font-semibold text-slate-700 outline-none focus:border-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12.5px] font-extrabold text-slate-800">Add Button (CTA)</label>
                      <select
                        value={eventCta}
                        onChange={(e) => setEventCta(e.target.value)}
                        className="w-full h-[40px] px-4 rounded-xl border border-slate-200 bg-white text-[13px] font-semibold text-slate-700 outline-none focus:border-primary cursor-pointer"
                      >
                        <option value="NONE">NONE</option>
                        <option value="BOOK">BOOK</option>
                        <option value="ORDER">ORDER</option>
                        <option value="BUY">BUY</option>
                        <option value="LEARN_MORE">LEARN MORE</option>
                        <option value="SIGN_UP">SIGN UP</option>
                        <option value="CALL">CALL</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[12.5px] font-extrabold text-slate-800">Add more details (Optional)</label>
                    <textarea
                      value={eventDetails}
                      onChange={(e) => setEventDetails(e.target.value)}
                      rows={3}
                      placeholder="Write event description..."
                      className="w-full p-3.5 rounded-xl border border-slate-200 text-[12.5px] font-medium text-slate-700 outline-none focus:border-primary resize-none"
                    />
                  </div>

                  {/* Footer Buttons (SCHEDULE POST & POST) */}
                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => showToast('Opening Event Scheduler calendar...')}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-[12.5px] font-extrabold hover:bg-slate-50 transition-all cursor-pointer"
                    >
                      SCHEDULE POST
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast('Event published successfully!')}
                      className="px-6 py-2.5 rounded-xl bg-primary text-white text-[12.5px] font-black hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer"
                    >
                      POST
                    </button>
                  </div>

                </div>

                {/* Right Column: Live Event Preview Panel */}
                <div className="lg:col-span-4 bg-white border border-slate-200/80 rounded-[24px] p-5 shadow-xs flex flex-col gap-4 min-h-[500px]">
                  <h3 className="text-[14px] font-black text-slate-800 border-b border-slate-100 pb-3">Preview</h3>
                  
                  {/* Google Business Event Preview Card */}
                  <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs flex flex-col">
                    <div className="p-3.5 flex items-center gap-3 bg-slate-50/60 border-b border-slate-100">
                      <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-black text-[14px] shrink-0">
                        G
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[12.5px] font-black text-slate-800 truncate">
                          {postTargetStore === 'Select Business Name' ? 'Sai Service Bajaj' : postTargetStore}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">Google Business Event &middot; Just now</span>
                      </div>
                    </div>

                    {postImage ? (
                      <div className="w-full h-44 bg-slate-100 overflow-hidden">
                        <img src={postImage} alt="Event Preview" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-full h-40 bg-slate-50 flex items-center justify-center text-slate-300 font-extrabold text-[12px]">
                        No Event Media Selected
                      </div>
                    )}

                    <div className="p-4 flex flex-col gap-2.5">
                      <div className="inline-flex items-center gap-1.5 self-start px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10.5px] font-black uppercase">
                        <span>Event</span>
                      </div>

                      <h4 className="text-[14px] font-black text-slate-800 leading-snug">
                        {eventTitle || 'Your Event Title Preview'}
                      </h4>

                      {(eventStartDate || eventEndDate || eventStartTime || eventEndTime) && (
                        <div className="text-[11px] font-extrabold text-indigo-800 bg-indigo-50/70 px-2.5 py-1.5 rounded-xl border border-indigo-100 flex flex-col gap-0.5">
                          <span>📅 {eventStartDate || 'Start'} &ndash; {eventEndDate || 'End'}</span>
                          {(eventStartTime || eventEndTime) && (
                            <span className="text-[10px] font-bold text-indigo-600">⏰ {eventStartTime} - {eventEndTime}</span>
                          )}
                        </div>
                      )}

                      <p className="text-[12px] font-medium text-slate-600 leading-relaxed whitespace-pre-wrap mt-0.5">
                        {eventDetails || 'Event details preview will appear here...'}
                      </p>

                      {eventCta !== 'NONE' && (
                        <button
                          type="button"
                          className="w-full mt-2 py-2 rounded-xl bg-primary text-white text-[12px] font-extrabold shadow-2xs hover:brightness-110 transition-all cursor-pointer"
                        >
                          {eventCta.replace('_', ' ')}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>
        ) : activeTab === 'geobiz-audit' ? (
          /* SUB-VIEW: AUDIT REPORT MATCHING PRODUCT DESIGN SCREENSHOTS 100% */
          <div className="flex flex-col gap-5 animate-fade-in bg-[#f8f9fa] -m-6 p-6 min-h-[calc(100vh-80px)]">
            
            {/* Top Bar: Title & Store Selector */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs">
              <span className="text-[15px] font-bold text-slate-800 tracking-tight">Audit Report</span>

              <select
                value={auditStoreSelect}
                onChange={(e) => setAuditStoreSelect(e.target.value)}
                className="h-[36px] px-3 rounded-lg border border-slate-300 bg-white text-[12.5px] font-semibold text-slate-700 outline-none focus:border-blue-600 cursor-pointer min-w-[220px]"
              >
                {filteredAuditStores.length > 0 ? (
                  filteredAuditStores.map(store => (
                    <option key={store.code} value={`${store.name} - ${store.code}`}>
                      {store.name} - {store.code}
                    </option>
                  ))
                ) : (
                  <option value="No stores match filters">No stores match filters</option>
                )}
              </select>
            </div>

            {/* TOP LOCATION FILTERS BAR (DEFAULT = NOTHING SELECTED / ALL) */}
            <div className="bg-white border border-slate-200/80 rounded-xl p-3 shadow-2xs">
              <div className="flex items-center gap-2.5 w-full overflow-x-auto custom-scrollbar py-0.5">
                {Object.keys(filterOptions).map((key) => {
                  const filterKey = key as keyof typeof filterOptions;
                  const label = filterLabels[filterKey];
                  const selectedArr = filters[filterKey] || [];
                  const selectedCount = selectedArr.length;
                  const isDropdownOpen = openDropdown === filterKey;

                  return (
                    <div key={filterKey} className="relative flex-1 min-w-[135px] shrink-0">
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(isDropdownOpen ? null : filterKey)}
                        className={`w-full flex h-[38px] items-center justify-between px-3 rounded-xl border text-[12px] font-extrabold transition-all cursor-pointer select-none ${
                          selectedCount > 0 
                            ? 'bg-blue-50/90 border-blue-300 text-blue-700 shadow-2xs' 
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className="text-slate-700 font-extrabold truncate mr-1.5">{label}</span>
                        <div className="flex items-center gap-1 shrink-0">
                          {/* SHOW NUMBER (COUNT) INSTEAD OF TEXT */}
                          <span className={`px-2 py-0.5 rounded-full text-[10.5px] font-black ${
                            selectedCount > 0 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {selectedCount > 0 ? selectedCount : 'All'}
                          </span>
                          <ChevronDown size={13} className={`text-slate-400 transition-transform ${isDropdownOpen ? 'rotate-180 text-blue-600' : ''}`} />
                        </div>
                      </button>

                      {/* Multi-Select Checkbox Dropdown Menu */}
                      {isDropdownOpen && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={() => setOpenDropdown(null)} />
                          <div className="absolute left-0 top-full mt-2 bg-white border border-slate-200 shadow-2xl rounded-2xl p-2 z-50 w-64 max-h-64 overflow-y-auto custom-scrollbar animate-scale-in">
                            <div className="px-2 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between">
                              <span className="text-[11px] font-black uppercase text-slate-400">Select {label}</span>
                              {selectedCount > 0 && (
                                <button
                                  type="button"
                                  onClick={() => setFilters(prev => ({ ...prev, [filterKey]: [] }))}
                                  className="text-[11px] font-black text-rose-600 hover:underline cursor-pointer"
                                >
                                  Clear
                                </button>
                              )}
                            </div>

                            {filterOptions[filterKey].filter(opt => opt !== 'All').map(opt => {
                              const isChecked = selectedArr.includes(opt);
                              return (
                                <label
                                  key={opt}
                                  className={`w-full text-left px-3 py-2 text-[12px] font-bold rounded-xl transition-all flex items-center justify-between cursor-pointer select-none ${
                                    isChecked ? 'bg-blue-50 text-blue-700 font-extrabold' : 'text-slate-700 hover:bg-slate-50'
                                  }`}
                                >
                                  <span className="truncate pr-2">{opt}</span>
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => {
                                      setFilters(prev => {
                                        const current = prev[filterKey] || [];
                                        const updated = current.includes(opt)
                                          ? current.filter(item => item !== opt)
                                          : [...current, opt];
                                        return { ...prev, [filterKey]: updated };
                                      });
                                    }}
                                    className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary cursor-pointer"
                                  />
                                </label>
                              );
                            })}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ACTIVE FILTER TAGS STRIP IF ANY FILTER IS CHECKED */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap items-center gap-2 p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[11px] font-extrabold uppercase text-slate-400 mr-1">Active Filters ({activeFilterCount}):</span>
                {Object.keys(filters).map(key => {
                  const filterKey = key as keyof typeof filters;
                  const selectedItems = filters[filterKey] || [];
                  if (selectedItems.length === 0) return null;

                  return selectedItems.map(val => (
                    <span 
                      key={`${key}-${val}`} 
                      className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-700 px-2.5 py-0.5 rounded-full text-[11.5px] font-extrabold shadow-2xs"
                    >
                      <span className="text-slate-400 font-bold">{filterLabels[filterKey as string]}:</span>
                      <span>{val}</span>
                      <button 
                        type="button"
                        onClick={() => {
                          setFilters(prev => ({
                            ...prev,
                            [filterKey]: (prev[filterKey] || []).filter(i => i !== val)
                          }));
                        }}
                        className="hover:bg-blue-100 rounded-full p-0.5 transition-colors cursor-pointer text-blue-600"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ));
                })}
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-[11px] font-black text-rose-600 hover:underline cursor-pointer ml-auto"
                >
                  Clear All
                </button>
              </div>
            )}

            {/* SUB-TABS NAVIGATION BAR (SCORES | PROFILE CRAWLER) MATCHING SCREENSHOT */}
            <div className="flex items-center gap-6 border-b border-slate-200 bg-white px-4 pt-1 rounded-t-xl">
              <button
                type="button"
                onClick={() => setAuditSubTab('SCORES')}
                className={`pb-3 px-2 text-[12.5px] font-extrabold tracking-wider transition-all cursor-pointer relative ${
                  auditSubTab === 'SCORES' 
                    ? 'text-blue-600 font-black border-b-2 border-blue-600' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                SCORES
              </button>
              <button
                type="button"
                onClick={() => setAuditSubTab('PROFILE CRAWLER')}
                className={`pb-3 px-2 text-[12.5px] font-extrabold tracking-wider transition-all cursor-pointer relative ${
                  auditSubTab === 'PROFILE CRAWLER' 
                    ? 'text-blue-600 font-black border-b-2 border-blue-600' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                PROFILE CRAWLER
              </button>
            </div>

            {/* 1. SCORES SUB-TAB VIEW (MATCHING IMAGE 1 SCREENSHOT EXACTLY) */}
            {auditSubTab === 'SCORES' && (
              <div className="flex flex-col gap-4 animate-fade-in">
                
                {/* Download as a PDF Link */}
                <div className="flex justify-end pr-1">
                  <button
                    type="button"
                    onClick={() => showToast('Downloading Audit Report PDF...')}
                    className="flex items-center gap-1.5 text-[12.5px] font-bold text-slate-700 hover:text-blue-600 transition-colors cursor-pointer"
                  >
                    <Download size={14} className="text-slate-500" />
                    <span>Download as a PDF</span>
                  </button>
                </div>

                {/* Hero Header Card matching Image 1 */}
                <div className="bg-white border border-slate-200/90 rounded-xl p-6 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-6">
                  
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    {/* Glocal Logo & Store Image */}
                    <div className="flex flex-col gap-3 items-start shrink-0">
                      <div className="text-[24px] font-black tracking-tight text-slate-900 font-sans">
                        G<span className="text-slate-900">local</span>
                      </div>
                      <div className="w-44 h-28 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center relative">
                        <img 
                          src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80" 
                          alt="Triumph Imphal Store" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Store Title & Address */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                      <h2 className="text-[17px] font-black text-slate-900 tracking-tight mb-1">
                        {selectedAuditStoreObj.name}
                      </h2>
                      <p className="text-[12px] font-semibold text-slate-600 max-w-sm leading-relaxed">
                        {selectedAuditStoreObj.address}
                      </p>
                    </div>
                  </div>

                  {/* Circular Donut Grade Ring */}
                  <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-slate-200"
                        strokeWidth="3.5"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="text-[#0066FF]"
                        strokeDasharray={`${selectedAuditStoreObj.percent}, 100`}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[13px] font-black text-slate-900">{selectedAuditStoreObj.grade}</span>
                    </div>
                  </div>

                </div>

                {/* Audit Cards Grid matching Image 1 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                  
                  {/* Column 1: Listing Status & Business Images */}
                  <div className="flex flex-col gap-4">
                    {/* Listing Status */}
                    <div className="bg-white border border-slate-200/90 rounded-xl p-4 shadow-2xs flex flex-col gap-3">
                      <h3 className="text-[13.5px] font-black text-slate-900 border-b border-slate-100 pb-2">Listing Status</h3>
                      <div className="flex items-center justify-between">
                        <span className="text-[12.5px] font-bold text-slate-700">Verified</span>
                        <span className={`px-3 py-0.5 rounded-full text-[11px] font-bold text-white ${
                          selectedAuditStoreObj.verified === 'Yes' ? 'bg-[#4CAF50]' : 'bg-[#FF3B30]'
                        }`}>
                          {selectedAuditStoreObj.verified}
                        </span>
                      </div>
                    </div>

                    {/* Business Images */}
                    <div className="bg-white border border-slate-200/90 rounded-xl p-4 shadow-2xs flex flex-col gap-3">
                      <h3 className="text-[13.5px] font-black text-slate-900 border-b border-slate-100 pb-2">Business Images</h3>
                      {[
                        { label: 'Logo', status: 'Yes' },
                        { label: 'Cover', status: 'Yes' },
                        { label: 'Customer Images', status: 'Yes' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <span className="text-[12.5px] font-bold text-slate-700">{item.label}</span>
                          <span className="px-3 py-0.5 rounded-full bg-[#4CAF50] text-white text-[11px] font-bold">{item.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: Business Details */}
                  <div className="bg-white border border-slate-200/90 rounded-xl p-4 shadow-2xs flex flex-col gap-3">
                    <h3 className="text-[13.5px] font-black text-slate-900 border-b border-slate-100 pb-2">Business Details</h3>
                    {[
                      { label: 'Name', status: 'Yes', ok: true },
                      { label: 'Category', status: 'Yes', ok: true },
                      { label: 'Address', status: 'Yes', ok: true },
                      { label: 'Hours', status: 'Yes', ok: true },
                      { label: 'Website', status: selectedAuditStoreObj.website, ok: selectedAuditStoreObj.website === 'Yes' },
                      { label: 'Phone', status: 'Yes', ok: true },
                      { label: 'Description', status: 'Yes', ok: true }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <span className="text-[12.5px] font-bold text-slate-700">{item.label}</span>
                        <span className={`px-3 py-0.5 rounded-full text-[11px] font-bold text-white ${
                          item.ok ? 'bg-[#4CAF50]' : 'bg-[#FF3B30]'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Column 3: Business Reputation & Content */}
                  <div className="flex flex-col gap-4">
                    {/* Business Reputation */}
                    <div className="bg-white border border-slate-200/90 rounded-xl p-4 shadow-2xs flex flex-col gap-3">
                      <h3 className="text-[13.5px] font-black text-slate-900 border-b border-slate-100 pb-2">Business Reputation</h3>
                      {[
                        { label: 'Rating', val: selectedAuditStoreObj.rating, color: 'bg-[#4CAF50] text-white' },
                        { label: 'Reviews Responding percentage', val: selectedAuditStoreObj.resp, color: selectedAuditStoreObj.resp !== '0.00%' ? 'bg-[#4CAF50] text-white' : 'bg-[#FF3B30] text-white' },
                        { label: 'Reviews since last 7 days', val: selectedAuditStoreObj.rev7, color: selectedAuditStoreObj.rev7 !== '0' ? 'bg-[#4CAF50] text-white' : 'bg-[#FF3B30] text-white' },
                        { label: 'Reviews since last 15 days', val: selectedAuditStoreObj.rev15, color: selectedAuditStoreObj.rev15 !== '0' ? 'bg-[#4CAF50] text-white' : 'bg-[#FF3B30] text-white' },
                        { label: 'Reviews since last 30 days', val: selectedAuditStoreObj.rev30, color: 'bg-[#4CAF50] text-white' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between gap-2">
                          <span className="text-[12.5px] font-bold text-slate-700 truncate">{item.label}</span>
                          <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold shrink-0 ${item.color}`}>
                            {item.val}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Content */}
                    <div className="bg-white border border-slate-200/90 rounded-xl p-4 shadow-2xs flex flex-col gap-3">
                      <h3 className="text-[13.5px] font-black text-slate-900 border-b border-slate-100 pb-2">Content</h3>
                      <div className="flex items-center justify-between">
                        <span className="text-[12.5px] font-bold text-slate-700">Post</span>
                        <span className={`px-3 py-0.5 rounded-full text-[11px] font-bold text-white ${
                          selectedAuditStoreObj.post === 'Yes' ? 'bg-[#4CAF50]' : 'bg-[#FF3B30]'
                        }`}>{selectedAuditStoreObj.post}</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* 2. PROFILE CRAWLER SUB-TAB VIEW (MATCHING IMAGES 2 & 3 SCREENSHOTS EXACTLY) */}
            {auditSubTab === 'PROFILE CRAWLER' && (
              <div className="flex flex-col gap-5 animate-fade-in">
                
                {/* Title & Email Recipients Action Button */}
                <div className="flex items-center justify-between pt-1">
                  <h2 className="text-[15px] font-black text-slate-900">Profile Crawler</h2>
                  <button
                    type="button"
                    onClick={() => showToast('Opening Email Recipients configuration...')}
                    className="px-3.5 py-2 rounded-lg bg-[#3B82F6] text-white text-[12px] font-bold shadow-2xs hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>⚙</span>
                    <span>Email Recipients</span>
                  </button>
                </div>

                {/* 4 Metric Summary Cards matching Image 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Name Changes', val: 165, icon: '✨', bg: 'bg-pink-50 text-pink-500' },
                    { label: 'Address Changes', val: 618, icon: '📍', bg: 'bg-emerald-50 text-emerald-600' },
                    { label: 'Website Changes', val: 63, icon: '🌐', bg: 'bg-blue-50 text-blue-600' },
                    { label: 'Phone Changes', val: 117, icon: '📞', bg: 'bg-sky-50 text-sky-600' }
                  ].map((card, idx) => (
                    <div key={idx} className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-[16px] shrink-0 ${card.bg}`}>
                        {card.icon}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[12.5px] font-bold text-slate-700">{card.label}</span>
                        <span className="text-[18px] font-black text-slate-900 tracking-tight">{card.val}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Search & Toggle Toolbar matching Image 2 & 3 */}
                <div className="bg-white border border-slate-200/90 rounded-xl p-3 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="w-full sm:w-72">
                    <input
                      type="text"
                      placeholder="Search"
                      value={crawlerSearch}
                      onChange={(e) => setCrawlerSearch(e.target.value)}
                      className="w-full h-[36px] px-3 rounded-lg border border-slate-200 text-[12px] font-medium text-slate-700 outline-none focus:border-blue-600"
                    />
                  </div>

                  <div className="flex items-center gap-4 self-end sm:self-auto">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[12px] font-bold text-slate-700">Hide All Matched Records</span>
                      <button
                        type="button"
                        onClick={() => setHideMatchedRecords(!hideMatchedRecords)}
                        className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                          hideMatchedRecords ? 'bg-blue-600' : 'bg-slate-300'
                        }`}
                      >
                        <div className={`w-4 h-4 rounded-full bg-white shadow-2xs transition-transform ${
                          hideMatchedRecords ? 'translate-x-5' : 'translate-x-0'
                        }`} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => showToast('Exporting crawler report dataset...')}
                      className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                      title="Download Data"
                    >
                      <Download size={14} />
                    </button>
                  </div>
                </div>

                {/* Data Table matching Images 2 & 3 */}
                <div className="bg-white border border-slate-200/90 rounded-xl overflow-hidden shadow-2xs">
                  <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left border-collapse min-w-[1100px]">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-[11.5px] font-extrabold text-slate-800 tracking-wide">
                          <th className="p-3.5">Master Store Code</th>
                          <th className="p-3.5">Master Name</th>
                          <th className="p-3.5">Crawled Name</th>
                          <th className="p-3.5">Master Address</th>
                          <th className="p-3.5">Crawled Address</th>
                          <th className="p-3.5">Master Phone</th>
                          <th className="p-3.5">Crawled Phone</th>
                          <th className="p-3.5">Master URL</th>
                          <th className="p-3.5">Crawled URL</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-[12px] font-semibold text-slate-700">
                        {mockCrawlerRows
                          .filter(r => {
                            // Apply active quick filters
                            const matchingStore = auditStoresList.find(s => s.code === r.code);
                            if (matchingStore) {
                              if (filters.zone && filters.zone.length > 0 && !filters.zone.map(z => z.toUpperCase()).includes(matchingStore.zone.toUpperCase())) return false;
                              if (filters.region && filters.region.length > 0 && !filters.region.map(r => r.toUpperCase()).includes(matchingStore.region.toUpperCase())) return false;
                              if (filters.city && filters.city.length > 0 && !filters.city.map(c => c.toUpperCase()).includes(matchingStore.city.toUpperCase())) return false;
                              if (filters.parentDealer && filters.parentDealer.length > 0 && !filters.parentDealer.map(d => d.toLowerCase()).some(d => matchingStore.parentDealer.toLowerCase().includes(d))) return false;
                              if (filters.outlet && filters.outlet.length > 0 && !filters.outlet.map(o => o.toUpperCase()).includes(matchingStore.outlet.toUpperCase())) return false;
                            }
                            return true;
                          })
                          .filter(r => !hideMatchedRecords || !r.matched)
                          .filter(r => crawlerSearch === '' || r.masterName.toLowerCase().includes(crawlerSearch.toLowerCase()) || r.code.includes(crawlerSearch))
                          .map((row, idx) => (
                            <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                              <td className="p-3.5 font-bold text-slate-900">{row.code}</td>
                              <td className="p-3.5 font-bold text-slate-900">{row.masterName}</td>
                              <td className="p-3.5 font-bold text-slate-900">{row.crawledName}</td>
                              <td className="p-3.5 text-slate-600 max-w-xs">{row.masterAddress}</td>
                              <td className="p-3.5 font-bold text-slate-900 max-w-xs">{row.crawledAddress}</td>
                              <td className="p-3.5 text-slate-600">{row.masterPhone}</td>
                              <td className="p-3.5">
                                {row.crawledPhone === 'Matched' ? (
                                  <span className="px-2.5 py-0.5 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-[11px] font-bold">
                                    Matched
                                  </span>
                                ) : (
                                  <span className="font-bold text-slate-800">{row.crawledPhone}</span>
                                )}
                              </td>
                              <td className="p-3.5 text-slate-600">{row.masterUrl}</td>
                              <td className="p-3.5">
                                {row.crawledUrl === 'Matched' ? (
                                  <span className="px-2.5 py-0.5 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-[11px] font-bold">
                                    Matched
                                  </span>
                                ) : (
                                  <span className="font-bold text-slate-800">{row.crawledUrl}</span>
                                )}
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

          </div>
        ) : (
          /* DEFAULT: INSIGHTS DASHBOARD VIEW WITH QUICK FILTERS BAR */
          <>
            {/* HEADER BAR */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF5A1F] to-amber-500 flex items-center justify-center text-white shadow-md shadow-orange-500/10">
                  <MapPin size={20} className="animate-pulse" />
                </div>
                <div>
                  <h1 className="text-[22px] font-black text-text-primary leading-tight tracking-tight">GeoBiz Insights</h1>
                  <p className="text-[12px] text-text-tertiary font-semibold mt-0.5">Google Business Profile metrics and GMB location analytics.</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Date range button */}
                <div className="relative">
                  <button 
                    onClick={() => setShowDatePicker(!showDatePicker)}
                    className="flex h-[40px] items-center gap-2 rounded-xl border border-border-default bg-white px-4 text-[13.5px] font-bold text-text-secondary hover:bg-bg-surface-secondary/40 transition-all cursor-pointer shadow-xs"
                  >
                    <CalendarIcon size={14} className="text-text-tertiary" />
                    <span>{dateRange}</span>
                    <ChevronDown size={14} className={`text-text-tertiary transition-transform ${showDatePicker ? 'rotate-180' : ''}`} />
                  </button>

                  {showDatePicker && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowDatePicker(false)} />
                      <div className="absolute right-0 top-full mt-2 bg-white border border-border-default shadow-2xl rounded-2xl p-4 z-50 w-72">
                        <div className="text-[11px] font-extrabold text-text-tertiary uppercase tracking-widest mb-3">Select Date Range</div>
                        <div className="grid grid-cols-1 gap-1">
                          {['16 MAY - 15 JUL', 'Last 30 Days', 'Last 60 Days', 'Year to Date'].map(range => (
                            <button
                              key={range}
                              onClick={() => {
                                setDateRange(range);
                                setShowDatePicker(false);
                              }}
                              className={`w-full text-left px-3 py-2 text-[12.5px] font-bold rounded-lg transition-all ${
                                range === dateRange ? 'bg-primary-container text-primary' : 'text-text-secondary hover:bg-bg-surface-secondary'
                              }`}
                            >
                              {range}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* CREATE REPORT BUTTON */}
                <button
                  onClick={() => setIsCreateReportView(true)}
                  className="flex h-[40px] items-center gap-2 rounded-xl bg-primary px-4 text-[13px] font-extrabold text-white hover:brightness-110 active:scale-95 transition-all shadow-sm shadow-primary/10 cursor-pointer"
                >
                  <FileSpreadsheet size={15} />
                  <span>CREATE REPORT</span>
                </button>
              </div>
            </div>

            {/* ⚡ QUICK FILTERS BAR - EVENLY SPACED FULL WIDTH GRID */}
            <div className="bg-white border border-border-default/80 rounded-[20px] p-3.5 mb-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 w-full">
                {Object.keys(filterOptions).map((key) => {
                  const filterKey = key as keyof typeof filterOptions;
                  const label = filterLabels[filterKey];
                  const value = filters[filterKey];
                  const isSelected = value !== 'All';
                  const isDropdownOpen = openDropdown === filterKey;

                  return (
                    <div key={filterKey} className="relative w-full">
                      <button
                        onClick={() => setOpenDropdown(isDropdownOpen ? null : filterKey)}
                        className={`w-full flex h-[38px] items-center justify-between px-3.5 rounded-xl border text-[12.5px] font-extrabold transition-all cursor-pointer select-none ${
                          isSelected 
                            ? 'bg-blue-50/80 border-blue-300 text-blue-700 shadow-xs' 
                            : 'bg-white border-border-default text-text-primary hover:bg-slate-50'
                        }`}
                      >
                        <span className="text-text-secondary font-bold truncate mr-1.5">{label}</span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className={`px-2 py-0.5 rounded-full text-[10.5px] font-black ${
                            isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-text-tertiary'
                          }`}>
                            {value}
                          </span>
                          <ChevronDown size={14} className={`text-text-tertiary transition-transform ${isDropdownOpen ? 'rotate-180 text-blue-600' : ''}`} />
                        </div>
                      </button>

                      {/* Dropdown Menu */}
                      {isDropdownOpen && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={() => setOpenDropdown(null)} />
                          <div className="absolute left-0 top-full mt-2 bg-white border border-border-default shadow-2xl rounded-2xl p-2 z-50 w-60 max-h-60 overflow-y-auto custom-scrollbar">
                            {filterOptions[filterKey].map(opt => (
                              <button
                                key={opt}
                                onClick={() => {
                                  setFilters(prev => ({ ...prev, [filterKey]: opt }));
                                  setOpenDropdown(null);
                                  showToast(`Filtered by ${label}: ${opt}`);
                                }}
                                className={`w-full text-left px-3 py-2 text-[12px] font-bold rounded-lg transition-all flex items-center justify-between ${
                                  opt === value ? 'bg-primary-container text-primary font-black' : 'text-text-secondary hover:bg-slate-50'
                                }`}
                              >
                                <span>{opt}</span>
                                {opt === value && <Check size={14} strokeWidth={3} />}
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ACTIVE FILTER CHIPS BAR */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 p-3.5 bg-blue-50/40 rounded-2xl border border-blue-100/80 animate-fade-in">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-extrabold uppercase text-text-tertiary tracking-wider mr-1">Active Filters:</span>
                  {Object.keys(filters).map(key => {
                    const filterKey = key as keyof typeof filters;
                    const val = filters[filterKey];
                    if (val === 'All') return null;

                    return (
                      <span 
                        key={key} 
                        className="inline-flex items-center gap-1.5 bg-white border border-blue-200 text-blue-700 px-3 py-1 rounded-full text-[11.5px] font-bold shadow-2xs"
                      >
                        <span className="text-text-tertiary">{filterLabels[filterKey as string]}:</span>
                        <span className="font-extrabold">{val}</span>
                        <button 
                          onClick={() => setFilters(prev => ({ ...prev, [filterKey]: 'All' }))}
                          className="hover:bg-blue-100 rounded-full p-0.5 transition-colors cursor-pointer text-blue-600"
                        >
                          <X size={12} />
                        </button>
                      </span>
                    );
                  })}
                </div>

                <button
                  onClick={handleClearFilters}
                  className="flex h-[32px] items-center gap-1.5 px-3.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-600 text-[11.5px] font-extrabold hover:bg-rose-100 transition-all cursor-pointer shadow-2xs"
                >
                  <RotateCcw size={13} />
                  <span>Clear All Filters</span>
                </button>
              </div>
            )}

            {/* 3. INSIGHTS 8-METRIC CARDS GRID (MULTI-SELECT) */}
            <div className="mb-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <h2 className="text-[15px] font-extrabold text-text-primary tracking-tight">Insights</h2>
                  <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                    selectedMetrics.length > 0 
                      ? 'bg-primary/10 text-primary border-primary/20' 
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  }`}>
                    {selectedMetrics.length === 0 ? 'Showing All Data (0 Selected)' : `${selectedMetrics.length} Selected`}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[12px] font-semibold text-text-tertiary hidden sm:inline">
                    {selectedMetrics.length === 0 
                      ? 'All metric data is currently shown below. Select specific cards to filter.' 
                      : 'Filtering Graphical Analysis for selected cards.'}
                  </span>
                  {selectedMetrics.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => setSelectedMetrics([])}
                      className="text-[11.5px] font-extrabold text-rose-600 hover:underline cursor-pointer"
                    >
                      Clear Selection (Show All)
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedMetrics(metrics.map(m => m.id))}
                      className="text-[11.5px] font-extrabold text-primary hover:underline cursor-pointer"
                    >
                      Select All
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {metrics.map((m) => {
                  const isSelected = selectedMetrics.includes(m.id);
                  const IconComp = m.icon;

                  return (
                    <div
                      key={m.id}
                      onClick={() => {
                        setSelectedMetrics(prev => {
                          if (prev.includes(m.id)) {
                            return prev.filter(id => id !== m.id);
                          } else {
                            return [...prev, m.id];
                          }
                        });
                      }}
                      className={`relative bg-white p-4.5 rounded-[20px] border transition-all duration-300 cursor-pointer flex items-center justify-between select-none group ${
                        isSelected 
                          ? 'border-primary ring-2 ring-primary/20 shadow-md transform -translate-y-0.5 bg-blue-50/20' 
                          : 'border-border-default/80 hover:border-border-emphasis hover:shadow-xs'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-9.5 h-9.5 rounded-xl border flex items-center justify-center ${m.color}`}>
                          <IconComp size={18} strokeWidth={2.5} />
                        </div>
                        <div>
                          <span className="text-[11px] font-extrabold text-text-tertiary uppercase tracking-wider block">{m.label}</span>
                          <h3 className="text-[20px] font-black text-text-primary tracking-tight mt-0.5">{m.value}</h3>
                        </div>
                      </div>

                      {/* Multi-Select Checkbox Badge */}
                      <div className="shrink-0 ml-2">
                        {isSelected ? (
                          <div className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center shadow-xs">
                            <Check size={12} strokeWidth={3} />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-slate-300 group-hover:border-slate-400 transition-colors" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. MIDDLE SECTION: BREAKDOWN DONUT + GRAPHICAL ANALYSIS LINE CHART */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
              
              {/* Platform and Device Breakdown Donut Card */}
              <div className="lg:col-span-5 bg-white border border-border-default/80 rounded-[24px] p-6 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                <div>
                  <h3 className="text-[16px] font-black text-text-primary tracking-tight">Platform and device breakdown</h3>
                  <p className="text-[12px] text-text-tertiary font-semibold mt-1">Platform and devices that people used to find your profile</p>
                </div>

                <div className="flex items-center justify-center my-6 relative">
                  <svg width="180" height="180" viewBox="0 0 180 180" className="transform -rotate-90">
                    <circle cx="90" cy="90" r="70" fill="transparent" stroke="#EF4444" strokeWidth="20" strokeDasharray="215 225" strokeDashoffset="0" className="transition-all hover:stroke-width-[24] cursor-pointer" />
                    <circle cx="90" cy="90" r="70" fill="transparent" stroke="#3B82F6" strokeWidth="20" strokeDasharray="197 243" strokeDashoffset="-215" className="transition-all hover:stroke-width-[24] cursor-pointer" />
                    <circle cx="90" cy="90" r="70" fill="transparent" stroke="#F59E0B" strokeWidth="20" strokeDasharray="17 423" strokeDashoffset="-412" className="transition-all hover:stroke-width-[24] cursor-pointer" />
                    <circle cx="90" cy="90" r="70" fill="transparent" stroke="#10B981" strokeWidth="20" strokeDasharray="9 431" strokeDashoffset="-429" className="transition-all hover:stroke-width-[24] cursor-pointer" />
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-[22px] font-black text-text-primary tracking-tight">4.24M</span>
                    <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-wider">Total Views</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 border-t border-border-default/60 pt-4 text-[12.5px] font-bold">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
                      <span className="text-text-secondary">Google Search-Mobile</span>
                    </div>
                    <span className="text-text-primary font-black">2,080,429 - 49%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#3B82F6]" />
                      <span className="text-text-secondary">Google Maps-Mobile</span>
                    </div>
                    <span className="text-text-primary font-black">1,927,513 - 45%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                      <span className="text-text-secondary">Google Search-Desktop</span>
                    </div>
                    <span className="text-text-primary font-black">169,301 - 4%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#10B981]" />
                      <span className="text-text-secondary">Google Maps-Desktop</span>
                    </div>
                    <span className="text-text-primary font-black">64,636 - 2%</span>
                  </div>
                </div>
              </div>

              {/* Graphical Analysis Line Chart Card */}
              <div className="lg:col-span-7 bg-white border border-border-default/80 rounded-[24px] p-6 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-default pb-4 mb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[16px] font-black text-text-primary tracking-tight mr-1">
                      Graphical Analysis
                    </h3>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {activeMetrics.map((mObj, idx) => {
                        const colors = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4', '#6366F1', '#14B8A6'];
                        const color = colors[idx % colors.length];
                        return (
                          <span key={mObj.id} className="inline-flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-full text-[10.5px] font-extrabold text-slate-700">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                            <span>{mObj.label}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={chartGranularity}
                      onChange={(e) => setChartGranularity(e.target.value as any)}
                      className="h-[34px] px-3 rounded-xl border border-border-default bg-slate-50 text-[12px] font-extrabold text-text-secondary outline-none cursor-pointer"
                    >
                      <option value="Daily">Daily</option>
                      <option value="Weekly">Weekly</option>
                      <option value="Monthly">Monthly</option>
                    </select>

                    <button 
                      onClick={() => showToast(`Exported ${activeMetrics[0]?.label || 'Metrics'} graphical analysis dataset.`)}
                      className="w-8 h-8 rounded-xl border border-border-default bg-white flex items-center justify-center text-text-secondary hover:bg-slate-50 transition-colors cursor-pointer"
                      title="Download Data"
                    >
                      <Download size={14} />
                    </button>
                  </div>
                </div>

                <div className="relative w-full h-[240px] my-2 overflow-visible">
                  <svg width="100%" height="100%" className="overflow-visible">
                    {[0, 1, 2, 3, 4].map(idx => {
                      const y = 30 + idx * 45;
                      return (
                        <line key={idx} x1="45" x2="100%" y1={y} y2={y} stroke="#F1F5F9" strokeWidth="1" />
                      );
                    })}

                    {[100000, 75000, 50000, 25000, 0].map((val, idx) => {
                      const y = 30 + idx * 45;
                      return (
                        <text key={idx} x="35" y={y + 4} textAnchor="end" className="text-[10px] font-extrabold fill-text-tertiary">
                          {val >= 1000 ? `${val / 1000}k` : val}
                        </text>
                      );
                    })}

                    {activeMetrics.map((mObj, mIdx) => {
                      const strokeColors = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4', '#6366F1', '#14B8A6'];
                      const strokeColor = strokeColors[mIdx % strokeColors.length];
                      const data = mObj.chartData;
                      const max = 100000;
                      const points = data.map((val, idx) => {
                        const x = 55 + (idx * (880 / (data.length - 1)));
                        const y = 210 - (val / max) * 180;
                        return `${x},${y}`;
                      }).join(' ');

                      return (
                        <g key={mObj.id}>
                          <polyline
                            fill="none"
                            stroke={strokeColor}
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points={points}
                          />
                          {data.map((val, idx) => {
                            const x = 55 + (idx * (880 / (data.length - 1)));
                            const y = 210 - (val / max) * 180;
                            return (
                              <circle
                                key={idx}
                                cx={x}
                                cy={y}
                                r={idx === 14 ? 5 : 3.5}
                                fill={idx === 14 ? strokeColor : '#FFFFFF'}
                                stroke={strokeColor}
                                strokeWidth="2.5"
                                className="cursor-pointer transition-all hover:r-6"
                                onMouseEnter={() => setChartTooltip({ x, y, date: chartDates[idx] || 'Jul 6', val, label: mObj.label })}
                                onMouseLeave={() => setChartTooltip(null)}
                              />
                            );
                          })}
                        </g>
                      );
                    })}
                  </svg>

                  {chartTooltip && (
                    <div 
                      className="absolute z-30 bg-slate-900 text-white border border-slate-700 shadow-2xl rounded-xl p-2.5 text-[11px] font-bold pointer-events-none transform -translate-x-1/2 -translate-y-full mt-[-10px]"
                      style={{ left: `${chartTooltip.x}px`, top: `${chartTooltip.y}px` }}
                    >
                      <div className="text-text-tertiary text-[9px] uppercase tracking-widest">{chartTooltip.date}</div>
                      <div className="text-primary-light font-black mt-0.5">{((chartTooltip as any).label || 'VALUE').toUpperCase()}: {chartTooltip.val.toLocaleString()}</div>
                    </div>
                  )}
                </div>

                <div className="flex justify-between pl-12 pr-2 text-[10px] font-extrabold text-text-tertiary">
                  {['May 21', 'May 27', 'Jun 1', 'Jun 6', 'Jun 11', 'Jun 16', 'Jun 21', 'Jun 26', 'Jul 1', 'Jul 5', 'Jul 9', 'Jul 15'].map(d => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* 5. STORE / BUSINESS PERFORMANCE TABLE SECTION */}
            <div className="bg-white border border-border-default/80 rounded-[24px] p-6 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)] select-none">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-default pb-4 mb-5">
                <div className="flex items-center gap-3">
                  <h3 className="text-[16px] font-black text-text-primary tracking-tight">Location Store Directory</h3>
                  <span className="bg-slate-100 text-text-secondary px-2.5 py-0.5 rounded-full text-[11px] font-extrabold">
                    {sortedStores.length} Verified Stores
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative w-64 group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary group-focus-within:text-primary transition-colors" />
                    <input
                      type="text"
                      placeholder="Search and Filter"
                      value={tableSearch}
                      onChange={(e) => setTableSearch(e.target.value)}
                      className="w-full h-[36px] pl-9 pr-4 rounded-xl border border-border-default bg-slate-50/50 text-[12.5px] font-semibold text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-text-tertiary"
                    />
                  </div>

                  <button 
                    onClick={() => showToast('Exporting store directory CSV...')}
                    className="w-9 h-9 rounded-xl border border-border-default bg-white flex items-center justify-center text-text-secondary hover:bg-slate-50 transition-colors cursor-pointer"
                    title="Export Data"
                  >
                    <Download size={15} />
                  </button>

                  <button
                    onClick={() => { setTempVisibleColumns(visibleColumns); setColumnSearchText(''); setShowCustomizeModal(true); }}
                    className="flex h-[36px] items-center gap-1.5 rounded-xl border border-border-default bg-white px-3 text-[12px] font-extrabold text-text-primary hover:bg-slate-50 transition-all cursor-pointer"
                  >
                    <SlidersHorizontal size={14} />
                    <span>CUSTOMIZE</span>
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto custom-scrollbar border border-border-default/60 rounded-xl">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="bg-slate-50/80 border-b border-border-default text-[11px] font-extrabold text-text-secondary uppercase tracking-wider">
                      <th className="py-3 px-4 w-10">
                        <input 
                          type="checkbox" 
                          checked={selectedRows.length === sortedStores.length && sortedStores.length > 0}
                          onChange={handleSelectAllRows}
                          className="rounded border-border-default text-primary focus:ring-primary/20 cursor-pointer"
                        />
                      </th>
                      {visibleColumns.business && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('business')}>
                          <span className="flex items-center gap-1">Business <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                      {visibleColumns.storeCode && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('storeCode')}>
                          <span className="flex items-center gap-1">Store code <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                      {visibleColumns.verificationStatus && (
                        <th className="py-3 px-4">Verification Status</th>
                      )}
                      {visibleColumns.search && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('search')}>
                          <span className="flex items-center gap-1">Search <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                      {visibleColumns.websiteClicks && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('websiteClicks')}>
                          <span className="flex items-center gap-1">Website Clicks <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                      {visibleColumns.reviews && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('reviews')}>
                          <span className="flex items-center gap-1">Reviews <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                      {visibleColumns.ratings && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('ratings')}>
                          <span className="flex items-center gap-1">Ratings <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                      {visibleColumns.call && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('call')}>
                          <span className="flex items-center gap-1">Call <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                      {visibleColumns.directions && (
                        <th className="py-3 px-4 cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('directions')}>
                          <span className="flex items-center gap-1">Directions <ArrowUpDown size={12} /></span>
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-default/60 text-[12.5px] font-bold text-text-secondary">
                    {sortedStores.map((store) => {
                      const isSelected = selectedRows.includes(store.id);
                      return (
                        <tr key={store.id} className={`hover:bg-slate-50/50 transition-colors ${isSelected ? 'bg-primary-container/20' : ''}`}>
                          <td className="py-3.5 px-4">
                            <input 
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleToggleRow(store.id)}
                              className="rounded border-border-default text-primary focus:ring-primary/20 cursor-pointer"
                            />
                          </td>
                          {visibleColumns.business && (
                            <td className="py-3.5 px-4 font-black text-text-primary text-[13px]">{store.business}</td>
                          )}
                          {visibleColumns.storeCode && (
                            <td className="py-3.5 px-4 font-bold text-text-secondary">{store.storeCode}</td>
                          )}
                          {visibleColumns.verificationStatus && (
                            <td className="py-3.5 px-4">
                              <span className="inline-flex items-center gap-1 text-[10.5px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/50">
                                <CheckCircle2 size={12} />
                                Verified
                              </span>
                            </td>
                          )}
                          {visibleColumns.search && (
                            <td className="py-3.5 px-4 font-extrabold text-blue-600">{store.search.toLocaleString()}</td>
                          )}
                          {visibleColumns.websiteClicks && (
                            <td className="py-3.5 px-4 font-bold text-text-secondary">{store.websiteClicks}</td>
                          )}
                          {visibleColumns.reviews && (
                            <td className="py-3.5 px-4 font-bold text-text-secondary">{store.reviews}</td>
                          )}
                          {visibleColumns.ratings && (
                            <td className="py-3.5 px-4 font-extrabold text-amber-600">{store.ratings.toFixed(1)}</td>
                          )}
                          {visibleColumns.call && (
                            <td className="py-3.5 px-4 font-extrabold text-indigo-600">{store.call.toLocaleString()}</td>
                          )}
                          {visibleColumns.directions && (
                            <td className="py-3.5 px-4 font-extrabold text-purple-600">{store.directions.toLocaleString()}</td>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

      </div>

      {/* REVIEW QR CODE GENERATOR MODAL */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-white border border-slate-200 shadow-2xl rounded-3xl w-full max-w-md overflow-hidden flex flex-col p-6 gap-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-[16px] font-black text-slate-900 tracking-tight">Review QR Code</h3>
              <button 
                onClick={() => setShowQrModal(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer transition-colors text-[16px] font-bold"
              >
                ✖
              </button>
            </div>

            <div className="flex flex-col items-center justify-center text-center gap-4 py-3">
              <span className="text-[13px] font-extrabold text-slate-500 uppercase tracking-wider">
                Scan to leave a Google Review
              </span>

              {/* Beautiful Mock SVG QR Code with Triumph center logo icon */}
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl relative shadow-inner">
                <svg width="180" height="180" viewBox="0 0 180 180" className="text-[#1867FF]">
                  {/* Outer square borders */}
                  <rect x="10" y="10" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="6" rx="4" />
                  <rect x="20" y="20" width="20" height="20" fill="currentColor" rx="2" />
                  
                  <rect x="130" y="10" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="6" rx="4" />
                  <rect x="140" y="20" width="20" height="20" fill="currentColor" rx="2" />

                  <rect x="10" y="130" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="6" rx="4" />
                  <rect x="20" y="140" width="20" height="20" fill="currentColor" rx="2" />

                  {/* QR Dots simulation pattern */}
                  <rect x="65" y="15" width="10" height="10" fill="currentColor" rx="2" />
                  <rect x="95" y="15" width="20" height="10" fill="currentColor" rx="2" />
                  <rect x="65" y="35" width="30" height="10" fill="currentColor" rx="2" />
                  <rect x="105" y="35" width="10" height="20" fill="currentColor" rx="2" />

                  <rect x="15" y="65" width="10" height="30" fill="currentColor" rx="2" />
                  <rect x="35" y="65" width="20" height="10" fill="currentColor" rx="2" />
                  <rect x="15" y="105" width="30" height="10" fill="currentColor" rx="2" />

                  <rect x="135" y="65" width="10" height="25" fill="currentColor" rx="2" />
                  <rect x="155" y="80" width="15" height="10" fill="currentColor" rx="2" />
                  <rect x="135" y="105" width="30" height="10" fill="currentColor" rx="2" />

                  <rect x="65" y="135" width="15" height="15" fill="currentColor" rx="3" />
                  <rect x="95" y="135" width="15" height="30" fill="currentColor" rx="3" />
                  <rect x="65" y="155" width="20" height="10" fill="currentColor" rx="2" />

                  {/* Center Badge Icon */}
                  <rect x="70" y="70" width="40" height="40" fill="white" rx="8" className="shadow-md" />
                  <circle cx="90" cy="90" r="12" fill="#1867FF" />
                  <path d="M87 90l2 2 4-4" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>

              <div className="flex flex-col">
                <span className="text-[15px] font-black text-slate-800">
                  {reviewsSearchInput || 'All GMB Locations'}
                </span>
                <span className="text-[12px] text-slate-400 font-semibold mt-0.5">
                  google.com/maps/place/triumph-imphal
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-1">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText('https://g.page/r/triumph-imphal-review');
                  showToast('Google Review shortlink copied to clipboard!');
                }}
                className="py-2.5 rounded-xl border border-slate-200 bg-white text-[12.5px] font-extrabold text-slate-700 hover:bg-slate-50 transition-all cursor-pointer text-center"
              >
                Copy Link
              </button>
              <button
                type="button"
                onClick={() => {
                  showToast('Downloaded High-Res Review QR Code!');
                  setShowQrModal(false);
                }}
                className="py-2.5 rounded-xl bg-primary text-white text-[12.5px] font-extrabold hover:brightness-110 transition-all cursor-pointer text-center"
              >
                Download PNG
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STREAMLINED HIGH-UX REPORT CONFIGURATION MODAL */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-white border border-border-default shadow-2xl rounded-3xl w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header matching screenshots with close button */}
            <div className="bg-slate-100/80 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-[16px] font-black text-slate-900 tracking-tight">
                {reportModalType === 'Custom' ? 'Create Custom Report' : `${reportModalType} Report`}
              </h3>
              <button 
                onClick={() => setShowReportModal(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-200/60 flex items-center justify-center text-slate-500 cursor-pointer transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleGenerateReportSubmit} className="p-6 flex flex-col gap-5 overflow-y-auto custom-scrollbar">
              
              {/* Field 1: Report Name */}
              <div>
                <label className="block text-[12.5px] font-black text-slate-800 mb-1.5">
                  Report Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter custom report name..."
                  value={reportFormName}
                  onChange={(e) => setReportFormName(e.target.value)}
                  className="w-full h-[40px] px-3.5 rounded-xl border border-slate-300 bg-white text-[13px] font-bold text-slate-900 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all placeholder:text-slate-400"
                />
              </div>

              {/* Field 2: Select GMBs with UX Quick Select Shortcuts */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-[12.5px] font-black text-slate-800">
                    Select GMBs <span className="text-rose-500">*</span>
                  </label>

                  {/* UX Quick Select Shortcuts */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedGmbIds(mockStores.map(s => s.id))}
                      className="text-[11px] font-extrabold text-blue-600 hover:underline cursor-pointer"
                    >
                      Select All ({mockStores.length})
                    </button>
                    <span className="text-slate-300">•</span>
                    <button
                      type="button"
                      onClick={() => setSelectedGmbIds([])}
                      className="text-[11px] font-extrabold text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>
                </div>

                {/* Search & Brand Filter Bar */}
                <div className="flex items-center gap-2 mb-2.5">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Search store code, name, or city..."
                      value={reportModalSearch}
                      onChange={(e) => setReportModalSearch(e.target.value)}
                      className="w-full h-[34px] pl-8 pr-3 rounded-lg border border-slate-200 bg-slate-50 text-[12px] font-semibold text-slate-800 outline-none focus:bg-white focus:border-blue-500 transition-all placeholder:text-slate-400"
                    />
                  </div>

                  <select
                    value={selectedBrandFilter}
                    onChange={(e) => setSelectedBrandFilter(e.target.value)}
                    className="h-[34px] px-2.5 rounded-lg border border-slate-200 bg-slate-50 text-[11.5px] font-extrabold text-slate-700 outline-none cursor-pointer"
                  >
                    <option value="All">All Brands</option>
                    <option value="bajaj">Bajaj</option>
                    <option value="triumph">Triumph</option>
                    <option value="ktm">KTM</option>
                    <option value="chetak">Chetak</option>
                  </select>
                </div>

                {/* GMB Selection Box List matching screenshot but styled beautifully */}
                <div className="border border-slate-200 rounded-xl max-h-52 overflow-y-auto custom-scrollbar bg-slate-50/50 divide-y divide-slate-100">
                  <div className="p-3 bg-slate-100/80 font-black text-slate-800 text-[12px] flex items-center justify-between sticky top-0 z-10">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedGmbIds.length === mockStores.length}
                        onChange={() => {
                          if (selectedGmbIds.length === mockStores.length) setSelectedGmbIds([]);
                          else setSelectedGmbIds(mockStores.map(s => s.id));
                        }}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500/20 cursor-pointer"
                      />
                      <span>Businesses (Select All)</span>
                    </label>
                    <span className="text-[11px] text-blue-600 font-extrabold">
                      {selectedGmbIds.length} of {mockStores.length} selected
                    </span>
                  </div>

                  {mockStores
                    .filter(s => {
                      if (selectedBrandFilter !== 'All' && !s.brand.toLowerCase().includes(selectedBrandFilter.toLowerCase())) return false;
                      if (reportModalSearch.trim() !== '') {
                        const q = reportModalSearch.toLowerCase();
                        return s.business.toLowerCase().includes(q) || s.storeCode.toLowerCase().includes(q) || (s.city && s.city.toLowerCase().includes(q));
                      }
                      return true;
                    })
                    .map(store => {
                      const isChecked = selectedGmbIds.includes(store.id);
                      return (
                        <label key={store.id} className={`p-3 flex items-center justify-between hover:bg-slate-100/80 cursor-pointer transition-colors ${isChecked ? 'bg-blue-50/40' : ''}`}>
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {
                                setSelectedGmbIds(prev => prev.includes(store.id) ? prev.filter(i => i !== store.id) : [...prev, store.id]);
                              }}
                              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500/20 cursor-pointer"
                            />
                            <span className="font-extrabold text-slate-800 text-[12.5px]">{store.business}</span>
                          </div>
                          <span className="text-[11px] font-mono font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                            {store.storeCode}
                          </span>
                        </label>
                      );
                    })}
                </div>
              </div>

              {/* Field 3: Format Choice */}
              <div>
                <label className="block text-[12.5px] font-black text-slate-800 mb-1.5">
                  Export Format & Channel
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'PDF', label: '📄 PDF Report' },
                    { id: 'CSV', label: '📊 CSV Spreadsheet' },
                    { id: 'EMAIL', label: '✉️ Email Schedule' },
                  ].map(fmt => (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => setExportFormat(fmt.id as any)}
                      className={`py-2 px-3 rounded-xl border text-[12px] font-extrabold transition-all cursor-pointer ${
                        exportFormat === fmt.id
                          ? 'bg-blue-50 border-blue-300 text-blue-700 shadow-2xs'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {fmt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex justify-end gap-3 border-t border-slate-200 pt-4 mt-2">
                <button
                  type="button"
                  onClick={() => setShowReportModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-[12.5px] font-extrabold hover:bg-slate-50 transition-all cursor-pointer uppercase tracking-wider"
                >
                  CANCEL
                </button>

                <button
                  type="submit"
                  disabled={selectedGmbIds.length === 0}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 text-white text-[12.5px] font-black hover:bg-blue-700 active:scale-95 transition-all shadow-md cursor-pointer uppercase tracking-wider disabled:opacity-50"
                >
                  CREATE & EXPORT
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* CUSTOMIZE COLUMNS MODAL - PRODUCT DESIGN EXACT MATCH */}
      {showCustomizeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-[#F8FAFC] border-2 border-[#1867FF] shadow-2xl rounded-2xl p-6 w-full max-w-2xl text-slate-900 animate-scale-in">
            
            {/* HEADER */}
            <div className="flex items-center justify-between pb-2 mb-3">
              <h3 className="text-[17px] font-bold text-slate-900 tracking-tight">Customize Columns</h3>
            </div>

            {/* 2-COLUMN CONTENT */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-2">
              
              {/* LEFT COLUMN: SEARCH BAR + PERFORMANCE METRICS CHECKBOX LIST */}
              <div className="flex flex-col">
                {/* SEARCH INPUT */}
                <div className="bg-white border border-slate-300 rounded-lg h-[40px] px-3 flex items-center gap-2 mb-3 shadow-2xs focus-within:border-[#1867FF] transition-all">
                  <Search size={16} className="text-slate-400 shrink-0" />
                  <input 
                    type="text"
                    placeholder="Search"
                    value={columnSearchText}
                    onChange={(e) => setColumnSearchText(e.target.value)}
                    className="w-full text-[13px] font-medium outline-none text-slate-800 placeholder:text-slate-400 bg-transparent"
                  />
                </div>

                <span className="text-[14px] font-bold text-slate-900 mb-2 block">Performance metrics</span>

                {/* CHECKBOXES LIST AREA */}
                <div className="bg-white border border-slate-200/80 rounded-xl p-3.5 h-[260px] overflow-y-auto custom-scrollbar flex flex-col gap-2.5 shadow-2xs">
                  {(() => {
                    const columnsMap: Record<string, string> = {
                      search: 'Search',
                      websiteClicks: 'Website Clicks',
                      call: 'Call',
                      directions: 'Directions',
                      googleSearchDesktop: 'Google Search- Desktop',
                      googleSearchMobile: 'Google Search- Mobile',
                      googleMapsDesktop: 'Google Maps- Desktop',
                      googleMapsMobile: 'Google Maps- Mobile',
                      reviews: 'Reviews',
                      ratings: 'Ratings',
                      business: 'Business Name',
                      storeCode: 'Store code',
                      verificationStatus: 'Verification Status'
                    };

                    return Object.keys(columnsMap)
                      .filter(colKey => columnsMap[colKey].toLowerCase().includes(columnSearchText.toLowerCase()))
                      .map((colKey) => {
                        const isChecked = !!(tempVisibleColumns as any)[colKey];
                        const label = columnsMap[colKey];

                        return (
                          <label key={colKey} className="flex items-center gap-3 cursor-pointer select-none py-0.5 hover:text-[#1867FF] transition-colors">
                            <input 
                              type="checkbox"
                              checked={isChecked}
                              onChange={(e) => {
                                setTempVisibleColumns(prev => ({ ...prev, [colKey]: e.target.checked }));
                              }}
                              className="w-4 h-4 rounded border-slate-300 text-[#1867FF] focus:ring-[#1867FF]/20 cursor-pointer"
                            />
                            <span className="text-[13px] font-medium text-slate-800">{label}</span>
                          </label>
                        );
                      });
                  })()}
                </div>
              </div>

              {/* RIGHT COLUMN: SELECTED COLUMNS COUNTER + CARDS */}
              <div className="flex flex-col">
                <span className="text-[15px] font-bold text-slate-900 mb-3 block">
                  {Object.keys(tempVisibleColumns).filter(k => (tempVisibleColumns as any)[k]).length} Columns Selected
                </span>

                <div className="h-[310px] overflow-y-auto custom-scrollbar flex flex-col gap-2.5 pr-1">
                  {(() => {
                    const columnsMap: Record<string, string> = {
                      search: 'Search',
                      websiteClicks: 'Website Clicks',
                      call: 'Call',
                      directions: 'Directions',
                      googleSearchDesktop: 'Google Search- Desktop',
                      googleSearchMobile: 'Google Search- Mobile',
                      googleMapsDesktop: 'Google Maps- Desktop',
                      googleMapsMobile: 'Google Maps- Mobile',
                      reviews: 'Reviews',
                      ratings: 'Ratings',
                      business: 'Business Name',
                      storeCode: 'Store code',
                      verificationStatus: 'Verification Status'
                    };

                    return Object.keys(tempVisibleColumns)
                      .filter(k => (tempVisibleColumns as any)[k])
                      .map((colKey) => {
                        const label = columnsMap[colKey] || colKey;

                        return (
                          <div key={colKey} className="bg-white border border-slate-200 rounded-lg px-4 py-2.5 flex items-center justify-between shadow-2xs transition-all hover:border-slate-300">
                            <span className="text-[13.5px] font-medium text-slate-900">{label}</span>
                            <button
                              type="button"
                              onClick={() => {
                                setTempVisibleColumns(prev => ({ ...prev, [colKey]: false }));
                              }}
                              className="w-6 h-6 rounded-md hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                            >
                              <X size={15} />
                            </button>
                          </div>
                        );
                      });
                  })()}
                </div>
              </div>
            </div>

            {/* FOOTER ACTION BUTTONS */}
            <div className="flex items-center justify-end gap-3 border-t border-slate-200/60 pt-4 mt-2">
              <button
                type="button"
                onClick={() => setShowCustomizeModal(false)}
                className="px-6 py-2.5 bg-white border border-slate-300 rounded-lg text-[13px] font-bold text-slate-700 hover:bg-slate-50 transition-all cursor-pointer uppercase shadow-2xs"
              >
                CANCEL
              </button>
              <button
                type="button"
                onClick={() => {
                  setVisibleColumns(tempVisibleColumns);
                  setShowCustomizeModal(false);
                  showToast('Table columns updated successfully.');
                }}
                className="px-6 py-2.5 bg-[#1867FF] text-white rounded-lg text-[13px] font-bold hover:bg-blue-700 transition-all cursor-pointer uppercase shadow-sm"
              >
                APPLY
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ADD SINGLE BUSINESS MODAL */}
      {showSingleBusinessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-white border border-border-default shadow-2xl rounded-3xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="bg-slate-100/80 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                  <Building2 size={16} />
                </div>
                <h3 className="text-[16px] font-black text-slate-900 tracking-tight">Add a Single Business</h3>
              </div>
              <button 
                onClick={() => setShowSingleBusinessModal(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-200/60 flex items-center justify-center text-slate-500 cursor-pointer transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                showToast(`Business "${singleBusinessName || 'New Location'}" created successfully.`);
                setShowSingleBusinessModal(false);
                setSingleBusinessName('');
                setSingleStoreCode('');
                setSingleAddress('');
              }}
              className="p-6 flex flex-col gap-4 overflow-y-auto custom-scrollbar text-[12.5px]"
            >
              <div>
                <label className="block font-black text-slate-800 mb-1">Business Name <span className="text-rose-500">*</span></label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Triumph Whitefield Showroom"
                  value={singleBusinessName}
                  onChange={(e) => setSingleBusinessName(e.target.value)}
                  className="w-full h-[38px] px-3.5 rounded-xl border border-slate-300 bg-white font-semibold text-slate-900 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all placeholder:text-slate-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-black text-slate-800 mb-1">Store Code <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 14399"
                    value={singleStoreCode}
                    onChange={(e) => setSingleStoreCode(e.target.value)}
                    className="w-full h-[38px] px-3.5 rounded-xl border border-slate-300 bg-white font-semibold text-slate-900 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all placeholder:text-slate-400"
                  />
                </div>
                <div>
                  <label className="block font-black text-slate-800 mb-1">Primary Category</label>
                  <select
                    value={singleCategory}
                    onChange={(e) => setSingleCategory(e.target.value)}
                    className="w-full h-[38px] px-3 rounded-xl border border-slate-300 bg-white font-semibold text-slate-900 outline-none cursor-pointer"
                  >
                    <option value="Motorcycle Dealer">Motorcycle Dealer</option>
                    <option value="Auto Repair Shop">Auto Repair Shop</option>
                    <option value="EV Charging Station">EV Charging Station</option>
                    <option value="Experience Center">Experience Center</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-800 mb-1">Phone Number</label>
                <input
                  type="text"
                  placeholder="+91 98765 43210"
                  value={singlePhone}
                  onChange={(e) => setSinglePhone(e.target.value)}
                  className="w-full h-[38px] px-3.5 rounded-xl border border-slate-300 bg-white font-semibold text-slate-900 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block font-black text-slate-800 mb-1">Store Address</label>
                <textarea
                  rows={2}
                  placeholder="Enter full physical location address..."
                  value={singleAddress}
                  onChange={(e) => setSingleAddress(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 bg-white font-semibold text-slate-900 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all placeholder:text-slate-400 custom-scrollbar"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 mt-2">
                <button
                  type="button"
                  onClick={() => setShowSingleBusinessModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 font-extrabold hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#1867FF] text-white font-extrabold hover:bg-[#0E57E8] transition-colors cursor-pointer shadow-sm"
                >
                  Save Business
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* BULK IMPORT MODAL (MAX 50) */}
      {showBulkImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-white border border-border-default shadow-2xl rounded-3xl w-full max-w-md overflow-hidden flex flex-col">
            <div className="bg-slate-100/80 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                  <Upload size={16} />
                </div>
                <h3 className="text-[16px] font-black text-slate-900 tracking-tight">Bulk Import (max. 50)</h3>
              </div>
              <button 
                onClick={() => setShowBulkImportModal(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-200/60 flex items-center justify-center text-slate-500 cursor-pointer transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-4 text-[12.5px]">
              <p className="text-slate-600 font-medium leading-relaxed">
                Upload a `.csv` or `.xlsx` spreadsheet containing up to <strong>50 store locations</strong> at a time.
              </p>

              {/* Drag and drop box */}
              <div 
                onClick={() => showToast('File picker opened. Select CSV/XLSX file.')}
                className="border-2 border-dashed border-blue-300 hover:border-blue-500 bg-blue-50/40 hover:bg-blue-50 transition-all rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-2xl bg-white text-blue-600 shadow-sm border border-blue-100 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
                  <Upload size={22} />
                </div>
                <span className="font-extrabold text-slate-900 text-[13px]">Click to upload or drag & drop</span>
                <span className="text-[11px] text-slate-500 font-semibold mt-1">CSV, XLSX (max 50 locations per file)</span>
              </div>

              <div className="flex items-center justify-between text-[11.5px] font-bold text-blue-600 pt-1">
                <button 
                  onClick={() => showToast('Downloaded GMB_Bulk_Import_Template.csv')}
                  className="hover:underline cursor-pointer flex items-center gap-1"
                >
                  <Download size={13} />
                  <span>Download Sample CSV Template</span>
                </button>
                <span className="text-slate-400 font-normal">Max. 50 rows</span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 mt-2">
                <button
                  type="button"
                  onClick={() => setShowBulkImportModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 font-extrabold hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    showToast('Bulk import of 50 location stores completed.');
                    setShowBulkImportModal(false);
                  }}
                  className="px-5 py-2 rounded-xl bg-[#1867FF] text-white font-extrabold hover:bg-[#0E57E8] transition-colors cursor-pointer shadow-sm"
                >
                  Upload & Process
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
