import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  BarChart3, 
  CheckCircle2, 
  Clock, 
  ShieldAlert, 
  Search, 
  Calendar as CalendarIcon, 
  ChevronDown, 
  ZoomIn, 
  ZoomOut, 
  Hand, 
  Home, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  ArrowUpDown,
  Filter,
  ExternalLink,
  HelpCircle
} from 'lucide-react';

interface CreativeData {
  id: string;
  name: string;
  vertical: string;
  zone: string;
  region: string;
  dealerGroup: string;
  dealer: string;
  impressions: string;
  impressionsNum: number;
  clicks: number;
  ctr: string;
  ctrNum: number;
  spends: string;
  spendsNum: number;
  leads: number;
  cpl: string;
  cplNum: number;
  enquiryContribution: number;
  image: string;
  type: 'Static' | 'Video';
}

const mockTrendData: CreativeData[] = [
  {
    id: 'tv-1',
    name: 'Multi_Model | KTM - D 390 : Adv 390 | Static',
    vertical: 'Two Wheelers',
    zone: 'South',
    region: 'Karnataka',
    dealerGroup: 'Khivraj Group',
    dealer: 'Triumph Whitefield',
    impressions: '11.7M',
    impressionsNum: 11700000,
    clicks: 72776,
    ctr: '0.62%',
    ctrNum: 0.62,
    spends: '₹ 1,74,756.17',
    spendsNum: 174756.17,
    leads: 1636,
    cpl: '₹ 106.82',
    cplNum: 106.82,
    enquiryContribution: 15.8,
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800',
    type: 'Static'
  },
  {
    id: 'tv-2',
    name: 'Multi_Model | KTM - D 160 TFT : D 200 : D 250 : D 390 : D 390 R | Video',
    vertical: 'Two Wheelers',
    zone: 'North',
    region: 'Delhi',
    dealerGroup: 'Ranchi Motors',
    dealer: 'KTM Ranchi',
    impressions: '7.5M',
    impressionsNum: 7500000,
    clicks: 33116,
    ctr: '0.44%',
    ctrNum: 0.44,
    spends: '₹ 1,53,072.71',
    spendsNum: 153072.71,
    leads: 1481,
    cpl: '₹ 103.36',
    cplNum: 103.36,
    enquiryContribution: 14.3,
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800',
    type: 'Video'
  },
  {
    id: 'tv-3',
    name: 'Multi_Model | KTM - D 160 TFT : D 200 : D 250 : D 390 | Static',
    vertical: 'Two Wheelers',
    zone: 'East',
    region: 'Maharashtra',
    dealerGroup: 'Khivraj Group',
    dealer: 'Triumph Electronic City',
    impressions: '6.8M',
    impressionsNum: 6800000,
    clicks: 54285,
    ctr: '0.79%',
    ctrNum: 0.79,
    spends: '₹ 91,225.34',
    spendsNum: 91225.34,
    leads: 1443,
    cpl: '₹ 63.22',
    cplNum: 63.22,
    enquiryContribution: 13.9,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800',
    type: 'Static'
  },
  {
    id: 'tv-4',
    name: 'Multi_Model | KTM - D 160 TFT : D 200 : D 250 : D 390 | Video',
    vertical: 'Two Wheelers',
    zone: 'West',
    region: 'Florida',
    dealerGroup: 'Triumph Dealers',
    dealer: 'Triumph JP Nagar',
    impressions: '7.0M',
    impressionsNum: 7000000,
    clicks: 48503,
    ctr: '0.69%',
    ctrNum: 0.69,
    spends: '₹ 1,10,951.92',
    spendsNum: 110951.92,
    leads: 1173,
    cpl: '₹ 94.59',
    cplNum: 94.59,
    enquiryContribution: 11.3,
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&q=80&w=800',
    type: 'Video'
  },
  {
    id: 'tv-5',
    name: 'Multi_Model | Triumph - Sp T4 : Sp 400 : Sc 400 X : Sc 400 XC : Th 400 : Tr 400 | Static',
    vertical: 'Premium Motorcycles',
    zone: 'South',
    region: 'Karnataka',
    dealerGroup: 'Triumph Dealers',
    dealer: 'Triumph Whitefield',
    impressions: '9.2M',
    impressionsNum: 9200000,
    clicks: 27015,
    ctr: '0.29%',
    ctrNum: 0.29,
    spends: '₹ 84,591.20',
    spendsNum: 84591.20,
    leads: 923,
    cpl: '₹ 91.64',
    cplNum: 91.64,
    enquiryContribution: 3.5,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800',
    type: 'Static'
  },
  {
    id: 'tv-6',
    name: 'Triumph - Tracker 400 | Video | Dealer',
    vertical: 'Premium Motorcycles',
    zone: 'South',
    region: 'Karnataka',
    dealerGroup: 'Triumph Dealers',
    dealer: 'Triumph Electronic City',
    impressions: '4.8M',
    impressionsNum: 4800000,
    clicks: 19825,
    ctr: '0.41%',
    ctrNum: 0.41,
    spends: '₹ 62,350.12',
    spendsNum: 62350.12,
    leads: 620,
    cpl: '₹ 100.56',
    cplNum: 100.56,
    enquiryContribution: 4.8,
    image: 'https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&q=80&w=800',
    type: 'Video'
  },
  {
    id: 'tv-7',
    name: 'Bajaj - Pulsar 220F : Pulsar N250 | Video',
    vertical: 'Two Wheelers',
    zone: 'East',
    region: 'Maharashtra',
    dealerGroup: 'Khivraj Group',
    dealer: 'KTM Ranchi',
    impressions: '5.2M',
    impressionsNum: 5200000,
    clicks: 22401,
    ctr: '0.43%',
    ctrNum: 0.43,
    spends: '₹ 49,285.50',
    spendsNum: 49285.50,
    leads: 590,
    cpl: '₹ 83.53',
    cplNum: 83.53,
    enquiryContribution: 6.2,
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&q=80&w=800',
    type: 'Video'
  },
  {
    id: 'tv-8',
    name: 'Four_Wheelers | SUV Campaign | Static',
    vertical: 'Four Wheelers',
    zone: 'North',
    region: 'Delhi',
    dealerGroup: 'Ranchi Motors',
    dealer: 'KTM Ranchi',
    impressions: '12.5M',
    impressionsNum: 12500000,
    clicks: 81402,
    ctr: '0.65%',
    ctrNum: 0.65,
    spends: '₹ 2,10,480.00',
    spendsNum: 210480.00,
    leads: 2150,
    cpl: '₹ 97.90',
    cplNum: 97.90,
    enquiryContribution: 18.2,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    type: 'Static'
  },
  {
    id: 'tv-9',
    name: 'Four_Wheelers | EV Sedan Launch | Video',
    vertical: 'Four Wheelers',
    zone: 'West',
    region: 'Florida',
    dealerGroup: 'Triumph Dealers',
    dealer: 'Triumph JP Nagar',
    impressions: '8.4M',
    impressionsNum: 8400000,
    clicks: 41250,
    ctr: '0.49%',
    ctrNum: 0.49,
    spends: '₹ 1,32,590.40',
    spendsNum: 132590.40,
    leads: 1205,
    cpl: '₹ 110.03',
    cplNum: 110.03,
    enquiryContribution: 9.6,
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800',
    type: 'Video'
  }
];

interface AdData {
  id: string;
  dealer: string;
  vertical: string;
  sponsored: boolean;
  campaignId: string;
  image: string;
  platform: 'facebook' | 'instagram';
  description: string;
  impressions: number;
  spend: number;
  clicks: number;
  leads: number;
  cpl: number;
}

const mockAdsData: AdData[] = [
  {
    id: 'ad-1',
    dealer: 'TRIUMPH WHITEFIELD',
    vertical: 'Premium Motorcycles',
    sponsored: true,
    campaignId: 'TRIUMPH : Multi_Model_B14191',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800',
    platform: 'facebook',
    description: 'The Triumph Scrambler 400 X takes the street. The Scrambler 400 XC takes the dirt. Choose your side and ride beyond the expected. Visit your nearest dealer in Whitefield for exciting benefits.',
    impressions: 786425,
    spend: 19229.4,
    clicks: 4538,
    leads: 66,
    cpl: 291.4
  },
  {
    id: 'ad-2',
    dealer: 'TRIUMPH ELECTRONIC CITY',
    vertical: 'Premium Motorcycles',
    sponsored: true,
    campaignId: 'TRIUMPH : Speed_400_14191',
    image: 'https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&q=80&w=800',
    platform: 'facebook',
    description: 'RIDE READY FOR THE MONSOON. Free accessories worth ₹8,000* + standard 5-year warranty on all bookings for the brand new Triumph Speed 400. Limited period offer valid till stock lasts. T&C Apply.',
    impressions: 694161,
    spend: 18683.7,
    clicks: 5926,
    leads: 106,
    cpl: 176.3
  },
  {
    id: 'ad-3',
    dealer: 'KTM HUSQVARNA RANCHI RATU ROAD',
    vertical: 'Two Wheelers',
    sponsored: true,
    campaignId: 'KTM : Multi_Model_12860',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800',
    platform: 'facebook',
    description: 'BUILT TO THRILL. TUNED TO DOMINATE. The extreme performance of KTM Duke meets the sleek Swedish design of Husqvarna Svartpilen. Available at Ranchi Ratu Road with low downpayment offers.',
    impressions: 595498,
    spend: 8456.9,
    clicks: 4181,
    leads: 102,
    cpl: 82.9
  },
  {
    id: 'ad-4',
    dealer: 'TRIUMPH JP NAGAR',
    vertical: 'Premium Motorcycles',
    sponsored: true,
    campaignId: 'TRIUMPH : Multi_Model_A13533',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800',
    platform: 'facebook',
    description: 'RIDE BEYOND THE EXPECTED. The scrambler styling combined with modern touring capabilities. Triumph Scrambler 400 X test rides are now open at JP Nagar. Book yours online today.',
    impressions: 451979,
    spend: 10929.7,
    clicks: 2324,
    leads: 20,
    cpl: 546.5
  },
  {
    id: 'ad-5',
    dealer: 'KTM WYNWOOD MOTORS',
    vertical: 'Two Wheelers',
    sponsored: true,
    campaignId: 'KTM : RC_390_Wynwood',
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&q=80&w=800',
    platform: 'facebook',
    description: 'Race-derived handling and pure track performance. Test ride the brand new KTM RC 390 at Wynwood Motors today and experience track-ready adrenaline.',
    impressions: 320450,
    spend: 9480.0,
    clicks: 3120,
    leads: 45,
    cpl: 210.6
  }
];

export function TrendVizorView() {
  // Filter states
  const [selectedVertical, setSelectedVertical] = useState('All');
  const [selectedZone, setSelectedZone] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedDealerGroup, setSelectedDealerGroup] = useState('All');
  const [selectedDealer, setSelectedDealer] = useState('All');
  
  // Date Picker state
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateRange, setDateRange] = useState('01-Jul-26 - 05-Jul-26');
  
  // Active applied filters
  const [appliedFilters, setAppliedFilters] = useState({
    vertical: 'All',
    zone: 'All',
    region: 'All',
    dealerGroup: 'All',
    dealer: 'All',
  });

  // Table sorting state
  const [sortField, setSortField] = useState<keyof CreativeData>('clicks');
  const [sortAsc, setSortAsc] = useState(false);

  // Table search query
  const [searchQuery, setSearchQuery] = useState('');

  // Chart view state (zoom/pan)
  const [zoomLevel, setZoomLevel] = useState(1);
  const [scrollOffset, setScrollOffset] = useState(0);
  const [isPanning, setIsPanning] = useState(false);
  const [startX, setStartX] = useState(0);
  
  // Legend series toggles
  const [showClicksSeries, setShowClicksSeries] = useState(true);
  const [showEnquirySeries, setShowEnquirySeries] = useState(true);

  // Hover state for chart tooltips
  const [activeTooltipIndex, setActiveTooltipIndex] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  // Ad carousel index
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [expandedAdDesc, setExpandedAdDesc] = useState<Record<string, boolean>>({});

  // Dropdown open states
  const [openDropdown, setOpenDropdown] = useState<'vertical' | 'zone' | 'region' | 'dealerGroup' | 'dealer' | null>(null);

  // Dynamic filter values lists
  const verticals = ['All', 'Two Wheelers', 'Four Wheelers', 'Premium Motorcycles'];
  const zones = ['All', 'North', 'South', 'East', 'West'];
  const regions = ['All', 'Florida', 'Karnataka', 'Maharashtra', 'Delhi'];
  const dealerGroups = ['All', 'Khivraj Group', 'Triumph Dealers', 'Ranchi Motors'];
  const dealers = ['All', 'Triumph Whitefield', 'Triumph Electronic City', 'KTM Ranchi', 'Triumph JP Nagar'];

  // Apply filters
  const handleApplyFilters = () => {
    setAppliedFilters({
      vertical: selectedVertical,
      zone: selectedZone,
      region: selectedRegion,
      dealerGroup: selectedDealerGroup,
      dealer: selectedDealer,
    });
    setOpenDropdown(null);
  };

  // Clear filters
  const handleClearFilters = () => {
    setSelectedVertical('All');
    setSelectedZone('All');
    setSelectedRegion('All');
    setSelectedDealerGroup('All');
    setSelectedDealer('All');
    setAppliedFilters({
      vertical: 'All',
      zone: 'All',
      region: 'All',
      dealerGroup: 'All',
      dealer: 'All',
    });
    setOpenDropdown(null);
  };

  // Dynamic filtered data
  const filteredCreatives = useMemo(() => {
    return mockTrendData.filter(item => {
      if (appliedFilters.vertical !== 'All' && item.vertical !== appliedFilters.vertical) return false;
      if (appliedFilters.zone !== 'All' && item.zone !== appliedFilters.zone) return false;
      if (appliedFilters.region !== 'All' && item.region !== appliedFilters.region) return false;
      if (appliedFilters.dealerGroup !== 'All' && item.dealerGroup !== appliedFilters.dealerGroup) return false;
      if (appliedFilters.dealer !== 'All' && item.dealer !== appliedFilters.dealer) return false;
      
      // Text search match
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        return item.name.toLowerCase().includes(query) || item.vertical.toLowerCase().includes(query);
      }
      return true;
    });
  }, [appliedFilters, searchQuery]);

  // Sort filtered data for the table
  const sortedCreatives = useMemo(() => {
    return [...filteredCreatives].sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];

      if (typeof valA === 'string') {
        // extract numerical value if string metric
        if (valA.includes('M')) {
          valA = parseFloat(valA.replace('M', '')) * 1000000;
        } else if (valA.includes('₹')) {
          valA = parseFloat(valA.replace(/[^\d.]/g, ''));
        } else {
          valA = valA.toLowerCase();
        }
      }
      if (typeof valB === 'string') {
        if (valB.includes('M')) {
          valB = parseFloat(valB.replace('M', '')) * 1000000;
        } else if (valB.includes('₹')) {
          valB = parseFloat(valB.replace(/[^\d.]/g, ''));
        } else {
          valB = valB.toLowerCase();
        }
      }

      if (valA < valB) return sortAsc ? -1 : 1;
      if (valA > valB) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [filteredCreatives, sortField, sortAsc]);

  // Dynamic filtered ads
  const filteredAds = useMemo(() => {
    return mockAdsData.filter(ad => {
      if (appliedFilters.vertical !== 'All' && ad.vertical !== appliedFilters.vertical) return false;
      if (appliedFilters.dealer !== 'All' && ad.dealer !== appliedFilters.dealer.toUpperCase()) return false;
      return true;
    });
  }, [appliedFilters]);

  // Calculate high-fidelity stats for cards
  const stats = useMemo(() => {
    let spend = 0;
    let clicks = 0;
    let leads = 0;
    let totalCTR = 0;
    
    filteredCreatives.forEach(c => {
      spend += c.spendsNum;
      clicks += c.clicks;
      leads += c.leads;
      totalCTR += c.ctrNum;
    });

    const avgCTR = filteredCreatives.length > 0 ? (totalCTR / filteredCreatives.length).toFixed(2) : '0.00';
    
    return {
      spend: spend.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }),
      clicks: clicks >= 1000 ? `${(clicks / 1000).toFixed(1)}K` : clicks.toString(),
      leads: leads.toLocaleString('en-IN'),
      ctr: `${avgCTR}%`
    };
  }, [filteredCreatives]);

  // Sort handler
  const handleSort = (field: keyof CreativeData) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  // Zoom/Pan helpers
  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.5, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => {
      const next = Math.max(prev - 0.5, 1);
      if (next === 1) setScrollOffset(0);
      return next;
    });
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
    setScrollOffset(0);
  };

  // Mouse drag panning handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoomLevel === 1) return;
    setIsPanning(true);
    setStartX(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPanning || zoomLevel === 1) return;
    const dx = e.clientX - startX;
    setScrollOffset(prev => {
      const nextOffset = prev - dx * 0.5;
      // boundary constraints based on zoom
      const maxOffset = (zoomLevel - 1) * 200;
      return Math.max(0, Math.min(nextOffset, maxOffset));
    });
    setStartX(e.clientX);
  };

  const handleMouseUpOrLeave = () => {
    setIsPanning(false);
  };

  // SVG Chart drawing calculations
  const chartHeight = 220;
  const paddingX = 60;
  const paddingY = 30;

  // Render dropdown menu helper
  const renderDropdown = (
    label: string, 
    value: string, 
    options: string[], 
    type: 'vertical' | 'zone' | 'region' | 'dealerGroup' | 'dealer',
    setValue: (val: string) => void
  ) => {
    const isOpen = openDropdown === type;
    return (
      <div className="relative flex-1 min-w-[140px]">
        <button
          onClick={() => setOpenDropdown(isOpen ? null : type)}
          className={`flex items-center justify-between w-full h-[40px] px-3.5 rounded-lg border bg-white text-[13.5px] font-semibold text-text-primary transition-all hover:bg-bg-surface-secondary/40 select-none cursor-pointer ${
            isOpen ? 'border-primary ring-2 ring-primary/10' : 'border-border-default'
          }`}
        >
          <span className="truncate">{value === 'All' ? label : value}</span>
          <ChevronDown size={14} className={`text-text-tertiary transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary' : ''}`} />
        </button>

        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpenDropdown(null)} />
            <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-border-default shadow-xl rounded-xl max-h-[220px] overflow-y-auto z-50 py-1.5 custom-scrollbar">
              {options.map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    setValue(option);
                    setOpenDropdown(null);
                  }}
                  className={`flex items-center justify-between w-full px-4 py-2.5 text-left text-[13px] font-bold transition-all cursor-pointer ${
                    option === value 
                      ? 'bg-primary-container/60 text-primary' 
                      : 'text-text-secondary hover:bg-bg-surface-secondary hover:text-text-primary'
                  }`}
                >
                  <span className="truncate">{option === 'All' ? `All ${label}s` : option}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#F8FAFC] overflow-y-auto select-none font-sans p-8">
      
      {/* 1. HEADER ZONE */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF5A1F] to-orange-400 flex items-center justify-center text-white shadow-md shadow-orange-500/10">
            <Sparkles size={20} className="animate-pulse" />
          </div>
          <div>
            <h1 className="text-[22px] font-black text-text-primary leading-tight tracking-tight">Creative Performance</h1>
            <p className="text-[12px] text-text-tertiary font-semibold mt-0.5">Analysing visual performance metrics across outlets and digital campaigns.</p>
          </div>
        </div>

        {/* Date picker */}
        <div className="relative">
          <button 
            onClick={() => setShowDatePicker(!showDatePicker)}
            className="flex h-[40px] items-center gap-2 rounded-xl border border-border-default bg-white px-4 text-[13.5px] font-semibold text-text-secondary hover:bg-bg-surface-secondary/40 active:scale-[0.98] transition-all cursor-pointer shadow-sm"
          >
            <CalendarIcon size={14} className="text-text-tertiary" />
            <span>{dateRange}</span>
            <ChevronDown size={14} className={`text-text-tertiary transition-transform ${showDatePicker ? 'rotate-180' : ''}`} />
          </button>

          {showDatePicker && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowDatePicker(false)} />
              <div className="absolute right-0 top-full mt-2 bg-white border border-border-default shadow-2xl rounded-2xl p-4 z-50 w-72">
                <div className="text-[11px] font-extrabold text-text-tertiary uppercase tracking-widest mb-3">Select Range</div>
                <div className="grid grid-cols-1 gap-1">
                  {[
                    'Today',
                    'Yesterday',
                    '01-Jul-26 - 05-Jul-26',
                    'Last 7 Days',
                    'Last 30 Days',
                    'This Month'
                  ].map(range => (
                    <button
                      key={range}
                      onClick={() => {
                        setDateRange(range);
                        setShowDatePicker(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-[12.5px] font-bold rounded-lg transition-all ${
                        range === dateRange 
                          ? 'bg-primary-container text-primary' 
                          : 'text-text-secondary hover:bg-bg-surface-secondary'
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
      </div>

      {/* 2. FILTER BAR */}
      <div className="bg-white border border-border-default/80 rounded-[20px] p-4 mb-6 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.03)] flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-text-secondary mr-1.5">
          <Filter size={16} className="text-text-tertiary" />
          <span className="text-[13px] font-bold tracking-tight">Filters:</span>
        </div>

        {renderDropdown('Vertical', selectedVertical, verticals, 'vertical', setSelectedVertical)}
        {renderDropdown('Zone', selectedZone, zones, 'zone', setSelectedZone)}
        {renderDropdown('Region', selectedRegion, regions, 'region', setSelectedRegion)}
        {renderDropdown('Dealer Group', selectedDealerGroup, dealerGroups, 'dealerGroup', setSelectedDealerGroup)}
        {renderDropdown('Dealer', selectedDealer, dealers, 'dealer', setSelectedDealer)}

        <div className="flex items-center gap-2 ml-auto">
          <button 
            onClick={handleApplyFilters}
            className="h-[40px] px-5 bg-primary text-white text-[13.5px] font-bold rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-sm shadow-primary/10 cursor-pointer"
          >
            Apply
          </button>
          <button 
            onClick={handleClearFilters}
            className="h-[40px] px-4 border border-border-default hover:border-border-emphasis hover:bg-bg-surface-secondary/40 text-[13.5px] font-bold rounded-lg text-text-secondary transition-all cursor-pointer"
          >
            Clear
          </button>
        </div>
      </div>

      {/* 3. DYNAMIC STATS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {/* Total Spend */}
        <div className="bg-white p-5 rounded-[22px] border border-border-default/80 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.03)] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-widest">Total Spend</span>
            <h3 className="text-[24px] font-black text-text-primary mt-1 tracking-tight">{stats.spend}</h3>
          </div>
          <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100/50">
            <Clock size={18} strokeWidth={2.5} />
          </div>
        </div>

        {/* Total Clicks */}
        <div className="bg-white p-5 rounded-[22px] border border-border-default/80 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.03)] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-widest">Total Clicks</span>
            <h3 className="text-[24px] font-black text-text-primary mt-1 tracking-tight">{stats.clicks}</h3>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center border border-primary/5">
            <BarChart3 size={18} strokeWidth={2.5} />
          </div>
        </div>

        {/* Average CTR */}
        <div className="bg-white p-5 rounded-[22px] border border-border-default/80 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.03)] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-widest">Avg. CTR</span>
            <h3 className="text-[24px] font-black text-emerald-700 mt-1 tracking-tight">{stats.ctr}</h3>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#E8F5E9] text-emerald-700 flex items-center justify-center border border-emerald-100/50">
            <CheckCircle2 size={18} strokeWidth={2.5} />
          </div>
        </div>

        {/* Total Leads */}
        <div className="bg-white p-5 rounded-[22px] border border-border-default/80 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.03)] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-widest">Total Leads</span>
            <h3 className="text-[24px] font-black text-indigo-700 mt-1 tracking-tight">{stats.leads}</h3>
          </div>
          <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center border border-indigo-100/50">
            <ShieldAlert size={18} strokeWidth={2.5} />
          </div>
        </div>
      </div>

      {/* 4. DYNAMIC CHART: OUTLET WISE CREATIVE PERFORMANCE */}
      <div className="bg-white border border-border-default/80 rounded-[24px] p-6 mb-8 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)] select-none">
        
        {/* Chart Header Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-default pb-4 mb-6">
          <div>
            <h2 className="text-[15px] font-extrabold text-text-primary tracking-tight">Outlet Wise Creative Performance</h2>
            <p className="text-[11.5px] text-text-tertiary font-medium">Click distribution (bars) mapped against Enquiry Contribution % (line).</p>
          </div>

          {/* Interactive Legends */}
          <div className="flex items-center gap-6 text-[12.5px] font-bold">
            <button 
              onClick={() => setShowClicksSeries(!showClicksSeries)}
              className={`flex items-center gap-2 transition-all hover:opacity-80 cursor-pointer ${showClicksSeries ? '' : 'opacity-40 line-through'}`}
            >
              <span className="w-3 h-3 rounded-full bg-[#1976D2]" />
              <span className="text-text-secondary">Clicks</span>
            </button>
            <button 
              onClick={() => setShowEnquirySeries(!showEnquirySeries)}
              className={`flex items-center gap-2 transition-all hover:opacity-80 cursor-pointer ${showEnquirySeries ? '' : 'opacity-40 line-through'}`}
            >
              <span className="w-3 h-3 rounded-full bg-[#FF5A1F]" />
              <span className="text-text-secondary">Enquiry Contribution</span>
            </button>
          </div>

          {/* Zoom & Pan Toolbar */}
          <div className="flex items-center gap-1.5 bg-bg-surface-secondary/60 border border-border-default rounded-xl p-1 shrink-0">
            <button 
              onClick={handleZoomIn}
              title="Zoom In"
              className="p-2 text-text-secondary hover:bg-white rounded-lg hover:text-text-primary hover:shadow-xs transition-all cursor-pointer"
            >
              <ZoomIn size={14} strokeWidth={2.5} />
            </button>
            <button 
              onClick={handleZoomOut}
              title="Zoom Out"
              className="p-2 text-text-secondary hover:bg-white rounded-lg hover:text-text-primary hover:shadow-xs transition-all cursor-pointer"
            >
              <ZoomOut size={14} strokeWidth={2.5} />
            </button>
            <button 
              title="Pan chart"
              className={`p-2 rounded-lg transition-all cursor-pointer ${zoomLevel > 1 ? 'text-primary bg-white shadow-xs' : 'text-text-tertiary cursor-not-allowed'}`}
            >
              <Hand size={14} strokeWidth={2.5} />
            </button>
            <button 
              onClick={handleResetZoom}
              title="Reset Zoom"
              className="p-2 text-text-secondary hover:bg-white rounded-lg hover:text-text-primary hover:shadow-xs transition-all cursor-pointer"
            >
              <Home size={14} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* SVG Drawing Area */}
        <div className="relative overflow-hidden w-full h-[280px]">
          {filteredCreatives.length === 0 ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50/50 rounded-xl">
              <BarChart3 className="w-8 h-8 text-text-tertiary mb-2" />
              <span className="text-[13px] font-bold text-text-secondary">No data matches your selected filters.</span>
            </div>
          ) : (
            <div 
              className="w-full h-full"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              style={{ cursor: zoomLevel > 1 ? (isPanning ? 'grabbing' : 'grab') : 'default' }}
            >
              <svg width="100%" height="100%" className="overflow-visible">
                {/* Axes background grids */}
                {Array.from({ length: 5 }).map((_, idx) => {
                  const y = paddingY + (idx * (chartHeight - paddingY * 2)) / 4;
                  return (
                    <line
                      key={`grid-${idx}`}
                      x1={paddingX}
                      x2={`calc(100% - ${paddingX}px)`}
                      y1={y}
                      y2={y}
                      stroke="#F0F0F0"
                      strokeWidth={1}
                    />
                  );
                })}

                {/* Y-Axis labels Left (Clicks) */}
                {showClicksSeries && [80000, 60000, 40000, 20000, 0].map((val, idx) => {
                  const y = paddingY + (idx * (chartHeight - paddingY * 2)) / 4;
                  return (
                    <text
                      key={`label-l-${idx}`}
                      x={paddingX - 12}
                      y={y + 4}
                      textAnchor="end"
                      className="text-[10px] font-extrabold fill-text-tertiary"
                    >
                      {val.toLocaleString()}
                    </text>
                  );
                })}

                {/* Y-Axis labels Right (Enquiry %) */}
                {showEnquirySeries && ['20%', '15%', '10%', '5%', '0%'].map((val, idx) => {
                  const y = paddingY + (idx * (chartHeight - paddingY * 2)) / 4;
                  return (
                    <text
                      key={`label-r-${idx}`}
                      x={`calc(100% - ${paddingX - 12}px)`}
                      y={y + 4}
                      textAnchor="start"
                      className="text-[10px] font-extrabold fill-text-tertiary"
                    >
                      {val}
                    </text>
                  );
                })}

                {/* Draw dynamic data series */}
                {(() => {
                  const seriesData = filteredCreatives;
                  const itemWidth = 52 * zoomLevel;
                  
                  // Coordinate calculation loops
                  return (
                    <g style={{ transform: `translateX(${-scrollOffset}px)` }} className="transition-transform duration-100">
                      {seriesData.map((item, idx) => {
                        const x = paddingX + idx * itemWidth + itemWidth / 2;
                        
                        // Height scaling Click series
                        const maxVal = 80000;
                        const clickVal = Math.min(item.clicks, maxVal);
                        const clickHeight = ((clickVal) / maxVal) * (chartHeight - paddingY * 2);
                        const clickY = chartHeight - paddingY - clickHeight;

                        // Height scaling Enquiry series
                        const enqVal = Math.min(item.enquiryContribution, 20);
                        const enqY = chartHeight - paddingY - (enqVal / 20) * (chartHeight - paddingY * 2);

                        // Abbreviate X label
                        const displayLabel = item.name.length > 25 ? item.name.substring(0, 25) + '...' : item.name;

                        return (
                          <g key={item.id} className="group/item">
                            {/* Hover transparent helper box for easier tooltip trigger */}
                            <rect
                              x={x - itemWidth / 2}
                              y={paddingY}
                              width={itemWidth}
                              height={chartHeight - paddingY * 2}
                              fill="transparent"
                              className="cursor-pointer"
                              onMouseEnter={(e) => {
                                setActiveTooltipIndex(idx);
                                setTooltipPos({ x: e.clientX, y: e.clientY });
                              }}
                              onMouseMove={(e) => {
                                setTooltipPos({ x: e.clientX, y: e.clientY });
                              }}
                              onMouseLeave={() => {
                                setActiveTooltipIndex(null);
                              }}
                            />

                            {/* Clicks Bars */}
                            {showClicksSeries && (
                              <rect
                                x={x - 8}
                                y={clickY}
                                width={16}
                                height={Math.max(0, clickHeight)}
                                fill="#1976D2"
                                rx={4}
                                className="transition-all duration-300 hover:fill-primary-dark/85"
                              />
                            )}

                            {/* X-axis labels rotated */}
                            <text
                              x={x}
                              y={chartHeight - 12}
                              textAnchor="end"
                              transform={`rotate(-40, ${x}, ${chartHeight - 12})`}
                              className="text-[9px] font-bold fill-text-secondary select-none pointer-events-none"
                            >
                              {displayLabel}
                            </text>
                          </g>
                        );
                      })}

                      {/* Line series for Enquiry Contribution */}
                      {showEnquirySeries && seriesData.length > 1 && (
                        <path
                          d={seriesData.map((item, idx) => {
                            const x = paddingX + idx * (52 * zoomLevel) + (52 * zoomLevel) / 2;
                            const enqVal = Math.min(item.enquiryContribution, 20);
                            const enqY = chartHeight - paddingY - (enqVal / 20) * (chartHeight - paddingY * 2);
                            return `${idx === 0 ? 'M' : 'L'} ${x} ${enqY}`;
                          }).join(' ')}
                          fill="none"
                          stroke="#FF5A1F"
                          strokeWidth={2.5}
                          className="pointer-events-none"
                        />
                      )}

                      {/* Circles overlay on the line */}
                      {showEnquirySeries && seriesData.map((item, idx) => {
                        const x = paddingX + idx * (52 * zoomLevel) + (52 * zoomLevel) / 2;
                        const enqVal = Math.min(item.enquiryContribution, 20);
                        const enqY = chartHeight - paddingY - (enqVal / 20) * (chartHeight - paddingY * 2);
                        return (
                          <circle
                            key={`dot-${item.id}`}
                            cx={x}
                            cy={enqY}
                            r={3.5}
                            fill="#FFFFFF"
                            stroke="#FF5A1F"
                            strokeWidth={2.5}
                            className="pointer-events-none"
                          />
                        );
                      })}
                    </g>
                  );
                })()}
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* CHART DYNAMIC FLOATING TOOLTIP */}
      {activeTooltipIndex !== null && filteredCreatives[activeTooltipIndex] && (
        <div 
          className="fixed z-[100] bg-white border border-border-default shadow-2xl rounded-2xl p-4 w-76 pointer-events-none transform -translate-x-1/2 -translate-y-full mt-[-12px] font-sans"
          style={{ left: tooltipPos.x, top: tooltipPos.y }}
        >
          <div className="text-[11.5px] font-black text-text-primary leading-tight mb-2 truncate max-w-full">
            {filteredCreatives[activeTooltipIndex].name}
          </div>
          <div className="flex flex-col gap-1 text-[12px] font-semibold text-text-secondary">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1976D2]" />
              <span>Clicks: <strong className="text-text-primary font-black">{filteredCreatives[activeTooltipIndex].clicks.toLocaleString()}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A1F]" />
              <span>Enquiry Contribution: <strong className="text-text-primary font-black">{filteredCreatives[activeTooltipIndex].enquiryContribution}%</strong></span>
            </div>
          </div>
        </div>
      )}

      {/* 5. TOP PERFORMING CREATIVES TABLE */}
      <div className="bg-white border border-border-default/80 rounded-[24px] p-6 mb-8 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)] select-none">
        
        {/* Table Header Section */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-default pb-4 mb-5">
          <div>
            <h2 className="text-[15px] font-extrabold text-text-primary tracking-tight">Top Performing Creatives ( Overall )</h2>
            <p className="text-[11.5px] text-text-tertiary font-medium">Ranked summary of creative asset parameters and performance data.</p>
          </div>

          {/* Search bar inside table */}
          <div className="relative w-64 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary group-focus-within:text-primary transition-colors" />
            <input
              type="text"
              placeholder="Search creatives by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-[36px] pl-9 pr-4 rounded-xl border border-border-default bg-white text-[12.5px] font-medium outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>
        </div>

        {/* Tab Row Campaign */}
        <div className="flex border-b border-border-default bg-slate-50/50 p-1.5 rounded-xl gap-2 mb-4 w-fit select-none">
          <button className="px-4 py-1.5 bg-white shadow-xs rounded-lg text-primary text-[12px] font-black border border-border-default">
            Campaign
          </button>
          <button className="px-4 py-1.5 hover:bg-white/40 text-text-secondary text-[12px] font-bold rounded-lg cursor-not-allowed">
            Ad Set
          </button>
          <button className="px-4 py-1.5 hover:bg-white/40 text-text-secondary text-[12px] font-bold rounded-lg cursor-not-allowed">
            Creative Asset
          </button>
        </div>

        {/* Creatives Table */}
        <div className="overflow-x-auto custom-scrollbar border border-border-default/60 rounded-xl">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-slate-50/80 border-b border-border-default text-[11px] font-extrabold text-text-secondary uppercase tracking-wider select-none">
                <th className="py-3 px-4 font-extrabold">Creatives</th>
                <th className="py-3 px-4 font-extrabold cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('name')}>
                  <span className="flex items-center gap-1">Name <ArrowUpDown size={12} /></span>
                </th>
                <th className="py-3 px-4 font-extrabold cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('impressionsNum')}>
                  <span className="flex items-center gap-1">Impressions <ArrowUpDown size={12} /></span>
                </th>
                <th className="py-3 px-4 font-extrabold cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('clicks')}>
                  <span className="flex items-center gap-1">Clicks <ArrowUpDown size={12} /></span>
                </th>
                <th className="py-3 px-4 font-extrabold cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('ctrNum')}>
                  <span className="flex items-center gap-1">CTR <ArrowUpDown size={12} /></span>
                </th>
                <th className="py-3 px-4 font-extrabold cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('spendsNum')}>
                  <span className="flex items-center gap-1">Spends <ArrowUpDown size={12} /></span>
                </th>
                <th className="py-3 px-4 font-extrabold cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('leads')}>
                  <span className="flex items-center gap-1">Leads <ArrowUpDown size={12} /></span>
                </th>
                <th className="py-3 px-4 font-extrabold cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('cplNum')}>
                  <span className="flex items-center gap-1">CPL <ArrowUpDown size={12} /></span>
                </th>
                <th className="py-3 px-4 font-extrabold cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('enquiryContribution')}>
                  <span className="flex items-center gap-1">Enquiry% <ArrowUpDown size={12} /></span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-default/60 text-[12.5px] font-bold text-text-secondary">
              {sortedCreatives.map((creative) => (
                <tr key={creative.id} className="hover:bg-slate-50/40 transition-colors">
                  <td className="py-3 px-4">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-border-default bg-slate-100">
                      <img 
                        src={creative.image} 
                        alt="Creative Thumbnail" 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800';
                        }}
                      />
                    </div>
                  </td>
                  <td className="py-3 px-4 text-text-primary text-[13px] font-semibold max-w-[280px]">
                    <div className="truncate" title={creative.name}>{creative.name}</div>
                  </td>
                  <td className="py-3 px-4 font-semibold">{creative.impressions}</td>
                  <td className="py-3 px-4 font-semibold">{creative.clicks.toLocaleString()}</td>
                  <td className="py-3 px-4 font-semibold text-emerald-600">{creative.ctr}</td>
                  <td className="py-3 px-4 font-semibold">{creative.spends}</td>
                  <td className="py-3 px-4 font-semibold text-indigo-600">{creative.leads}</td>
                  <td className="py-3 px-4 font-semibold">{creative.cpl}</td>
                  <td className="py-3 px-4 font-semibold text-orange-600">{creative.enquiryContribution}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 6. CAROUSEL: TOP FACEBOOK ADS */}
      <div className="bg-white border border-border-default/80 rounded-[24px] p-6 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)] select-none">
        
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-border-default pb-4 mb-6">
          <div>
            <h2 className="text-[15px] font-extrabold text-text-primary tracking-tight">Top Facebook Ads</h2>
            <p className="text-[11.5px] text-text-tertiary font-medium">Visual preview and live tracking of sponsored Facebook campaign creatives.</p>
          </div>

          {/* Navigation buttons */}
          {filteredAds.length > 4 && (
            <div className="flex items-center gap-1.5">
              <button 
                onClick={() => setCarouselIndex(prev => Math.max(0, prev - 1))}
                disabled={carouselIndex === 0}
                className="w-8 h-8 rounded-full border border-border-default flex items-center justify-center hover:bg-bg-surface-secondary/40 text-text-secondary disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button 
                onClick={() => setCarouselIndex(prev => Math.min(filteredAds.length - 4, prev + 1))}
                disabled={carouselIndex >= filteredAds.length - 4}
                className="w-8 h-8 rounded-full border border-border-default flex items-center justify-center hover:bg-bg-surface-secondary/40 text-text-secondary disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Cards Row */}
        {filteredAds.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 bg-slate-50/50 rounded-xl">
            <ExternalLink className="w-8 h-8 text-text-tertiary mb-2" />
            <span className="text-[13px] font-bold text-text-secondary">No Facebook Ads match the selected filters.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 overflow-hidden relative">
            {filteredAds.slice(carouselIndex, carouselIndex + 4).map((ad) => {
              const isDescExpanded = expandedAdDesc[ad.id] || false;
              const displayDesc = isDescExpanded ? ad.description : `${ad.description.slice(0, 75)}...`;

              return (
                <div 
                  key={ad.id} 
                  className="bg-white border border-border-default rounded-[20px] overflow-hidden flex flex-col hover:shadow-lg transition-all duration-300"
                >
                  {/* Card Header Info */}
                  <div className="p-4 border-b border-border-default bg-slate-50/30 flex flex-col">
                    <span className="text-[12.5px] font-bold text-text-primary tracking-tight truncate" title={ad.dealer}>{ad.dealer}</span>
                    <span className="text-[9px] font-extrabold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded mt-1 uppercase w-fit select-none">Sponsored</span>
                    <span className="text-[9.5px] font-semibold text-text-tertiary mt-1.5 select-all">Campaign: {ad.campaignId}</span>
                  </div>

                  {/* Ad Image Content */}
                  <div className="relative w-full aspect-video border-b border-border-default bg-slate-100 overflow-hidden">
                    <img 
                      src={ad.image} 
                      alt="Ad Creative Preview" 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800';
                      }}
                    />
                  </div>

                  {/* Copy Description block */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div className="mb-4">
                      <p className="text-[12px] font-semibold text-text-secondary leading-relaxed select-text">
                        {displayDesc}
                      </p>
                      {ad.description.length > 75 && (
                        <button 
                          onClick={() => setExpandedAdDesc(prev => ({ ...prev, [ad.id]: !isDescExpanded }))}
                          className="text-[11px] font-extrabold text-primary hover:text-primary-dark mt-1 cursor-pointer select-none"
                        >
                          {isDescExpanded ? 'Read less' : 'Read more'}
                        </button>
                      )}
                    </div>

                    {/* Stats List inside card */}
                    <div className="border-t border-border-default/80 pt-3 flex flex-col gap-1.5">
                      <div className="flex justify-between text-[11px] font-bold text-text-tertiary">
                        <span>Impressions</span>
                        <span className="text-text-primary font-extrabold">{ad.impressions.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-[11px] font-bold text-text-tertiary">
                        <span>Spend</span>
                        <span className="text-text-primary font-extrabold">₹{ad.spend.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-[11px] font-bold text-text-tertiary">
                        <span>Clicks</span>
                        <span className="text-text-primary font-extrabold">{ad.clicks.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-[11px] font-bold text-text-tertiary">
                        <span>Leads</span>
                        <span className="text-indigo-600 font-extrabold">{ad.leads}</span>
                      </div>
                      <div className="flex justify-between text-[11px] font-bold text-text-tertiary border-t border-dashed border-border-default pt-1.5 mt-0.5">
                        <span>CPL</span>
                        <span className="text-emerald-700 font-extrabold">₹{ad.cpl.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
