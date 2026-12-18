import React, { useState } from 'react';
import { 
  Home,
  LayoutGrid, 
  Users, 
  Repeat, 
  Settings, 
  FolderOpen, 
  ChevronDown, 
  ChevronUp, 
  Bell, 
  User, 
  Calendar as CalendarIcon, 
  Search, 
  SlidersHorizontal, 
  Filter, 
  Check, 
  PhoneCall, 
  ArrowUpRight, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Plus, 
  X, 
  FileText, 
  Download, 
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  RotateCw,
  TrendingUp,
  Layers,
  Phone,
  Globe,
  PieChart,
  ArrowRight,
  ShieldCheck,
  Zap,
  Activity,
  MapPin,
  Share2,
  PhoneIncoming,
  PhoneMissed,
  PhoneOff,
  HelpCircle,
  MoreHorizontal,
  AlertCircle,
  Upload,
  Mail,
  Edit3,
  ArrowLeft,
  MessageSquare,
  Anchor,
  Minus,
  MoreVertical
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Mint360 Brand Logo Component Matching Image 100%
const Mint360Logo = () => (
  <div className="flex items-center gap-2 select-none">
    {/* Socionix Primary Blue Star Diamond Icon */}
    <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 filter drop-shadow-[0_2px_6px_rgba(24,103,255,0.25)]">
        <path d="M12 2L15.5 8.5L22 12L15.5 15.5L12 22L8.5 15.5L2 12L8.5 8.5L12 2Z" fill="#1867FF" />
        <path d="M12 6L14 10.5L18 12L14 13.5L12 18L10 13.5L6 12L10 10.5L12 6Z" fill="#3B82F6" />
      </svg>
    </div>
    <span className="text-[20px] font-normal text-text-primary tracking-tight leading-none">
      MINT<span className="text-primary font-normal">360</span>
    </span>
  </div>
);

interface Mint360ViewProps {
  onSwitchWorkspace?: (workspace: string) => void;
  activeNav?: 'dashboard' | 'leads' | 'followups' | 'settings' | 'lead-listing' | 'open-leads';
  setActiveNav?: (nav: 'dashboard' | 'leads' | 'followups' | 'settings' | 'lead-listing' | 'open-leads') => void;
}

export function Mint360View({ onSwitchWorkspace, activeNav: externalActiveNav, setActiveNav: externalSetActiveNav }: Mint360ViewProps) {
  // Navigation State
  const [internalActiveNav, setInternalActiveNav] = useState<'dashboard' | 'leads' | 'followups' | 'settings' | 'lead-listing' | 'open-leads'>('dashboard');
  const activeNav = externalActiveNav || internalActiveNav;
  const setActiveNav = externalSetActiveNav || setInternalActiveNav;
  const [isSettingsOpen, setIsSettingsOpen] = useState(true);
  const [isPlatformDropdownOpen, setIsPlatformDropdownOpen] = useState(false);

  // Filters State matching Socionix Design System
  const [filters, setFilters] = useState<{
    category: string[];
    zone: string[];
    region: string[];
    dealer: string[];
    source: string[];
  }>({
    category: [],
    zone: [],
    region: [],
    dealer: [],
    source: []
  });

  const filterOptions = {
    category: ['Dealership', 'Pre-Owned', 'Service Center', 'Corporate'],
    zone: ['NORTH', 'SOUTH', 'EAST', 'WEST'],
    region: ['DELHI NCR', 'MAHARASHTRA', 'KARNATAKA', 'WEST BENGAL'],
    dealer: ['JSB Bajaj', 'Sai Service', 'Triumph Imphal', 'Malpani Bajaj'],
    source: ['Hyperlocal', 'Facebook', 'Website', 'Online Booking']
  };

  const filterLabels = {
    category: 'Categories',
    zone: 'Zone',
    region: 'Regions',
    dealer: 'Dealers',
    source: 'Sources'
  };

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Interactive States
  const [dateRange, setDateRange] = useState('31 Aug 2026 - 29 Sep 2026');
  const [showMoreSources, setShowMoreSources] = useState(false);
  const [showDateModal, setShowDateModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [tableSearch, setTableSearch] = useState('');

  // Selected Lead Details View State
  const [selectedLead, setSelectedLead] = useState<any | null>(null);
  const [detailsTab, setDetailsTab] = useState<'general' | 'history'>('general');
  const [activeStage, setActiveStage] = useState<'new-open' | 'in-discussion' | 'closed'>('new-open');
  const [basicDetailsOpen, setBasicDetailsOpen] = useState(true);
  const [additionalDetailsOpen, setAdditionalDetailsOpen] = useState(false);
  const [extraDetailsOpen, setExtraDetailsOpen] = useState(false);
  const [priority, setPriority] = useState('Set Priority');

  // Activity Form State
  const [showAddActivityForm, setShowAddActivityForm] = useState(false);
  const [activitySubTab, setActivitySubTab] = useState<'follow-up' | 'comment'>('follow-up');
  const [activityForm, setActivityForm] = useState({
    stage: 'Enter Stage',
    followUpDate: '',
    medium: 'Whatsapp',
    comment: ''
  });
  const [activitiesList, setActivitiesList] = useState<any[]>([]);

  // Create New Lead Modal State
  const [showAddLeadModal, setShowAddLeadModal] = useState(false);
  const [newLeadForm, setNewLeadForm] = useState({
    businessType: 'Sales',
    dealer: '',
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    phone: '',
    leadSource: 'Walk In'
  });

  // Bulk Upload Modal State
  const [showBulkUploadModal, setShowBulkUploadModal] = useState(false);
  const [bulkUploadForm, setBulkUploadForm] = useState({
    platform: '',
    source: '',
    subSource: ''
  });
  const [bulkFile, setBulkFile] = useState<File | null>(null);
  const [bulkHistoryList, setBulkHistoryList] = useState<any[]>([
    { id: 'b-1', user: 'Andrew Collins', date: '05 Aug 2026, 02:53 PM', status: 'completed', file: '1785921691987_6a73009b2bcf2ea2a1aa9e52_sample-bulk-lead_(1).xlsx', results: '0 uploaded, 36 failed' },
    { id: 'b-2', user: 'Andrew Collins', date: '05 Aug 2026, 02:52 PM', status: 'completed', file: 'sample-bulk-lead_(1).xlsx', results: '0 uploaded, 36 failed' },
    { id: 'b-3', user: 'Andrew Collins', date: '05 Aug 2026, 02:51 PM', status: 'completed', file: 'sample-bulk-lead_(1).xlsx', results: '0 uploaded, 36 failed' },
    { id: 'b-4', user: 'Andrew Collins', date: '05 Aug 2026, 02:51 PM', status: 'completed', file: 'sample-bulk-lead_(1).xlsx', results: '0 uploaded, 36 failed' },
    { id: 'b-5', user: 'Andrew Collins', date: '05 Aug 2026, 02:50 PM', status: 'completed', file: 'sample-bulk-lead_(1).xlsx', results: '0 uploaded, 36 failed' },
    { id: 'b-6', user: 'Andrew Collins', date: '05 Aug 2026, 12:38 PM', status: 'completed', file: 'sample-bulk-lead_(1).xlsx', results: '0 uploaded, 36 failed' }
  ]);

  // Custom Date Range Picker State
  const [selectedPreset, setSelectedPreset] = useState('This Month');
  const [selectedFromDate, setSelectedFromDate] = useState('01 Oct 2026');
  const [selectedToDate, setSelectedToDate] = useState('05 Oct 2026');
  const [calendarMonth, setCalendarMonth] = useState('October 2026');
  const [calendarRange, setCalendarRange] = useState<{ start: number; end: number }>({ start: 1, end: 5 });

  // Card Status Filter State ('all' | 'open' | 'in-discussion' | 'closed')
  const [cardStatusFilter, setCardStatusFilter] = useState<'all' | 'open' | 'in-discussion' | 'closed'>('all');

  // Settings Sub-View State ('main' | 'customize-fields' | 'lead-stages' | 'masters')
  const [settingsSubView, setSettingsSubView] = useState<'main' | 'customize-fields' | 'lead-stages' | 'masters'>('main');

  // Master Data Management State matching media screenshots 100%
  const [selectedMasterCollection, setSelectedMasterCollection] = useState<string>('Communication Mediums');
  const [isMasterDropdownOpen, setIsMasterDropdownOpen] = useState(false);
  const [masterItemsData, setMasterItemsData] = useState<Record<string, Array<{ name: string; hex?: string }>>>({
    'Communication Mediums': [
      { name: 'whatsapp' },
      { name: 'email' },
      { name: 'sms' },
      { name: 'phone' }
    ],
    'Engagement Types': [
      { name: 'followup' },
      { name: 'comment' },
      { name: 'autocomment' }
    ],
    'Priorities': [
      { name: 'warm', hex: '#FFFF00' },
      { name: 'cold', hex: '#0000FF' },
      { name: 'hot', hex: '#FF0000' }
    ],
    'Colors': [
      { name: 'Green', hex: '#00FF00' },
      { name: 'Yellow', hex: '#FFFF00' },
      { name: 'Gray', hex: '#F2F4F7' },
      { name: 'Blue', hex: '#0000FF' },
      { name: 'Red', hex: '#FF0000' }
    ]
  });

  // Add Custom Stage Modal State matching media_1791201531409.png
  const [showAddCustomStageModal, setShowAddCustomStageModal] = useState(false);
  const [customStageForm, setCustomStageForm] = useState({
    stageName: '',
    stageColor: '',
    manual: ''
  });

  // Lead Stages Configuration Data matching media_1791200755243.png 100%
  const [leadStages, setLeadStages] = useState([
    {
      id: 'new',
      name: 'New',
      isDefault: true,
      statuses: 'Open, Duplicate, Follow Up Scheduled, Due',
      colorBg: 'bg-[#00FF00]',
      colorName: 'Green',
      hasMenu: false
    },
    {
      id: 'in-discussion',
      name: 'In-discussion',
      isDefault: false,
      statuses: 'In-discussion',
      colorBg: 'bg-[#0000FF]',
      colorName: 'Blue',
      hasMenu: true
    },
    {
      id: 'closed',
      name: 'Closed',
      isDefault: false,
      statuses: 'Qualified & Assigned, Junk, Duplicate',
      colorBg: 'bg-bg-surface-secondary border border-border-default',
      colorName: 'Gray',
      hasMenu: false
    }
  ]);

  // Customize Listing Fields Data matching media screenshots 100%
  const [basicFields, setBasicFields] = useState([
    { id: 'email', name: 'Email', emailTemplate: true, checked: false },
    { id: 'firstName', name: 'First Name', emailTemplate: true, checked: false },
    { id: 'lastName', name: 'Last Name', emailTemplate: false, checked: false },
    { id: 'middleName', name: 'Middle Name', emailTemplate: false, checked: false },
    { id: 'phone', name: 'Phone', emailTemplate: false, checked: false },
    { id: 'leadSource', name: 'Lead Source', emailTemplate: true, checked: false },
  ]);

  const [advancedFields, setAdvancedFields] = useState([
    { id: 'outletName', name: 'Outlet Name', emailTemplate: false, checked: false },
    { id: 'businessType', name: 'Business Type', emailTemplate: false, checked: false },
    { id: 'callStatus', name: 'Call Status', emailTemplate: false, checked: false },
    { id: 'remark', name: 'Remark', emailTemplate: false, checked: false },
    { id: 'priority', name: 'Priority', emailTemplate: false, checked: false },
    { id: 'callEndTime', name: 'Call End Time', emailTemplate: false, checked: false },
    { id: 'virtualNumber', name: 'Virtual Number', emailTemplate: false, checked: false },
    { id: 'outletId', name: 'Outlet Id', emailTemplate: false, checked: false },
    { id: 'stage', name: 'Stage', emailTemplate: true, checked: false },
    { id: 'callStartTime', name: 'Call Start Time', emailTemplate: false, checked: false },
    { id: 'followupDate', name: 'Followup Date', emailTemplate: false, checked: false },
    { id: 'leadStatus', name: 'Lead Status', emailTemplate: false, checked: false },
  ]);

  const [extraFields, setExtraFields] = useState([
    { id: 'callRecording', name: 'Call Recording', visible: false, emailTemplate: false, checked: false },
    { id: 'totalDuration', name: 'Total Duration', visible: true, emailTemplate: false, checked: false },
    { id: 'outletDetailCity', name: 'Outlet Detail.city', visible: true, emailTemplate: false, checked: false },
    { id: 'utmAdgroupName', name: 'Utm Adgroup Name', visible: true, emailTemplate: false, checked: false },
    { id: 'stageColor', name: 'Stage Color', visible: false, emailTemplate: false, checked: false },
    { id: 'utmContent', name: 'Utm Content', visible: true, emailTemplate: false, checked: false },
    { id: 'utmCampaignName', name: 'Utm Campaign Name', visible: true, emailTemplate: false, checked: false },
    { id: 'productName', name: 'Product Name', visible: true, emailTemplate: false, checked: false },
    { id: 'ivrDuration', name: 'Ivr Duration', visible: true, emailTemplate: false, checked: false },
    { id: 'utmSource', name: 'Utm Source', visible: true, emailTemplate: false, checked: false },
    { id: 'leadType', name: 'Lead Type', visible: true, emailTemplate: false, checked: false },
    { id: 'brand', name: 'Brand', visible: true, emailTemplate: false, checked: false },
    { id: 'leadStatusColor', name: 'Lead Status Color', visible: false, emailTemplate: false, checked: false },
    { id: 'callUniqueId', name: 'Call Unique Id', visible: true, emailTemplate: false, checked: false },
    { id: 'appointmentDateTime', name: 'Appointment Date And Time', visible: true, emailTemplate: false, checked: false },
    { id: 'yearOfManufacturing', name: 'Year Of Manufacturing', visible: true, emailTemplate: false, checked: false },
    { id: 'utmAdgroupId', name: 'Utm Adgroup Id', visible: true, emailTemplate: false, checked: false },
    { id: 'priorityColor', name: 'Priority Color', visible: false, emailTemplate: false, checked: false },
    { id: 'comment', name: 'Comment', visible: true, emailTemplate: false, checked: false },
    { id: 'busyCallees', name: 'Busy Callees', visible: true, emailTemplate: false, checked: false },
    { id: 'utmKeywords', name: 'Utm Keywords', visible: true, emailTemplate: false, checked: false },
    { id: 'callUniqueName', name: 'Call Unique Name', visible: true, emailTemplate: false, checked: false },
    { id: 'extraCallDetail', name: 'Extra Call Detail', visible: true, emailTemplate: false, checked: false },
    { id: 'communicationMedium', name: 'Communication Medium', visible: true, emailTemplate: false, checked: false },
    { id: 'conversationDuration', name: 'Conversation Duration', visible: true, emailTemplate: false, checked: false },
    { id: 'duplicate', name: 'Duplicate', visible: true, emailTemplate: false, checked: false },
    { id: 'utmCampaignId', name: 'Utm Campaign Id', visible: true, emailTemplate: false, checked: false },
    { id: 'utmPlacement', name: 'Utm Placement', visible: true, emailTemplate: false, checked: false },
    { id: 'utmTerm', name: 'Utm Term', visible: true, emailTemplate: false, checked: false },
    { id: 'agentNumber', name: 'Agent Number', visible: true, emailTemplate: false, checked: false },
    { id: 'productId', name: 'Product Id', visible: true, emailTemplate: false, checked: false },
    { id: 'vinNumber', name: 'Vin Number', visible: true, emailTemplate: false, checked: false },
    { id: 'utmMedium', name: 'Utm Medium', visible: true, emailTemplate: false, checked: false },
    { id: 'crmLeadSource', name: 'Crm Lead Source', visible: true, emailTemplate: false, checked: false },
    { id: 'ringDuration', name: 'Ring Duration', visible: true, emailTemplate: false, checked: false },
    { id: 'lisencePlate', name: 'Lisence Plate', visible: true, emailTemplate: false, checked: false },
    { id: 'leadPlatform', name: 'Lead Platform', visible: true, emailTemplate: false, checked: false },
    { id: 'createdAt', name: 'Created At', visible: true, emailTemplate: false, checked: false },
    { id: 'dateOfBirth', name: 'Date Of Birth', visible: true, emailTemplate: false, checked: false },
    { id: 'monthlyRent', name: 'Monthly Rent', visible: true, emailTemplate: false, checked: false },
    { id: 'annualIncome', name: 'Annual Income', visible: true, emailTemplate: false, checked: false },
    { id: 'odometerReading', name: 'Odometer Reading', visible: true, emailTemplate: false, checked: false },
    { id: 'preferredProduct', name: 'Preferred Product', visible: false, emailTemplate: false, checked: false },
    { id: 'isLocked', name: 'Is Locked', visible: false, emailTemplate: false, checked: false },
    { id: 'lockedByName', name: 'Locked By Name', visible: false, emailTemplate: false, checked: false },
    { id: 'lockedById', name: 'Locked By Id', visible: false, emailTemplate: false, checked: false },
    { id: 'lockedOn', name: 'Locked On', visible: false, emailTemplate: false, checked: false },
    { id: 'variantId', name: 'Variant Id', visible: true, emailTemplate: false, checked: false },
    { id: 'variantName', name: 'Variant Name', visible: true, emailTemplate: false, checked: false },
  ]);

  // Lead Listing Settings Modals State
  const [showCustomizeFieldsModal, setShowCustomizeFieldsModal] = useState(false);
  const [showLeadStagesModal, setShowLeadStagesModal] = useState(false);
  const [showMastersModal, setShowMastersModal] = useState(false);
  const [listingColumns, setListingColumns] = useState({
    createdOn: true,
    name: true,
    phone: true,
    businessType: true,
    qualified: true,
    city: true,
    productName: true,
    actions: true
  });

  // Assign To Modal State
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assignForm, setAssignForm] = useState({
    businessType: 'Shop pre owned',
    dealerUser: 'Andrew Collins'
  });

  // Move To Popover State
  const [showMoveToPopover, setShowMoveToPopover] = useState(false);
  const [moveToStage, setMoveToStage] = useState<'New' | 'In-discussion' | 'Closed'>('New');

  // Qualify Lead Modal State
  const [showQualifyModal, setShowQualifyModal] = useState(false);
  const [qualifyForm, setQualifyForm] = useState({
    businessType: 'Shop pre owned',
    firstName: 'Matthew',
    middleName: '',
    lastName: 'Smith',
    email: 'matthew@smith.co.in',
    phone: '(677) 568-9797',
    make: 'Nissan',
    productId: 'Nissan Altima',
    trimId: '',
    dealer: 'Vegas Motor Midtown | C1004',
    yearOfManufacturing: '2026',
    comment: ''
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const activeFilterCount = Object.values(filters).reduce((acc, curr) => acc + curr.length, 0);

  // Mock Platforms for Switcher
  const platforms = [
    { id: 'mint-360', name: 'Mint360' },
    { id: 'socionix', name: 'Socionix' },
    { id: 'geo-biz', name: 'GeoBiz' },
    { id: 'trend-vizor', name: 'TrendVizor' },
    { id: 'bam', name: 'BAM' }
  ];

  // Lead Directory Data Matching media_1791183330822.png 100%
  const [leadsList, setLeadsList] = useState<any[]>([
    { id: 'L-101', date: '30 Sep 2026', name: 'Matthew Smith', phone: '(677) 568-9712', businessType: 'Shop Pre Owned', qualified: 'No', city: 'Houston', productName: '-', hasAlert: false },
    { id: 'L-102', date: '30 Sep 2026', name: 'Will John', phone: '(764) 685-4720', businessType: 'Shop Pre Owned', qualified: 'No', city: 'Houston', productName: '-', hasAlert: false },
    { id: 'L-103', date: '28 Sep 2026', name: 'Test', phone: '(909) 090-9821', businessType: 'Shop Pre Owned', qualified: 'No', city: 'Houston', productName: '-', hasAlert: false },
    { id: 'L-104', date: '15 Sep 2026', name: 'Dennis Sabu', phone: '(876) 543-2210', businessType: 'Shop Pre Owned', qualified: 'No', city: 'Houston', productName: '-', hasAlert: false },
    { id: 'L-105', date: '15 Sep 2026', name: 'Dennis Sabu', phone: '(987) 654-3211', businessType: 'Sell Pre Owned', qualified: 'No', city: 'Houston', productName: '-', hasAlert: true },
    { id: 'L-106', date: '20 Sep 2026', name: 'D Krishna', phone: '(850) 087-4102', businessType: 'Sell Pre Owned', qualified: 'Yes', city: 'Houston', productName: 'Nissan Rogue', hasAlert: false },
    { id: 'L-107', date: '20 Sep 2026', name: 'D Krishna', phone: '(850) 008-7411', businessType: 'Sell Pre Owned', qualified: 'No', city: 'Houston', productName: '-', hasAlert: false },
    { id: 'L-108', date: '19 Sep 2026', name: 'D Krishna', phone: '(324) 657-8901', businessType: 'Shop Pre Owned', qualified: 'Yes', city: 'Houston', productName: 'Honda Cr-v', hasAlert: false },
    { id: 'L-109', date: '19 Sep 2026', name: 'D Krishna', phone: '(843) 567-8902', businessType: 'Shop Pre Owned', qualified: 'No', city: 'Houston', productName: '-', hasAlert: false },
    { id: 'L-110', date: '19 Sep 2026', name: 'D Krishna Test2', phone: '(850) 087-4199', businessType: 'Sell Pre Owned', qualified: 'Yes', city: 'Houston', productName: 'Ford Explorer', hasAlert: false },
  ]);

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadForm.firstName.trim()) {
      showToast('First Name is required');
      return;
    }
    if (!newLeadForm.phone.trim()) {
      showToast('Phone number is required');
      return;
    }

    const fullName = [newLeadForm.firstName, newLeadForm.middleName, newLeadForm.lastName].filter(Boolean).join(' ');
    
    const createdLead = {
      id: `L-${100 + leadsList.length + 1}`,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      name: fullName,
      phone: newLeadForm.phone,
      businessType: newLeadForm.businessType || 'Sales',
      qualified: 'No',
      city: 'Houston',
      productName: '-',
      hasAlert: false,
      email: newLeadForm.email,
      dealer: newLeadForm.dealer,
      leadSource: newLeadForm.leadSource
    };

    setLeadsList([createdLead, ...leadsList]);
    setShowAddLeadModal(false);
    setNewLeadForm({
      businessType: 'Sales',
      dealer: '',
      firstName: '',
      middleName: '',
      lastName: '',
      email: '',
      phone: '',
      leadSource: 'Walk In'
    });
    showToast(`Lead "${fullName}" created successfully!`);
  };

  const filteredLeads = leadsList.filter(l => {
    const matchesSearch = 
      l.name.toLowerCase().includes(tableSearch.toLowerCase()) || 
      l.businessType.toLowerCase().includes(tableSearch.toLowerCase()) ||
      l.phone.includes(tableSearch) ||
      l.city.toLowerCase().includes(tableSearch.toLowerCase()) ||
      l.productName.toLowerCase().includes(tableSearch.toLowerCase());

    if (!matchesSearch) return false;

    if (cardStatusFilter === 'open') {
      return l.qualified === 'No' || l.status === 'New';
    }
    if (cardStatusFilter === 'in-discussion') {
      return l.status === 'In Progress' || (l.productName && l.productName !== '-');
    }
    if (cardStatusFilter === 'closed') {
      return l.qualified === 'Yes' || l.status === 'Closed';
    }

    return true;
  });

  return (
    <div className="flex-1 flex min-w-0 bg-bg-page font-sans h-screen overflow-hidden text-text-primary select-none relative">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4.5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700 text-[13px] font-normal"
          >
            <CheckCircle2 size={16} className="text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>



      {/* ========================================================================= */}
      {/* RIGHT MAIN CONTENT AREA                                                   */}
      {/* ========================================================================= */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        
        {/* TOP HEADER TOOLBAR */}
        <header className="h-[64px] bg-bg-surface border-b border-border-default/80 px-8 flex items-center justify-end gap-5 shrink-0 z-10">
          <button 
            onClick={() => showToast('No new notifications')} 
            className="p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary transition-colors cursor-pointer relative"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
          </button>
          <button 
            onClick={() => showToast('User profile settings')}
            className="p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
          >
            <User size={19} />
          </button>
        </header>

        {/* MAIN BODY AREA */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
          
          {selectedLead ? (
            <div className="max-w-[1440px] mx-auto w-full flex flex-col gap-6 pb-16 animate-fade-in text-text-primary">
              
              {/* Back Navigation Bar */}
              <div className="flex items-center justify-between">
                <button 
                  onClick={() => setSelectedLead(null)}
                  className="flex items-center gap-2 text-text-secondary hover:text-text-primary font-normal text-[14px] cursor-pointer py-1.5 px-3 rounded-xl hover:bg-border-default/60 transition-all"
                >
                  <ArrowLeft size={16} />
                  <span>Back to Leads</span>
                </button>
                <span className="text-[12px] font-normal text-text-tertiary">Lead Record • ENQ0000{selectedLead.id ? selectedLead.id.replace('L-', '') : '6776'}</span>
              </div>

              {/* 1. TOP BANNER CARD */}
              <div className="bg-bg-surface border border-border-default/90 rounded-[20px] p-6 shadow-2xs flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-bg-surface-secondary border border-border-default flex items-center justify-center text-text-tertiary shrink-0">
                    <User size={28} />
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-3">
                      <h1 className="text-[24px] leading-[30px] font-normal text-text-primary tracking-tight">{selectedLead.name}</h1>
                      
                      <div className="relative">
                        <select 
                          value={priority}
                          onChange={(e) => {
                            setPriority(e.target.value);
                            showToast(`Priority set to ${e.target.value}`);
                          }}
                          className="h-7 px-3 pr-7 bg-bg-surface-secondary hover:bg-border-default/80 border border-border-default rounded-full text-[12px] font-normal text-text-secondary outline-none cursor-pointer appearance-none transition-all"
                        >
                          <option value="Set Priority">Set Priority</option>
                          <option value="High">High Priority</option>
                          <option value="Medium">Medium Priority</option>
                          <option value="Low">Low Priority</option>
                        </select>
                        <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
                      </div>
                    </div>

                    <div className="text-[13px] font-normal text-text-secondary flex flex-wrap items-center gap-2">
                      <span className="font-normal text-text-secondary">ENQ0000{selectedLead.id ? selectedLead.id.replace('L-', '') : '6776'}</span>
                      <span>•</span>
                      <span className="font-normal text-text-secondary">{selectedLead.phone}</span>
                    </div>
                    
                    <div className="text-[12px] font-normal text-text-tertiary">
                      Creation Date: <span className="font-normal text-text-secondary">30 Sep 2026, 12:39 PM</span>
                    </div>
                  </div>
                </div>

                {/* Top Right Actions */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <button 
                    onClick={() => showToast(`Email composer opened for ${selectedLead.name}`)}
                    className="w-9 h-9 rounded-full border border-border-default bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary flex items-center justify-center cursor-pointer shadow-2xs transition-colors"
                    title="Send Email"
                  >
                    <Mail size={16} />
                  </button>

                  <button 
                    onClick={() => showToast(`Initiating call with ${selectedLead.phone}...`)}
                    className="w-9 h-9 rounded-full border border-border-default bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary flex items-center justify-center cursor-pointer shadow-2xs transition-colors"
                    title="Call Customer"
                  >
                    <Phone size={16} />
                  </button>

                  <button 
                    onClick={() => setShowAssignModal(true)}
                    className="h-9 px-4 rounded-full border border-border-default bg-bg-surface text-[13px] font-normal text-text-secondary hover:bg-bg-surface-secondary flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
                  >
                    <span>Assign To</span>
                    <ChevronRight size={14} className="text-text-tertiary" />
                  </button>

                  <button 
                    onClick={() => setShowMoveToPopover(!showMoveToPopover)}
                    className="h-9 px-5 rounded-full bg-primary hover:bg-primary-dark text-white text-[13px] font-normal flex items-center gap-1.5 shadow-md shadow-[#1867FF]/20 active:scale-95 cursor-pointer transition-all"
                  >
                    <span>Move To</span>
                    <ArrowRight size={14} />
                  </button>

                  <button 
                    onClick={() => setShowQualifyModal(true)}
                    className="h-9 px-5 rounded-full border border-primary text-primary hover:bg-primary-container text-[13px] font-normal flex items-center gap-1 cursor-pointer transition-all"
                  >
                    <span>Qualify</span>
                  </button>
                </div>
              </div>

              {/* 2. LEVEL PROCESS INDICATOR (NON-CLICKABLE STAGE STATUS) */}
              <div className="grid grid-cols-3 gap-2.5 bg-bg-surface-secondary/70 p-1.5 rounded-[20px] border border-border-default/50 select-none">
                <div 
                  className={`h-12 px-6 transition-all flex items-center justify-center rounded-xl ${
                    selectedLead?.status === 'New' || activeStage === 'new-open' 
                      ? 'bg-primary text-white shadow-md shadow-[#1867FF]/25 font-normal' 
                      : 'bg-bg-surface text-text-secondary border border-border-default/60 font-normal shadow-2xs'
                  }`}
                >
                  <div className="flex flex-col items-center leading-tight">
                    <span className="text-[10px] uppercase opacity-90 font-normal tracking-wider mb-0.5">New</span>
                    <span className="text-[14px] font-normal">Open</span>
                  </div>
                </div>

                <div 
                  className={`h-12 px-6 transition-all flex items-center justify-center rounded-xl ${
                    selectedLead?.status === 'In Progress' || activeStage === 'in-discussion' 
                      ? 'bg-primary text-white shadow-md shadow-[#1867FF]/25 font-normal' 
                      : 'bg-bg-surface text-text-secondary border border-border-default/60 font-normal shadow-2xs'
                  }`}
                >
                  <span className="text-[13px] font-normal">In-discussion</span>
                </div>

                <div 
                  className={`h-12 px-6 transition-all flex items-center justify-center rounded-xl ${
                    selectedLead?.status === 'Closed' || activeStage === 'closed' 
                      ? 'bg-primary text-white shadow-md shadow-[#1867FF]/25 font-normal' 
                      : 'bg-bg-surface text-text-secondary border border-border-default/60 font-normal shadow-2xs'
                  }`}
                >
                  <span className="text-[13px] font-normal">Closed</span>
                </div>
              </div>

              {/* 3. MAIN TABS CARD */}
              <div className="bg-bg-surface border border-border-default/90 rounded-[20px] overflow-hidden shadow-2xs">
                <div className="flex items-center gap-8 border-b border-border-default px-6 pt-3 select-none">
                  <button 
                    onClick={() => setDetailsTab('general')}
                    className={`pb-3 text-[14px] font-normal transition-all cursor-pointer relative ${
                      detailsTab === 'general' ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    <span>General</span>
                    {detailsTab === 'general' && (
                      <motion.div layoutId="subTabIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                    )}
                  </button>

                  <button 
                    onClick={() => setDetailsTab('history')}
                    className={`pb-3 text-[14px] font-normal transition-all cursor-pointer relative ${
                      detailsTab === 'history' ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    <span>History</span>
                    {detailsTab === 'history' && (
                      <motion.div layoutId="subTabIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                    )}
                  </button>
                </div>

                {/* TABS CONTENT BODY */}
                <div className="p-6">
                  {detailsTab === 'general' ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      
                      {/* Left Accordion Column */}
                      <div className="lg:col-span-4 flex flex-col gap-3">
                        
                        {/* BASIC DETAILS ACCORDION */}
                        <div className="bg-bg-surface border border-border-default/90 rounded-[20px] shadow-2xs overflow-hidden">
                          <button 
                            onClick={() => setBasicDetailsOpen(!basicDetailsOpen)}
                            className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-bg-surface-secondary/60 transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-[13px] font-normal text-text-primary tracking-wider uppercase">BASIC DETAILS</span>
                              <Edit3 size={13} className="text-text-tertiary hover:text-text-secondary" />
                            </div>
                            {basicDetailsOpen ? <ChevronUp size={16} className="text-text-secondary" /> : <ChevronDown size={16} className="text-text-secondary" />}
                          </button>

                          {basicDetailsOpen && (
                            <div className="px-5 pb-5 pt-1 border-t border-border-default flex flex-col gap-3 text-[13px]">
                              <div className="grid grid-cols-2 gap-1 py-1">
                                <span className="text-text-secondary font-normal">Title</span>
                                <span className="font-normal text-text-primary">N/A</span>
                              </div>

                              <div className="grid grid-cols-2 gap-1 py-1">
                                <span className="text-text-secondary font-normal">Comment</span>
                                <span className="font-normal text-text-secondary">1.call back by hyperlocal</span>
                              </div>

                              <div className="grid grid-cols-2 gap-1 py-1">
                                <span className="text-text-secondary font-normal">Middle Name</span>
                                <span className="font-normal text-text-primary">N/A</span>
                              </div>

                              <div className="grid grid-cols-2 gap-1 py-1">
                                <span className="text-text-secondary font-normal">Phone</span>
                                <span className="font-normal text-text-primary">{selectedLead.phone}</span>
                              </div>

                              <div className="grid grid-cols-2 gap-1 py-1">
                                <span className="text-text-secondary font-normal">Email</span>
                                <span className="font-normal text-text-primary break-all">{selectedLead.name.toLowerCase().replace(/\s+/g, '')}@smith.co.in</span>
                              </div>

                              <div className="grid grid-cols-2 gap-1 py-1">
                                <span className="text-text-secondary font-normal">First Name</span>
                                <span className="font-normal text-text-primary">{selectedLead.name}</span>
                              </div>

                              <div className="grid grid-cols-2 gap-1 py-1">
                                <span className="text-text-secondary font-normal">Lead Source</span>
                                <span className="font-normal text-primary">{selectedLead.businessType || 'Hyperlocal'}</span>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* ADDITIONAL DETAILS ACCORDION */}
                        <div className="bg-bg-surface border border-border-default/90 rounded-[20px] shadow-2xs overflow-hidden">
                          <button 
                            onClick={() => setAdditionalDetailsOpen(!additionalDetailsOpen)}
                            className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-bg-surface-secondary/60 transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-[13px] font-normal text-text-primary tracking-wider uppercase">ADDITIONAL DETAILS</span>
                              <Edit3 size={13} className="text-text-tertiary hover:text-text-secondary" />
                            </div>
                            {additionalDetailsOpen ? <ChevronUp size={16} className="text-text-secondary" /> : <ChevronDown size={16} className="text-text-secondary" />}
                          </button>

                          {additionalDetailsOpen && (
                            <div className="px-5 pb-5 pt-1 border-t border-border-default flex flex-col gap-2.5 text-[13px]">
                              <div className="grid grid-cols-2 gap-1 py-1">
                                <span className="text-text-secondary font-normal">City</span>
                                <span className="font-normal text-text-primary">{selectedLead.city || 'Houston'}</span>
                              </div>
                              <div className="grid grid-cols-2 gap-1 py-1">
                                <span className="text-text-secondary font-normal">Product Name</span>
                                <span className="font-normal text-text-primary">{selectedLead.productName || '-'}</span>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* EXTRA DETAILS ACCORDION */}
                        <div className="bg-bg-surface border border-border-default/90 rounded-[20px] shadow-2xs overflow-hidden">
                          <button 
                            onClick={() => setExtraDetailsOpen(!extraDetailsOpen)}
                            className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-bg-surface-secondary/60 transition-colors cursor-pointer"
                          >
                            <span className="text-[13px] font-normal text-text-primary tracking-wider uppercase">EXTRA DETAILS</span>
                            {extraDetailsOpen ? <ChevronUp size={16} className="text-text-secondary" /> : <ChevronDown size={16} className="text-text-secondary" />}
                          </button>

                          {extraDetailsOpen && (
                            <div className="px-5 pb-5 pt-1 border-t border-border-default text-[13px] text-text-secondary font-normal">
                              No extra metadata specified for this lead record.
                            </div>
                          )}
                        </div>

                      </div>

                      {/* Right Column: Customer History & Activity Form */}
                      <div className="lg:col-span-8 flex flex-col gap-4">
                        
                        {!showAddActivityForm ? (
                          <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                              <h3 className="text-[16px] font-normal text-text-primary tracking-tight">Customer History</h3>
                              <div className="flex items-center gap-2">
                                <button 
                                  onClick={() => showToast('Filter history')}
                                  className="w-8 h-8 rounded-xl border border-border-default bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary flex items-center justify-center cursor-pointer shadow-2xs"
                                  title="Filter history"
                                >
                                  <Filter size={14} />
                                </button>
                                <button 
                                  onClick={() => setShowAddActivityForm(true)}
                                  className="h-9 px-4.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal flex items-center gap-1.5 shadow-md shadow-[#1867FF]/20 cursor-pointer active:scale-95 transition-all"
                                >
                                  <Plus size={14} />
                                  <span>Add New Activity</span>
                                </button>
                              </div>
                            </div>

                            {/* Activity List or Empty Box */}
                            {activitiesList.length === 0 ? (
                              <div className="flex items-start gap-3 bg-sky-50/80 border border-sky-200/90 rounded-[20px] p-4 text-sky-950">
                                <div className="w-8 h-8 rounded-full bg-bg-surface text-sky-500 flex items-center justify-center shrink-0 border border-sky-100 shadow-2xs mt-0.5">
                                  <Settings size={16} />
                                </div>
                                <div className="flex-1 flex items-center justify-between">
                                  <div>
                                    <div className="font-normal text-[14px] text-sky-900">No Activity</div>
                                    <div className="text-[13px] font-normal text-sky-700/80 mt-0.5">No activity found</div>
                                  </div>
                                  <div className="flex items-center gap-2 text-sky-400">
                                    <Anchor size={15} />
                                    <Minus size={15} />
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div className="flex flex-col gap-3">
                                {activitiesList.map((act, index) => (
                                  <div key={index} className="bg-bg-surface border border-border-default/90 rounded-[20px] p-4 shadow-2xs flex flex-col gap-2">
                                    <div className="flex items-center justify-between">
                                      <span className="font-normal text-primary text-[13px]">{act.stage}</span>
                                      <span className="text-[12px] font-normal text-text-tertiary">{act.followUpDate} • {act.medium}</span>
                                    </div>
                                    <p className="text-[13px] font-normal text-text-secondary">{act.comment}</p>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="bg-bg-surface border border-border-default/90 rounded-[20px] p-6 shadow-2xs flex flex-col gap-5">
                            <div className="flex items-center justify-between border-b border-border-default pb-3">
                              <div className="flex items-center gap-6">
                                <button 
                                  onClick={() => setActivitySubTab('follow-up')}
                                  className={`pb-2 text-[14px] font-normal transition-all cursor-pointer relative ${
                                    activitySubTab === 'follow-up' ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
                                  }`}
                                >
                                  <span>Follow Up</span>
                                  {activitySubTab === 'follow-up' && (
                                    <motion.div layoutId="activityTabIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                                  )}
                                </button>

                                <button 
                                  onClick={() => setActivitySubTab('comment')}
                                  className={`pb-2 text-[14px] font-normal transition-all cursor-pointer relative ${
                                    activitySubTab === 'comment' ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
                                  }`}
                                >
                                  <span>Comment</span>
                                  {activitySubTab === 'comment' && (
                                    <motion.div layoutId="activityTabIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                                  )}
                                </button>
                              </div>

                              <button 
                                onClick={() => setShowAddActivityForm(false)}
                                className="text-text-tertiary hover:text-text-secondary text-[12px] font-normal cursor-pointer"
                              >
                                Close Form
                              </button>
                            </div>

                            <div className="flex flex-col gap-4 text-[13px]">
                              {/* Stage Select */}
                              <div className="flex flex-col gap-1.5">
                                <label className="font-normal text-text-secondary">Stage <span className="text-error">*</span></label>
                                <div className="relative">
                                  <select 
                                    value={activityForm.stage}
                                    onChange={(e) => setActivityForm({ ...activityForm, stage: e.target.value })}
                                    className="w-full h-10 px-3 pr-8 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none"
                                  >
                                    <option value="Enter Stage">Enter Stage</option>
                                    <option value="New / Open">New / Open</option>
                                    <option value="In-discussion">In-discussion</option>
                                    <option value="Followup Scheduled">Followup Scheduled</option>
                                    <option value="Closed / Won">Closed / Won</option>
                                  </select>
                                  <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                                </div>
                              </div>

                              {/* Follow Up Date */}
                              <div className="flex flex-col gap-1.5">
                                <label className="font-normal text-text-secondary">Follow Up Date <span className="text-error">*</span></label>
                                <input 
                                  type="date" 
                                  value={activityForm.followUpDate}
                                  onChange={(e) => setActivityForm({ ...activityForm, followUpDate: e.target.value })}
                                  className="w-full h-10 px-3 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                />
                              </div>

                              {/* Communication Medium Radio Group */}
                              <div className="flex flex-col gap-2">
                                <label className="font-normal text-text-secondary">Communication Medium</label>
                                <div className="flex flex-wrap items-center gap-5 pt-1">
                                  {['Whatsapp', 'Email', 'Sms', 'Phone'].map((medium) => (
                                    <label key={medium} className="flex items-center gap-2 cursor-pointer text-text-secondary font-normal">
                                      <input 
                                        type="radio" 
                                        name="medium" 
                                        value={medium}
                                        checked={activityForm.medium === medium}
                                        onChange={(e) => setActivityForm({ ...activityForm, medium: e.target.value })}
                                        className="accent-[#1867FF] cursor-pointer"
                                      />
                                      <span>{medium}</span>
                                    </label>
                                  ))}
                                </div>
                              </div>

                              {/* Comment Textarea */}
                              <div className="flex flex-col gap-1.5">
                                <label className="font-normal text-text-secondary">Comment <span className="text-error">*</span></label>
                                <textarea 
                                  rows={4}
                                  placeholder="Enter Comment"
                                  value={activityForm.comment}
                                  onChange={(e) => setActivityForm({ ...activityForm, comment: e.target.value })}
                                  className="w-full p-3 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                                />
                              </div>

                              {/* Action Buttons (Cancel / Save) */}
                              <div className="flex items-center justify-end gap-3 pt-3 border-t border-border-default">
                                <button 
                                  onClick={() => setShowAddActivityForm(false)}
                                  className="px-5 py-2 rounded-xl border border-border-default text-text-secondary font-normal hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                                >
                                  Cancel
                                </button>

                                <button 
                                  onClick={() => {
                                    if (!activityForm.comment) {
                                      showToast('Please enter a comment.');
                                      return;
                                    }
                                    setActivitiesList([{ ...activityForm, date: new Date().toLocaleDateString() }, ...activitiesList]);
                                    setShowAddActivityForm(false);
                                    showToast('Activity saved successfully!');
                                  }}
                                  className="px-6 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white font-normal shadow-md shadow-[#1867FF]/20 transition-all cursor-pointer"
                                >
                                  Save
                                </button>
                              </div>
                            </div>
                          </div>
                        )}

                      </div>

                    </div>
                  ) : (
                    <div className="flex flex-col gap-4">
                      <h3 className="text-[16px] font-normal text-text-primary tracking-tight">Lead History</h3>

                      <div className="bg-bg-surface border border-border-default/90 rounded-[20px] p-5 shadow-2xs flex items-start gap-4 hover:border-border-emphasis transition-all">
                        <div className="w-9 h-9 rounded-xl bg-primary-container text-primary flex items-center justify-center shrink-0 mt-0.5">
                          <MessageSquare size={17} />
                        </div>

                        <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-[13px]">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-text-tertiary font-normal text-[11px] uppercase tracking-wider">Lead ID</span>
                            <span className="font-normal text-text-primary">ENQ0000{selectedLead.id ? selectedLead.id.replace('L-', '') : '6776'}</span>
                          </div>

                          <div className="flex flex-col gap-0.5">
                            <span className="text-text-tertiary font-normal text-[11px] uppercase tracking-wider">Phone Number</span>
                            <span className="font-normal text-text-primary">{selectedLead.phone.replace(/[^0-9]/g, '') || '6775689797'}</span>
                          </div>

                          <div className="flex flex-col gap-0.5">
                            <span className="text-text-tertiary font-normal text-[11px] uppercase tracking-wider">Lead Source</span>
                            <span className="font-normal text-primary">{selectedLead.businessType || 'Hyperlocal'}</span>
                          </div>

                          <div className="flex flex-col gap-0.5">
                            <span className="text-text-tertiary font-normal text-[11px] uppercase tracking-wider">Lead Platform</span>
                            <span className="font-normal text-text-primary">Website</span>
                          </div>

                          <div className="flex flex-col gap-0.5">
                            <span className="text-text-tertiary font-normal text-[11px] uppercase tracking-wider">Lead Created</span>
                            <span className="font-normal text-text-primary">{selectedLead.date || '30 Sep 2026'}</span>
                          </div>

                          <div className="flex flex-col gap-0.5">
                            <span className="text-text-tertiary font-normal text-[11px] uppercase tracking-wider">Remarks</span>
                            <span className="font-normal text-text-primary">Call back by hyperlocal</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>
          ) : activeNav === 'dashboard' ? (
            <div className="max-w-[1440px] mx-auto w-full flex flex-col gap-6 pb-16 animate-fade-in">
              
              {/* 1. HEADER BAR (SOCIONIX BRANDED TOOLBAR) */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#1867FF] to-blue-400 flex items-center justify-center text-white shadow-md shadow-blue-500/15">
                    <Zap size={22} className="animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h1 className="text-[24px] font-normal text-text-primary leading-tight tracking-tight">Mint360 Performance Dashboard</h1>
                      <span className="bg-primary-container text-primary border border-primary/25 text-[11px] font-normal px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        Live Analytics
                      </span>
                    </div>
                    <p className="text-[12px] text-text-secondary font-normal mt-0.5">Real-time dealership lead pipeline, acquisition channels, and conversion analytics.</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowDateModal(true)}
                    className="flex h-[40px] items-center gap-2.5 rounded-full border border-border-default bg-bg-surface px-5 text-[13px] font-normal text-text-primary hover:border-primary hover:bg-primary-container/20 transition-all shadow-2xs cursor-pointer"
                  >
                    <CalendarIcon size={15} className="text-text-tertiary" />
                    <span>{dateRange}</span>
                    <ChevronDown size={14} className="text-text-tertiary ml-1" />
                  </button>

                  <button
                    onClick={() => showToast('Exporting complete Mint360 Performance Report (CSV)...')}
                    className="flex h-[40px] items-center gap-2 rounded-full bg-primary hover:bg-primary-dark px-6 text-[14px] font-normal text-white transition-all shadow-md shadow-[#1867FF]/20 active:scale-95 cursor-pointer"
                  >
                    <Download size={16} />
                    <span>Export Report</span>
                  </button>
                </div>
              </div>



              {/* 3. HERO KPI SUMMARY STRIP */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* Hero 1: Total Leads */}
                <div className="bg-bg-surface border border-border-default/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all group">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-normal text-text-secondary uppercase tracking-wider">Total Leads</span>
                    <div className="w-9 h-9 rounded-xl bg-primary-container text-primary flex items-center justify-center border border-primary-container group-hover:scale-110 transition-transform">
                      <Users size={18} />
                    </div>
                  </div>
                  <div className="my-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[25px] font-normal text-text-primary leading-none tracking-tight">2,778</span>
                    </div>
                    <div className="text-[12px] font-normal text-text-secondary mt-2 flex items-center gap-3">
                      <span>Web: <strong className="text-text-primary">1,504</strong> (54%)</span>
                      <span>•</span>
                      <span>Call: <strong className="text-text-primary">1,274</strong> (46%)</span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-bg-surface-secondary rounded-full overflow-hidden flex">
                    <div className="h-full bg-primary" style={{ width: '54.1%' }} title="Web: 1,504" />
                    <div className="h-full bg-sky-500" style={{ width: '45.9%' }} title="Call: 1,274" />
                  </div>
                </div>

                {/* Hero 2: Follow Ups Due */}
                <div className="bg-bg-surface border border-border-default/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all group">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-normal text-text-secondary uppercase tracking-wider">Follow Ups</span>
                    <div className="w-9 h-9 rounded-xl bg-warning-container text-on-warning-container flex items-center justify-center border border-warning-container group-hover:scale-110 transition-transform">
                      <Clock size={18} />
                    </div>
                  </div>
                  <div className="my-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[25px] font-normal text-text-primary leading-none tracking-tight">2</span>
                    </div>
                    <div className="text-[12px] font-normal text-text-secondary mt-2">
                      <span>Followup Due Today: <strong className="text-text-primary">2</strong> • Pending: <strong className="text-text-primary">0</strong></span>
                    </div>
                  </div>
                  <button
                    onClick={() => showToast('Opening today follow-ups queue...')}
                    className="w-full py-2 rounded-full bg-primary-container text-primary text-[12px] font-normal hover:bg-[#DBEAFE] border border-primary/20 transition-colors text-center cursor-pointer shadow-2xs"
                  >
                    View 2 Actionable Followups
                  </button>
                </div>

                {/* Hero 3: Qualified & Closed */}
                <div className="bg-bg-surface border border-border-default/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all group">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-normal text-text-secondary uppercase tracking-wider">Qualified & Closed</span>
                    <div className="w-9 h-9 rounded-xl bg-success-container text-success-dark flex items-center justify-center border border-success-container group-hover:scale-110 transition-transform">
                      <ShieldCheck size={18} />
                    </div>
                  </div>
                  <div className="my-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[25px] font-normal text-text-primary leading-none tracking-tight">2,579</span>
                    </div>
                    <div className="text-[12px] font-normal text-text-secondary mt-2">
                      <span>Assigned: <strong className="text-text-primary">2,435</strong> • Lost: <strong className="text-text-primary">140</strong></span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-bg-surface-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-success rounded-full" style={{ width: '92.8%' }} />
                  </div>
                </div>

                {/* Hero 4: Call Center Analytics */}
                <div className="bg-bg-surface border border-border-default/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all group">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-normal text-text-secondary uppercase tracking-wider">Call Response Rate</span>
                    <div className="w-9 h-9 rounded-xl bg-primary-container text-primary flex items-center justify-center border border-primary-container group-hover:scale-110 transition-transform">
                      <PhoneCall size={18} />
                    </div>
                  </div>
                  <div className="my-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[25px] font-normal text-text-primary leading-none tracking-tight">875</span>
                    </div>
                    <div className="text-[12px] font-normal text-text-secondary mt-2">
                      <span>Missed Calls: <strong className="text-on-error-container font-normal">395</strong> • IVR Drop: <strong className="text-text-primary">2</strong></span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-bg-surface-secondary rounded-full overflow-hidden flex">
                    <div className="h-full bg-primary" style={{ width: '68.9%' }} title="Answered: 875" />
                    <div className="h-full bg-rose-400" style={{ width: '31.1%' }} title="Missed: 395" />
                  </div>
                </div>

              </div>

              {/* 4. SECTION 1: LEAD OVERVIEW & LEAD TYPE BREAKDOWN */}
              <div className="bg-bg-page border border-border-default/80 rounded-[20px] p-6 shadow-2xs flex flex-col gap-5">
                <div className="flex items-center justify-between border-b border-border-default/80 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <Layers className="w-5 h-5 text-primary" />
                    <h2 className="text-[16px] font-normal text-text-primary tracking-tight">Lead Overview & Requirement Type</h2>
                  </div>
                  <span className="text-[12px] font-normal text-text-secondary">Breakdown across customer inquiry categories</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  
                  {/* Lead Overview Card */}
                  <div className="bg-bg-surface border border-border-default/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[16px] font-normal text-text-primary">Lead Overview</h3>
                        <span className="bg-bg-surface-secondary text-text-secondary text-[11px] font-normal px-2.5 py-0.5 rounded-full">
                          2,778 Total
                        </span>
                      </div>

                      <div className="flex flex-col gap-4 text-[13px]">
                        <div>
                          <div className="flex items-center justify-between mb-1.5 font-normal">
                            <span className="text-text-secondary">Total Leads</span>
                            <span className="text-primary font-normal text-[14px]">2,778</span>
                          </div>
                          <div className="w-full h-2 bg-bg-surface-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-primary" style={{ width: '100%' }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1.5 font-normal">
                            <span className="text-text-secondary">Web Inquiries</span>
                            <span className="text-primary font-normal text-[14px]">1,504</span>
                          </div>
                          <div className="w-full h-2 bg-bg-surface-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-primary" style={{ width: '54.1%' }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1.5 font-normal">
                            <span className="text-text-secondary">Call Inquiries</span>
                            <span className="text-sky-600 font-normal text-[14px]">1,274</span>
                          </div>
                          <div className="w-full h-2 bg-bg-surface-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-sky-500" style={{ width: '45.9%' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Followups Card */}
                  <div className="bg-bg-surface border border-border-default/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[16px] font-normal text-text-primary">Follow Ups Summary</h3>
                        <span className="bg-warning-container text-on-warning-container border border-warning/30 text-[11px] font-normal px-2.5 py-0.5 rounded-full">
                          2 Actionable
                        </span>
                      </div>

                      <div className="flex flex-col gap-4 text-[13px]">
                        <div className="p-3.5 bg-warning-container/60 border border-warning/80 rounded-xl flex items-center justify-between">
                          <div>
                            <span className="text-[12px] font-normal text-text-secondary block">Followup Due</span>
                            <span className="text-[24px] font-normal text-on-warning-container leading-none">2</span>
                          </div>
                          <Clock className="w-8 h-8 text-warning opacity-80" />
                        </div>

                        <div className="p-3.5 bg-bg-page border border-border-default/80 rounded-xl flex items-center justify-between">
                          <div>
                            <span className="text-[12px] font-normal text-text-secondary block">Followup Today</span>
                            <span className="text-[24px] font-normal text-text-secondary leading-none">0</span>
                          </div>
                          <CheckCircle2 className="w-8 h-8 text-text-tertiary opacity-60" />
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => showToast('Opening followups scheduler modal...')}
                      className="mt-4 w-full py-2.5 rounded-full bg-primary hover:bg-primary-dark text-white text-[13px] font-normal transition-all cursor-pointer text-center shadow-sm shadow-[#1867FF]/20"
                    >
                      Manage Action Items
                    </button>
                  </div>

                  {/* Lead Type Card */}
                  <div className="bg-bg-surface border border-border-default/90 rounded-[20px] p-5 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[16px] font-normal text-text-primary">Lead Type Distribution</h3>
                        <span className="bg-bg-surface-secondary text-text-secondary text-[11px] font-normal px-2.5 py-0.5 rounded-full">
                          4 Categories
                        </span>
                      </div>

                      <div className="flex flex-col gap-3.5 text-[13px]">
                        <div>
                          <div className="flex items-center justify-between mb-1 font-normal">
                            <span className="text-text-secondary">Shop pre owned</span>
                            <span className="text-primary font-normal">1,660 <span className="text-[11px] text-text-tertiary font-normal">(59.7%)</span></span>
                          </div>
                          <div className="w-full h-1.5 bg-bg-surface-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-primary" style={{ width: '59.7%' }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1 font-normal">
                            <span className="text-text-secondary">Sell pre owned</span>
                            <span className="text-primary font-normal">391 <span className="text-[11px] text-text-tertiary font-normal">(14.1%)</span></span>
                          </div>
                          <div className="w-full h-1.5 bg-bg-surface-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-primary" style={{ width: '14.1%' }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1 font-normal">
                            <span className="text-text-secondary">Finance</span>
                            <span className="text-indigo-600 font-normal">373 <span className="text-[11px] text-text-tertiary font-normal">(13.4%)</span></span>
                          </div>
                          <div className="w-full h-1.5 bg-bg-surface-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500" style={{ width: '13.4%' }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1 font-normal">
                            <span className="text-text-secondary">Service</span>
                            <span className="text-success-dark font-normal">352 <span className="text-[11px] text-text-tertiary font-normal">(12.7%)</span></span>
                          </div>
                          <div className="w-full h-1.5 bg-bg-surface-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-success" style={{ width: '12.7%' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* 5. SECTION: DISTRIBUTION BY SOURCES */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-[16px] font-normal text-text-primary tracking-tight flex items-center gap-2">
                    <Layers className="w-5 h-5 text-primary" />
                    Distribution By Sources
                  </h2>
                  <span className="text-[12px] font-normal text-text-secondary bg-bg-surface-secondary px-2.5 py-1 rounded-full">6 Primary Channels</span>
                </div>

                {/* 3x2 Unified Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  
                  {/* Card 1: Hyperlocal */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between min-h-[220px]">
                    <div>
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-border-default">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl bg-primary-container flex items-center justify-center text-primary">
                            <MapPin className="w-4 h-4" />
                          </div>
                          <span className="text-text-primary font-normal text-[14px]">Hyperlocal</span>
                        </div>
                        <span className="text-[16px] font-normal text-primary">1,775</span>
                      </div>
                      <div className="flex flex-col gap-2 text-[13px]">
                        <div className="flex items-center justify-between py-1">
                          <span className="text-text-secondary font-normal">Value Appraisal</span>
                          <span className="text-[13px] font-normal text-text-primary bg-bg-page px-2 py-0.5 rounded-md">17</span>
                        </div>
                        <div className="flex items-center justify-between py-1">
                          <span className="text-text-secondary font-normal">Sell Pre Owned Car</span>
                          <span className="text-[13px] font-normal text-text-primary bg-bg-page px-2 py-0.5 rounded-md">20</span>
                        </div>
                        <div className="flex items-center justify-between py-1">
                          <span className="text-text-secondary font-normal">Enquire Now</span>
                          <span className="text-[13px] font-normal text-text-primary bg-bg-page px-2 py-0.5 rounded-md">67</span>
                        </div>
                        <div className="flex items-center justify-between py-1">
                          <span className="text-text-secondary font-normal">Pre Call</span>
                          <span className="text-[13px] font-normal text-text-primary bg-bg-page px-2 py-0.5 rounded-md">2</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Facebook */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between min-h-[220px]">
                    <div>
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-border-default">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl bg-primary-container flex items-center justify-center text-primary">
                            <Share2 className="w-4 h-4" />
                          </div>
                          <span className="text-text-primary font-normal text-[14px]">Facebook</span>
                        </div>
                        <span className="text-[16px] font-normal text-primary">337</span>
                      </div>
                      <div className="flex flex-col gap-2 text-[13px]">
                        <div className="flex items-center justify-between py-1">
                          <span className="text-text-secondary font-normal">Facebook Leadgen</span>
                          <span className="text-[13px] font-normal text-text-primary bg-bg-page px-2 py-0.5 rounded-md">337</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Walk In */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between min-h-[220px]">
                    <div>
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-border-default">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                            <Users className="w-4 h-4" />
                          </div>
                          <span className="text-text-primary font-normal text-[14px]">Walk In</span>
                        </div>
                        <span className="text-[16px] font-normal text-primary">7</span>
                      </div>
                      <div className="flex flex-col gap-2 text-[13px]">
                        <div className="flex items-center justify-between py-1">
                          <span className="text-text-secondary font-normal">Uncategorized</span>
                          <span className="text-[13px] font-normal text-text-primary bg-bg-page px-2 py-0.5 rounded-md">6</span>
                        </div>
                        <div className="flex items-center justify-between py-1">
                          <span className="text-text-secondary font-normal">Direct Customer</span>
                          <span className="text-[13px] font-normal text-text-primary bg-bg-page px-2 py-0.5 rounded-md">1</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 4: Website */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between min-h-[220px]">
                    <div>
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-border-default">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl bg-success-container flex items-center justify-center text-success-dark">
                            <Globe className="w-4 h-4" />
                          </div>
                          <span className="text-text-primary font-normal text-[14px]">Website</span>
                        </div>
                        <span className="text-[16px] font-normal text-primary">336</span>
                      </div>
                      <div className="flex flex-col gap-2 text-[13px]">
                        <div className="flex items-center justify-between py-1">
                          <span className="text-text-secondary font-normal">Enquire Now</span>
                          <span className="text-[13px] font-normal text-text-primary bg-bg-page px-2 py-0.5 rounded-md">336</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 5: Google */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between min-h-[220px]">
                    <div>
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-border-default">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600">
                            <Search className="w-4 h-4" />
                          </div>
                          <span className="text-text-primary font-normal text-[14px]">Google</span>
                        </div>
                        <span className="text-[16px] font-normal text-primary">324</span>
                      </div>
                      <div className="flex flex-col gap-2 text-[13px]">
                        <div className="flex items-center justify-between py-1">
                          <span className="text-text-secondary font-normal">Search</span>
                          <span className="text-[13px] font-normal text-text-primary bg-bg-page px-2 py-0.5 rounded-md">324</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 6: Online Booking */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between min-h-[220px]">
                    <div>
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-border-default">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl bg-warning-container flex items-center justify-center text-on-warning-container">
                            <CalendarIcon className="w-4 h-4" />
                          </div>
                          <span className="text-text-primary font-normal text-[14px]">Online Booking</span>
                        </div>
                        <span className="text-[16px] font-normal text-primary">1</span>
                      </div>
                      <div className="flex flex-col gap-2 text-[13px]">
                        <div className="flex items-center justify-between py-1">
                          <span className="text-text-secondary font-normal">Aggregators</span>
                          <span className="text-[13px] font-normal text-text-primary bg-bg-page px-2 py-0.5 rounded-md">1</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* 6. SECTION: DISTRIBUTION BY STAGES */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-[16px] font-normal text-text-primary tracking-tight flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" />
                    Distribution By Stages
                  </h2>
                  <span className="text-[12px] font-normal text-text-secondary bg-bg-surface-secondary px-2.5 py-1 rounded-full">Pipeline Overview</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  
                  {/* Card 1: Completed & Processed Stages */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-border-default">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl bg-success-container flex items-center justify-center text-success-dark">
                            <CheckCircle2 className="w-4 h-4" />
                          </div>
                          <span className="text-text-primary font-normal text-[14px]">Processed Stages</span>
                        </div>
                        <span className="text-[12px] font-normal text-text-tertiary">5 Statuses</span>
                      </div>

                      <div className="flex flex-col gap-2.5 text-[13px]">
                        <div className="flex items-center justify-between py-1 border-b border-border-default">
                          <span className="text-text-secondary font-normal">Closed</span>
                          <span className="text-[14px] font-normal text-primary bg-primary-container px-2.5 py-0.5 rounded-lg border border-primary/20">2,579</span>
                        </div>
                        <div className="flex items-center justify-between py-1 border-b border-border-default">
                          <span className="text-text-secondary font-normal">Lost</span>
                          <span className="text-[14px] font-normal text-text-primary bg-bg-page px-2.5 py-0.5 rounded-md">140</span>
                        </div>
                        <div className="flex items-center justify-between py-1 border-b border-border-default">
                          <span className="text-text-secondary font-normal">Duplicate</span>
                          <span className="text-[14px] font-normal text-text-primary bg-bg-page px-2.5 py-0.5 rounded-md">2</span>
                        </div>
                        <div className="flex items-center justify-between py-1 border-b border-border-default">
                          <span className="text-text-secondary font-normal">Qualified & Assigned</span>
                          <span className="text-[14px] font-normal text-text-primary bg-bg-page px-2.5 py-0.5 rounded-md">2,435</span>
                        </div>
                        <div className="flex items-center justify-between py-1">
                          <span className="text-text-secondary font-normal">Junk</span>
                          <span className="text-[14px] font-normal text-text-primary bg-bg-page px-2.5 py-0.5 rounded-md">2</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Active Pipeline Stages */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-border-default">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl bg-warning-container flex items-center justify-center text-on-warning-container">
                            <Sparkles className="w-4 h-4" />
                          </div>
                          <span className="text-text-primary font-normal text-[14px]">Active Pipeline</span>
                        </div>
                        <span className="text-[12px] font-normal text-text-tertiary">2 Statuses</span>
                      </div>

                      <div className="flex flex-col gap-2.5 text-[13px]">
                        <div className="flex items-center justify-between py-1.5 border-b border-border-default">
                          <span className="text-text-secondary font-normal">New</span>
                          <span className="text-[14px] font-normal text-primary bg-primary-container px-2.5 py-0.5 rounded-lg border border-primary/20">201</span>
                        </div>
                        <div className="flex items-center justify-between py-1.5">
                          <span className="text-text-secondary font-normal">Open</span>
                          <span className="text-[14px] font-normal text-primary bg-primary-container px-2.5 py-0.5 rounded-lg border border-primary/20">201</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-border-default bg-bg-page/50 p-3 rounded-xl flex items-center justify-between text-[12px]">
                      <span className="text-text-secondary font-normal">Total Active Pipeline Leads</span>
                      <span className="font-normal text-text-primary">402 Leads</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* 7. SECTION: DISTRIBUTION BY LEAD AGE */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-[16px] font-normal text-text-primary tracking-tight flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    Distribution By Lead Age
                  </h2>
                  <span className="text-[12px] font-normal text-text-secondary bg-bg-surface-secondary px-2.5 py-1 rounded-full">Age Brackets</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  
                  {/* Card 1: 1 day old */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-4.5 shadow-2xs hover:shadow-md transition-all flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-bg-surface-secondary flex items-center justify-center text-text-secondary">
                        <Clock className="w-4 h-4" />
                      </div>
                      <span className="text-[14px] font-normal text-text-primary">1 day old</span>
                    </div>
                    <span className="text-[20px] font-normal text-primary">0</span>
                  </div>

                  {/* Card 2: 3 day old */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-4.5 shadow-2xs hover:shadow-md transition-all flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-bg-surface-secondary flex items-center justify-center text-text-secondary">
                        <Clock className="w-4 h-4" />
                      </div>
                      <span className="text-[14px] font-normal text-text-primary">3 day old</span>
                    </div>
                    <span className="text-[20px] font-normal text-primary">0</span>
                  </div>

                  {/* Card 3: 5 day old */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-4.5 shadow-2xs hover:shadow-md transition-all flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-bg-surface-secondary flex items-center justify-center text-text-secondary">
                        <Clock className="w-4 h-4" />
                      </div>
                      <span className="text-[14px] font-normal text-text-primary">5 day old</span>
                    </div>
                    <span className="text-[20px] font-normal text-primary">0</span>
                  </div>

                  {/* Card 4: More than 7 days */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-4.5 shadow-2xs hover:shadow-md transition-all flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-primary-container flex items-center justify-center text-primary">
                        <Clock className="w-4 h-4" />
                      </div>
                      <span className="text-[14px] font-normal text-text-primary">More than 7 days</span>
                    </div>
                    <span className="text-[20px] font-normal text-primary">788</span>
                  </div>

                </div>
              </div>

              {/* 8. SECTION: CALL STATUS */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-[16px] font-normal text-text-primary tracking-tight flex items-center gap-2">
                    <PhoneCall className="w-5 h-5 text-primary" />
                    Call Status
                  </h2>
                  <span className="text-[12px] font-normal text-text-secondary bg-bg-surface-secondary px-2.5 py-1 rounded-full">Telephony Metrics</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  
                  {/* Card 1: IVR drop */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-4.5 shadow-2xs hover:shadow-md transition-all flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-bg-surface-secondary flex items-center justify-center text-text-secondary">
                        <PhoneOff className="w-4 h-4" />
                      </div>
                      <span className="text-[14px] font-normal text-text-primary">Ivr drop</span>
                    </div>
                    <span className="text-[20px] font-normal text-primary">2</span>
                  </div>

                  {/* Card 2: Uncategorized */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-4.5 shadow-2xs hover:shadow-md transition-all flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-warning-container flex items-center justify-center text-on-warning-container">
                        <HelpCircle className="w-4 h-4" />
                      </div>
                      <span className="text-[14px] font-normal text-text-primary">Uncategorized</span>
                    </div>
                    <span className="text-[20px] font-normal text-primary">2</span>
                  </div>

                  {/* Card 3: Missed */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-4.5 shadow-2xs hover:shadow-md transition-all flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-error-container flex items-center justify-center text-on-error-container">
                        <PhoneMissed className="w-4 h-4" />
                      </div>
                      <span className="text-[14px] font-normal text-text-primary">Missed</span>
                    </div>
                    <span className="text-[20px] font-normal text-primary">395</span>
                  </div>

                  {/* Card 4: Answered */}
                  <div className="bg-bg-surface border border-border-default/90 hover:border-primary/30 rounded-[20px] p-4.5 shadow-2xs hover:shadow-md transition-all flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-success-container flex items-center justify-center text-success-dark">
                        <PhoneIncoming className="w-4 h-4" />
                      </div>
                      <span className="text-[14px] font-normal text-text-primary">Answered</span>
                    </div>
                    <span className="text-[20px] font-normal text-primary">875</span>
                  </div>

                </div>
              </div>

              {/* 7. SECTION 4: LEAD DIRECTORY TABLE SECTION */}
              <div className="flex flex-col gap-5">
                
                {/* LEAD METRICS CARDS (TOTAL LEADS, OPEN LEADS, IN-DISCUSSION, CLOSED LEADS) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  
                  {/* Total Leads Card */}
                  <div 
                    onClick={() => {
                      setCardStatusFilter('all');
                      showToast('Showing all leads');
                    }}
                    className={`rounded-[20px] p-5 transition-all flex flex-col justify-between gap-3 group cursor-pointer ${
                      cardStatusFilter === 'all'
                        ? 'bg-primary-container/50 border-2 border-primary ring-2 ring-primary/20 shadow-md'
                        : 'bg-bg-surface border border-border-default/90 hover:border-primary/40 shadow-2xs hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-normal text-text-secondary uppercase tracking-wider">Total Leads</span>
                      <div className="w-10 h-10 rounded-xl bg-primary-container text-primary flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Users size={19} />
                      </div>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-[25px] font-normal text-text-primary tracking-tight">1,284</span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-normal text-success-dark bg-success-container px-2 py-0.5 rounded-md">
                        <TrendingUp size={12} />
                        +12.4%
                      </span>
                    </div>
                    <div className="text-[12px] text-text-tertiary font-normal border-t border-border-default pt-2.5 flex items-center justify-between">
                      <span>All Channels</span>
                    </div>
                  </div>

                  {/* Open Leads Card */}
                  <div 
                    onClick={() => {
                      setCardStatusFilter(cardStatusFilter === 'open' ? 'all' : 'open');
                      showToast(cardStatusFilter === 'open' ? 'Showing all leads' : 'Filtering by Open leads');
                    }}
                    className={`rounded-[20px] p-5 transition-all flex flex-col justify-between gap-3 group cursor-pointer ${
                      cardStatusFilter === 'open'
                        ? 'bg-primary-container/50 border-2 border-primary ring-2 ring-primary/20 shadow-md'
                        : 'bg-bg-surface border border-border-default/90 hover:border-primary/40 shadow-2xs hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-normal text-text-secondary uppercase tracking-wider">Open Leads</span>
                      <div className="w-10 h-10 rounded-xl bg-warning-container text-on-warning-container flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Clock size={19} />
                      </div>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-[25px] font-normal text-text-primary tracking-tight">542</span>
                      <span className="text-[11px] font-normal text-on-warning-container bg-warning-container px-2 py-0.5 rounded-md">
                        New
                      </span>
                    </div>
                    <div className="text-[12px] text-text-tertiary font-normal border-t border-border-default pt-2.5 flex items-center justify-between">
                      <span>Action Required</span>
                    </div>
                  </div>

                  {/* In-discussion Leads Card */}
                  <div 
                    onClick={() => {
                      setCardStatusFilter(cardStatusFilter === 'in-discussion' ? 'all' : 'in-discussion');
                      showToast(cardStatusFilter === 'in-discussion' ? 'Showing all leads' : 'Filtering by In-discussion leads');
                    }}
                    className={`rounded-[20px] p-5 transition-all flex flex-col justify-between gap-3 group cursor-pointer ${
                      cardStatusFilter === 'in-discussion'
                        ? 'bg-primary-container/50 border-2 border-primary ring-2 ring-primary/20 shadow-md'
                        : 'bg-bg-surface border border-border-default/90 hover:border-primary/40 shadow-2xs hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-normal text-text-secondary uppercase tracking-wider">In-discussion</span>
                      <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <MessageSquare size={19} />
                      </div>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-[25px] font-normal text-text-primary tracking-tight">318</span>
                      <span className="text-[11px] font-normal text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md">
                        In Progress
                      </span>
                    </div>
                    <div className="text-[12px] text-text-tertiary font-normal border-t border-border-default pt-2.5 flex items-center justify-between">
                      <span>Negotiations</span>
                    </div>
                  </div>

                  {/* Closed Leads Card */}
                  <div 
                    onClick={() => {
                      setCardStatusFilter(cardStatusFilter === 'closed' ? 'all' : 'closed');
                      showToast(cardStatusFilter === 'closed' ? 'Showing all leads' : 'Filtering by Closed leads');
                    }}
                    className={`rounded-[20px] p-5 transition-all flex flex-col justify-between gap-3 group cursor-pointer ${
                      cardStatusFilter === 'closed'
                        ? 'bg-primary-container/50 border-2 border-primary ring-2 ring-primary/20 shadow-md'
                        : 'bg-bg-surface border border-border-default/90 hover:border-primary/40 shadow-2xs hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-normal text-text-secondary uppercase tracking-wider">Closed Leads</span>
                      <div className="w-10 h-10 rounded-xl bg-success-container text-success-dark flex items-center justify-center group-hover:scale-105 transition-transform">
                        <CheckCircle2 size={19} />
                      </div>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-[25px] font-normal text-text-primary tracking-tight">424</span>
                      <span className="text-[11px] font-normal text-on-success-container bg-success-container px-2 py-0.5 rounded-md">
                        Converted
                      </span>
                    </div>
                    <div className="text-[12px] text-text-tertiary font-normal border-t border-border-default pt-2.5 flex items-center justify-between">
                      <span>Finalized</span>
                    </div>
                  </div>

                </div>

                <div className="bg-bg-surface border border-border-default/90 rounded-[20px] p-6 shadow-2xs flex flex-col gap-5">
                
                {/* Top Control Bar Header (Redesigned 2-Row Layout - No Whitespace Gaps) */}
                <div className="flex flex-col gap-4 pb-2">
                  {/* Row 1: Title & Subtitle on left, Primary Add Lead CTA on right */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border-default">
                    <div>
                      <h3 className="text-[20px] font-normal text-text-primary tracking-tight">Leads Overview</h3>
                      <p className="text-[12px] text-text-secondary font-normal mt-0.5">Manage and track incoming dealership inquiries and lead allocations.</p>
                    </div>

                    {/* Add Lead CTA Button (Socionix Blue Theme) */}
                    <button 
                      onClick={() => setShowAddLeadModal(true)}
                      className="h-[38px] px-4.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal flex items-center gap-1.5 shadow-md shadow-[#1867FF]/20 active:scale-95 transition-all cursor-pointer shrink-0 self-start sm:self-auto"
                    >
                      <Plus size={15} />
                      <span>Add Lead</span>
                    </button>
                  </div>

                  {/* Row 2: Search on left, Filters & Bulk Upload Controls on right */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {/* Search Input */}
                    <div className="relative flex-1 min-w-[200px] max-w-[300px]">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-tertiary" />
                      <input
                        type="text"
                        placeholder="Search leads..."
                        value={tableSearch}
                        onChange={(e) => setTableSearch(e.target.value)}
                        className="w-full h-[36px] pl-8.5 pr-3 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {/* Date Selector */}
                      <button 
                        onClick={() => setShowDateModal(true)}
                        className="h-[36px] px-3 rounded-xl border border-border-default bg-bg-surface text-[12px] font-normal text-text-secondary hover:bg-bg-surface-secondary flex items-center gap-2 cursor-pointer shadow-2xs transition-colors"
                      >
                        <span>01 Sep 2026 - 30 Sep 2026</span>
                        <CalendarIcon size={14} className="text-text-tertiary" />
                      </button>

                      {/* Export Dropdown */}
                      <button 
                        onClick={() => showToast('Exported lead dataset (CSV)')}
                        className="h-[36px] px-3 rounded-xl border border-border-default bg-bg-surface text-[12px] font-normal text-text-secondary hover:bg-bg-surface-secondary flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
                      >
                        <span>Export</span>
                        <ChevronDown size={14} className="text-text-secondary" />
                      </button>

                      {/* Bulk Upload Button */}
                      <button 
                        onClick={() => setShowBulkUploadModal(true)}
                        className="h-[36px] px-3.5 rounded-xl border border-border-default bg-bg-surface text-[12px] font-normal text-text-secondary hover:bg-bg-surface-secondary flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
                      >
                        <Plus size={14} />
                        <span>Bulk Upload</span>
                      </button>

                      {/* Settings Icon */}
                      <button 
                        onClick={() => showToast('Table view settings')}
                        className="w-[36px] h-[36px] rounded-xl border border-border-default bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary flex items-center justify-center cursor-pointer shadow-2xs transition-colors"
                        title="Settings"
                      >
                        <Settings size={15} />
                      </button>

                      {/* Filter Icon */}
                      <button 
                        onClick={() => showToast('Filter criteria open')}
                        className="w-[36px] h-[36px] rounded-xl border border-border-default bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary flex items-center justify-center cursor-pointer shadow-2xs transition-colors"
                        title="Filter"
                      >
                        <Filter size={15} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Socionix Standard Table Container */}
                <div className="overflow-x-auto custom-scrollbar border border-border-default/90 rounded-[20px] bg-bg-surface shadow-2xs">
                  <table className="w-full border-collapse text-left text-[13px] min-w-[1000px]">
                    <thead>
                      <tr className="bg-bg-page/90 border-b border-border-default text-[11px] font-normal text-text-secondary uppercase tracking-widest select-none">
                        <th className="py-3.5 px-4 w-12 text-center">
                          <input type="checkbox" className="rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer" />
                        </th>
                        <th className="py-3.5 px-4 font-normal">Created On</th>
                        <th className="py-3.5 px-4 font-normal text-text-primary">Name</th>
                        <th className="py-3.5 px-4 font-normal">Phone</th>
                        <th className="py-3.5 px-4 font-normal">Business Type</th>
                        <th className="py-3.5 px-4 font-normal">Qualified</th>
                        <th className="py-3.5 px-4 font-normal">City</th>
                        <th className="py-3.5 px-4 font-normal">Product Name</th>
                        <th className="py-3.5 px-4 font-normal text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-default font-normal text-text-secondary">
                      {filteredLeads.map((lead) => (
                        <tr 
                          key={lead.id}
                          onClick={() => setSelectedLead(lead)}
                          className={`group transition-colors cursor-pointer ${
                            lead.hasAlert 
                              ? 'bg-error-container/80 hover:bg-error-container/70 text-rose-950' 
                              : 'hover:bg-bg-surface-secondary/80 bg-bg-surface text-text-secondary'
                          }`}
                        >
                          <td className="py-3.5 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                            <input type="checkbox" className="rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer" />
                          </td>
                          <td className="py-3.5 px-4 font-normal text-text-secondary text-[12px]">{lead.date}</td>
                          <td className="py-3.5 px-4 font-normal text-text-primary text-[13px] group-hover:text-primary transition-colors">{lead.name}</td>
                          <td className="py-3.5 px-4 font-normal">
                            <div className="flex items-center gap-1.5">
                              {lead.hasAlert && (
                                <AlertCircle size={15} className="text-on-error-container shrink-0" />
                              )}
                              <span className={lead.hasAlert ? 'font-normal text-on-error-container' : 'text-text-secondary'}>{lead.phone}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-normal text-text-primary">{lead.businessType}</td>
                          <td className="py-3.5 px-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-normal border ${
                              lead.qualified === 'Yes' 
                                ? 'bg-success-container text-on-success-container border-success/25' 
                                : 'bg-bg-surface-secondary text-text-secondary border-border-default'
                            }`}>
                              {lead.qualified}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-normal text-text-secondary">{lead.city}</td>
                          <td className="py-3.5 px-4 font-normal text-text-primary">{lead.productName}</td>
                          <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center justify-end gap-2">
                              <button 
                                onClick={() => showToast(`View lead insights for ${lead.name}`)}
                                className="text-primary-light hover:text-primary cursor-pointer p-1.5 rounded-lg hover:bg-primary-container transition-colors" 
                                title="Analytics / Pulse"
                              >
                                <TrendingUp size={16} />
                              </button>
                              <button 
                                onClick={() => showToast(`Lead options for ${lead.name}`)}
                                className="text-text-tertiary hover:text-text-secondary cursor-pointer p-1.5 rounded-lg hover:bg-bg-surface-secondary transition-colors" 
                                title="More options"
                              >
                                <MoreHorizontal size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </div>

            </div>

          </div>
        ) : activeNav === 'settings' || activeNav === 'lead-listing' ? (
          settingsSubView === 'customize-fields' ? (
            <div className="flex flex-col gap-6 animate-fade-in max-w-[1440px] mx-auto pb-16 text-text-primary">
              
              {/* Back Header Bar matching media_1791200348661.png */}
              <div className="flex items-center gap-3 pb-3 border-b border-border-default/80">
                <button 
                  onClick={() => setSettingsSubView('main')}
                  className="p-1.5 rounded-xl hover:bg-bg-surface-secondary text-text-secondary transition-colors cursor-pointer"
                  title="Back"
                >
                  <ArrowLeft size={20} />
                </button>
                <h1 className="text-[16px] font-normal text-text-primary tracking-tight uppercase">
                  CUSTOMIZE LISTING FIELDS
                </h1>
              </div>

              {/* 1. BASIC FIELDS SECTION */}
              <div className="flex flex-col gap-3">
                <h2 className="text-[13px] font-normal text-text-secondary uppercase tracking-wider">
                  BASIC FIELDS
                </h2>

                <div className="bg-bg-surface border border-border-default/90 rounded-xl overflow-hidden shadow-2xs">
                  {/* Header Row */}
                  <div className="bg-bg-page/70 border-b border-border-default/80 px-6 py-3.5 flex items-center justify-between font-normal text-[13px] text-text-secondary select-none">
                    <div className="flex items-center gap-4">
                      <input 
                        type="checkbox" 
                        onChange={(e) => {
                          const val = e.target.checked;
                          setBasicFields(basicFields.map(f => ({ ...f, checked: val })));
                        }}
                        className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer" 
                      />
                      <span className="font-normal text-text-primary">Services</span>
                    </div>
                    <span className="font-normal text-text-primary">Email Template</span>
                  </div>

                  {/* Rows */}
                  <div className="divide-y divide-border-default font-normal text-text-primary">
                    {basicFields.map((field) => (
                      <div key={field.id} className="px-6 py-3.5 flex items-center justify-between hover:bg-bg-surface-secondary/40 transition-colors">
                        <div className="flex items-center gap-4">
                          <input 
                            type="checkbox" 
                            checked={field.checked}
                            onChange={(e) => setBasicFields(basicFields.map(f => f.id === field.id ? { ...f, checked: e.target.checked } : f))}
                            className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer" 
                          />
                          <span className="text-[14px] font-normal text-text-primary">{field.name}</span>
                        </div>

                        {/* Email Template Green Toggle Switch matching images */}
                        <button
                          type="button"
                          onClick={() => {
                            const updated = basicFields.map(f => f.id === field.id ? { ...f, emailTemplate: !f.emailTemplate } : f);
                            setBasicFields(updated);
                            showToast(`${field.name} Email Template ${!field.emailTemplate ? 'enabled' : 'disabled'}`);
                          }}
                          className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 ease-in-out cursor-pointer relative shrink-0 ${
                            field.emailTemplate ? 'bg-success' : 'bg-border-default'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-full bg-bg-surface shadow-md transform transition-transform duration-200 ease-in-out ${
                            field.emailTemplate ? 'translate-x-5' : 'translate-x-0'
                          }`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 2. ADVANCED FIELDS SECTION */}
              <div className="flex flex-col gap-3 mt-2">
                <h2 className="text-[13px] font-normal text-text-secondary uppercase tracking-wider">
                  ADVANCED FIELDS
                </h2>

                <div className="bg-bg-surface border border-border-default/90 rounded-xl overflow-hidden shadow-2xs">
                  {/* Header Row */}
                  <div className="bg-bg-page/70 border-b border-border-default/80 px-6 py-3.5 flex items-center justify-between font-normal text-[13px] text-text-secondary select-none">
                    <div className="flex items-center gap-4">
                      <input 
                        type="checkbox" 
                        onChange={(e) => {
                          const val = e.target.checked;
                          setAdvancedFields(advancedFields.map(f => ({ ...f, checked: val })));
                        }}
                        className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer" 
                      />
                      <span className="font-normal text-text-primary">Services</span>
                    </div>
                    <span className="font-normal text-text-primary">Email Template</span>
                  </div>

                  {/* Rows */}
                  <div className="divide-y divide-border-default font-normal text-text-primary">
                    {advancedFields.map((field) => (
                      <div key={field.id} className="px-6 py-3.5 flex items-center justify-between hover:bg-bg-surface-secondary/40 transition-colors">
                        <div className="flex items-center gap-4">
                          <input 
                            type="checkbox" 
                            checked={field.checked}
                            onChange={(e) => setAdvancedFields(advancedFields.map(f => f.id === field.id ? { ...f, checked: e.target.checked } : f))}
                            className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer" 
                          />
                          <span className="text-[14px] font-normal text-text-primary">{field.name}</span>
                        </div>

                        {/* Email Template Green Toggle Switch */}
                        <button
                          type="button"
                          onClick={() => {
                            const updated = advancedFields.map(f => f.id === field.id ? { ...f, emailTemplate: !f.emailTemplate } : f);
                            setAdvancedFields(updated);
                            showToast(`${field.name} Email Template ${!field.emailTemplate ? 'enabled' : 'disabled'}`);
                          }}
                          className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 ease-in-out cursor-pointer relative shrink-0 ${
                            field.emailTemplate ? 'bg-success' : 'bg-border-default'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-full bg-bg-surface shadow-md transform transition-transform duration-200 ease-in-out ${
                            field.emailTemplate ? 'translate-x-5' : 'translate-x-0'
                          }`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. EXTRA FIELDS SECTION */}
              <div className="flex flex-col gap-3 mt-2">
                <h2 className="text-[13px] font-normal text-text-secondary uppercase tracking-wider">
                  EXTRA FIELDS
                </h2>

                <div className="bg-bg-surface border border-border-default/90 rounded-xl overflow-hidden shadow-2xs">
                  {/* Header Row: Services, Visible, Email Template */}
                  <div className="bg-bg-page/70 border-b border-border-default/80 px-6 py-3.5 grid grid-cols-12 items-center font-normal text-[13px] text-text-secondary select-none">
                    <div className="col-span-5 flex items-center gap-4">
                      <input 
                        type="checkbox" 
                        onChange={(e) => {
                          const val = e.target.checked;
                          setExtraFields(extraFields.map(f => ({ ...f, checked: val })));
                        }}
                        className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer" 
                      />
                      <span className="font-normal text-text-primary">Services</span>
                    </div>
                    <div className="col-span-4 font-normal text-text-primary">Visible</div>
                    <div className="col-span-3 font-normal text-text-primary text-right">Email Template</div>
                  </div>

                  {/* Rows */}
                  <div className="divide-y divide-border-default font-normal text-text-primary">
                    {extraFields.map((field) => (
                      <div key={field.id} className="px-6 py-3.5 grid grid-cols-12 items-center hover:bg-bg-surface-secondary/40 transition-colors">
                        
                        {/* Col 1: Checkbox & Name */}
                        <div className="col-span-5 flex items-center gap-4">
                          <input 
                            type="checkbox" 
                            checked={field.checked}
                            onChange={(e) => setExtraFields(extraFields.map(f => f.id === field.id ? { ...f, checked: e.target.checked } : f))}
                            className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer" 
                          />
                          <span className="text-[14px] font-normal text-text-primary">{field.name}</span>
                        </div>

                        {/* Col 2: Visible Blue Toggle + Label matching media_1791200398429.png */}
                        <div className="col-span-4 flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              const updated = extraFields.map(f => f.id === field.id ? { ...f, visible: !f.visible } : f);
                              setExtraFields(updated);
                              showToast(`${field.name} visibility ${!field.visible ? 'Activated' : 'Disabled'}`);
                            }}
                            className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 ease-in-out cursor-pointer relative shrink-0 ${
                              field.visible ? 'bg-primary' : 'bg-border-emphasis'
                            }`}
                          >
                            <div className={`w-5 h-5 rounded-full bg-bg-surface shadow-md transform transition-transform duration-200 ease-in-out ${
                              field.visible ? 'translate-x-5' : 'translate-x-0'
                            }`} />
                          </button>
                          <span className={`text-[13px] ${field.visible ? 'font-normal text-text-primary' : 'font-normal text-text-secondary'}`}>
                            {field.visible ? 'Active' : 'Disabled'}
                          </span>
                        </div>

                        {/* Col 3: Email Template Toggle */}
                        <div className="col-span-3 flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              const updated = extraFields.map(f => f.id === field.id ? { ...f, emailTemplate: !f.emailTemplate } : f);
                              setExtraFields(updated);
                              showToast(`${field.name} Email Template ${!field.emailTemplate ? 'enabled' : 'disabled'}`);
                            }}
                            className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 ease-in-out cursor-pointer relative shrink-0 ${
                              field.emailTemplate ? 'bg-success' : 'bg-border-default'
                            }`}
                          >
                            <div className={`w-5 h-5 rounded-full bg-bg-surface shadow-md transform transition-transform duration-200 ease-in-out ${
                              field.emailTemplate ? 'translate-x-5' : 'translate-x-0'
                            }`} />
                          </button>
                        </div>

                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          ) : settingsSubView === 'lead-stages' ? (
            <div className="flex flex-col gap-6 animate-fade-in max-w-[1440px] mx-auto pb-16 text-text-primary">
              
              {/* Header Bar matching media_1791200755243.png */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-border-default/80">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setSettingsSubView('main')}
                    className="p-1.5 rounded-xl hover:bg-bg-surface-secondary text-text-secondary transition-colors cursor-pointer"
                    title="Back"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <h1 className="text-[16px] font-normal text-text-primary tracking-tight uppercase">
                    LEAD STAGES
                  </h1>
                </div>

                {/* Right Action Buttons */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => showToast('Downloaded Lead Stages sequence (CSV)')}
                    className="h-[38px] px-5 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-md shadow-[#1867FF]/20 transition-all cursor-pointer active:scale-95"
                  >
                    Download
                  </button>

                  <button
                    onClick={() => setShowAddCustomStageModal(true)}
                    className="h-[38px] px-4.5 rounded-xl border border-border-default bg-bg-surface text-text-primary hover:bg-bg-surface-secondary text-[13px] font-normal shadow-2xs transition-colors cursor-pointer"
                  >
                    Add Custom Stage
                  </button>

                  <button
                    onClick={() => showToast('Saved Lead Stages sequence successfully!')}
                    className="h-[38px] px-4.5 rounded-xl border border-border-default bg-bg-surface text-text-primary hover:bg-bg-surface-secondary text-[13px] font-normal shadow-2xs transition-colors cursor-pointer"
                  >
                    Save Sequence
                  </button>
                </div>
              </div>

              {/* Main White Card Container */}
              <div className="bg-bg-surface border border-border-default/90 rounded-xl p-6 shadow-2xs flex flex-col gap-3.5">
                {leadStages.map((stage) => (
                  <div 
                    key={stage.id}
                    className="border border-border-default/90 rounded-xl px-5 py-4 flex items-center justify-between hover:border-primary/30 transition-all bg-bg-surface shadow-2xs group"
                  >
                    {/* Left: Drag Grip + Name + Default Badge */}
                    <div className="flex items-center gap-4 min-w-[200px]">
                      <div className="text-text-tertiary group-hover:text-text-tertiary cursor-grab active:cursor-grabbing">
                        <svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor">
                          <circle cx="4" cy="3" r="1.5" />
                          <circle cx="8" cy="3" r="1.5" />
                          <circle cx="4" cy="8" r="1.5" />
                          <circle cx="8" cy="8" r="1.5" />
                          <circle cx="4" cy="13" r="1.5" />
                          <circle cx="8" cy="13" r="1.5" />
                        </svg>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[14px] font-normal text-text-primary">{stage.name}</span>
                        {stage.isDefault && (
                          <span className="bg-primary-container text-primary border border-primary-container text-[11px] font-normal px-2 py-0.5 rounded-full">
                            Default
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Middle: Sub-statuses */}
                    <div className="flex-1 px-6 text-[14px] font-normal text-text-secondary">
                      {stage.statuses}
                    </div>

                    {/* Right: Color Swatch + Color Name + Menu */}
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-5 h-5 rounded-md ${stage.colorBg}`} />
                        <span className="text-[14px] font-normal text-text-primary">{stage.colorName}</span>
                      </div>

                      {stage.hasMenu && (
                        <button 
                          onClick={() => showToast(`Stage options for ${stage.name}`)}
                          className="ml-4 text-text-secondary hover:text-text-primary p-1 rounded-lg hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                        >
                          <MoreVertical size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ) : settingsSubView === 'masters' ? (
            <div className="flex flex-col gap-6 animate-fade-in max-w-[1440px] mx-auto pb-16 text-text-primary">
              
              {/* Back Header Bar matching media_1791200900719.png */}
              <div className="flex items-center gap-3 pb-3 border-b border-border-default/80">
                <button 
                  onClick={() => setSettingsSubView('main')}
                  className="p-1.5 rounded-xl hover:bg-bg-surface-secondary text-text-secondary transition-colors cursor-pointer"
                  title="Back"
                >
                  <ArrowLeft size={20} />
                </button>
                <h1 className="text-[16px] font-normal text-text-primary tracking-tight uppercase">
                  MASTER DATA MANAGEMENT
                </h1>
              </div>

              {/* Master Collection Selection Dropdown */}
              <div className="relative max-w-full">
                <div 
                  onClick={() => setIsMasterDropdownOpen(!isMasterDropdownOpen)}
                  className="w-full h-[44px] px-4 rounded-xl border border-border-default/90 bg-bg-surface text-[14px] font-normal text-text-secondary flex items-center justify-between shadow-2xs cursor-pointer hover:border-primary/40 transition-all select-none"
                >
                  <span className={selectedMasterCollection ? 'text-text-primary font-normal' : 'text-text-tertiary font-normal'}>
                    {selectedMasterCollection || 'Select Master Collection'}
                  </span>
                  <ChevronDown size={16} className={`text-text-tertiary transition-transform duration-200 ${isMasterDropdownOpen ? 'rotate-180' : ''}`} />
                </div>

                {/* Dropdown Options Box matching media_1791200907476.png */}
                {isMasterDropdownOpen && (
                  <div className="absolute top-[50px] left-0 right-0 z-30 bg-bg-surface border border-border-default/90 rounded-xl shadow-xl overflow-hidden flex flex-col animate-fade-in divide-y divide-border-default">
                    <div 
                      onClick={() => {
                        setSelectedMasterCollection('');
                        setIsMasterDropdownOpen(false);
                      }}
                      className={`px-5 py-3 text-[13px] font-normal transition-colors cursor-pointer ${
                        selectedMasterCollection === '' ? 'bg-sky-50/80 text-sky-900 font-normal' : 'hover:bg-bg-surface-secondary text-text-secondary'
                      }`}
                    >
                      - - Select - -
                    </div>

                    {['Communication Mediums', 'Engagement Types', 'Priorities', 'Colors'].map((collection) => (
                      <div
                        key={collection}
                        onClick={() => {
                          setSelectedMasterCollection(collection);
                          setIsMasterDropdownOpen(false);
                          showToast(`Loaded ${collection} master dataset`);
                        }}
                        className={`px-5 py-3 text-[13px] font-normal transition-colors cursor-pointer ${
                          selectedMasterCollection === collection ? 'bg-sky-50/80 text-primary font-normal' : 'hover:bg-bg-surface-secondary text-text-primary'
                        }`}
                      >
                        {collection}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Collection Content (When a collection is selected) */}
              {selectedMasterCollection && (
                <div className="flex flex-col gap-4 animate-fade-in">
                  
                  {/* Download Button matching media_1791200916976.png */}
                  <div>
                    <button
                      onClick={() => showToast(`Downloaded ${selectedMasterCollection} master data (CSV)`)}
                      className="h-[36px] px-4 rounded-lg bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-md shadow-[#1867FF]/20 transition-all cursor-pointer"
                    >
                      Download
                    </button>
                  </div>

                  {/* Main White Card Container */}
                  <div className="bg-bg-surface border border-border-default/90 rounded-xl p-6 shadow-2xs flex flex-col gap-4">
                    
                    {/* Header inside Card */}
                    <div className="flex items-center justify-between border-b border-border-default pb-3.5">
                      <h2 className="text-[16px] font-normal text-text-primary tracking-tight">
                        {selectedMasterCollection}
                      </h2>

                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => {
                            const newObj = { name: 'new item', hex: selectedMasterCollection === 'Priorities' || selectedMasterCollection === 'Colors' ? '#1867FF' : undefined };
                            const newArr = [...(masterItemsData[selectedMasterCollection] || []), newObj];
                            setMasterItemsData({ ...masterItemsData, [selectedMasterCollection]: newArr });
                            showToast(`Added new item to ${selectedMasterCollection}`);
                          }}
                          className="h-[32px] px-3.5 rounded-lg bg-primary hover:bg-primary-dark text-white text-[12px] font-normal transition-colors cursor-pointer shadow-2xs"
                        >
                          Add New
                        </button>

                        {(selectedMasterCollection === 'Communication Mediums' || selectedMasterCollection === 'Engagement Types') && (
                          <button
                            onClick={() => showToast(`Bulk Add dialog for ${selectedMasterCollection}`)}
                            className="h-[32px] px-3.5 rounded-lg border border-primary/40 bg-bg-surface text-primary hover:bg-primary-container/60 text-[12px] font-normal transition-colors cursor-pointer"
                          >
                            Bulk Add
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Master Items List */}
                    <div className="flex flex-col gap-3.5 pt-1">
                      {(masterItemsData[selectedMasterCollection] || []).map((item, idx) => (
                        <div 
                          key={idx}
                          className="border border-border-default/90 rounded-xl p-4 flex items-center justify-between gap-3.5 bg-bg-surface shadow-2xs hover:border-primary/30 transition-all"
                        >
                          {/* Item Input Box */}
                          <div className="flex-1">
                            <input 
                              type="text"
                              value={item.name}
                              onChange={(e) => {
                                const newArr = [...(masterItemsData[selectedMasterCollection] || [])];
                                newArr[idx] = { ...newArr[idx], name: e.target.value };
                                setMasterItemsData({ ...masterItemsData, [selectedMasterCollection]: newArr });
                              }}
                              className="w-full h-[40px] px-4 rounded-xl border border-border-default bg-bg-surface text-[14px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            />
                          </div>

                          {/* Optional Color Swatch & Hex Code Input Box (For Priorities & Colors) */}
                          {item.hex !== undefined && (
                            <div className="flex items-center gap-2.5">
                              {/* Color Swatch Preview */}
                              <div 
                                className="w-5 h-5 rounded-md shrink-0 border border-border-default/80 shadow-2xs"
                                style={{ backgroundColor: item.hex }}
                              />
                              {/* Hex Input */}
                              <input 
                                type="text"
                                value={item.hex}
                                onChange={(e) => {
                                  const newArr = [...(masterItemsData[selectedMasterCollection] || [])];
                                  newArr[idx] = { ...newArr[idx], hex: e.target.value };
                                  setMasterItemsData({ ...masterItemsData, [selectedMasterCollection]: newArr });
                                }}
                                className="w-[110px] h-[40px] px-3 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary uppercase transition-all"
                              />
                            </div>
                          )}

                          {/* Save & Delete Action Buttons matching screenshots */}
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              onClick={() => showToast(`Saved "${item.name}" in ${selectedMasterCollection}`)}
                              className="h-[34px] px-3.5 rounded-lg border border-border-default bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary text-[12px] font-normal transition-colors cursor-pointer shadow-2xs"
                            >
                              Save
                            </button>

                            <button
                              onClick={() => {
                                const newArr = (masterItemsData[selectedMasterCollection] || []).filter((_, i) => i !== idx);
                                setMasterItemsData({ ...masterItemsData, [selectedMasterCollection]: newArr });
                                showToast(`Deleted item from ${selectedMasterCollection}`);
                              }}
                              className="h-[34px] px-3.5 rounded-lg border border-primary text-primary-light hover:bg-primary-container text-[12px] font-normal transition-colors cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>

                </div>
              )}

            </div>
          ) : (
            <div className="flex flex-col gap-6 animate-fade-in max-w-[1440px] mx-auto pb-16 text-text-primary">
              
              {/* Settings Branded Header */}
              <div className="flex items-center justify-between gap-4 pb-2 border-b border-border-default/80">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#1867FF] to-blue-500 text-white flex items-center justify-center shadow-md shadow-[#1867FF]/20">
                    <Settings size={22} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h1 className="text-[24px] font-normal text-text-primary leading-tight tracking-tight">Mint360 Settings</h1>
                      <span className="bg-primary-container text-primary border border-primary/25 text-[11px] font-normal px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        Configuration
                      </span>
                    </div>
                    <p className="text-[12px] text-text-secondary font-normal mt-0.5">
                      Configure dealership lead listings, pipeline stages, custom fields, and system masters.
                    </p>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    if (setActiveNav) setActiveNav('leads');
                    else setInternalActiveNav('leads');
                  }}
                  className="h-[38px] px-4 rounded-xl border border-border-default bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary text-[13px] font-normal flex items-center gap-2 cursor-pointer shadow-2xs transition-colors"
                >
                  <ArrowLeft size={15} />
                  <span>Back to Leads</span>
                </button>
              </div>

              {/* LEAD LISTING SETTINGS SECTION (MATCHING media_1791200204230.png 100%) */}
              <div className="flex flex-col gap-4 mt-2">
                <h2 className="text-[13px] font-normal text-text-secondary uppercase tracking-wider">
                  LEAD LISTING
                </h2>

                {/* 3 Option Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  
                  {/* Card 1: Customize Listing Field */}
                  <div 
                    onClick={() => setSettingsSubView('customize-fields')}
                    className="bg-bg-surface border border-border-default/90 rounded-xl p-5 shadow-2xs hover:shadow-md hover:border-primary/40 transition-all flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5">
                      <LayoutGrid className="w-6 h-6 text-primary shrink-0" strokeWidth={2.2} />
                      <span className="text-[14px] font-normal text-text-primary group-hover:text-primary transition-colors">
                        Customize Listing Field
                      </span>
                    </div>
                    <ChevronRight size={18} className="text-text-primary group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
                  </div>

                  {/* Card 2: Lead Stages */}
                  <div 
                    onClick={() => setSettingsSubView('lead-stages')}
                    className="bg-bg-surface border border-border-default/90 rounded-xl p-5 shadow-2xs hover:shadow-md hover:border-primary/40 transition-all flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5">
                      <FileText className="w-6 h-6 text-primary shrink-0" strokeWidth={2.2} />
                      <span className="text-[14px] font-normal text-text-primary group-hover:text-primary transition-colors">
                        Lead Stages
                      </span>
                    </div>
                    <ChevronRight size={18} className="text-text-primary group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
                  </div>

                  {/* Card 3: Masters */}
                  <div 
                    onClick={() => setSettingsSubView('masters')}
                    className="bg-bg-surface border border-border-default/90 rounded-xl p-5 shadow-2xs hover:shadow-md hover:border-primary/40 transition-all flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5">
                      <FileText className="w-6 h-6 text-primary shrink-0" strokeWidth={2.2} />
                      <span className="text-[14px] font-normal text-text-primary group-hover:text-primary transition-colors">
                        Masters
                      </span>
                    </div>
                    <ChevronRight size={18} className="text-text-primary group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
                  </div>

                </div>
              </div>

            </div>
          )
        ) : (
          <div className="flex flex-col gap-6 animate-fade-in max-w-[1440px] mx-auto pb-16">
              
              {/* LEAD SUMMARY METRICS CARDS (TOTAL LEADS, OPEN LEADS, IN-DISCUSSION, CLOSED LEADS) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* Total Leads Card */}
                <div 
                  onClick={() => {
                    setCardStatusFilter('all');
                    showToast('Showing all leads');
                  }}
                  className={`rounded-[20px] p-5 transition-all flex flex-col justify-between gap-3 group cursor-pointer ${
                    cardStatusFilter === 'all'
                      ? 'bg-primary-container/50 border-2 border-primary ring-2 ring-primary/20 shadow-md'
                      : 'bg-bg-surface border border-border-default/90 hover:border-primary/40 shadow-2xs hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-normal text-text-secondary uppercase tracking-wider">Total Leads</span>
                    <div className="w-10 h-10 rounded-xl bg-primary-container text-primary flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Users size={19} />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[25px] font-normal text-text-primary tracking-tight">1,284</span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-normal text-success-dark bg-success-container px-2 py-0.5 rounded-md">
                      <TrendingUp size={12} />
                      +12.4%
                    </span>
                  </div>
                  <div className="text-[12px] text-text-tertiary font-normal border-t border-border-default pt-2.5 flex items-center justify-between">
                    <span>All Channels</span>
                  </div>
                </div>

                {/* Open Leads Card */}
                <div 
                  onClick={() => {
                    setCardStatusFilter(cardStatusFilter === 'open' ? 'all' : 'open');
                    showToast(cardStatusFilter === 'open' ? 'Showing all leads' : 'Filtering by Open leads');
                  }}
                  className={`rounded-[20px] p-5 transition-all flex flex-col justify-between gap-3 group cursor-pointer ${
                    cardStatusFilter === 'open'
                      ? 'bg-primary-container/50 border-2 border-primary ring-2 ring-primary/20 shadow-md'
                      : 'bg-bg-surface border border-border-default/90 hover:border-primary/40 shadow-2xs hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-normal text-text-secondary uppercase tracking-wider">Open Leads</span>
                    <div className="w-10 h-10 rounded-xl bg-warning-container text-on-warning-container flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Clock size={19} />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[25px] font-normal text-text-primary tracking-tight">542</span>
                    <span className="text-[11px] font-normal text-on-warning-container bg-warning-container px-2 py-0.5 rounded-md">
                      New
                    </span>
                  </div>
                  <div className="text-[12px] text-text-tertiary font-normal border-t border-border-default pt-2.5 flex items-center justify-between">
                    <span>Action Required</span>
                  </div>
                </div>

                {/* In-discussion Leads Card */}
                <div 
                  onClick={() => {
                    setCardStatusFilter(cardStatusFilter === 'in-discussion' ? 'all' : 'in-discussion');
                    showToast(cardStatusFilter === 'in-discussion' ? 'Showing all leads' : 'Filtering by In-discussion leads');
                  }}
                  className={`rounded-[20px] p-5 transition-all flex flex-col justify-between gap-3 group cursor-pointer ${
                    cardStatusFilter === 'in-discussion'
                      ? 'bg-primary-container/50 border-2 border-primary ring-2 ring-primary/20 shadow-md'
                      : 'bg-bg-surface border border-border-default/90 hover:border-primary/40 shadow-2xs hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-normal text-text-secondary uppercase tracking-wider">In-discussion</span>
                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <MessageSquare size={19} />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[25px] font-normal text-text-primary tracking-tight">318</span>
                    <span className="text-[11px] font-normal text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md">
                      In Progress
                    </span>
                  </div>
                  <div className="text-[12px] text-text-tertiary font-normal border-t border-border-default pt-2.5 flex items-center justify-between">
                    <span>Negotiations</span>
                  </div>
                </div>

                {/* Closed Leads Card */}
                <div 
                  onClick={() => {
                    setCardStatusFilter(cardStatusFilter === 'closed' ? 'all' : 'closed');
                    showToast(cardStatusFilter === 'closed' ? 'Showing all leads' : 'Filtering by Closed leads');
                  }}
                  className={`rounded-[20px] p-5 transition-all flex flex-col justify-between gap-3 group cursor-pointer ${
                    cardStatusFilter === 'closed'
                      ? 'bg-primary-container/50 border-2 border-primary ring-2 ring-primary/20 shadow-md'
                      : 'bg-bg-surface border border-border-default/90 hover:border-primary/40 shadow-2xs hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-normal text-text-secondary uppercase tracking-wider">Closed Leads</span>
                    <div className="w-10 h-10 rounded-xl bg-success-container text-success-dark flex items-center justify-center group-hover:scale-105 transition-transform">
                      <CheckCircle2 size={19} />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[25px] font-normal text-text-primary tracking-tight">424</span>
                    <span className="text-[11px] font-normal text-on-success-container bg-success-container px-2 py-0.5 rounded-md">
                      Converted
                    </span>
                  </div>
                  <div className="text-[12px] text-text-tertiary font-normal border-t border-border-default pt-2.5 flex items-center justify-between">
                    <span>Finalized</span>
                  </div>
                </div>

              </div>

              <div className="bg-bg-surface border border-border-default/90 rounded-[20px] p-6 shadow-2xs flex flex-col gap-5">
                
                {/* Top Control Bar Header (Redesigned 2-Row Layout - No Whitespace Gaps) */}
                <div className="flex flex-col gap-4 pb-2">
                  {/* Row 1: Title & Subtitle on left, Primary Add Lead CTA on right */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border-default">
                    <div>
                      <h1 className="text-[24px] leading-[30px] font-normal text-text-primary capitalize tracking-tight">
                        {activeNav === 'lead-listing' ? 'Lead Listing' : activeNav.replace('-', ' ')}
                      </h1>
                      <p className="text-[12px] text-text-secondary font-normal mt-0.5">
                        Manage and track incoming dealership inquiries and lead allocations.
                      </p>
                    </div>

                    {/* Add Lead CTA Button (Socionix Blue Theme) */}
                    <button 
                      onClick={() => setShowAddLeadModal(true)}
                      className="h-[38px] px-4.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal flex items-center gap-1.5 shadow-md shadow-[#1867FF]/20 active:scale-95 transition-all cursor-pointer shrink-0 self-start sm:self-auto"
                    >
                      <Plus size={15} />
                      <span>Add Lead</span>
                    </button>
                  </div>

                  {/* Row 2: Search on left, Filters & Bulk Upload Controls on right */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {/* Search Input */}
                    <div className="relative flex-1 min-w-[200px] max-w-[300px]">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-tertiary" />
                      <input
                        type="text"
                        placeholder="Search leads..."
                        value={tableSearch}
                        onChange={(e) => setTableSearch(e.target.value)}
                        className="w-full h-[36px] pl-8.5 pr-3 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {/* Date Selector */}
                      <button 
                        onClick={() => setShowDateModal(true)}
                        className="h-[36px] px-3 rounded-xl border border-border-default bg-bg-surface text-[12px] font-normal text-text-secondary hover:bg-bg-surface-secondary flex items-center gap-2 cursor-pointer shadow-2xs transition-colors"
                      >
                        <span>01 Sep 2026 - 30 Sep 2026</span>
                        <CalendarIcon size={14} className="text-text-tertiary" />
                      </button>

                      {/* Export Dropdown */}
                      <button 
                        onClick={() => showToast('Exported lead dataset (CSV)')}
                        className="h-[36px] px-3 rounded-xl border border-border-default bg-bg-surface text-[12px] font-normal text-text-secondary hover:bg-bg-surface-secondary flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
                      >
                        <span>Export</span>
                        <ChevronDown size={14} className="text-text-secondary" />
                      </button>

                      {/* Bulk Upload Button */}
                      <button 
                        onClick={() => setShowBulkUploadModal(true)}
                        className="h-[36px] px-3.5 rounded-xl border border-border-default bg-bg-surface text-[12px] font-normal text-text-secondary hover:bg-bg-surface-secondary flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
                      >
                        <Plus size={14} />
                        <span>Bulk Upload</span>
                      </button>

                      {/* Settings Icon */}
                      <button 
                        onClick={() => showToast('Table view settings')}
                        className="w-[36px] h-[36px] rounded-xl border border-border-default bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary flex items-center justify-center cursor-pointer shadow-2xs transition-colors"
                        title="Settings"
                      >
                        <Settings size={15} />
                      </button>

                      {/* Filter Icon */}
                      <button 
                        onClick={() => showToast('Filter criteria open')}
                        className="w-[36px] h-[36px] rounded-xl border border-border-default bg-bg-surface text-text-secondary hover:bg-bg-surface-secondary flex items-center justify-center cursor-pointer shadow-2xs transition-colors"
                        title="Filter"
                      >
                        <Filter size={15} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Socionix Standard Table Container */}
                <div className="overflow-x-auto custom-scrollbar border border-border-default/90 rounded-[20px] bg-bg-surface shadow-2xs">
                  <table className="w-full border-collapse text-left text-[13px] min-w-[1000px]">
                    <thead>
                      <tr className="bg-bg-page/90 border-b border-border-default text-[11px] font-normal text-text-secondary uppercase tracking-widest select-none">
                        <th className="py-3.5 px-4 w-12 text-center">
                          <input type="checkbox" className="rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer" />
                        </th>
                        <th className="py-3.5 px-4 font-normal">Created On</th>
                        <th className="py-3.5 px-4 font-normal text-text-primary">Name</th>
                        <th className="py-3.5 px-4 font-normal">Phone</th>
                        <th className="py-3.5 px-4 font-normal">Business Type</th>
                        <th className="py-3.5 px-4 font-normal">Qualified</th>
                        <th className="py-3.5 px-4 font-normal">City</th>
                        <th className="py-3.5 px-4 font-normal">Product Name</th>
                        <th className="py-3.5 px-4 font-normal text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-default font-normal text-text-secondary">
                      {filteredLeads.map((lead) => (
                        <tr 
                          key={lead.id}
                          onClick={() => setSelectedLead(lead)}
                          className={`group transition-colors cursor-pointer ${
                            lead.hasAlert 
                              ? 'bg-error-container/80 hover:bg-error-container/70 text-rose-950' 
                              : 'hover:bg-bg-surface-secondary/80 bg-bg-surface text-text-secondary'
                          }`}
                        >
                          <td className="py-3.5 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                            <input type="checkbox" className="rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer" />
                          </td>
                          <td className="py-3.5 px-4 font-normal text-text-secondary text-[12px]">{lead.date}</td>
                          <td className="py-3.5 px-4 font-normal text-text-primary text-[13px] group-hover:text-primary transition-colors">{lead.name}</td>
                          <td className="py-3.5 px-4 font-normal">
                            <div className="flex items-center gap-1.5">
                              {lead.hasAlert && (
                                <AlertCircle size={15} className="text-on-error-container shrink-0" />
                              )}
                              <span className={lead.hasAlert ? 'font-normal text-on-error-container' : 'text-text-secondary'}>{lead.phone}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-normal text-text-primary">{lead.businessType}</td>
                          <td className="py-3.5 px-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-normal border ${
                              lead.qualified === 'Yes' 
                                ? 'bg-success-container text-on-success-container border-success/25' 
                                : 'bg-bg-surface-secondary text-text-secondary border-border-default'
                            }`}>
                              {lead.qualified}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-normal text-text-secondary">{lead.city}</td>
                          <td className="py-3.5 px-4 font-normal text-text-primary">{lead.productName}</td>
                          <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center justify-end gap-2">
                              <button 
                                onClick={() => showToast(`View lead insights for ${lead.name}`)}
                                className="text-primary-light hover:text-primary cursor-pointer p-1.5 rounded-lg hover:bg-primary-container transition-colors" 
                                title="Analytics / Pulse"
                              >
                                <TrendingUp size={16} />
                              </button>
                              <button 
                                onClick={() => showToast(`Lead options for ${lead.name}`)}
                                className="text-text-tertiary hover:text-text-secondary cursor-pointer p-1.5 rounded-lg hover:bg-bg-surface-secondary transition-colors" 
                                title="More options"
                              >
                                <MoreHorizontal size={16} />
                              </button>
                            </div>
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

      </div>

      {/* DATE RANGE SELECTION MODAL (MATCHING SOCIONIX & media_1791193126793.png 100%) */}
      {showDateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-bg-surface border border-border-default/90 shadow-2xl rounded-xl w-full max-w-2xl overflow-hidden flex flex-col">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-border-default flex items-center justify-between shrink-0 bg-bg-surface">
              <h3 className="text-[16px] font-normal text-text-primary tracking-tight">
                Select Date Range
              </h3>
              <button 
                onClick={() => setShowDateModal(false)}
                className="text-text-tertiary hover:text-text-secondary transition-colors cursor-pointer p-1 rounded-lg hover:bg-bg-surface-secondary"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body: 2 Columns */}
            <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-border-default bg-bg-surface">
              
              {/* Left Column: Presets Sidebar */}
              <div className="md:col-span-4 p-4 flex flex-col gap-1.5 bg-bg-page/50">
                <span className="text-[11px] font-normal uppercase tracking-wider text-text-tertiary px-3 mb-1">Presets</span>
                {[
                  { id: 'Last 7 Days', label: 'Last 7 Days', from: '25 Sep 2026', to: '01 Oct 2026', range: { start: 25, end: 30 } },
                  { id: 'Last 14 Days', label: 'Last 14 Days', from: '18 Sep 2026', to: '01 Oct 2026', range: { start: 18, end: 30 } },
                  { id: 'This Month', label: 'This Month', from: '01 Oct 2026', to: '05 Oct 2026', range: { start: 1, end: 5 } },
                  { id: 'Last Month', label: 'Last Month', from: '01 Sep 2026', to: '30 Sep 2026', range: { start: 1, end: 30 } },
                  { id: 'Reset', label: 'Reset', from: '01 Oct 2026', to: '05 Oct 2026', range: { start: 1, end: 5 } }
                ].map((preset) => {
                  const isActive = selectedPreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => {
                        setSelectedPreset(preset.id);
                        setSelectedFromDate(preset.from);
                        setSelectedToDate(preset.to);
                        setCalendarRange(preset.range);
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-left text-[13px] font-normal transition-all cursor-pointer flex items-center justify-between ${
                        isActive 
                          ? 'bg-primary text-white shadow-md shadow-[#1867FF]/20' 
                          : 'text-text-secondary hover:bg-border-default/60 hover:text-text-primary'
                      }`}
                    >
                      <span>{preset.label}</span>
                      {isActive && <Check size={16} className="text-white shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Interactive Calendar & Date Inputs */}
              <div className="md:col-span-8 p-5 flex flex-col gap-4">
                
                {/* Month Navigator Header */}
                <div className="flex items-center justify-between pb-2 border-b border-border-default">
                  <button className="p-1.5 rounded-lg hover:bg-bg-surface-secondary text-text-secondary transition-colors cursor-pointer">
                    <ChevronLeft size={18} />
                  </button>
                  <span className="text-[14px] font-normal text-text-primary tracking-wide">
                    {calendarMonth}
                  </span>
                  <button className="p-1.5 rounded-lg hover:bg-bg-surface-secondary text-primary transition-colors cursor-pointer">
                    <ChevronRight size={18} />
                  </button>
                </div>

                {/* Days of Week */}
                <div className="grid grid-cols-7 text-center">
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                    <span key={d} className="text-[12px] font-normal text-text-tertiary py-1">
                      {d}
                    </span>
                  ))}
                </div>

                {/* Calendar Days Grid */}
                <div className="grid grid-cols-7 gap-1 text-center">
                  {/* Empty cells for offset */}
                  <div className="h-9"></div>
                  <div className="h-9"></div>
                  <div className="h-9"></div>

                  {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                    const isStart = day === calendarRange.start;
                    const isEnd = day === calendarRange.end;
                    const isInRange = day >= calendarRange.start && day <= calendarRange.end;

                    let dayStyle = 'text-text-secondary hover:bg-bg-surface-secondary font-normal rounded-lg';
                    if (isStart || isEnd) {
                      dayStyle = 'bg-primary text-white font-normal rounded-lg shadow-sm shadow-[#1867FF]/30';
                    } else if (isInRange) {
                      dayStyle = 'bg-primary-container text-primary font-normal rounded-md';
                    }

                    return (
                      <button
                        key={day}
                        onClick={() => {
                          if (day < calendarRange.start) {
                            setCalendarRange({ start: day, end: calendarRange.end });
                            setSelectedFromDate(`${day < 10 ? '0' + day : day} Oct 2026`);
                          } else {
                            setCalendarRange({ start: calendarRange.start, end: day });
                            setSelectedToDate(`${day < 10 ? '0' + day : day} Oct 2026`);
                          }
                        }}
                        className={`h-9 flex items-center justify-center text-[13px] transition-all cursor-pointer ${dayStyle}`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>

                {/* From / To Selected Date Indicator */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border-default mt-2">
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] font-normal text-text-secondary uppercase">From</span>
                    <div className="px-3 py-1.5 bg-bg-page border border-border-default rounded-xl text-[12px] font-normal text-text-primary">
                      {selectedFromDate}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] font-normal text-text-secondary uppercase">To</span>
                    <div className="px-3 py-1.5 bg-bg-page border border-border-default rounded-xl text-[12px] font-normal text-text-primary">
                      {selectedToDate}
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 bg-bg-page border-t border-border-default flex items-center justify-between shrink-0">
              <span className="text-[12px] font-normal text-text-secondary">
                Selected: <strong className="text-text-primary">{selectedFromDate}</strong> to <strong className="text-text-primary">{selectedToDate}</strong>
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowDateModal(false)}
                  className="px-4 py-2 rounded-xl border border-border-default bg-bg-surface text-text-secondary text-[13px] font-normal hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDateRange(`${selectedFromDate} - ${selectedToDate}`);
                    setShowDateModal(false);
                    showToast(`Applied date filter: ${selectedFromDate} - ${selectedToDate}`);
                  }}
                  className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-md shadow-[#1867FF]/20 transition-all cursor-pointer"
                >
                  Apply
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* CREATE A NEW LEAD MODAL (MATCHING IMAGE 100%) */}
      {showAddLeadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-bg-surface border border-border-default/90 shadow-2xl rounded-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-border-default flex items-center justify-between shrink-0 bg-bg-surface">
              <h3 className="text-[16px] font-normal text-text-primary tracking-wide">
                CREATE A NEW LEAD
              </h3>
              <button 
                onClick={() => setShowAddLeadModal(false)}
                className="text-text-tertiary hover:text-text-secondary transition-colors cursor-pointer p-1 rounded-lg hover:bg-bg-surface-secondary"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Form Body - Scrollable */}
            <form onSubmit={handleCreateLead} className="flex-1 overflow-y-auto custom-scrollbar p-6 flex flex-col gap-4">
              
              {/* Business Type * */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-normal text-text-primary">
                  Business Type <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <select
                    value={newLeadForm.businessType}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, businessType: e.target.value })}
                    className="w-full h-[42px] px-3.5 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer"
                  >
                    <option value="Sales">Sales</option>
                    <option value="Pre-Owned">Pre-Owned</option>
                    <option value="Service">Service</option>
                    <option value="Finance">Finance</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                </div>
              </div>

              {/* Dealer * */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-normal text-text-primary">
                  Dealer <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <select
                    value={newLeadForm.dealer}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, dealer: e.target.value })}
                    className="w-full h-[42px] px-3.5 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Enter Dealer</option>
                    <option value="Sai Service">Sai Service</option>
                    <option value="JSB Bajaj">JSB Bajaj</option>
                    <option value="Triumph Imphal">Triumph Imphal</option>
                    <option value="Malpani Bajaj">Malpani Bajaj</option>
                    <option value="Apex Motors">Apex Motors</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                </div>
              </div>

              {/* First Name * */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-normal text-text-primary">
                  First Name <span className="text-error">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter First Name"
                  value={newLeadForm.firstName}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, firstName: e.target.value })}
                  className="w-full h-[42px] px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary placeholder:font-normal outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  required
                />
              </div>

              {/* Middle Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-normal text-text-primary">
                  Middle Name
                </label>
                <input
                  type="text"
                  placeholder="Enter Middle Name"
                  value={newLeadForm.middleName}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, middleName: e.target.value })}
                  className="w-full h-[42px] px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary placeholder:font-normal outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>

              {/* Last Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-normal text-text-primary">
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Enter Last Name"
                  value={newLeadForm.lastName}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, lastName: e.target.value })}
                  className="w-full h-[42px] px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary placeholder:font-normal outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-normal text-text-primary">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter Email"
                  value={newLeadForm.email}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, email: e.target.value })}
                  className="w-full h-[42px] px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary placeholder:font-normal outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>

              {/* Phone * */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-normal text-text-primary">
                  Phone <span className="text-error">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="Enter Phone"
                  value={newLeadForm.phone}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, phone: e.target.value })}
                  className="w-full h-[42px] px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary placeholder:font-normal outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  required
                />
              </div>

              {/* Lead Source * */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-normal text-text-primary">
                  Lead Source <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <select
                    value={newLeadForm.leadSource}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, leadSource: e.target.value })}
                    className="w-full h-[42px] px-3.5 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer"
                  >
                    <option value="Walk In">Walk In</option>
                    <option value="Website">Website</option>
                    <option value="Google">Google</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Hyperlocal">Hyperlocal</option>
                    <option value="Online Booking">Online Booking</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                </div>
              </div>

              {/* Modal Footer / Actions */}
              <div className="pt-4 mt-2 border-t border-border-default flex items-center justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowAddLeadModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-border-default text-text-secondary text-[13px] font-normal hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-md shadow-[#1867FF]/20 transition-all cursor-pointer active:scale-95"
                >
                  Create Lead
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* BULK UPLOAD MODAL (MATCHING SOCIONIX & media_1791193150833.png 100%) */}
      {showBulkUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-bg-surface border border-border-default/90 shadow-2xl rounded-xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-border-default flex items-center justify-between shrink-0 bg-bg-surface">
              <h3 className="text-[16px] font-normal text-text-primary tracking-tight">
                Bulk Upload
              </h3>
              <button 
                onClick={() => setShowBulkUploadModal(false)}
                className="text-text-tertiary hover:text-text-secondary transition-colors cursor-pointer p-1 rounded-lg hover:bg-bg-surface-secondary"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              
              {/* Dropdown Filters Row (3 Column Grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Lead Platform */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-normal text-text-secondary">
                    Lead Platform <span className="text-error">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={bulkUploadForm.platform}
                      onChange={(e) => setBulkUploadForm({ ...bulkUploadForm, platform: e.target.value })}
                      className="w-full h-[40px] px-3.5 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer shadow-2xs"
                    >
                      <option value="">Select Platform</option>
                      <option value="Meta Ads">Meta Ads</option>
                      <option value="Google Ads">Google Ads</option>
                      <option value="Offline">Offline</option>
                      <option value="Partner Portal">Partner Portal</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                  </div>
                </div>

                {/* Lead Source */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-normal text-text-secondary">
                    Lead Source <span className="text-error">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={bulkUploadForm.source}
                      onChange={(e) => setBulkUploadForm({ ...bulkUploadForm, source: e.target.value })}
                      className="w-full h-[40px] px-3.5 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer shadow-2xs"
                    >
                      <option value="">Select Source</option>
                      <option value="Walk In">Walk In</option>
                      <option value="Website">Website</option>
                      <option value="Facebook">Facebook</option>
                      <option value="Hyperlocal">Hyperlocal</option>
                      <option value="Online Booking">Online Booking</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                  </div>
                </div>

                {/* Lead Sub Source */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-normal text-text-secondary">
                    Lead Sub Source <span className="text-error">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={bulkUploadForm.subSource}
                      onChange={(e) => setBulkUploadForm({ ...bulkUploadForm, subSource: e.target.value })}
                      className="w-full h-[40px] px-3.5 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer shadow-2xs"
                    >
                      <option value="">Select Sub Source</option>
                      <option value="Campaign Oct 2026">Campaign Oct 2026</option>
                      <option value="Organic Search">Organic Search</option>
                      <option value="Direct Referral">Direct Referral</option>
                      <option value="In-Store Banner">In-Store Banner</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                  </div>
                </div>

              </div>

              {/* Sample File Download Link */}
              <div className="flex justify-end">
                <button 
                  type="button"
                  onClick={() => showToast('Sample bulk upload Excel template downloaded')}
                  className="inline-flex items-center gap-1.5 text-[12px] font-normal text-primary hover:underline cursor-pointer"
                >
                  <Download size={14} />
                  <span>Download sample file</span>
                </button>
              </div>

              {/* Drag & Drop File Container */}
              <div className="relative border-2 border-dashed border-primary/25 bg-primary-container/40 hover:bg-primary-container/70 transition-all rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer group">
                <input 
                  type="file" 
                  accept=".xlsx,.xls,.csv"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setBulkFile(e.target.files[0]);
                      showToast(`Selected file: ${e.target.files[0].name}`);
                    }
                  }}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                />
                <div className="w-12 h-12 rounded-xl bg-bg-surface shadow-md border border-primary-container flex items-center justify-center text-primary mb-3 group-hover:scale-110 transition-transform">
                  <Upload size={22} />
                </div>
                {bulkFile ? (
                  <div className="flex items-center gap-2 bg-bg-surface px-4 py-2 rounded-xl border border-primary/25 shadow-2xs">
                    <FileText size={16} className="text-primary" />
                    <span className="text-[13px] font-normal text-text-primary">{bulkFile.name}</span>
                    <span className="text-[11px] font-normal text-text-tertiary">({(bulkFile.size / 1024).toFixed(1)} KB)</span>
                    <button 
                      type="button" 
                      onClick={(e) => {
                        e.stopPropagation();
                        setBulkFile(null);
                      }} 
                      className="text-text-tertiary hover:text-error ml-1 cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="text-[14px] font-normal text-text-primary">
                      Drag & drop files here or <span className="text-primary underline">browse</span>
                    </p>
                    <p className="text-[12px] font-normal text-text-secondary mt-1">
                      Supported file format: .xlsx Upto 5MB
                    </p>
                  </>
                )}
              </div>

              {/* Upload CTA Button */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    if (!bulkFile && !bulkUploadForm.platform) {
                      showToast('Please select platform and choose an .xlsx file');
                      return;
                    }
                    const newEntry = {
                      id: `b-${Date.now()}`,
                      user: 'Andrew Collins',
                      date: 'Just now',
                      status: 'completed',
                      file: bulkFile ? bulkFile.name : 'uploaded_leads.xlsx',
                      results: '42 uploaded, 0 failed'
                    };
                    setBulkHistoryList([newEntry, ...bulkHistoryList]);
                    setBulkFile(null);
                    showToast('Bulk lead dataset uploaded successfully!');
                  }}
                  className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-md shadow-[#1867FF]/20 transition-all cursor-pointer flex items-center gap-2 active:scale-95"
                >
                  <Upload size={15} />
                  <span>Upload</span>
                </button>
              </div>

              {/* Upload History Section */}
              <div className="pt-4 border-t border-border-default">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-[14px] font-normal text-text-primary tracking-tight">
                    Upload History
                  </h4>
                  <button 
                    type="button"
                    onClick={() => showToast('Upload history refreshed')}
                    className="p-1.5 rounded-lg border border-border-default hover:bg-bg-surface-secondary text-text-secondary transition-colors cursor-pointer flex items-center gap-1 text-[12px] font-normal"
                    title="Refresh history"
                  >
                    <RotateCw size={14} />
                    <span>Refresh</span>
                  </button>
                </div>

                {/* History Table */}
                <div className="border border-border-default rounded-xl overflow-hidden shadow-2xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-bg-page/80 border-b border-border-default text-[11px] font-normal text-text-secondary uppercase tracking-wider">
                        <th className="py-2.5 px-4">User Date & Time</th>
                        <th className="py-2.5 px-4">Status</th>
                        <th className="py-2.5 px-4">File</th>
                        <th className="py-2.5 px-4">Results</th>
                        <th className="py-2.5 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-default text-[12px] font-normal text-text-secondary">
                      {bulkHistoryList.map((item) => (
                        <tr key={item.id} className="hover:bg-bg-surface-secondary/60 transition-colors">
                          <td className="py-3 px-4">
                            <div className="font-normal text-text-primary">{item.user}</div>
                            <div className="text-[11px] text-text-tertiary font-normal">{item.date}</div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-success-container text-on-success-container border border-success/60">
                              <CheckCircle2 size={12} />
                              <span className="capitalize">{item.status}</span>
                            </span>
                          </td>
                          <td className="py-3 px-4 max-w-[200px] truncate font-normal text-text-secondary" title={item.file}>
                            {item.file}
                          </td>
                          <td className="py-3 px-4 font-normal text-text-secondary">
                            {item.results}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button 
                              onClick={() => showToast(`Downloaded result log for ${item.file}`)}
                              className="p-1.5 rounded-lg text-text-tertiary hover:text-primary hover:bg-primary-container transition-colors cursor-pointer"
                              title="Download log"
                            >
                              <Download size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

      {/* ASSIGN TO MODAL (MATCHING media_1791195426996.png 100%) */}
      {showAssignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-bg-surface border border-border-default/90 shadow-2xl rounded-xl w-full max-w-lg overflow-hidden flex flex-col">
            
            {/* Header */}
            <div className="px-6 py-4 border-b border-border-default flex items-center justify-between shrink-0 bg-bg-surface">
              <h3 className="text-[16px] font-normal text-text-primary tracking-tight">
                Assign
              </h3>
              <button 
                onClick={() => setShowAssignModal(false)}
                className="text-text-tertiary hover:text-text-secondary transition-colors cursor-pointer p-1 rounded-lg hover:bg-bg-surface-secondary"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-normal text-text-primary">
                  Business Type <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <select
                    value={assignForm.businessType}
                    onChange={(e) => setAssignForm({ ...assignForm, businessType: e.target.value })}
                    className="w-full h-[42px] px-3.5 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer shadow-2xs"
                  >
                    <option value="Shop pre owned">Shop pre owned</option>
                    <option value="Sales">Sales</option>
                    <option value="Service">Service</option>
                    <option value="Commercial Vehicles">Commercial Vehicles</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-bg-page/50 border-t border-border-default flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAssignModal(false)}
                className="px-5 py-2 rounded-xl border border-primary text-primary hover:bg-primary-container text-[13px] font-normal transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAssignModal(false);
                  showToast(`Lead assigned to ${assignForm.businessType} department`);
                }}
                className="px-6 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-md shadow-[#1867FF]/20 transition-all cursor-pointer"
              >
                Next
              </button>
            </div>

          </div>
        </div>
      )}

      {/* MOVE TO POPOVER / MODAL (MATCHING media_1791195435713.png 100%) */}
      {showMoveToPopover && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-xs p-4 animate-fade-in" onClick={() => setShowMoveToPopover(false)}>
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="bg-bg-surface border border-border-default/90 shadow-2xl rounded-xl w-full max-w-xs overflow-hidden flex flex-col p-4 gap-4 animate-scale-up"
          >
            {/* Header */}
            <div className="text-[11px] font-normal uppercase tracking-wider text-text-tertiary">
              STAGES AND STATUS
            </div>

            {/* Stages List */}
            <div className="flex flex-col gap-1 text-[13px] font-normal text-text-secondary">
              {/* New Stage */}
              <button
                onClick={() => setMoveToStage('New')}
                className={`py-2.5 px-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-between ${
                  moveToStage === 'New' 
                    ? 'bg-sky-100/70 text-primary font-normal' 
                    : 'hover:bg-bg-surface-secondary text-text-secondary'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span>New</span>
                  {moveToStage === 'New' && <Check size={16} className="text-primary" />}
                </div>
                <ChevronRight size={16} className={moveToStage === 'New' ? 'text-primary' : 'text-text-tertiary'} />
              </button>

              {/* In-discussion Stage */}
              <button
                onClick={() => setMoveToStage('In-discussion')}
                className={`py-2.5 px-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-between ${
                  moveToStage === 'In-discussion' 
                    ? 'bg-sky-100/70 text-primary font-normal' 
                    : 'hover:bg-bg-surface-secondary text-text-secondary'
                }`}
              >
                <span>In-discussion</span>
                {moveToStage === 'In-discussion' && <Check size={16} className="text-primary" />}
              </button>

              {/* Closed Stage */}
              <button
                onClick={() => setMoveToStage('Closed')}
                className={`py-2.5 px-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-between ${
                  moveToStage === 'Closed' 
                    ? 'bg-sky-100/70 text-primary font-normal' 
                    : 'hover:bg-bg-surface-secondary text-text-secondary'
                }`}
              >
                <span>Closed</span>
                {moveToStage === 'Closed' && <Check size={16} className="text-primary" />}
              </button>
            </div>

            {/* Footer Buttons */}
            <div className="pt-3 border-t border-border-default flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowMoveToPopover(false)}
                className="px-4 py-2 rounded-xl border border-border-default text-text-secondary text-[13px] font-normal hover:bg-bg-surface-secondary transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowMoveToPopover(false);
                  setActiveStage(moveToStage === 'New' ? 'new-open' : moveToStage === 'In-discussion' ? 'in-discussion' : 'closed');
                  showToast(`Lead moved to stage: ${moveToStage}`);
                }}
                className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-md shadow-[#1867FF]/20 transition-all cursor-pointer"
              >
                Save
              </button>
            </div>

          </div>
        </div>
      )}

      {/* QUALIFY LEAD MODAL (MATCHING media_1791195446107.png 100%) */}
      {showQualifyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-bg-surface border border-border-default/90 shadow-2xl rounded-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-border-default flex items-center justify-between shrink-0 bg-bg-surface">
              <h3 className="text-[16px] font-normal text-text-primary tracking-tight">
                Qualify Lead
              </h3>
              <button 
                onClick={() => setShowQualifyModal(false)}
                className="text-text-tertiary hover:text-text-secondary transition-colors cursor-pointer p-1 rounded-lg hover:bg-bg-surface-secondary"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body Form: 2 Column Grid */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                setShowQualifyModal(false);
                showToast(`Lead ${qualifyForm.firstName} ${qualifyForm.lastName} qualified successfully!`);
              }}
              className="p-6 overflow-y-auto space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Business Type * */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-normal text-text-secondary">
                    Business Type <span className="text-error">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={qualifyForm.businessType}
                      onChange={(e) => setQualifyForm({ ...qualifyForm, businessType: e.target.value })}
                      className="w-full h-[40px] px-3.5 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer shadow-2xs"
                    >
                      <option value="Shop pre owned">Shop pre owned</option>
                      <option value="Sales">Sales</option>
                      <option value="Service">Service</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                  </div>
                </div>

                {/* First Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-normal text-text-secondary">
                    First Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter First Name"
                    value={qualifyForm.firstName}
                    onChange={(e) => setQualifyForm({ ...qualifyForm, firstName: e.target.value })}
                    className="w-full h-[40px] px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-2xs"
                  />
                </div>

                {/* Middle Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-normal text-text-secondary">
                    Middle Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Middle Name"
                    value={qualifyForm.middleName}
                    onChange={(e) => setQualifyForm({ ...qualifyForm, middleName: e.target.value })}
                    className="w-full h-[40px] px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-2xs"
                  />
                </div>

                {/* Last Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-normal text-text-secondary">
                    Last Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Last Name"
                    value={qualifyForm.lastName}
                    onChange={(e) => setQualifyForm({ ...qualifyForm, lastName: e.target.value })}
                    className="w-full h-[40px] px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-2xs"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-normal text-text-secondary">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Enter Email"
                    value={qualifyForm.email}
                    onChange={(e) => setQualifyForm({ ...qualifyForm, email: e.target.value })}
                    className="w-full h-[40px] px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-2xs"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-normal text-text-secondary">
                    Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter Phone"
                    value={qualifyForm.phone}
                    onChange={(e) => setQualifyForm({ ...qualifyForm, phone: e.target.value })}
                    className="w-full h-[40px] px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-2xs"
                  />
                </div>

                {/* Make * */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-normal text-text-secondary">
                    Make <span className="text-error">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={qualifyForm.make}
                      onChange={(e) => setQualifyForm({ ...qualifyForm, make: e.target.value })}
                      className="w-full h-[40px] px-3.5 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer shadow-2xs"
                    >
                      <option value="Nissan">Nissan</option>
                      <option value="Toyota">Toyota</option>
                      <option value="Honda">Honda</option>
                      <option value="Hyundai">Hyundai</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                  </div>
                </div>

                {/* Product ID */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-normal text-text-secondary">
                    Product ID
                  </label>
                  <div className="relative">
                    <select
                      value={qualifyForm.productId}
                      onChange={(e) => setQualifyForm({ ...qualifyForm, productId: e.target.value })}
                      className="w-full h-[40px] px-3.5 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer shadow-2xs"
                    >
                      <option value="Nissan Altima">Nissan Altima</option>
                      <option value="Nissan Rogue">Nissan Rogue</option>
                      <option value="Toyota Camry">Toyota Camry</option>
                      <option value="Honda Civic">Honda Civic</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                  </div>
                </div>

                {/* Trim Id */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-normal text-text-secondary">
                    Trim Id
                  </label>
                  <div className="relative">
                    <select
                      value={qualifyForm.trimId}
                      onChange={(e) => setQualifyForm({ ...qualifyForm, trimId: e.target.value })}
                      className="w-full h-[40px] px-3.5 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer shadow-2xs"
                    >
                      <option value="">Enter Trim Id</option>
                      <option value="Base">Base</option>
                      <option value="SV">SV</option>
                      <option value="SL">SL</option>
                      <option value="Platinum">Platinum</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                  </div>
                </div>

                {/* Dealer * */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-normal text-text-secondary">
                    Dealer <span className="text-error">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={qualifyForm.dealer}
                      onChange={(e) => setQualifyForm({ ...qualifyForm, dealer: e.target.value })}
                      className="w-full h-[40px] px-3.5 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer shadow-2xs"
                    >
                      <option value="Vegas Motor Midtown | C1004">Vegas Motor Midtown | C1...</option>
                      <option value="Downtown Auto | C1001">Downtown Auto | C1001</option>
                      <option value="Eastside Motors | C1002">Eastside Motors | C1002</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                  </div>
                </div>

                {/* Year Of Manufacturing * */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-normal text-text-secondary">
                    Year Of Manufacturing <span className="text-error">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={qualifyForm.yearOfManufacturing}
                      onChange={(e) => setQualifyForm({ ...qualifyForm, yearOfManufacturing: e.target.value })}
                      className="w-full h-[40px] px-3.5 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer shadow-2xs"
                    >
                      <option value="">Enter Year Of Manufacturing</option>
                      <option value="2026">2026</option>
                      <option value="2025">2025</option>
                      <option value="2024">2024</option>
                      <option value="2023">2023</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                  </div>
                </div>

                {/* Comment */}
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="text-[12px] font-normal text-text-secondary">
                    Comment
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Enter Comment"
                    value={qualifyForm.comment}
                    onChange={(e) => setQualifyForm({ ...qualifyForm, comment: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-2xs resize-none"
                  />
                </div>

              </div>

              {/* Modal Footer / Actions */}
              <div className="pt-4 border-t border-border-default flex items-center justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowQualifyModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-border-default text-text-secondary text-[13px] font-normal hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-md shadow-[#1867FF]/20 transition-all cursor-pointer active:scale-95"
                >
                  Qualify Lead
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* CUSTOMIZE LISTING FIELD MODAL */}
      {showCustomizeFieldsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-bg-surface border border-border-default/90 shadow-2xl rounded-xl w-full max-w-lg overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-border-default flex items-center justify-between bg-bg-surface">
              <div className="flex items-center gap-2.5">
                <LayoutGrid size={20} className="text-primary" />
                <h3 className="text-[16px] font-normal text-text-primary tracking-tight">Customize Listing Fields</h3>
              </div>
              <button 
                onClick={() => setShowCustomizeFieldsModal(false)}
                className="text-text-tertiary hover:text-text-secondary p-1 rounded-lg hover:bg-bg-surface-secondary cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <p className="text-[13px] text-text-secondary font-normal">
                Toggle column visibility for the Lead Directory table.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-1">
                {[
                  { key: 'createdOn', label: 'Created On' },
                  { key: 'name', label: 'Lead Name' },
                  { key: 'phone', label: 'Phone Number' },
                  { key: 'businessType', label: 'Business Type' },
                  { key: 'qualified', label: 'Qualified Status' },
                  { key: 'city', label: 'City / Region' },
                  { key: 'productName', label: 'Product Name' },
                  { key: 'actions', label: 'Actions Column' }
                ].map((col) => (
                  <label 
                    key={col.key}
                    className="flex items-center gap-3 p-3 rounded-xl border border-border-default bg-bg-page/50 hover:bg-bg-surface transition-colors cursor-pointer select-none"
                  >
                    <input 
                      type="checkbox" 
                      checked={(listingColumns as any)[col.key]}
                      onChange={(e) => setListingColumns({ ...listingColumns, [col.key]: e.target.checked })}
                      className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer"
                    />
                    <span className="text-[13px] font-normal text-text-primary">{col.label}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="px-6 py-4 border-t border-border-default flex items-center justify-end gap-3 bg-bg-page/50">
              <button
                onClick={() => setShowCustomizeFieldsModal(false)}
                className="px-4 py-2 rounded-xl border border-border-default text-text-secondary text-[13px] font-normal hover:bg-bg-surface cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowCustomizeFieldsModal(false);
                  showToast('Lead Listing field layout saved successfully!');
                }}
                className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-md shadow-[#1867FF]/20 cursor-pointer"
              >
                Save Layout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LEAD STAGES CONFIGURATION MODAL */}
      {showLeadStagesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-bg-surface border border-border-default/90 shadow-2xl rounded-xl w-full max-w-lg overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-border-default flex items-center justify-between bg-bg-surface">
              <div className="flex items-center gap-2.5">
                <FileText size={20} className="text-primary" />
                <h3 className="text-[16px] font-normal text-text-primary tracking-tight">Lead Stages Workflow</h3>
              </div>
              <button 
                onClick={() => setShowLeadStagesModal(false)}
                className="text-text-tertiary hover:text-text-secondary p-1 rounded-lg hover:bg-bg-surface-secondary cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <p className="text-[13px] text-text-secondary font-normal">
                Active pipeline progression levels for dealership inquiries.
              </p>
              <div className="flex flex-col gap-2.5">
                {[
                  { stage: '1. New Lead Received', badge: 'bg-warning-container text-on-warning-container border-warning/30' },
                  { stage: '2. Contacted & Screened', badge: 'bg-primary-container text-primary border-primary/25' },
                  { stage: '3. In Discussion / Negotiation', badge: 'bg-sky-50 text-sky-700 border-sky-200' },
                  { stage: '4. Qualified Lead', badge: 'bg-success-container text-on-success-container border-success/25' },
                  { stage: '5. Deal Closed', badge: 'bg-bg-surface-secondary text-text-secondary border-border-default' }
                ].map((item, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center justify-between p-3.5 rounded-xl border border-border-default bg-bg-surface shadow-2xs"
                  >
                    <span className="text-[13px] font-normal text-text-primary">{item.stage}</span>
                    <span className={`text-[11px] font-normal px-2.5 py-0.5 rounded-full border ${item.badge}`}>
                      Active
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="px-6 py-4 border-t border-border-default flex items-center justify-between bg-bg-page/50">
              <button
                onClick={() => showToast('Added new custom lead stage')}
                className="px-3.5 py-2 rounded-xl border border-border-default bg-bg-surface text-primary text-[13px] font-normal flex items-center gap-1.5 hover:bg-primary-container/50 cursor-pointer"
              >
                <Plus size={14} />
                <span>Add Stage</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowLeadStagesModal(false)}
                  className="px-4 py-2 rounded-xl border border-border-default text-text-secondary text-[13px] font-normal hover:bg-bg-surface cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setShowLeadStagesModal(false);
                    showToast('Lead stages configuration saved!');
                  }}
                  className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-md shadow-[#1867FF]/20 cursor-pointer"
                >
                  Save Workflow
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MASTERS CONFIGURATION MODAL */}
      {showMastersModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-bg-surface border border-border-default/90 shadow-2xl rounded-xl w-full max-w-lg overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-border-default flex items-center justify-between bg-bg-surface">
              <div className="flex items-center gap-2.5">
                <FileText size={20} className="text-primary" />
                <h3 className="text-[16px] font-normal text-text-primary tracking-tight">System Masters</h3>
              </div>
              <button 
                onClick={() => setShowMastersModal(false)}
                className="text-text-tertiary hover:text-text-secondary p-1 rounded-lg hover:bg-bg-surface-secondary cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <p className="text-[13px] text-text-secondary font-normal">
                Manage master datasets for Business Types, Outlets, and Lead Sources.
              </p>
              <div className="flex items-center gap-2 border-b border-border-default pb-2">
                <span className="px-3 py-1 bg-primary text-white text-[12px] font-normal rounded-lg cursor-pointer">Business Types</span>
                <span className="px-3 py-1 bg-bg-surface-secondary text-text-secondary text-[12px] font-normal rounded-lg hover:bg-border-default cursor-pointer" onClick={() => showToast('Switched to Outlets Master')}>Dealership Outlets</span>
                <span className="px-3 py-1 bg-bg-surface-secondary text-text-secondary text-[12px] font-normal rounded-lg hover:bg-border-default cursor-pointer" onClick={() => showToast('Switched to Lead Sources Master')}>Lead Sources</span>
              </div>
              <div className="flex flex-col gap-2">
                {['Shop Pre Owned', 'Sell Pre Owned', 'New Vehicle Purchase', 'Dealership Franchise'].map((masterItem, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl border border-border-default bg-bg-page/50">
                    <span className="text-[13px] font-normal text-text-primary">{masterItem}</span>
                    <button onClick={() => showToast(`Edit master item: ${masterItem}`)} className="text-[12px] font-normal text-primary hover:underline cursor-pointer">Edit</button>
                  </div>
                ))}
              </div>
            </div>
            <div className="px-6 py-4 border-t border-border-default flex items-center justify-between bg-bg-page/50">
              <button
                onClick={() => showToast('Add new Master Record modal')}
                className="px-3.5 py-2 rounded-xl border border-border-default bg-bg-surface text-primary text-[13px] font-normal flex items-center gap-1.5 hover:bg-primary-container/50 cursor-pointer"
              >
                <Plus size={14} />
                <span>Add Master</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowMastersModal(false)}
                  className="px-4 py-2 rounded-xl border border-border-default text-text-secondary text-[13px] font-normal hover:bg-bg-surface cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setShowMastersModal(false);
                    showToast('Master dataset updated successfully!');
                  }}
                  className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-md shadow-[#1867FF]/20 cursor-pointer"
                >
                  Save Master
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADD CUSTOM STAGE MODAL (MATCHING media_1791201531409.png 100%) */}
      {showAddCustomStageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-bg-surface border border-border-default/90 shadow-2xl rounded-xl w-full max-w-2xl overflow-hidden flex flex-col">
            
            {/* Modal Header Bar with Light Background */}
            <div className="px-6 py-4 bg-bg-surface-secondary/70 border-b border-border-default/80 flex items-center justify-between shrink-0">
              <h3 className="text-[16px] font-normal text-text-primary tracking-tight">
                Add Custom Stage
              </h3>
              <button 
                onClick={() => setShowAddCustomStageModal(false)}
                className="text-text-secondary hover:text-slate-950 transition-colors cursor-pointer p-1 rounded-lg hover:bg-border-default/60"
              >
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>

            {/* Modal Form Body */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (!customStageForm.stageName.trim()) {
                  showToast('Stage Name is required');
                  return;
                }
                if (!customStageForm.stageColor) {
                  showToast('Stage Color is required');
                  return;
                }

                // Color badge helper
                let bgStyle = 'bg-primary';
                let cName = customStageForm.stageColor;
                if (cName === 'Green') bgStyle = 'bg-[#00FF00]';
                else if (cName === 'Blue') bgStyle = 'bg-[#0000FF]';
                else if (cName === 'Red') bgStyle = 'bg-[#FF0000]';
                else if (cName === 'Yellow') bgStyle = 'bg-[#FFFF00]';
                else if (cName === 'Gray') bgStyle = 'bg-border-default border border-border-emphasis';

                const newStage = {
                  id: `custom-${Date.now()}`,
                  name: customStageForm.stageName,
                  isDefault: false,
                  statuses: customStageForm.manual === 'Yes' ? 'Manual Allocation' : 'Automatic Stage',
                  colorBg: bgStyle,
                  colorName: cName,
                  hasMenu: true
                };

                setLeadStages([...leadStages, newStage]);
                setShowAddCustomStageModal(false);
                setCustomStageForm({ stageName: '', stageColor: '', manual: '' });
                showToast(`Added custom stage "${newStage.name}" successfully!`);
              }}
              className="p-6 flex flex-col gap-6"
            >
              
              {/* 3 Fields Row matching media_1791201531409.png */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* 1. Stage Name* */}
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] font-normal text-text-primary">
                    Stage Name<span className="text-text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Stage Name*"
                    value={customStageForm.stageName}
                    onChange={(e) => setCustomStageForm({ ...customStageForm, stageName: e.target.value })}
                    className="w-full h-[40px] px-3.5 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-2xs"
                  />
                </div>

                {/* 2. Stage Color* */}
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] font-normal text-text-primary">
                    Stage Color<span className="text-text-primary">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={customStageForm.stageColor}
                      onChange={(e) => setCustomStageForm({ ...customStageForm, stageColor: e.target.value })}
                      className="w-full h-[40px] px-3.5 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer shadow-2xs"
                    >
                      <option value="" disabled hidden>Stage Color*</option>
                      <option value="Green">Green</option>
                      <option value="Blue">Blue</option>
                      <option value="Yellow">Yellow</option>
                      <option value="Red">Red</option>
                      <option value="Gray">Gray</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                  </div>
                </div>

                {/* 3. Manual */}
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] font-normal text-text-primary">
                    Manual
                  </label>
                  <div className="relative">
                    <select
                      value={customStageForm.manual}
                      onChange={(e) => setCustomStageForm({ ...customStageForm, manual: e.target.value })}
                      className="w-full h-[40px] px-3.5 pr-9 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer shadow-2xs"
                    >
                      <option value="" disabled hidden>Select Manual</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
                  </div>
                </div>

              </div>

              {/* Modal Footer Buttons matching media_1791201531409.png */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddCustomStageModal(false)}
                  className="h-[38px] px-5 rounded-xl border border-border-default bg-bg-surface text-text-primary text-[13px] font-normal hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="h-[38px] px-6 rounded-xl bg-primary hover:bg-primary-dark text-white text-[13px] font-normal shadow-md shadow-[#1867FF]/20 transition-all cursor-pointer active:scale-95"
                >
                  Add
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
