import React, { useState, useMemo } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  ShieldAlert, 
  Search, 
  Calendar as CalendarIcon, 
  ChevronDown, 
  Sparkles, 
  Filter,
  Play,
  Image as ImageIcon,
  Info,
  Layers,
  MapPin,
  TrendingUp,
  SlidersHorizontal
} from 'lucide-react';

interface LiveCreative {
  id: string;
  name: string;
  vertical: string;
  zone: string;
  region: string;
  dealerGroup: string;
  dealer: string;
  ratio: '1:1' | '9:16';
  type: 'Static' | 'Video';
  image: string;
  liveSince: string;
  firstLiveDate: string;
  outlets: string[];
  // Raw stats
  impressionsNum: number;
  clicks: number;
  ctrNum: number; // CTR in %
  spendsNum: number; // in INR
  leads: number;
  cplNum: number; // in INR
}

const mockLiveCreatives: LiveCreative[] = [
  {
    id: 'lc-1',
    name: 'KTM Duke 390 - Monsoon Thrills Campaign',
    vertical: 'Two Wheelers',
    zone: 'South',
    region: 'Karnataka',
    dealerGroup: 'Khivraj Group',
    dealer: 'Triumph Whitefield',
    ratio: '1:1',
    type: 'Static',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800',
    liveSince: '5 days ago',
    firstLiveDate: '01-Jul-2026',
    outlets: ['Triumph Whitefield', 'Triumph Electronic City', 'Triumph JP Nagar'],
    impressionsNum: 480000,
    clicks: 3840,
    ctrNum: 0.80,
    spendsNum: 18450,
    leads: 184,
    cplNum: 100.27
  },
  {
    id: 'lc-2',
    name: 'Triumph Speed 400 - City Explorer Reel',
    vertical: 'Premium Motorcycles',
    zone: 'South',
    region: 'Karnataka',
    dealerGroup: 'Triumph Dealers',
    dealer: 'Triumph JP Nagar',
    ratio: '9:16',
    type: 'Video',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800',
    liveSince: '3 days ago',
    firstLiveDate: '03-Jul-2026',
    outlets: ['Triumph JP Nagar', 'Triumph Whitefield'],
    impressionsNum: 650000,
    clicks: 5850,
    ctrNum: 0.90,
    spendsNum: 24200,
    leads: 220,
    cplNum: 110.00
  },
  {
    id: 'lc-3',
    name: 'Bajaj Pulsar N250 - Aggressive Street Naked',
    vertical: 'Two Wheelers',
    zone: 'East',
    region: 'Maharashtra',
    dealerGroup: 'Khivraj Group',
    dealer: 'KTM Ranchi',
    ratio: '1:1',
    type: 'Video',
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&q=80&w=800',
    liveSince: '7 days ago',
    firstLiveDate: '29-Jun-2026',
    outlets: ['KTM Ranchi', 'Triumph Whitefield'],
    impressionsNum: 320000,
    clicks: 1760,
    ctrNum: 0.55,
    spendsNum: 12000,
    leads: 85,
    cplNum: 141.17
  },
  {
    id: 'lc-4',
    name: 'Triumph Scrambler 400X - Off-Road Dominator',
    vertical: 'Premium Motorcycles',
    zone: 'South',
    region: 'Karnataka',
    dealerGroup: 'Triumph Dealers',
    dealer: 'Triumph Whitefield',
    ratio: '1:1',
    type: 'Static',
    image: 'https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&q=80&w=800',
    liveSince: '4 days ago',
    firstLiveDate: '02-Jul-2026',
    outlets: ['Triumph Whitefield', 'Triumph JP Nagar'],
    impressionsNum: 290000,
    clicks: 2175,
    ctrNum: 0.75,
    spendsNum: 9800,
    leads: 92,
    cplNum: 106.52
  },
  {
    id: 'lc-5',
    name: 'EV Sedan Launch - Future of Commute Story',
    vertical: 'Four Wheelers',
    zone: 'North',
    region: 'Delhi',
    dealerGroup: 'Ranchi Motors',
    dealer: 'KTM Ranchi',
    ratio: '9:16',
    type: 'Static',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800',
    liveSince: '6 days ago',
    firstLiveDate: '30-Jun-2026',
    outlets: ['KTM Ranchi', 'Triumph Electronic City'],
    impressionsNum: 890000,
    clicks: 6675,
    ctrNum: 0.75,
    spendsNum: 31000,
    leads: 310,
    cplNum: 100.00
  },
  {
    id: 'lc-6',
    name: 'KTM RC 390 - Track Edition Launch Reel',
    vertical: 'Two Wheelers',
    zone: 'West',
    region: 'Florida',
    dealerGroup: 'Triumph Dealers',
    dealer: 'Triumph JP Nagar',
    ratio: '9:16',
    type: 'Video',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800',
    liveSince: '2 days ago',
    firstLiveDate: '04-Jul-2026',
    outlets: ['Triumph JP Nagar', 'Triumph Whitefield', 'Triumph Electronic City'],
    impressionsNum: 420000,
    clicks: 4620,
    ctrNum: 1.10,
    spendsNum: 19800,
    leads: 198,
    cplNum: 100.00
  },
  {
    id: 'lc-7',
    name: 'SUV Adventure - Hills Calling Campaign',
    vertical: 'Four Wheelers',
    zone: 'North',
    region: 'Delhi',
    dealerGroup: 'Ranchi Motors',
    dealer: 'KTM Ranchi',
    ratio: '1:1',
    type: 'Static',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    liveSince: '8 days ago',
    firstLiveDate: '28-Jun-2026',
    outlets: ['KTM Ranchi'],
    impressionsNum: 750000,
    clicks: 3750,
    ctrNum: 0.50,
    spendsNum: 22000,
    leads: 185,
    cplNum: 118.91
  },
  {
    id: 'lc-8',
    name: 'Triumph Speed T4 - Iconic Modern Classic Story',
    vertical: 'Premium Motorcycles',
    zone: 'South',
    region: 'Karnataka',
    dealerGroup: 'Triumph Dealers',
    dealer: 'Triumph Electronic City',
    ratio: '9:16',
    type: 'Static',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800',
    liveSince: '9 days ago',
    firstLiveDate: '27-Jun-2026',
    outlets: ['Triumph Electronic City', 'Triumph JP Nagar'],
    impressionsNum: 510000,
    clicks: 3468,
    ctrNum: 0.68,
    spendsNum: 14500,
    leads: 115,
    cplNum: 126.08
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

  // Table search query
  const [searchQuery, setSearchQuery] = useState('');

  // Info popup state: store creative ID to display outlet list popover
  const [activeInfoCreativeId, setActiveInfoCreativeId] = useState<string | null>(null);

  // Dropdown open states
  const [openDropdown, setOpenDropdown] = useState<'vertical' | 'zone' | 'region' | 'dealerGroup' | 'dealer' | null>(null);

  // Lists of filter choices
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

  // Filtered and sorted live creatives
  const processedCreatives = useMemo(() => {
    // 1. Filter
    const filtered = mockLiveCreatives.filter(item => {
      if (appliedFilters.vertical !== 'All' && item.vertical !== appliedFilters.vertical) return false;
      if (appliedFilters.zone !== 'All' && item.zone !== appliedFilters.zone) return false;
      if (appliedFilters.region !== 'All' && item.region !== appliedFilters.region) return false;
      if (appliedFilters.dealerGroup !== 'All' && item.dealerGroup !== appliedFilters.dealerGroup) return false;
      if (appliedFilters.dealer !== 'All' && item.dealer !== appliedFilters.dealer) return false;
      
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        return item.name.toLowerCase().includes(query) || item.vertical.toLowerCase().includes(query);
      }
      return true;
    });

    // 2. Default Sort: CTR Highest -> Lowest
    return [...filtered].sort((a, b) => b.ctrNum - a.ctrNum);
  }, [appliedFilters, searchQuery]);

  // Segment creatives by aspect ratio
  const creatives1to1 = useMemo(() => {
    return processedCreatives.filter(item => item.ratio === '1:1');
  }, [processedCreatives]);

  const creatives9to16 = useMemo(() => {
    return processedCreatives.filter(item => item.ratio === '9:16');
  }, [processedCreatives]);

  // Calculate dynamic stats for cards
  const stats = useMemo(() => {
    let spend = 0;
    let clicks = 0;
    let leads = 0;
    let totalCTR = 0;
    
    processedCreatives.forEach(c => {
      spend += c.spendsNum;
      clicks += c.clicks;
      leads += c.leads;
      totalCTR += c.ctrNum;
    });

    const avgCTR = processedCreatives.length > 0 ? (totalCTR / processedCreatives.length).toFixed(2) : '0.00';
    
    return {
      spend: spend.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }),
      clicks: clicks >= 1000 ? `${(clicks / 1000).toFixed(1)}K` : clicks.toLocaleString(),
      leads: leads.toLocaleString('en-IN'),
      ctr: `${avgCTR}%`
    };
  }, [processedCreatives]);

  // Render dropdown filter helper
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
          className={`flex items-center justify-between w-full h-[40px] px-3.5 rounded-lg border bg-bg-surface text-[14px] font-normal text-text-primary transition-all hover:bg-bg-surface-secondary/40 select-none cursor-pointer ${
            isOpen ? 'border-primary ring-2 ring-primary/10' : 'border-border-default'
          }`}
        >
          <span className="truncate">{value === 'All' ? label : value}</span>
          <ChevronDown size={14} className={`text-text-tertiary transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary' : ''}`} />
        </button>

        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpenDropdown(null)} />
            <div className="absolute top-full left-0 right-0 mt-1.5 bg-bg-surface border border-border-default shadow-xl rounded-xl max-h-[220px] overflow-y-auto z-50 py-1.5 custom-scrollbar">
              {options.map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    setValue(option);
                    setOpenDropdown(null);
                  }}
                  className={`flex items-center justify-between w-full px-4 py-2.5 text-left text-[13px] font-normal transition-all cursor-pointer ${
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

  // Helper card renderer
  const renderCreativeCard = (creative: LiveCreative) => {
    const isInfoOpen = activeInfoCreativeId === creative.id;
    const aspectClass = creative.ratio === '9:16' ? 'aspect-[9/16]' : 'aspect-square';
    
    return (
      <div 
        key={creative.id} 
        className="flex flex-col bg-bg-surface border border-border-default/80 rounded-[20px] overflow-hidden hover:shadow-lg transition-all duration-300 w-full"
      >
        {/* Visual Preview */}
        <div className={`relative w-full ${aspectClass} bg-bg-surface-secondary overflow-hidden group`}>
          <img 
            src={creative.image} 
            alt={creative.name} 
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
          />
          
          {/* Format Badge (Static vs Video) */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-md text-white px-2.5 py-1 rounded-full text-[10px] font-normal">
            {creative.type === 'Video' ? (
              <>
                <Play size={10} className="fill-white" />
                <span>Video</span>
              </>
            ) : (
              <>
                <ImageIcon size={10} />
                <span>Static</span>
              </>
            )}
          </div>

          {/* Aspect Ratio Badge */}
          <div className="absolute bottom-3 right-3 bg-bg-surface/90 backdrop-blur-md text-text-primary px-2.5 py-1 rounded-full text-[10px] font-normal border border-border-default/20">
            {creative.ratio}
          </div>

          {/* Info Button in Top-Right corner */}
          <div className="absolute top-3 right-3">
            <button 
              onClick={() => setActiveInfoCreativeId(isInfoOpen ? null : creative.id)}
              className="w-7 h-7 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <Info size={14} />
            </button>

            {/* Outlets Popover */}
            {isInfoOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setActiveInfoCreativeId(null)} />
                <div className="absolute right-0 top-full mt-1.5 bg-bg-surface/95 backdrop-blur-md border border-border-default/80 shadow-xl rounded-xl p-3.5 z-40 w-[220px] font-sans">
                  <div className="text-[10px] font-normal text-text-tertiary uppercase tracking-widest mb-2 flex items-center gap-1.5">
                    <MapPin size={11} className="text-primary" />
                    <span>Live Outlets</span>
                  </div>
                  <div className="flex flex-col gap-1.5 max-h-[140px] overflow-y-auto custom-scrollbar">
                    {creative.outlets.map((outlet, oIdx) => (
                      <div key={oIdx} className="flex items-center gap-2 text-[12px] font-normal text-text-primary">
                        <span className="w-1.5 h-1.5 rounded-full bg-success animate-ping" />
                        <span className="truncate">{outlet}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Content Area */}
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            {/* Creative Title */}
            <h4 className="text-[14.5px] font-bold text-text-primary leading-snug tracking-tight mb-2 truncate-2-lines" title={creative.name}>
              {creative.name}
            </h4>

            {/* Live dates details */}
            <div className="flex flex-col gap-1 text-[11px] font-normal text-text-tertiary mb-3.5">
              <div className="flex justify-between items-center bg-bg-page p-1 px-2 rounded-md">
                <span>Live Since</span>
                <span className="text-text-primary font-normal">{creative.liveSince}</span>
              </div>
              <div className="flex justify-between items-center bg-bg-page p-1 px-2 rounded-md">
                <span>First Live Date</span>
                <span className="text-text-primary font-normal">{creative.firstLiveDate}</span>
              </div>
            </div>
          </div>

          {/* Compact KPI metric cards grid */}
          <div className="grid grid-cols-3 gap-1.5 border-t border-border-default/60 pt-3">
            {/* Impressions */}
            <div className="bg-bg-page/70 border border-border-default p-1.5 rounded-lg text-center flex flex-col justify-center">
              <span className="text-[10px] font-normal text-text-tertiary uppercase tracking-wider">Imps</span>
              <span className="text-[12px] font-normal text-text-primary mt-0.5">
                {creative.impressionsNum >= 1000 ? `${(creative.impressionsNum / 1000).toFixed(0)}K` : creative.impressionsNum}
              </span>
            </div>

            {/* Clicks */}
            <div className="bg-bg-page/70 border border-border-default p-1.5 rounded-lg text-center flex flex-col justify-center">
              <span className="text-[10px] font-normal text-text-tertiary uppercase tracking-wider">Clicks</span>
              <span className="text-[12px] font-normal text-text-primary mt-0.5">{creative.clicks}</span>
            </div>

            {/* CTR */}
            <div className="bg-success-container/40 border border-success-container/30 p-1.5 rounded-lg text-center flex flex-col justify-center">
              <span className="text-[10px] font-normal text-on-success-container uppercase tracking-wider">CTR</span>
              <span className="text-[12px] font-normal text-on-success-container mt-0.5">{creative.ctrNum.toFixed(2)}%</span>
            </div>

            {/* Spends */}
            <div className="bg-bg-page/70 border border-border-default p-1.5 rounded-lg text-center flex flex-col justify-center">
              <span className="text-[10px] font-normal text-text-tertiary uppercase tracking-wider">Spend</span>
              <span className="text-[12px] font-normal text-text-primary mt-0.5">₹{(creative.spendsNum / 1000).toFixed(1)}K</span>
            </div>

            {/* Leads */}
            <div className="bg-indigo-50/40 border border-indigo-100/30 p-1.5 rounded-lg text-center flex flex-col justify-center">
              <span className="text-[10px] font-normal text-indigo-800 uppercase tracking-wider">Leads</span>
              <span className="text-[12px] font-normal text-indigo-700 mt-0.5">{creative.leads}</span>
            </div>

            {/* CPL */}
            <div className="bg-bg-page/70 border border-border-default p-1.5 rounded-lg text-center flex flex-col justify-center">
              <span className="text-[10px] font-normal text-text-tertiary uppercase tracking-wider">CPL</span>
              <span className="text-[12px] font-normal text-text-primary mt-0.5">₹{Math.round(creative.cplNum)}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-bg-page overflow-y-auto select-none font-sans p-8">
      
      {/* 1. HEADER ZONE */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#3B82F6] to-cyan-400 flex items-center justify-center text-white shadow-md shadow-blue-500/10">
            <SlidersHorizontal size={20} className="animate-pulse" />
          </div>
          <div>
            <h1 className="text-[16px] font-bold text-text-primary leading-tight tracking-tight">Live Creatives</h1>
            <p className="text-[12px] text-text-tertiary font-normal mt-0.5">Dashboard of all active social media campaign creative segments.</p>
          </div>
        </div>

        {/* Date picker */}
        <div className="relative">
          <button 
            onClick={() => setShowDatePicker(!showDatePicker)}
            className="flex h-[40px] items-center gap-2 rounded-xl border border-border-default bg-bg-surface px-4 text-[14px] font-normal text-text-secondary hover:bg-bg-surface-secondary/40 active:scale-[0.98] transition-all cursor-pointer shadow-sm"
          >
            <CalendarIcon size={14} className="text-text-tertiary" />
            <span>{dateRange}</span>
            <ChevronDown size={14} className={`text-text-tertiary transition-transform ${showDatePicker ? 'rotate-180' : ''}`} />
          </button>

          {showDatePicker && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowDatePicker(false)} />
              <div className="absolute right-0 top-full mt-2 bg-bg-surface border border-border-default shadow-lg rounded-xl p-4 z-50 w-72">
                <div className="text-[11px] font-normal text-text-tertiary uppercase tracking-widest mb-3">Select Range</div>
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
                      className={`w-full text-left px-3 py-2 text-[13px] font-normal rounded-lg transition-all ${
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
      <div className="bg-bg-surface border border-border-default/80 rounded-[20px] p-4 mb-6 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.03)] flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-text-secondary mr-1.5">
          <Filter size={16} className="text-text-tertiary" />
          <span className="text-[13px] font-normal tracking-tight">Filters:</span>
        </div>

        {renderDropdown('Vertical', selectedVertical, verticals, 'vertical', setSelectedVertical)}
        {renderDropdown('Zone', selectedZone, zones, 'zone', setSelectedZone)}
        {renderDropdown('Region', selectedRegion, regions, 'region', setSelectedRegion)}
        {renderDropdown('Dealer Group', selectedDealerGroup, dealerGroups, 'dealerGroup', setSelectedDealerGroup)}
        {renderDropdown('Dealer', selectedDealer, dealers, 'dealer', setSelectedDealer)}

        <div className="flex items-center gap-2 ml-auto">
          <button 
            onClick={handleApplyFilters}
            className="h-[40px] px-5 bg-primary text-white text-[14px] font-normal rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-sm shadow-primary/10 cursor-pointer"
          >
            Apply
          </button>
          <button 
            onClick={handleClearFilters}
            className="h-[40px] px-4 border border-border-default hover:border-border-emphasis hover:bg-bg-surface-secondary/40 text-[14px] font-normal rounded-lg text-text-secondary transition-all cursor-pointer"
          >
            Clear
          </button>
        </div>
      </div>

      {/* 3. DYNAMIC STATS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Total Clicks */}
        <div className="bg-bg-surface border border-border-default rounded-2xl px-4 py-3.5 shadow-2xs hover:shadow-md hover:border-primary/30 transition-all flex items-center justify-between gap-3 group">
          <div className="min-w-0 flex flex-col gap-1.5">
            <span className="text-[12px] font-normal text-text-secondary leading-tight truncate">Total clicks</span>
            <h3 className="text-[20px] leading-none font-normal text-text-primary tracking-[-0.02em] tabular-nums">{stats.clicks}</h3>
          </div>
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary-container text-primary shrink-0 group-hover:scale-105 transition-transform">
            <TrendingUp size={18} strokeWidth={2} />
          </div>
        </div>

        {/* Total Spend */}
        <div className="bg-bg-surface border border-border-default rounded-2xl px-4 py-3.5 shadow-2xs hover:shadow-md hover:border-primary/30 transition-all flex items-center justify-between gap-3 group">
          <div className="min-w-0 flex flex-col gap-1.5">
            <span className="text-[12px] font-normal text-text-secondary leading-tight truncate">Total spend</span>
            <h3 className="text-[20px] leading-none font-normal text-text-primary tracking-[-0.02em] tabular-nums">{stats.spend}</h3>
          </div>
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary-container text-primary shrink-0 group-hover:scale-105 transition-transform">
            <Clock size={18} strokeWidth={2} />
          </div>
        </div>

        {/* Average CTR */}
        <div className="bg-bg-surface border border-border-default rounded-2xl px-4 py-3.5 shadow-2xs hover:shadow-md hover:border-primary/30 transition-all flex items-center justify-between gap-3 group">
          <div className="min-w-0 flex flex-col gap-1.5">
            <span className="text-[12px] font-normal text-text-secondary leading-tight truncate">Avg. CTR</span>
            <h3 className="text-[20px] leading-none font-normal text-text-primary tracking-[-0.02em] tabular-nums">{stats.ctr}</h3>
          </div>
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary-container text-primary shrink-0 group-hover:scale-105 transition-transform">
            <CheckCircle2 size={18} strokeWidth={2} />
          </div>
        </div>

        {/* Total Leads */}
        <div className="bg-bg-surface border border-border-default rounded-2xl px-4 py-3.5 shadow-2xs hover:shadow-md hover:border-primary/30 transition-all flex items-center justify-between gap-3 group">
          <div className="min-w-0 flex flex-col gap-1.5">
            <span className="text-[12px] font-normal text-text-secondary leading-tight truncate">Total leads</span>
            <h3 className="text-[20px] leading-none font-normal text-text-primary tracking-[-0.02em] tabular-nums">{stats.leads}</h3>
          </div>
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary-container text-primary shrink-0 group-hover:scale-105 transition-transform">
            <ShieldAlert size={18} strokeWidth={2} />
          </div>
        </div>
      </div>

      {/* 4. UTILITY SEARCH & GLOBAL INFO */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-[11px] font-normal text-text-tertiary uppercase tracking-widest">Default Sorting:</span>
          <span className="text-[12px] font-normal text-primary ml-1.5 bg-primary-container px-2 py-1 rounded-md">CTR (Highest → Lowest)</span>
        </div>

        {/* Table search query */}
        <div className="relative w-64 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search live creatives by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-[36px] pl-9 pr-4 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
      </div>

      {/* 5. 1:1 RATIO CREATIVES SECTION */}
      <div className="bg-bg-surface border border-border-default/80 rounded-xl p-6 mb-8 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-2 border-b border-border-default pb-4 mb-6">
          <div className="w-7 h-7 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
            <Layers size={15} />
          </div>
          <div>
            <h2 className="text-[14.5px] font-bold text-text-primary tracking-tight">1:1 Ratio Creatives (Square Layouts)</h2>
            <p className="text-[12px] text-text-tertiary font-normal">Standard square post creatives live across active feeds.</p>
          </div>
          <span className="ml-auto bg-bg-surface-secondary text-text-secondary px-2.5 py-0.5 rounded-full text-[11px] font-normal">
            {creatives1to1.length} Assets
          </span>
        </div>

        {creatives1to1.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 bg-bg-page/50 rounded-xl border border-dashed border-border-default">
            <ImageIcon className="w-8 h-8 text-text-tertiary mb-2" />
            <span className="text-[13px] font-normal text-text-secondary">No active 1:1 creatives.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {creatives1to1.map(renderCreativeCard)}
          </div>
        )}
      </div>

      {/* 6. 9:16 RATIO CREATIVES SECTION */}
      <div className="bg-bg-surface border border-border-default/80 rounded-xl p-6 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-2 border-b border-border-default pb-4 mb-6">
          <div className="w-7 h-7 bg-primary-container text-primary rounded-lg flex items-center justify-center">
            <Play size={14} className="fill-primary" />
          </div>
          <div>
            <h2 className="text-[14.5px] font-bold text-text-primary tracking-tight">9:16 Ratio Creatives (Portrait Layouts)</h2>
            <p className="text-[12px] text-text-tertiary font-normal">Vertical Reels, Stories, and Shorts creatives active across platforms.</p>
          </div>
          <span className="ml-auto bg-bg-surface-secondary text-text-secondary px-2.5 py-0.5 rounded-full text-[11px] font-normal">
            {creatives9to16.length} Assets
          </span>
        </div>

        {creatives9to16.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 bg-bg-page/50 rounded-xl border border-dashed border-border-default">
            <Play className="w-8 h-8 text-text-tertiary mb-2" />
            <span className="text-[13px] font-normal text-text-secondary">No active 9:16 creatives.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {creatives9to16.map(renderCreativeCard)}
          </div>
        )}
      </div>

    </div>
  );
}
