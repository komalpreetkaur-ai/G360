import React, { useState, useMemo } from 'react';
import { 
  Search, 
  MapPin, 
  Star, 
  Phone, 
  Globe, 
  Navigation, 
  ExternalLink, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  RefreshCw, 
  Coins, 
  TrendingUp, 
  Info, 
  Sparkles, 
  Building2, 
  X, 
  SlidersHorizontal,
  Bot,
  PlayCircle,
  HelpCircle,
  Share2,
  Bookmark,
  CheckCircle2
} from 'lucide-react';

// ============================================================================
// DATA STRUCTURES & MOCK DATA
// ============================================================================

export interface PincodeData {
  pincode: string;
  area: string;
  city: string;
  state: string;
  zone: string;
  keywords: string[];
  totalTracked: number;
}

export interface CompetitorOutlet {
  id: string;
  name: string;
  rating: number;
  reviews: number;
  isYou?: boolean;
  rank: number;
  distance: string;
  distanceKm: number;
  shareOfVoice: number;
  keywords: string[];
  category: string;
  address: string;
  phone: string;
  openStatus: string;
  color: string;
  bubbleX: number; // Rating for bubble plot (3.0 - 5.0)
  bubbleY: number; // Reviews for bubble plot (0 - 2000)
  websiteUrl?: string;
}

export const PINCODES_DATA: PincodeData[] = [
  {
    pincode: '110018',
    area: 'Ashok Nagar / Tilak Nagar',
    city: 'New Delhi',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 20,
    keywords: [
      'helmet shop near me',
      'royal enfield showroom near me',
      'helmet shopee',
      'two wheeler mechanic near me',
      'sports bike',
      'second hand bikes near me',
      'two wheeler spare parts near me',
      'suzuki bikes near me',
      'royal enfield accessories near me',
      'royal enfield keyring',
      're new bikes',
      'helmet branded',
      'bike spare shop near me',
      'honda cycles near me',
      'kawasaki bikes near me',
      'royal enfield apparel',
      'motorcycle store',
      '2 wheeler repair shop near me',
      'two wheeler dealer',
      'two wheeler dealer near me'
    ]
  },
  {
    pincode: '110028',
    area: 'Naraina Industrial Area / Vihar',
    city: 'New Delhi',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 18,
    keywords: [
      'suzuki bikes near me',
      'two wheeler dealer near me',
      'sports bike',
      'two wheeler spare parts near me',
      'two wheeler dealer',
      'motorcycle store',
      '2 wheeler repair shop near me',
      'two wheeler mechanic near me',
      'helmet shop near me',
      'second hand bikes near me',
      'honda cycles near me',
      'bike spare shop near me',
      'helmet branded',
      'kawasaki bikes near me',
      're new bikes'
    ]
  },
  {
    pincode: '560001',
    area: 'MG Road / Ashok Nagar',
    city: 'Bangalore',
    state: 'Karnataka',
    zone: 'South',
    totalTracked: 22,
    keywords: [
      'sports bike',
      'two wheeler dealer near me',
      'helmet shop near me',
      'motorcycle store',
      'helmet branded',
      'royal enfield showroom near me',
      'two wheeler mechanic near me',
      'kawasaki bikes near me',
      'two wheeler spare parts near me',
      'second hand bikes near me'
    ]
  },
  {
    pincode: '400001',
    area: 'Fort / South Mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    zone: 'West',
    totalTracked: 16,
    keywords: [
      'two wheeler dealer near me',
      'sports bike',
      'helmet shop near me',
      'second hand bikes near me',
      '2 wheeler repair shop near me',
      'two wheeler dealer',
      'motorcycle store',
      'helmet branded'
    ]
  },
  {
    pincode: '122001',
    area: 'Sector 14 / Old DLF',
    city: 'Gurugram',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 19,
    keywords: [
      'two wheeler dealer',
      'two wheeler dealer near me',
      'suzuki bikes near me',
      'sports bike',
      '2 wheeler repair shop near me',
      'two wheeler mechanic near me',
      'motorcycle store',
      'helmet shop near me'
    ]
  }
];

export const OUTLETS_BY_PINCODE: Record<string, CompetitorOutlet[]> = {
  '110018': [
    {
      id: 'out-1',
      name: 'Triumph Ashok Nagar',
      rating: 4.1,
      reviews: 133,
      isYou: true,
      rank: 19.15,
      distance: '0 m',
      distanceKm: 0,
      shareOfVoice: 2.5,
      category: 'Two Wheeler Dealer',
      address: 'Plot 14/2, Main Najafgarh Road, Block 14, Ashok Nagar, New Delhi 110018',
      phone: '+91 11 4567 8901',
      openStatus: 'Open ⋅ Closes 8:00 PM',
      color: '#8b5cf6', // purple
      bubbleX: 4.1,
      bubbleY: 133,
      websiteUrl: 'https://www.triumphmotorcycles.in',
      keywords: [
        'sports bike',
        'two wheeler dealer',
        'motorcycle store',
        'two wheeler dealer near me',
        'helmet branded',
        'kawasaki bikes near me',
        're new bikes'
      ]
    },
    {
      id: 'out-2',
      name: 'New Royal Enterprises',
      rating: 4.6,
      reviews: 66,
      rank: 13.45,
      distance: '1.2 km',
      distanceKm: 1.2,
      shareOfVoice: 4.6,
      category: 'Motorcycle parts store',
      address: 'Metro Pillar 512, Main Najafgarh Rd, Ashok Nagar, New Delhi 110018',
      phone: '+91 98112 45678',
      openStatus: 'Open ⋅ Closes 9:00 PM',
      color: '#10b981', // green
      bubbleX: 4.6,
      bubbleY: 66,
      websiteUrl: 'https://royal-enterprises.in',
      keywords: [
        'two wheeler spare parts near me',
        'royal enfield accessories near me',
        'royal enfield keyring',
        'helmet shop near me',
        'helmet shopee',
        'bike spare shop near me',
        'royal enfield apparel'
      ]
    },
    {
      id: 'out-3',
      name: 'S.S Motors-Second-hand Motorcycle Dealer in...',
      rating: 4.4,
      reviews: 676,
      rank: 14.50,
      distance: '1.1 km',
      distanceKm: 1.1,
      shareOfVoice: 4.2,
      category: 'Used motorcycle dealer',
      address: 'Shop 28, Community Centre, Ashok Nagar, New Delhi 110018',
      phone: '+91 98731 23456',
      openStatus: 'Open ⋅ Closes 8:30 PM',
      color: '#f97316', // orange
      bubbleX: 4.4,
      bubbleY: 676,
      websiteUrl: 'https://ssmotorsdelhi.com',
      keywords: [
        'second hand bikes near me',
        'sports bike',
        'two wheeler dealer near me',
        're new bikes',
        'two wheeler dealer'
      ]
    },
    {
      id: 'out-4',
      name: 'Royal Enfield Showroom - Rajouri & Ashok Nagar',
      rating: 4.5,
      reviews: 1120,
      rank: 4.20,
      distance: '0.8 km',
      distanceKm: 0.8,
      shareOfVoice: 14.8,
      category: 'Two Wheeler Dealer',
      address: 'C-12, Ring Road, Rajouri Garden / Ashok Nagar Border, New Delhi 110018',
      phone: '+91 11 2543 8899',
      openStatus: 'Open ⋅ Closes 8:00 PM',
      color: '#f43f5e', // rose
      bubbleX: 4.5,
      bubbleY: 1120,
      websiteUrl: 'https://royalenfield.com',
      keywords: [
        'royal enfield showroom near me',
        'royal enfield accessories near me',
        'royal enfield apparel',
        'two wheeler dealer',
        'helmet shop near me',
        'sports bike'
      ]
    },
    {
      id: 'out-5',
      name: 'MotoZone Helmet Shopee',
      rating: 4.7,
      reviews: 1740,
      rank: 1.00,
      distance: '0.6 km',
      distanceKm: 0.6,
      shareOfVoice: 18.2,
      category: 'Helmet Shop',
      address: 'B-5, Central Market, Tilak Nagar, New Delhi 110018',
      phone: '+91 99990 12345',
      openStatus: 'Open ⋅ Closes 9:30 PM',
      color: '#c084fc', // purple pastel
      bubbleX: 4.7,
      bubbleY: 1740,
      websiteUrl: 'https://motozonehelmets.com',
      keywords: [
        'helmet shop near me',
        'helmet shopee',
        'helmet branded',
        'royal enfield accessories near me',
        'bike spare shop near me'
      ]
    },
    {
      id: 'out-6',
      name: 'Speed Auto 2 Wheeler Repair Shop',
      rating: 4.8,
      reviews: 340,
      rank: 2.10,
      distance: '0.5 km',
      distanceKm: 0.5,
      shareOfVoice: 8.5,
      category: 'Two Wheeler Repair Shop',
      address: 'Shop 4, Old Jail Rd, Tilak Nagar, New Delhi 110018',
      phone: '+91 98100 98765',
      openStatus: 'Open ⋅ Closes 9:00 PM',
      color: '#34d399', // emerald
      bubbleX: 4.8,
      bubbleY: 340,
      websiteUrl: 'https://speedautorepair.in',
      keywords: [
        '2 wheeler repair shop near me',
        'two wheeler mechanic near me',
        'two wheeler spare parts near me',
        'bike spare shop near me'
      ]
    },
    {
      id: 'out-7',
      name: 'Capital Two Wheeler Spare Parts Store',
      rating: 4.3,
      reviews: 210,
      rank: 6.80,
      distance: '1.4 km',
      distanceKm: 1.4,
      shareOfVoice: 6.1,
      category: 'Motorcycle parts store',
      address: 'Shop 11, D Block Market, Ashok Nagar, New Delhi 110018',
      phone: '+91 11 2511 2233',
      openStatus: 'Open ⋅ Closes 8:30 PM',
      color: '#38bdf8', // sky
      bubbleX: 4.3,
      bubbleY: 210,
      keywords: [
        'two wheeler spare parts near me',
        'bike spare shop near me',
        'royal enfield keyring',
        'honda cycles near me'
      ]
    },
    {
      id: 'out-8',
      name: 'Suzuki Superbikes & Commuters Tilak Nagar',
      rating: 4.2,
      reviews: 480,
      rank: 5.10,
      distance: '1.6 km',
      distanceKm: 1.6,
      shareOfVoice: 7.9,
      category: 'Motor scooter dealer',
      address: 'Metro Pillar 498, Main Najafgarh Rd, Tilak Nagar 110018',
      phone: '+91 11 2599 8877',
      openStatus: 'Open ⋅ Closes 8:00 PM',
      color: '#facc15', // yellow
      bubbleX: 4.2,
      bubbleY: 480,
      keywords: [
        'suzuki bikes near me',
        'two wheeler dealer',
        'two wheeler dealer near me',
        'sports bike'
      ]
    }
  ],
  '110028': [
    {
      id: 'out-naraina-1',
      name: 'RDB Suzuki - Naraina',
      rating: 4.3,
      reviews: 845,
      isYou: true,
      rank: 1.00,
      distance: '0 m',
      distanceKm: 0,
      shareOfVoice: 22.4,
      category: 'Two Wheeler Dealer',
      address: 'A-15, Naraina Industrial Area Phase-1, New Delhi 110028',
      phone: '+91 11 4141 8000',
      openStatus: 'Open ⋅ Closes 8:00 PM',
      color: '#8b5cf6',
      bubbleX: 4.3,
      bubbleY: 845,
      keywords: [
        'suzuki bikes near me',
        'two wheeler dealer near me',
        'two wheeler dealer',
        'motorcycle store',
        'sports bike',
        'two wheeler spare parts near me'
      ]
    },
    {
      id: 'out-naraina-2',
      name: 'Naraina Bike Point & Mechanics',
      rating: 4.2,
      reviews: 312,
      rank: 5.50,
      distance: '0.9 km',
      distanceKm: 0.9,
      shareOfVoice: 6.2,
      category: 'Two Wheeler Repair Shop',
      address: 'Shop 2, Phase-2 Commercial Complex, Naraina 110028',
      phone: '+91 98110 33445',
      openStatus: 'Open ⋅ Closes 8:30 PM',
      color: '#34d399',
      bubbleX: 4.2,
      bubbleY: 312,
      keywords: [
        '2 wheeler repair shop near me',
        'two wheeler mechanic near me',
        'bike spare shop near me'
      ]
    },
    {
      id: 'out-naraina-3',
      name: 'Apex Honda Two Wheelers',
      rating: 4.4,
      reviews: 1230,
      rank: 2.80,
      distance: '1.4 km',
      distanceKm: 1.4,
      shareOfVoice: 16.5,
      category: 'Two Wheeler Dealer',
      address: 'B-34, Ring Road, Naraina Flyover Side, New Delhi 110028',
      phone: '+91 11 2577 9900',
      openStatus: 'Open ⋅ Closes 8:00 PM',
      color: '#f97316',
      bubbleX: 4.4,
      bubbleY: 1230,
      keywords: [
        'honda cycles near me',
        'two wheeler dealer',
        'two wheeler dealer near me',
        'sports bike'
      ]
    }
  ]
};

// Fallback for other pincodes
const DEFAULT_OUTLETS: CompetitorOutlet[] = [
  {
    id: 'out-def-1',
    name: 'Triumph Experience Centre',
    rating: 4.5,
    reviews: 980,
    isYou: true,
    rank: 1.50,
    distance: '0 m',
    distanceKm: 0,
    shareOfVoice: 19.5,
    category: 'Two Wheeler Dealer',
    address: 'Main Commercial Boulevard, Central District',
    phone: '+91 11 4999 8888',
    openStatus: 'Open ⋅ Closes 8:00 PM',
    color: '#8b5cf6',
    bubbleX: 4.5,
    bubbleY: 980,
    keywords: ['sports bike', 'motorcycle store', 'two wheeler dealer near me', 'helmet branded']
  },
  {
    id: 'out-def-2',
    name: 'Metro Helmets & Riding Accessories',
    rating: 4.7,
    reviews: 650,
    rank: 1.00,
    distance: '0.7 km',
    distanceKm: 0.7,
    shareOfVoice: 24.0,
    category: 'Helmet Shop',
    address: 'Near Central Metro Station, Market Road',
    phone: '+91 98888 11223',
    openStatus: 'Open ⋅ Closes 9:30 PM',
    color: '#c084fc',
    bubbleX: 4.7,
    bubbleY: 650,
    keywords: ['helmet shop near me', 'helmet shopee', 'helmet branded']
  },
  {
    id: 'out-def-3',
    name: 'Precision Two Wheeler Care & Repair',
    rating: 4.3,
    reviews: 410,
    rank: 6.20,
    distance: '1.5 km',
    distanceKm: 1.5,
    shareOfVoice: 7.1,
    category: 'Two Wheeler Repair Shop',
    address: 'Plot 55, Automobile Lane',
    phone: '+91 97777 22334',
    openStatus: 'Open ⋅ Closes 8:30 PM',
    color: '#34d399',
    bubbleX: 4.3,
    bubbleY: 410,
    keywords: ['2 wheeler repair shop near me', 'two wheeler mechanic near me']
  }
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export function GeoBizKeywordTracker() {
  // Pincode & Keyword state
  const [selectedPincode, setSelectedPincode] = useState<string>('110018');
  const [pincodeSearchQuery, setPincodeSearchQuery] = useState<string>('');
  const [isPincodeDropdownOpen, setIsPincodeDropdownOpen] = useState<boolean>(false);
  
  // Selected Listing
  const [selectedListing, setSelectedListing] = useState<string>('TRIUMPH');
  const [isListingDropdownOpen, setIsListingDropdownOpen] = useState<boolean>(false);

  // Active Sub-tab (Ranking Dashboard, Traffic Analysis, Keyword Researcher)
  const [activeSubTab, setActiveSubTab] = useState<'ranking' | 'traffic' | 'researcher'>('ranking');

  // Selected Keyword (from the Sort by Keywords pill list)
  const [selectedKeyword, setSelectedKeyword] = useState<string>('helmet shop near me');
  const [showAllKeywords, setShowAllKeywords] = useState<boolean>(false);
  
  // Sort By pills (Top 5, Top 10, Top 15, Top 20)
  const [topSort, setTopSort] = useState<'Top 5' | 'Top 10' | 'Top 15' | 'Top 20'>('Top 10');

  // View Mode: 'table' (Competitors Ranking Analysis Table) vs 'google' (Google Search / Local 3-Pack preview)
  const [viewMode, setViewMode] = useState<'table' | 'google'>('table');

  // Detail Modal for competitor
  const [inspectedOutlet, setInspectedOutlet] = useState<CompetitorOutlet | null>(null);

  // Toast / feedback message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Current Pincode Object
  const currentPincodeObj = useMemo(() => {
    return PINCODES_DATA.find(p => p.pincode === selectedPincode) || PINCODES_DATA[0];
  }, [selectedPincode]);

  // Filtered pincodes for the search dropdown
  const filteredPincodes = useMemo(() => {
    if (!pincodeSearchQuery.trim()) return PINCODES_DATA;
    const q = pincodeSearchQuery.toLowerCase();
    return PINCODES_DATA.filter(p => 
      p.pincode.includes(q) || 
      p.area.toLowerCase().includes(q) || 
      p.city.toLowerCase().includes(q)
    );
  }, [pincodeSearchQuery]);

  // Outlets in this pincode
  const currentOutlets = useMemo(() => {
    return OUTLETS_BY_PINCODE[selectedPincode] || DEFAULT_OUTLETS;
  }, [selectedPincode]);

  // Filter outlets by selected keyword:
  // If keyword selected, outlets that have this keyword or match category, sorted by rank
  const keywordFilteredOutlets = useMemo(() => {
    if (!selectedKeyword) return currentOutlets;
    
    // Sort outlets: outlets that explicitly use the keyword first, then by rank
    const matches = currentOutlets.filter(outlet => 
      outlet.keywords.some(k => k.toLowerCase() === selectedKeyword.toLowerCase()) ||
      outlet.category.toLowerCase().includes(selectedKeyword.toLowerCase().replace('near me', '').trim())
    );

    // If matches are fewer than 3, fallback to showing all currentOutlets with relevant rank
    const resultList = matches.length > 0 ? matches : currentOutlets;

    // Apply Top N slice
    const limit = topSort === 'Top 5' ? 5 : topSort === 'Top 10' ? 10 : topSort === 'Top 15' ? 15 : 20;
    return resultList.slice(0, limit);
  }, [currentOutlets, selectedKeyword, topSort]);

  // Keywords to display (first 10 or all)
  const displayedKeywords = useMemo(() => {
    if (showAllKeywords) {
      return currentPincodeObj.keywords;
    }
    return currentPincodeObj.keywords.slice(0, 10);
  }, [currentPincodeObj, showAllKeywords]);

  // Top Categories from Image 1
  const topCategories = [
    'Two Wheeler Repair Shop',
    'Helmet Shop',
    'Two Wheeler Dealer',
    'Motorcycle shop',
    'Used motorcycle dealer',
    'Motorcycle parts store',
    'Finance broker',
    'Motor scooter dealer',
    'Motor vehicle dealer',
    'Auto parts store'
  ];

  return (
    <div className="flex flex-col gap-6 animate-fade-in select-none pb-12">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2.5 text-[13px] font-semibold border border-slate-700/80 animate-slide-up">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 1. TOP HEADER & PINCODE SEARCH BAR                                   */}
      {/* ==================================================================== */}
      <div className="bg-white border border-border-default rounded-[22px] p-5 shadow-xs flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-[12px] font-bold text-primary uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>Keyword Tracker</span>
            </div>
            
            {/* Selected Listing with Google Icon dropdown */}
            <div className="relative inline-block mt-1">
              <button
                type="button"
                onClick={() => setIsListingDropdownOpen(!isListingDropdownOpen)}
                className="flex items-center gap-2 text-[20px] font-black text-text-primary hover:text-primary transition-colors cursor-pointer group"
              >
                <span>Selected Listing: <span className="text-[#6366f1] underline decoration-dashed decoration-1 underline-offset-4">{selectedListing}</span></span>
                {/* Google G Logo */}
                <div className="w-5 h-5 rounded-full flex items-center justify-center font-bold text-[11px] bg-white shadow-2xs border border-slate-200">
                  <span className="text-blue-500">G</span>
                </div>
                <ChevronDown className="w-4 h-4 text-text-tertiary group-hover:text-primary transition-transform" />
              </button>

              {isListingDropdownOpen && (
                <div className="absolute left-0 top-full mt-2 w-64 bg-white border border-border-default rounded-xl shadow-xl z-50 p-1.5 animate-in fade-in zoom-in-95">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-text-tertiary px-3 py-1.5">Available Listings</div>
                  {['TRIUMPH', 'RDB SUZUKI', 'JSB BAJAJ', 'ROYAL RIDERS', 'CHETAK HUB'].map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => {
                        setSelectedListing(brand);
                        setIsListingDropdownOpen(false);
                        triggerToast(`Switched active listing to ${brand}`);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-[13px] font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                        selectedListing === brand ? 'bg-primary/10 text-primary font-bold' : 'text-text-secondary hover:bg-slate-50'
                      }`}
                    >
                      <span>{brand}</span>
                      {selectedListing === brand && <Check className="w-4 h-4 text-primary" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Action Buttons matching Image 3 */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => triggerToast('Syncing latest rank and visibility metrics from Google...')}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#6366f1] hover:bg-[#4f46e5] text-white text-[12px] font-bold shadow-xs transition-colors cursor-pointer"
            >
              <span>Update Metrics</span>
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="inline-flex items-center gap-1 bg-white/20 px-1.5 py-0.5 rounded text-[10.5px]">
                <Coins className="w-3 h-3 text-amber-300" />
                <span>100</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => triggerToast('Google Business Profile account is connected.')}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1a73e8] hover:bg-[#1557b0] text-white text-[12px] font-bold shadow-xs transition-colors cursor-pointer"
            >
              {/* Google G icon */}
              <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center text-[9px] font-bold text-[#1a73e8]">
                G
              </div>
              <span>Connect With Google</span>
            </button>
          </div>
        </div>

        {/* Metadata subline matching Image 3 */}
        <div className="flex flex-wrap items-center gap-4 text-[12px] text-text-tertiary font-medium pt-2 border-t border-border-default/60">
          <div>Keywords Tracked : <span className="font-bold text-text-primary">{currentPincodeObj.totalTracked}</span></div>
          <span>•</span>
          <div>Last Update : <span className="font-bold text-text-primary">3 months ago</span></div>
          <span>•</span>
          <div>Subscription Status : <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">Enterprise Plan</span></div>
        </div>

        {/* ================================================================== */}
        {/* PINCODE SEARCH AND SELECTION BAR                                   */}
        {/* ================================================================== */}
        <div className="mt-1 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#6366f1]/10 text-[#6366f1] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Search by Pincode</div>
              <div className="text-[13.5px] font-bold text-slate-800">
                Pincode: <span className="text-[#6366f1] font-black">{currentPincodeObj.pincode}</span> — {currentPincodeObj.area}, {currentPincodeObj.city} ({currentPincodeObj.state})
              </div>
            </div>
          </div>

          <div className="relative min-w-[280px]">
            <div className="flex items-center bg-white border border-slate-300 rounded-xl px-3 py-1.5 shadow-2xs focus-within:border-[#6366f1] focus-within:ring-2 focus-within:ring-[#6366f1]/20">
              <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
              <input
                type="text"
                placeholder="Search pincode or area (e.g. 110018)..."
                value={pincodeSearchQuery}
                onChange={(e) => {
                  setPincodeSearchQuery(e.target.value);
                  setIsPincodeDropdownOpen(true);
                }}
                onFocus={() => setIsPincodeDropdownOpen(true)}
                className="w-full text-[12.5px] text-slate-800 bg-transparent outline-none placeholder:text-slate-400 font-medium"
              />
              {pincodeSearchQuery && (
                <button
                  type="button"
                  onClick={() => setPincodeSearchQuery('')}
                  className="text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Pincode Search Suggestions Dropdown */}
            {isPincodeDropdownOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-full md:w-80 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-1.5 animate-in fade-in zoom-in-95 max-h-60 overflow-y-auto">
                <div className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1">Available Pincodes</div>
                {filteredPincodes.map((p) => (
                  <button
                    key={p.pincode}
                    type="button"
                    onClick={() => {
                      setSelectedPincode(p.pincode);
                      setPincodeSearchQuery('');
                      setIsPincodeDropdownOpen(false);
                      if (p.keywords.length > 0) {
                        setSelectedKeyword(p.keywords[0]);
                      }
                      triggerToast(`Switched to Pincode ${p.pincode} (${p.area})`);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-[12.5px] flex items-center justify-between transition-colors cursor-pointer ${
                      selectedPincode === p.pincode ? 'bg-[#6366f1]/10 text-[#6366f1] font-bold' : 'text-slate-700 hover:bg-slate-50 font-medium'
                    }`}
                  >
                    <div>
                      <div className="font-bold flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#6366f1]" />
                        <span>{p.pincode}</span>
                        <span className="text-slate-400 font-normal">({p.area})</span>
                      </div>
                      <div className="text-[10.5px] text-slate-500 ml-5">{p.city}, {p.state} • {p.totalTracked} keywords</div>
                    </div>
                    {selectedPincode === p.pincode && <Check className="w-4 h-4 text-[#6366f1]" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sub-navigation Tabs matching Image 3 */}
        <div className="flex items-center gap-6 border-b border-border-default pt-1">
          <button
            type="button"
            onClick={() => setActiveSubTab('ranking')}
            className={`pb-2.5 text-[14px] font-bold transition-all relative cursor-pointer ${
              activeSubTab === 'ranking' ? 'text-[#6366f1]' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <span>Ranking Dashboard</span>
            {activeSubTab === 'ranking' && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#6366f1] rounded-t-full" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveSubTab('traffic');
              triggerToast('Traffic Analysis view activated.');
            }}
            className={`pb-2.5 text-[14px] font-bold transition-all relative cursor-pointer ${
              activeSubTab === 'traffic' ? 'text-[#6366f1]' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <span>Traffic Analysis</span>
            {activeSubTab === 'traffic' && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#6366f1] rounded-t-full" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveSubTab('researcher');
              triggerToast('Keyword Researcher view activated.');
            }}
            className={`pb-2.5 text-[14px] font-bold transition-all relative cursor-pointer ${
              activeSubTab === 'researcher' ? 'text-[#6366f1]' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <span>Keyword Researcher</span>
            {activeSubTab === 'researcher' && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#6366f1] rounded-t-full" />
            )}
          </button>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 2. HYPERLOCAL RANKING DATA: TOP 3 KPI CARDS (Matching Image 3)       */}
      {/* ==================================================================== */}
      <div className="flex flex-col gap-3">
        <h2 className="text-[19px] font-black text-text-primary tracking-tight">HyperLocal Ranking Data</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* CARD 1: Keywords Tracked in 4 Categories */}
          <div className="bg-white border border-border-default rounded-[20px] p-5 shadow-xs flex flex-col justify-between">
            <div className="flex items-center gap-1.5 text-[14px] font-bold text-text-secondary pb-3 border-b border-border-default/60">
              <span>Keywords Tracked</span>
              <Info className="w-3.5 h-3.5 text-text-tertiary" />
              <span className="text-[12px] text-text-tertiary font-normal">in 4 Categories</span>
            </div>

            <div className="flex items-center justify-between py-4 gap-4">
              {/* Donut Chart representation */}
              <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  {/* Background Circle */}
                  <path
                    className="text-slate-100"
                    strokeWidth="4.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  {/* Transactional Slice (orange 70%) */}
                  <path
                    className="text-[#ea580c]"
                    strokeDasharray="70, 100"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  {/* Navigational Slice (blue 25%) */}
                  <path
                    className="text-[#2563eb]"
                    strokeDasharray="25, 100"
                    strokeDashoffset="-70"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-[18px] font-black text-text-primary leading-none">27</span>
                  <span className="text-[9px] font-bold text-text-tertiary uppercase">Keywords</span>
                </div>
              </div>

              {/* Legend List matching Image 3 */}
              <div className="flex flex-col gap-2 text-[12px] font-medium text-text-secondary">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
                  <span>Branded - <span className="font-bold text-text-primary">0</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2563eb]" />
                  <span>Navigational - <span className="font-bold text-text-primary">7</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ea580c]" />
                  <span>Transactional - <span className="font-bold text-text-primary">20</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#8b5cf6]" />
                  <span>Informational - <span className="font-bold text-text-primary">0</span></span>
                </div>
              </div>
            </div>

            <div className="text-[11px] text-text-tertiary text-center pt-2 border-t border-border-default/60">
              Categorized for Pincode {currentPincodeObj.pincode}
            </div>
          </div>

          {/* CARD 2: Average Rank */}
          <div className="bg-white border border-border-default rounded-[20px] p-5 shadow-xs flex flex-col justify-between">
            <div className="flex items-center gap-1.5 text-[14px] font-bold text-text-secondary pb-3 border-b border-border-default/60">
              <span>Average Rank</span>
              <Info className="w-3.5 h-3.5 text-text-tertiary" />
              <span className="text-[12px] text-text-tertiary font-normal">for {currentPincodeObj.totalTracked} Keywords</span>
            </div>

            <div className="py-4 flex flex-col gap-2.5">
              <div className="flex items-baseline gap-3">
                <span className="text-[44px] font-black text-text-primary leading-none tracking-tight">20.0</span>
                <span className="text-[12px] font-bold text-text-tertiary">WoW : <span className="text-slate-600">0%</span></span>
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-1">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#ecfdf5] text-[#059669] border border-emerald-200">
                  Improved: +0 Keywords
                </span>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#fff1f2] text-[#e11d48] border border-rose-200">
                  Decreased: -0 Keywords
                </span>
              </div>
            </div>

            <div className="text-[11px] text-text-tertiary text-center pt-2 border-t border-border-default/60">
              Last Updated : 24 Apr
            </div>
          </div>

          {/* CARD 3: Visibility Score */}
          <div className="bg-white border border-border-default rounded-[20px] p-5 shadow-xs flex flex-col justify-between">
            <div className="flex items-center gap-1.5 text-[14px] font-bold text-text-secondary pb-3 border-b border-border-default/60">
              <span>Visibility Score</span>
              <Info className="w-3.5 h-3.5 text-text-tertiary" />
            </div>

            <div className="py-4 flex items-center justify-between gap-4">
              {/* Circular Gauge */}
              <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-100"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-[#6366f1]"
                    strokeDasharray="10, 100"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#6366f1]" />
                </div>
              </div>

              <div className="flex flex-col">
                <span className="text-[36px] font-black text-text-primary leading-tight tracking-tight">10.00%</span>
                <span className="text-[12px] font-bold text-emerald-600 flex items-center gap-1">
                  WoW : +10.0%
                </span>
              </div>
            </div>

            <div className="text-[11px] text-text-tertiary text-center pt-2 border-t border-border-default/60">
              Last Updated : 24 Apr
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 3. SORT BY KEYWORDS CHIPS (Matching Image 2)                         */}
      {/* ==================================================================== */}
      <div className="bg-white border border-border-default rounded-[22px] p-6 shadow-xs flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="text-[13px] font-bold text-text-secondary flex items-center gap-2">
            <span>Sort by Keywords :</span>
            <span className="text-[11.5px] font-normal text-text-tertiary">
              Click a keyword to view ranked outlets using that keyword in Pincode {currentPincodeObj.pincode}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowAllKeywords(!showAllKeywords)}
            className="text-[12px] font-bold text-[#10b981] hover:text-[#059669] flex items-center gap-1 cursor-pointer"
          >
            <span>{showAllKeywords ? 'See Less' : `See All (${currentPincodeObj.keywords.length})`}</span>
            {showAllKeywords ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Array of Green Rounded Pill Buttons with Checkmark (Matching Image 2) */}
        <div className="flex flex-wrap gap-2 items-center">
          {displayedKeywords.map((kw, idx) => {
            const isSelected = selectedKeyword.toLowerCase() === kw.toLowerCase();
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setSelectedKeyword(kw);
                  triggerToast(`Filtered outlets using keyword: "${kw}"`);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#d1fae5] text-[#065f46] font-bold border border-[#10b981] shadow-2xs scale-102 ring-2 ring-[#10b981]/20'
                    : 'bg-[#ecfdf5] text-[#047857] border border-[#a7f3d0] hover:bg-[#d1fae5]'
                }`}
              >
                <Check className={`w-3.5 h-3.5 ${isSelected ? 'text-[#059669] stroke-[3]' : 'text-[#10b981]'}`} />
                <span>{kw}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 4. COMPETITORS RANKING ANALYSIS & GOOGLE VIEW (Matching Image 2)     */}
      {/* ==================================================================== */}
      <div className="bg-white border border-border-default rounded-[22px] p-6 shadow-xs flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-[19px] font-black text-text-primary tracking-tight">Competitors Ranking Analysis</h2>
            <p className="text-[12px] text-text-secondary mt-0.5">
              Showing outlets in Pincode <span className="font-bold text-[#6366f1]">{currentPincodeObj.pincode}</span> using keyword: <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">"{selectedKeyword}"</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* View Switcher: Table View vs Google Search View */}
            <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-bold transition-all cursor-pointer ${
                  viewMode === 'table' ? 'bg-white text-slate-800 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Ranking Table
              </button>
              <button
                type="button"
                onClick={() => setViewMode('google')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold transition-all cursor-pointer ${
                  viewMode === 'google' ? 'bg-white text-[#1a73e8] shadow-2xs' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full bg-[#1a73e8] text-white flex items-center justify-center text-[9px] font-bold">G</span>
                <span>Google View</span>
              </button>
            </div>

            {/* Sort By Pills matching Image 2 */}
            <div className="flex items-center gap-1 text-[12px] text-text-secondary">
              <span className="font-bold mr-1">Sort By :</span>
              {(['Top 5', 'Top 10', 'Top 15', 'Top 20'] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setTopSort(tier)}
                  className={`px-3 py-1 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                    topSort === tier 
                      ? 'bg-[#d1fae5] text-[#065f46] font-bold border border-[#10b981]' 
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {topSort === tier ? `✓ ${tier}` : tier}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* VIEW A: COMPETITORS RANKING TABLE (Exact Image 2 layout)           */}
        {/* ------------------------------------------------------------------ */}
        {viewMode === 'table' ? (
          <div className="overflow-x-auto rounded-[16px] border border-border-default">
            <table className="w-full text-left text-[12.5px] border-collapse select-none">
              <thead className="bg-[#f8fafc] text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-border-default">
                <tr>
                  <th className="px-4 py-3.5 w-24">
                    <div className="flex items-center gap-1.5">
                      <span>Rank</span>
                      <Info className="w-3 h-3 text-slate-400" />
                    </div>
                  </th>
                  <th className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <span>Competitor</span>
                      <Info className="w-3 h-3 text-slate-400" />
                    </div>
                  </th>
                  <th className="px-4 py-3.5 text-center w-28">
                    <div className="flex items-center justify-center gap-1.5">
                      <span>Distance</span>
                      <Info className="w-3 h-3 text-slate-400" />
                    </div>
                  </th>
                  <th className="px-4 py-3.5 w-64">
                    <div className="flex items-center gap-1.5">
                      <span>Share of Voice</span>
                      <Info className="w-3 h-3 text-slate-400" />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-border-default">
                {keywordFilteredOutlets.map((outlet) => (
                  <tr key={outlet.id} className="hover:bg-slate-50/70 transition-colors">
                    {/* Rank with pink/red background pill matching Image 2 */}
                    <td className="px-4 py-3.5 align-middle">
                      <span className="px-2.5 py-1 rounded text-[11.5px] font-black text-[#e11d48] bg-[#fff1f2] border border-rose-200 inline-block font-mono">
                        {outlet.rank.toFixed(2)}
                      </span>
                    </td>

                    {/* Competitor details matching Image 2 */}
                    <td className="px-4 py-3.5 align-middle">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-black text-slate-900 text-[13.5px]">{outlet.name}</span>
                          {outlet.isYou && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-black text-white bg-[#5b21b6] uppercase tracking-wider shadow-2xs">
                              You
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3 text-[11.5px] text-slate-500">
                          <div className="flex items-center gap-1 font-bold text-slate-700">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            <span>{outlet.rating.toFixed(1)}</span>
                            <span className="text-slate-400 font-normal">({outlet.reviews} Reviews)</span>
                          </div>
                          <span>•</span>
                          <span className="text-slate-600 font-medium">{outlet.category}</span>
                          <span>•</span>
                          <button
                            type="button"
                            onClick={() => setInspectedOutlet(outlet)}
                            className="text-[#6366f1] hover:underline font-bold text-[11px] cursor-pointer"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </td>

                    {/* Distance matching Image 2 */}
                    <td className="px-4 py-3.5 align-middle text-center font-bold text-slate-700 font-mono">
                      {outlet.distance}
                    </td>

                    {/* Share of Voice matching Image 2 */}
                    <td className="px-4 py-3.5 align-middle">
                      <div className="flex items-center gap-3">
                        <span 
                          className="w-2 h-2 rounded-full shrink-0" 
                          style={{ backgroundColor: outlet.color }} 
                        />
                        <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                          <div 
                            className="h-full rounded-full transition-all duration-500" 
                            style={{ 
                              width: `${Math.min(outlet.shareOfVoice * 4, 100)}%`, 
                              backgroundColor: outlet.color 
                            }} 
                          />
                        </div>
                        <span className="text-[12px] font-bold text-slate-700 font-mono min-w-[42px] text-right">
                          {outlet.shareOfVoice.toFixed(1)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* ------------------------------------------------------------------ */
          /* VIEW B: GOOGLE LOCAL 3-PACK / SEARCH VIEW ("Data as shown in Google")*/
          /* ------------------------------------------------------------------ */
          <div className="flex flex-col gap-4">
            <div className="bg-[#f8f9fa] border border-slate-200 rounded-xl p-3 flex items-center justify-between text-[12px] text-slate-600">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-[#1a73e8] text-white flex items-center justify-center text-[10px] font-bold">G</span>
                <span>Google Maps & Search Local Results Preview for: <strong className="text-slate-900">"{selectedKeyword} in {currentPincodeObj.pincode}"</strong></span>
              </div>
              <span className="text-[11px] text-slate-400">About {keywordFilteredOutlets.length} local results</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {keywordFilteredOutlets.map((outlet, idx) => (
                <div 
                  key={outlet.id}
                  className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-3 relative"
                >
                  {/* Google rank badge #1, #2, etc. */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Rank #{idx + 1} on Google
                      </div>
                      <h3 
                        className="text-[15px] font-black text-[#1a0dab] hover:underline cursor-pointer leading-tight mt-0.5"
                        onClick={() => setInspectedOutlet(outlet)}
                      >
                        {outlet.name}
                      </h3>
                    </div>

                    {outlet.isYou && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-black text-white bg-[#5b21b6] uppercase shrink-0">
                        You
                      </span>
                    )}
                  </div>

                  {/* Rating & Reviews */}
                  <div className="flex items-center gap-1.5 text-[12px] text-slate-600">
                    <span className="font-bold text-slate-900">{outlet.rating.toFixed(1)}</span>
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3.5 h-3.5 ${i < Math.floor(outlet.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} 
                        />
                      ))}
                    </div>
                    <span>({outlet.reviews})</span>
                    <span>•</span>
                    <span className="text-slate-500">{outlet.category}</span>
                  </div>

                  {/* Matched keyword snippet */}
                  <div className="text-[11.5px] text-[#059669] bg-[#ecfdf5] p-2 rounded-lg border border-emerald-200/80 font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Keyword Match: <strong>"{selectedKeyword}"</strong></span>
                  </div>

                  {/* Address & Hours */}
                  <div className="text-[11.5px] text-slate-600 flex flex-col gap-1">
                    <div className="flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{outlet.address}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-700 font-semibold ml-5">
                      <span>{outlet.openStatus}</span>
                      <span>•</span>
                      <span className="text-slate-500">{outlet.distance} away</span>
                    </div>
                  </div>

                  {/* Google Action Buttons */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                    <a
                      href={outlet.websiteUrl || '#'}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Globe className="w-3 h-3 text-[#1a73e8]" />
                      <span>Website</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => triggerToast(`Opening Google Maps directions to ${outlet.name}...`)}
                      className="flex-1 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Navigation className="w-3 h-3 text-[#1a73e8]" />
                      <span>Directions</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => triggerToast(`Calling ${outlet.phone}...`)}
                      className="py-1.5 px-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-[11px] font-bold flex items-center justify-center cursor-pointer"
                      title={outlet.phone}
                    >
                      <Phone className="w-3 h-3 text-[#1a73e8]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ==================================================================== */}
      {/* 5. COMPETITOR RATING VS SHARE OF VOICE (Matching Image 1)            */}
      {/* ==================================================================== */}
      <div className="bg-white border border-border-default rounded-[22px] p-6 shadow-xs flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[19px] font-black text-text-primary tracking-tight">Competitor Rating vs Share of Voice</h2>
            <div className="flex items-center gap-2 mt-0.5 text-[12px] text-text-secondary font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-[#8b5cf6]" />
              <span>Size of Circle = Share of voice</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => triggerToast('Connecting with Virtual CMO AI assistant...')}
              className="px-3 py-1.5 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-[12px] font-bold text-slate-700 shadow-2xs transition-colors cursor-pointer"
            >
              Ask Virtual CMO
            </button>
            <button
              type="button"
              onClick={() => triggerToast('Opening interactive GeoBiz demo tour...')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#6366f1] hover:bg-[#4f46e5] text-white text-[12px] font-bold shadow-xs transition-colors cursor-pointer"
            >
              <PlayCircle className="w-3.5 h-3.5" />
              <span>See Demo</span>
              <Bot className="w-3.5 h-3.5 ml-0.5 text-amber-300" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: BUBBLE SCATTER PLOT (7 Cols) */}
          <div className="lg:col-span-7 bg-[#fcfdfe] border border-slate-200/90 rounded-[20px] p-5 relative overflow-hidden">
            <div className="relative h-[340px] w-full flex">
              {/* Y-axis Labels (Reviews: 0 to 1.8K) */}
              <div className="w-10 h-full flex flex-col justify-between text-[10.5px] font-bold text-slate-400 text-right pr-2 select-none">
                <span>1.8K</span>
                <span>1.6K</span>
                <span>1.4K</span>
                <span>1.2K</span>
                <span>1K</span>
                <span>800</span>
                <span>600</span>
                <span>400</span>
                <span>200</span>
                <span>0</span>
              </div>

              {/* Chart Grid & Bubbles Container */}
              <div className="relative flex-1 h-full border-l border-b border-slate-300">
                {/* Horizontal Dotted Grid Lines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className="w-full border-b border-dashed border-slate-200" />
                  ))}
                </div>

                {/* Vertical Dotted Grid Lines (Ratings 3.3, 3.7, 4.1, 4.8) */}
                <div className="absolute inset-0 flex justify-between pointer-events-none px-6">
                  <div className="h-full border-r border-dashed border-slate-200" />
                  <div className="h-full border-r border-dashed border-slate-200" />
                  <div className="h-full border-r border-dashed border-slate-200" />
                  <div className="h-full border-r border-dashed border-slate-200" />
                </div>

                {/* BUBBLE 1: MotoZone Helmet Shopee (Top pink/purple circle, 1.7K reviews, 4.7 rating) */}
                <div 
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer transition-transform hover:scale-110 flex items-center justify-center shadow-sm group"
                  style={{ 
                    left: '75%', 
                    top: '8%', 
                    width: '64px', 
                    height: '64px', 
                    backgroundColor: 'rgba(232, 121, 249, 0.45)', 
                    border: '1.5px solid rgba(217, 70, 239, 0.8)' 
                  }}
                  onClick={() => setInspectedOutlet(currentOutlets.find(o => o.name.includes('MotoZone')) || currentOutlets[0])}
                  title="MotoZone Helmet Shopee • Rating 4.7 • 1.7K Reviews • Share of voice: 18.2%"
                >
                  <span className="text-[10px] text-fuchsia-700 font-bold">+</span>
                </div>

                {/* BUBBLE 2: Royal Enfield Showroom (Right yellow-orange circle, 1.1K reviews, 4.5 rating) */}
                <div 
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer transition-transform hover:scale-110 flex items-center justify-center shadow-sm group"
                  style={{ 
                    left: '86%', 
                    top: '42%', 
                    width: '54px', 
                    height: '54px', 
                    backgroundColor: 'rgba(253, 186, 116, 0.55)', 
                    border: '1.5px solid rgba(249, 115, 22, 0.8)' 
                  }}
                  onClick={() => setInspectedOutlet(currentOutlets.find(o => o.name.includes('Royal Enfield')) || currentOutlets[0])}
                  title="Royal Enfield Showroom • Rating 4.5 • 1,120 Reviews • Share of voice: 14.8%"
                >
                  <span className="text-[10px] text-orange-700 font-bold">+</span>
                </div>

                {/* BUBBLE 3: S.S Motors (Big orange-peach circle, 676 reviews, 4.4 rating) */}
                <div 
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer transition-transform hover:scale-110 flex items-center justify-center shadow-sm group"
                  style={{ 
                    left: '68%', 
                    top: '62%', 
                    width: '84px', 
                    height: '84px', 
                    backgroundColor: 'rgba(254, 215, 170, 0.65)', 
                    border: '1.5px solid rgba(251, 146, 60, 0.8)' 
                  }}
                  onClick={() => setInspectedOutlet(currentOutlets.find(o => o.name.includes('S.S Motors')) || currentOutlets[0])}
                  title="S.S Motors • Rating 4.4 • 676 Reviews • Share of voice: 4.2%"
                >
                  <span className="text-[10px] text-orange-800 font-bold">+</span>
                </div>

                {/* BUBBLE 4: Competitor Pink Circle (340 reviews, 4.8 rating) */}
                <div 
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer transition-transform hover:scale-110 flex items-center justify-center shadow-sm group"
                  style={{ 
                    left: '84%', 
                    top: '78%', 
                    width: '60px', 
                    height: '60px', 
                    backgroundColor: 'rgba(244, 114, 182, 0.45)', 
                    border: '1.5px solid rgba(236, 72, 153, 0.8)' 
                  }}
                  onClick={() => setInspectedOutlet(currentOutlets[2])}
                  title="Speed Auto Repair • Rating 4.8 • 340 Reviews • Share of voice: 8.5%"
                >
                  <span className="text-[10px] text-pink-700 font-bold">+</span>
                </div>

                {/* BUBBLE 5: Competitor Green Circle (Large green aura at bottom right, 4.8 rating) */}
                <div 
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer transition-transform hover:scale-110 flex items-center justify-center shadow-sm group"
                  style={{ 
                    left: '78%', 
                    top: '88%', 
                    width: '88px', 
                    height: '88px', 
                    backgroundColor: 'rgba(167, 243, 208, 0.55)', 
                    border: '1.5px solid rgba(52, 211, 153, 0.7)' 
                  }}
                  onClick={() => setInspectedOutlet(currentOutlets[1])}
                >
                  <span className="text-[10px] text-emerald-800 font-bold">+</span>
                </div>

                {/* BUBBLE 6: "You" (Triumph Ashok Nagar: purple badge, 4.1 rating, 133 reviews) */}
                <div 
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer transition-transform hover:scale-115 flex items-center justify-center shadow-md z-30"
                  style={{ 
                    left: '52%', 
                    top: '87%', 
                    width: '44px', 
                    height: '44px', 
                    backgroundColor: 'rgba(129, 140, 248, 0.55)', 
                    border: '2px solid #6366f1' 
                  }}
                  onClick={() => setInspectedOutlet(currentOutlets.find(o => o.isYou) || currentOutlets[0])}
                  title="You (Triumph Ashok Nagar) • Rating 4.1 • 133 Reviews • Share of voice: 2.5%"
                >
                  {/* Purple Pill "You" Badge */}
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#5b21b6] text-white text-[10px] font-black px-2 py-0.5 rounded shadow-sm whitespace-nowrap">
                    You
                  </div>
                  <span className="text-[11px] text-indigo-900 font-black">●</span>
                </div>

                {/* BUBBLE 7: Low review outlier (3.3 rating) */}
                <div 
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer transition-transform hover:scale-110 flex items-center justify-center shadow-sm"
                  style={{ 
                    left: '18%', 
                    top: '94%', 
                    width: '36px', 
                    height: '36px', 
                    backgroundColor: 'rgba(147, 197, 253, 0.6)', 
                    border: '1.5px solid rgba(59, 130, 246, 0.8)' 
                  }}
                  title="Independent Garage • Rating 3.3 • 15 Reviews"
                >
                  <span className="text-[9px] text-blue-800 font-bold">+</span>
                </div>
              </div>
            </div>

            {/* X-axis Labels (Ratings 3.3, 3.7, 4.1, 4.8) */}
            <div className="flex justify-between pl-12 pr-6 text-[10.5px] font-bold text-slate-500 pt-1.5 select-none">
              <span>3.3</span>
              <span>3.7</span>
              <span className="text-[#6366f1] font-black underline">4.1 (You)</span>
              <span>4.8</span>
            </div>
            <div className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
              Rating (Google Reviews)
            </div>
          </div>

          {/* RIGHT: 6 STAT BOXES + INDUSTRY COMPARISON (5 Cols matching Image 1) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* 2x3 Stat Cards */}
            <div className="grid grid-cols-2 gap-3">
              {/* Total Competitor */}
              <div className="bg-[#fcfdfe] border border-slate-200/90 rounded-xl p-3.5 flex flex-col">
                <span className="text-[12px] font-bold text-slate-600">Total Competitor</span>
                <span className="text-[26px] font-black text-[#6366f1] mt-1 leading-none">31</span>
              </div>

              {/* Competitor Density */}
              <div className="bg-[#fcfdfe] border border-slate-200/90 rounded-xl p-3.5 flex flex-col">
                <span className="text-[12px] font-bold text-slate-600">Competitor Density</span>
                <div className="flex items-center justify-between gap-2 mt-1">
                  <span className="text-[20px] font-black text-[#dc2626]">Medium</span>
                  {/* Amber bar */}
                  <div className="w-16 h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div className="w-2/3 h-full bg-amber-500 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Average Rating */}
              <div className="bg-[#fcfdfe] border border-slate-200/90 rounded-xl p-3.5 flex flex-col">
                <span className="text-[12px] font-bold text-slate-600">Average Rating</span>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="text-[24px] font-black text-slate-800 leading-none">4.35</span>
                  <div className="flex text-amber-400 text-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <Star className="w-3.5 h-3.5 text-slate-300" />
                  </div>
                </div>
              </div>

              {/* Average Reviews */}
              <div className="bg-[#fcfdfe] border border-slate-200/90 rounded-xl p-3.5 flex flex-col">
                <span className="text-[12px] font-bold text-slate-600">Average Reviews</span>
                <span className="text-[24px] font-black text-[#2563eb] mt-1 leading-none">639.1</span>
              </div>

              {/* Most Distant Competitor */}
              <div className="bg-[#fcfdfe] border border-slate-200/90 rounded-xl p-3.5 flex flex-col">
                <span className="text-[12px] font-bold text-slate-600">Most Distant Competitor</span>
                <span className="text-[20px] font-black text-[#4338ca] mt-1 leading-none">6.10 km</span>
              </div>

              {/* Nearest Competitor */}
              <div className="bg-[#fcfdfe] border border-slate-200/90 rounded-xl p-3.5 flex flex-col">
                <span className="text-[12px] font-bold text-slate-600">Nearest Competitor</span>
                <span className="text-[20px] font-black text-[#0284c7] mt-1 leading-none">0.26 km</span>
              </div>
            </div>

            {/* Industry Comparison & Top Categories Pills */}
            <div className="bg-[#fcfdfe] border border-slate-200/90 rounded-xl p-4 flex flex-col gap-2.5">
              <h3 className="text-[14px] font-bold text-slate-800">Industry Comparison</h3>
              <div className="text-[11.5px] font-semibold text-slate-500">Top Categories</div>

              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto custom-scrollbar">
                {topCategories.map((cat, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-medium text-[#2563eb] bg-[#eff6ff] border border-[#bfdbfe] hover:bg-blue-100 transition-colors"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 6. INSPECTED COMPETITOR GOOGLE PROFILE MODAL                         */}
      {/* ==================================================================== */}
      {inspectedOutlet && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 flex flex-col gap-4 animate-in zoom-in-95">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#1a73e8] text-white flex items-center justify-center text-[10px] font-bold">G</span>
                  <span>Google Business Profile Detail</span>
                </div>
                <h2 className="text-[20px] font-black text-slate-900 mt-1">{inspectedOutlet.name}</h2>
              </div>
              <button
                type="button"
                onClick={() => setInspectedOutlet(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Google Rating & Category */}
            <div className="flex items-center gap-2 text-[13px] text-slate-600">
              <span className="font-bold text-slate-900">{inspectedOutlet.rating}</span>
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(inspectedOutlet.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                ))}
              </div>
              <span>({inspectedOutlet.reviews} Google reviews)</span>
              <span>•</span>
              <span className="font-semibold text-slate-700">{inspectedOutlet.category}</span>
            </div>

            {/* Address, Hours, Phone */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-2.5 text-[12.5px] text-slate-700">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{inspectedOutlet.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-700 font-bold ml-6">{inspectedOutlet.openStatus}</span>
                <span>•</span>
                <span className="text-slate-500">{inspectedOutlet.distance} from your location</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="font-mono font-medium">{inspectedOutlet.phone}</span>
              </div>
            </div>

            {/* Keywords this outlet is ranking for */}
            <div>
              <div className="text-[12px] font-bold text-slate-800 mb-2">Keywords Used by this Outlet in {currentPincodeObj.pincode}:</div>
              <div className="flex flex-wrap gap-1.5">
                {inspectedOutlet.keywords.map((kw, i) => (
                  <span
                    key={i}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                      kw.toLowerCase() === selectedKeyword.toLowerCase()
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-300 font-bold'
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="text-[11px] font-bold text-slate-500">Google Local Rank</div>
                <div className="text-[20px] font-black text-rose-600 mt-0.5 font-mono">#{inspectedOutlet.rank.toFixed(2)}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="text-[11px] font-bold text-slate-500">Share of Voice</div>
                <div className="text-[20px] font-black text-[#6366f1] mt-0.5 font-mono">{inspectedOutlet.shareOfVoice}%</div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setInspectedOutlet(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-[12px] font-bold hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  triggerToast(`Exporting competitor intelligence report for ${inspectedOutlet.name}...`);
                  setInspectedOutlet(null);
                }}
                className="px-4 py-2 rounded-xl bg-[#6366f1] text-white text-[12px] font-bold hover:bg-[#4f46e5] shadow-xs"
              >
                Export Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
