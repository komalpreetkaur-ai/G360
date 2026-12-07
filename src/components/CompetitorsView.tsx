import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BadgeCheck,
  BarChart2,
  Check,
  Clock,
  Download,
  Eye,
  FileText,
  Film,
  Heart,
  Image as ImageIcon,
  Layers,
  MessageCircle,
  Plus,
  Search,
  Share2,
  TrendingUp,
  Users,
  X,
  ArrowUpRight
} from 'lucide-react';
import { SocionixSingleFilter } from './SocionixFilterDropdown';

export interface CompetitorPostSample {
  id: string;
  format: 'Reel' | 'Carousel' | 'Image';
  caption: string;
  date: string;
  reach: number;
  er: number;
  likes: number;
  comments: number;
  shares: number;
}

export interface CompetitorProfile {
  id: string;
  name: string;
  handle: string;
  isOwnBrand?: boolean;
  platform: 'Instagram' | 'Facebook';
  segment: 'Two Wheeler Dealer' | 'EV Showroom' | 'Superbike Studio';
  zone: 'North' | 'South' | 'West' | 'East';
  city: string;
  followers: number;
  followerGrowthPct: number;
  postsLast30d: number;
  reelsCount: number;
  carouselCount: number;
  imageCount: number;
  reachLast30d: number;
  engagementRate: number;
  avgLikes: number;
  avgComments: number;
  avgShares: number;
  verified?: boolean;
  topPosts: CompetitorPostSample[];
}

interface CompetitorsViewProps {
  setToast?: (toast: { message: string; type: 'success' | 'info' | 'error' } | null) => void;
}

const INITIAL_COMPETITORS: CompetitorProfile[] = [
  {
    id: 'comp-you',
    name: 'Socionix Dealership Network',
    handle: '@socionix.official',
    isOwnBrand: true,
    platform: 'Instagram',
    segment: 'Two Wheeler Dealer',
    zone: 'North',
    city: 'Delhi NCR',
    followers: 118400,
    followerGrowthPct: 4.6,
    postsLast30d: 34,
    reelsCount: 14,
    carouselCount: 11,
    imageCount: 9,
    reachLast30d: 368500,
    engagementRate: 3.85,
    avgLikes: 412,
    avgComments: 38,
    avgShares: 64,
    topPosts: [
      {
        id: 'cp-1',
        format: 'Reel',
        caption: 'ADV 390 Enduro cross racing highlights from Bangalore FMSCI track day.',
        date: '12/01/2026',
        reach: 42800,
        er: 4.92,
        likes: 1640,
        comments: 142,
        shares: 325
      },
      {
        id: 'cp-2',
        format: 'Carousel',
        caption: '5 Delivery-day checks every rider inspects before rolling out.',
        date: '11/28/2026',
        reach: 28400,
        er: 4.15,
        likes: 980,
        comments: 74,
        shares: 124
      },
      {
        id: 'cp-3',
        format: 'Image',
        caption: 'Weekend Group Ride registration open across North Zone showrooms.',
        date: '11/24/2026',
        reach: 19200,
        er: 3.4,
        likes: 560,
        comments: 45,
        shares: 48
      }
    ]
  },
  {
    id: 'comp-1',
    name: 'Apex Riders Superstore',
    handle: '@apexriders.in',
    platform: 'Instagram',
    segment: 'Superbike Studio',
    zone: 'North',
    city: 'Gurugram',
    followers: 146200,
    followerGrowthPct: 6.8,
    postsLast30d: 42,
    reelsCount: 24,
    carouselCount: 10,
    imageCount: 8,
    reachLast30d: 486200,
    engagementRate: 4.42,
    avgLikes: 540,
    avgComments: 62,
    avgShares: 98,
    topPosts: [
      {
        id: 'ap-1',
        format: 'Reel',
        caption: 'Cold start exhaust note comparison on flagship 650cc twins.',
        date: '12/02/2026',
        reach: 74500,
        er: 5.64,
        likes: 3420,
        comments: 310,
        shares: 472
      },
      {
        id: 'ap-2',
        format: 'Carousel',
        caption: 'On-road pricing breakdown & zero-down EMI comparison for December.',
        date: '11/27/2026',
        reach: 36900,
        er: 4.35,
        likes: 1290,
        comments: 118,
        shares: 196
      }
    ]
  },
  {
    id: 'comp-2',
    name: 'MetroWheels Moto Hub',
    handle: '@metrowheels.auto',
    platform: 'Instagram',
    segment: 'Two Wheeler Dealer',
    zone: 'West',
    city: 'Pune',
    followers: 104800,
    followerGrowthPct: 5.1,
    postsLast30d: 36,
    reelsCount: 18,
    carouselCount: 12,
    imageCount: 6,
    reachLast30d: 354800,
    engagementRate: 3.96,
    avgLikes: 388,
    avgComments: 41,
    avgShares: 55,
    topPosts: [
      {
        id: 'mw-1',
        format: 'Reel',
        caption: 'First customer delivery celebration + helmet safety kit handover in Pune.',
        date: '11/30/2026',
        reach: 41200,
        er: 4.65,
        likes: 1580,
        comments: 132,
        shares: 204
      },
      {
        id: 'mw-2',
        format: 'Carousel',
        caption: 'Top 5 monsoon maintenance mistakes that void clutch warranty.',
        date: '11/22/2026',
        reach: 29100,
        er: 3.88,
        likes: 920,
        comments: 69,
        shares: 141
      }
    ]
  },
  {
    id: 'comp-3',
    name: 'VoltDrive EV Mobility',
    handle: '@voltdrive.ev',
    platform: 'Facebook',
    segment: 'EV Showroom',
    zone: 'South',
    city: 'Bengaluru',
    followers: 92600,
    followerGrowthPct: 7.4,
    postsLast30d: 31,
    reelsCount: 16,
    carouselCount: 9,
    imageCount: 6,
    reachLast30d: 312400,
    engagementRate: 4.18,
    avgLikes: 345,
    avgComments: 53,
    avgShares: 79,
    topPosts: [
      {
        id: 'vd-1',
        format: 'Reel',
        caption: 'Real-world 110 km city range test through Indiranagar traffic.',
        date: '12/01/2026',
        reach: 49600,
        er: 5.12,
        likes: 1890,
        comments: 215,
        shares: 435
      }
    ]
  },
  {
    id: 'comp-4',
    name: 'Royal Track Motorcycles',
    handle: '@royaltrack.official',
    platform: 'Facebook',
    segment: 'Two Wheeler Dealer',
    zone: 'West',
    city: 'Mumbai',
    followers: 131500,
    followerGrowthPct: 2.3,
    postsLast30d: 26,
    reelsCount: 8,
    carouselCount: 7,
    imageCount: 11,
    reachLast30d: 248900,
    engagementRate: 2.94,
    avgLikes: 280,
    avgComments: 22,
    avgShares: 31,
    topPosts: [
      {
        id: 'rt-1',
        format: 'Image',
        caption: 'Festival exchange bonus up to ₹15,000 at Mumbai flagship stores.',
        date: '11/26/2026',
        reach: 26400,
        er: 3.15,
        likes: 690,
        comments: 54,
        shares: 88
      }
    ]
  },
  {
    id: 'comp-5',
    name: 'Velocity Urban Scooters',
    handle: '@velocity.urban',
    platform: 'Instagram',
    segment: 'EV Showroom',
    zone: 'South',
    city: 'Hyderabad',
    followers: 78400,
    followerGrowthPct: 5.9,
    postsLast30d: 29,
    reelsCount: 17,
    carouselCount: 8,
    imageCount: 4,
    reachLast30d: 274600,
    engagementRate: 4.05,
    avgLikes: 318,
    avgComments: 37,
    avgShares: 68,
    topPosts: [
      {
        id: 'vu-1',
        format: 'Reel',
        caption: 'Monthly fuel savings breakdown: EV scooter vs 125cc commuter.',
        date: '11/29/2026',
        reach: 38900,
        er: 4.74,
        likes: 1410,
        comments: 112,
        shares: 322
      }
    ]
  },
  {
    id: 'comp-6',
    name: 'Eastern Motors Collective',
    handle: '@easternmotors.in',
    platform: 'Facebook',
    segment: 'Two Wheeler Dealer',
    zone: 'East',
    city: 'Kolkata',
    followers: 64200,
    followerGrowthPct: 1.9,
    postsLast30d: 21,
    reelsCount: 5,
    carouselCount: 6,
    imageCount: 10,
    reachLast30d: 168400,
    engagementRate: 2.65,
    avgLikes: 205,
    avgComments: 18,
    avgShares: 24,
    topPosts: [
      {
        id: 'em-1',
        format: 'Carousel',
        caption: 'Authorized service camp dates across Assam and West Bengal.',
        date: '11/25/2026',
        reach: 18500,
        er: 2.85,
        likes: 410,
        comments: 36,
        shares: 81
      }
    ]
  }
];

const META_SEARCH_DIRECTORY: CompetitorProfile[] = [
  {
    id: 'meta-bajaj',
    name: 'Bajaj ProBiking Studio',
    handle: '@bajajprobiking.official',
    platform: 'Instagram',
    segment: 'Superbike Studio',
    zone: 'West',
    city: 'Pune',
    followers: 168500,
    followerGrowthPct: 6.4,
    postsLast30d: 38,
    reelsCount: 22,
    carouselCount: 9,
    imageCount: 7,
    reachLast30d: 442000,
    engagementRate: 4.35,
    avgLikes: 510,
    avgComments: 54,
    avgShares: 89,
    verified: true,
    topPosts: [
      {
        id: 'mb-1',
        format: 'Reel',
        caption: 'Track-spec suspension tuning walkaround on flagship Pulsar & Dominar lineup.',
        date: '12/03/2026',
        reach: 64200,
        er: 5.12,
        likes: 2890,
        comments: 215,
        shares: 390
      }
    ]
  },
  {
    id: 'meta-ather',
    name: 'Ather Space Mobility',
    handle: '@atherspace.india',
    platform: 'Instagram',
    segment: 'EV Showroom',
    zone: 'South',
    city: 'Bengaluru',
    followers: 142000,
    followerGrowthPct: 8.1,
    postsLast30d: 35,
    reelsCount: 20,
    carouselCount: 10,
    imageCount: 5,
    reachLast30d: 398000,
    engagementRate: 4.62,
    avgLikes: 480,
    avgComments: 63,
    avgShares: 112,
    verified: true,
    topPosts: [
      {
        id: 'ma-1',
        format: 'Reel',
        caption: 'Fast-charge grid expansion map and 5-year battery warranty breakdown.',
        date: '12/02/2026',
        reach: 58400,
        er: 5.25,
        likes: 2410,
        comments: 198,
        shares: 455
      }
    ]
  },
  {
    id: 'meta-tvs',
    name: 'TVS Racing Collective',
    handle: '@tvsracing.official',
    platform: 'Facebook',
    segment: 'Superbike Studio',
    zone: 'South',
    city: 'Chennai',
    followers: 189200,
    followerGrowthPct: 5.2,
    postsLast30d: 33,
    reelsCount: 16,
    carouselCount: 10,
    imageCount: 7,
    reachLast30d: 374000,
    engagementRate: 3.88,
    avgLikes: 420,
    avgComments: 44,
    avgShares: 76,
    verified: true,
    topPosts: [
      {
        id: 'mt-1',
        format: 'Reel',
        caption: 'Weekend apex lap highlights & track-day rider clinic registrations.',
        date: '11/30/2026',
        reach: 51200,
        er: 4.4,
        likes: 1890,
        comments: 142,
        shares: 280
      }
    ]
  },
  {
    id: 'meta-yamaha',
    name: 'Yamaha Blue Square Hub',
    handle: '@yamahabluesquare.in',
    platform: 'Instagram',
    segment: 'Two Wheeler Dealer',
    zone: 'North',
    city: 'Delhi NCR',
    followers: 124800,
    followerGrowthPct: 4.9,
    postsLast30d: 30,
    reelsCount: 15,
    carouselCount: 9,
    imageCount: 6,
    reachLast30d: 318000,
    engagementRate: 3.94,
    avgLikes: 375,
    avgComments: 38,
    avgShares: 64,
    verified: true,
    topPosts: [
      {
        id: 'my-1',
        format: 'Carousel',
        caption: 'Year-end zero-down EMI & exchange bonus across R15 and MT-15.',
        date: '11/28/2026',
        reach: 38900,
        er: 4.18,
        likes: 1320,
        comments: 109,
        shares: 210
      }
    ]
  },
  {
    id: 'meta-ola',
    name: 'Ola Electric Experience',
    handle: '@olaelectric.hub',
    platform: 'Facebook',
    segment: 'EV Showroom',
    zone: 'West',
    city: 'Mumbai',
    followers: 210400,
    followerGrowthPct: 6.9,
    postsLast30d: 40,
    reelsCount: 21,
    carouselCount: 11,
    imageCount: 8,
    reachLast30d: 465000,
    engagementRate: 3.76,
    avgLikes: 560,
    avgComments: 72,
    avgShares: 94,
    verified: true,
    topPosts: [
      {
        id: 'mo-1',
        format: 'Reel',
        caption: 'City range challenge: 160km single-charge commuter run across Mumbai.',
        date: '12/01/2026',
        reach: 68100,
        er: 4.5,
        likes: 2540,
        comments: 290,
        shares: 340
      }
    ]
  },
  {
    id: 'meta-triumph',
    name: 'Triumph Moto Arena',
    handle: '@triumphmotoarena',
    platform: 'Facebook',
    segment: 'Superbike Studio',
    zone: 'South',
    city: 'Hyderabad',
    followers: 118600,
    followerGrowthPct: 4.4,
    postsLast30d: 25,
    reelsCount: 11,
    carouselCount: 8,
    imageCount: 6,
    reachLast30d: 264000,
    engagementRate: 3.65,
    avgLikes: 340,
    avgComments: 29,
    avgShares: 52,
    verified: true,
    topPosts: [
      {
        id: 'tr-1',
        format: 'Carousel',
        caption: 'Modern Classics accessories showcase & festive delivery spotlight.',
        date: '11/27/2026',
        reach: 31400,
        er: 3.9,
        likes: 1020,
        comments: 84,
        shares: 130
      }
    ]
  }
];

function formatCompact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

const PERIOD_MULTIPLIER: Record<'7d' | '30d' | '90d', { factor: number; weeks: number; label: string }> = {
  '7d': { factor: 0.25, weeks: 1, label: 'Last 7 Days' },
  '30d': { factor: 1, weeks: 4.3, label: 'Last 30 Days' },
  '90d': { factor: 2.85, weeks: 12.8, label: 'Last 90 Days' }
};

type BenchmarkMetricKey = 'reach' | 'posts' | 'engagementRate' | 'followers';

export const CompetitorsView: React.FC<CompetitorsViewProps> = ({ setToast }) => {
  const [competitors, setCompetitors] = useState<CompetitorProfile[]>(INITIAL_COMPETITORS);
  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d');
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<'All' | 'Instagram' | 'Facebook'>('All');
  const [segmentFilter, setSegmentFilter] = useState<string>('All');
  const [zoneFilter, setZoneFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'reach' | 'posts' | 'er' | 'followers' | 'avgReach'>('reach');
  const [benchmarkMetric, setBenchmarkMetric] = useState<BenchmarkMetricKey>('reach');
  const [formatChartMode, setFormatChartMode] = useState<'volume' | 'share'>('volume');
  const [hoveredFormatCompId, setHoveredFormatCompId] = useState<string | null>(null);
  const [selectedCompetitor, setSelectedCompetitor] = useState<CompetitorProfile | null>(null);

  // Meta-style Search Autocomplete state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeSearchIdx, setActiveSearchIdx] = useState(-1);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Apex Riders',
    'EV Showroom',
    'Mumbai'
  ]);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
        setActiveSearchIdx(-1);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Add Competitor Modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newHandle, setNewHandle] = useState('');
  const [newPlatform, setNewPlatform] = useState<'Instagram' | 'Facebook'>('Instagram');
  const [newSegment, setNewSegment] = useState<CompetitorProfile['segment']>('Two Wheeler Dealer');
  const [newZone, setNewZone] = useState<CompetitorProfile['zone']>('North');
  const [newCity, setNewCity] = useState('');

  const periodCfg = PERIOD_MULTIPLIER[period];

  const scaledCompetitors = useMemo(() => {
    return competitors.map(comp => {
      const posts = Math.max(1, Math.round(comp.postsLast30d * periodCfg.factor));
      const reels = Math.max(0, Math.round(comp.reelsCount * periodCfg.factor));
      const carousels = Math.max(0, Math.round(comp.carouselCount * periodCfg.factor));
      const images = Math.max(0, posts - reels - carousels);
      const reach = Math.round(comp.reachLast30d * periodCfg.factor);
      const avgReach = posts > 0 ? Math.round(reach / posts) : 0;
      const postsPerWeek = (posts / periodCfg.weeks).toFixed(1);
      return {
        ...comp,
        periodPosts: posts,
        periodReels: reels,
        periodCarousels: carousels,
        periodImages: images,
        periodReach: reach,
        avgReachPerPost: avgReach,
        postsPerWeek
      };
    });
  }, [competitors, periodCfg]);

  const filteredCompetitors = useMemo(() => {
    const filtered = scaledCompetitors.filter(c => {
      if (platformFilter !== 'All' && c.platform !== platformFilter) return false;
      if (segmentFilter !== 'All' && c.segment !== segmentFilter) return false;
      if (zoneFilter !== 'All' && c.zone !== zoneFilter) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matches =
          c.name.toLowerCase().includes(q) ||
          c.handle.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q) ||
          c.segment.toLowerCase().includes(q) ||
          c.topPosts.some(p => p.caption.toLowerCase().includes(q));
        if (!matches) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'posts') return b.periodPosts - a.periodPosts;
      if (sortBy === 'er') return b.engagementRate - a.engagementRate;
      if (sortBy === 'followers') return b.followers - a.followers;
      if (sortBy === 'avgReach') return b.avgReachPerPost - a.avgReachPerPost;
      return b.periodReach - a.periodReach;
    });
  }, [scaledCompetitors, platformFilter, segmentFilter, zoneFilter, searchQuery, sortBy]);

  const externalCompetitors = useMemo(
    () => filteredCompetitors.filter(c => !c.isOwnBrand),
    [filteredCompetitors]
  );

  const ownBrandRow = useMemo(
    () => scaledCompetitors.find(c => c.isOwnBrand) || null,
    [scaledCompetitors]
  );

  const summaryStats = useMemo(() => {
    const totalPosts = externalCompetitors.reduce((s, c) => s + c.periodPosts, 0);
    const avgPosts =
      externalCompetitors.length > 0
        ? (totalPosts / externalCompetitors.length).toFixed(1)
        : '0.0';
    const totalReach = externalCompetitors.reduce((s, c) => s + c.periodReach, 0);
    const avgReach =
      externalCompetitors.length > 0
        ? Math.round(totalReach / externalCompetitors.length)
        : 0;
    const avgEr =
      externalCompetitors.length > 0
        ? (externalCompetitors.reduce((s, c) => s + c.engagementRate, 0) / externalCompetitors.length).toFixed(2)
        : '0.00';

    return {
      count: externalCompetitors.length,
      avgPosts,
      totalReach,
      avgReach,
      avgEr
    };
  }, [externalCompetitors]);

  const metaSearchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const trackedHandles = new Set(competitors.map(c => c.handle.toLowerCase()));

    const trackedMatches = competitors.filter(c => {
      if (!q) return !c.isOwnBrand;
      return (
        c.name.toLowerCase().includes(q) ||
        c.handle.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.segment.toLowerCase().includes(q)
      );
    }).slice(0, 4);

    const discoverMatches = META_SEARCH_DIRECTORY.filter(page => {
      if (trackedHandles.has(page.handle.toLowerCase())) return false;
      if (!q) return true;
      return (
        page.name.toLowerCase().includes(q) ||
        page.handle.toLowerCase().includes(q) ||
        page.city.toLowerCase().includes(q) ||
        page.segment.toLowerCase().includes(q) ||
        page.platform.toLowerCase().includes(q) ||
        page.topPosts.some(p => p.caption.toLowerCase().includes(q))
      );
    }).slice(0, 4);

    const captionMatchCount = q
      ? competitors.reduce(
          (acc, c) => acc + c.topPosts.filter(p => p.caption.toLowerCase().includes(q)).length,
          0
        )
      : 0;

    return { trackedMatches, discoverMatches, captionMatchCount };
  }, [searchQuery, competitors]);

  const flatSearchActions = useMemo(() => {
    const items: Array<
      | { kind: 'tracked'; comp: CompetitorProfile }
      | { kind: 'discover'; comp: CompetitorProfile }
      | { kind: 'keyword'; query: string }
    > = [];
    metaSearchSuggestions.trackedMatches.forEach(comp => items.push({ kind: 'tracked', comp }));
    metaSearchSuggestions.discoverMatches.forEach(comp => items.push({ kind: 'discover', comp }));
    if (searchQuery.trim() !== '') {
      items.push({ kind: 'keyword', query: searchQuery.trim() });
    }
    return items;
  }, [metaSearchSuggestions, searchQuery]);

  const recordRecentSearch = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    setRecentSearches(prev => [trimmed, ...prev.filter(item => item.toLowerCase() !== trimmed.toLowerCase())].slice(0, 5));
  };

  const handleSelectTrackedSuggestion = (comp: CompetitorProfile) => {
    setSearchQuery(comp.name);
    recordRecentSearch(comp.name);
    setIsSearchOpen(false);
    setActiveSearchIdx(-1);
  };

  const handleTrackFromSearch = (profile: CompetitorProfile) => {
    setCompetitors(prev => {
      if (prev.some(c => c.handle.toLowerCase() === profile.handle.toLowerCase())) return prev;
      return [
        { ...profile, id: `comp-${Date.now()}-${profile.id}` },
        ...prev
      ];
    });
    recordRecentSearch(profile.name);
    setSearchQuery('');
    setIsSearchOpen(false);
    setActiveSearchIdx(-1);
    setToast?.({ message: `Now tracking ${profile.name} (${profile.handle})`, type: 'success' });
  };

  const getBenchmarkValue = (comp: (typeof filteredCompetitors)[number]) => {
    if (benchmarkMetric === 'posts') return comp.periodPosts;
    if (benchmarkMetric === 'engagementRate') return comp.engagementRate;
    if (benchmarkMetric === 'followers') return comp.followers;
    return comp.periodReach;
  };

  const benchmarkRows = useMemo(
    () => [...filteredCompetitors].sort((a, b) => getBenchmarkValue(b) - getBenchmarkValue(a)),
    [filteredCompetitors, benchmarkMetric]
  );

  const benchmarkMax = useMemo(() => {
    if (benchmarkRows.length === 0) return 1;
    return Math.max(getBenchmarkValue(benchmarkRows[0]), 1);
  }, [benchmarkRows, benchmarkMetric]);

  const benchmarkAvg = useMemo(() => {
    const source = externalCompetitors.length > 0 ? externalCompetitors : filteredCompetitors;
    if (source.length === 0) return 0;
    const sum = source.reduce((acc, c) => acc + getBenchmarkValue(c), 0);
    return sum / source.length;
  }, [externalCompetitors, filteredCompetitors, benchmarkMetric]);

  const formatMixOverview = useMemo(() => {
    const source = externalCompetitors.length > 0 ? externalCompetitors : filteredCompetitors;
    const reels = source.reduce((s, c) => s + c.periodReels, 0);
    const carousels = source.reduce((s, c) => s + c.periodCarousels, 0);
    const images = source.reduce((s, c) => s + c.periodImages, 0);
    const total = Math.max(1, reels + carousels + images);
    const reelPct = Math.round((reels / total) * 100);
    const carPct = Math.round((carousels / total) * 100);
    const imgPct = Math.max(0, 100 - reelPct - carPct);
    const avgCadence =
      source.length > 0
        ? (source.reduce((s, c) => s + (Number(c.postsPerWeek) || 0), 0) / source.length).toFixed(1)
        : '0.0';

    return { reels, carousels, images, total: reels + carousels + images, reelPct, carPct, imgPct, avgCadence };
  }, [externalCompetitors, filteredCompetitors]);

  const hasActiveFilters =
    platformFilter !== 'All' || segmentFilter !== 'All' || zoneFilter !== 'All' || searchQuery.trim() !== '';

  const handleResetFilters = () => {
    setPlatformFilter('All');
    setSegmentFilter('All');
    setZoneFilter('All');
    setSearchQuery('');
  };

  const handleExportCSV = () => {
    const headers = [
      'Rank',
      'Competitor',
      'Handle',
      'Platform',
      'Segment',
      'Zone',
      'City',
      'Followers',
      'Follower Growth %',
      'Total Posts',
      'Reels',
      'Carousels',
      'Static Images',
      'Posts / Week',
      'Total Reach',
      'Avg Reach / Post',
      'Engagement Rate %'
    ];
    const rows = filteredCompetitors.map((c, idx) => [
      idx + 1,
      `"${c.name}"`,
      `"${c.handle}"`,
      c.platform,
      `"${c.segment}"`,
      c.zone,
      `"${c.city}"`,
      c.followers,
      `${c.followerGrowthPct}%`,
      c.periodPosts,
      c.periodReels,
      c.periodCarousels,
      c.periodImages,
      c.postsPerWeek,
      c.periodReach,
      c.avgReachPerPost,
      `${c.engagementRate.toFixed(2)}%`
    ]);

    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `socionix_competitor_analysis_${period}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setToast?.({ message: `Exported ${filteredCompetitors.length} competitor rows (${periodCfg.label})`, type: 'success' });
  };

  const handleAddCompetitor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newHandle.trim()) {
      setToast?.({ message: 'Please enter competitor name and handle.', type: 'error' });
      return;
    }

    const cleanHandle = newHandle.startsWith('@') ? newHandle.trim() : `@${newHandle.trim()}`;
    const created: CompetitorProfile = {
      id: `comp-${Date.now()}`,
      name: newName.trim(),
      handle: cleanHandle,
      platform: newPlatform,
      segment: newSegment,
      zone: newZone,
      city: newCity.trim() || 'Mumbai',
      followers: 84500,
      followerGrowthPct: 4.1,
      postsLast30d: 28,
      reelsCount: 14,
      carouselCount: 8,
      imageCount: 6,
      reachLast30d: 268000,
      engagementRate: 3.72,
      avgLikes: 310,
      avgComments: 32,
      avgShares: 48,
      topPosts: [
        {
          id: `np-${Date.now()}`,
          format: 'Reel',
          caption: `Latest showroom walkaround from ${newName.trim()}.`,
          date: '12/02/2026',
          reach: 34200,
          er: 4.1,
          likes: 1120,
          comments: 94,
          shares: 188
        }
      ]
    };

    setCompetitors(prev => [created, ...prev]);
    setNewName('');
    setNewHandle('');
    setNewCity('');
    setShowAddModal(false);
    setToast?.({ message: `Now tracking ${created.name} (${created.handle})`, type: 'success' });
  };

  return (
    <div className="flex-1 h-full overflow-y-auto custom-scrollbar bg-[#F8FAFC] p-6 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6 pb-20">
        {/* 1. HEADER BAR */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#1867FF] to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/15 shrink-0">
              <BarChart2 size={21} />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-[22px] font-black text-[#0F172A] tracking-tight leading-tight">
                  Competitor Analysis
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-slate-100 text-slate-700 border border-slate-200/80">
                  {summaryStats.count} Competitors Tracked
                </span>
              </div>
              <p className="text-[12.5px] text-[#64748B] font-medium mt-0.5">
                Compare competitor post volume, reach, engagement rate, and format mix against your brand benchmark.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Period Switcher */}
            <div className="flex items-center bg-white border border-slate-200/90 p-1 rounded-xl shadow-2xs">
              {(['7d', '30d', '90d'] as const).map(key => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPeriod(key)}
                  className={`px-3 py-1.5 rounded-lg text-[11.5px] font-extrabold transition-all cursor-pointer ${
                    period === key
                      ? 'bg-[#1867FF] text-white shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {key.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleExportCSV}
              className="w-[38px] h-[38px] rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 hover:text-[#1867FF] hover:border-blue-200 transition-colors cursor-pointer shrink-0 shadow-2xs"
              title="Export Competitor Data (CSV)"
              aria-label="Export Competitor Data"
            >
              <Download size={16} />
            </button>

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="h-[38px] inline-flex items-center gap-1.5 bg-[#1867FF] hover:bg-[#0E57E8] text-white px-4 rounded-xl text-[12px] font-bold shadow-sm transition-all active:scale-[0.98] cursor-pointer shrink-0"
            >
              <Plus size={15} strokeWidth={2.5} />
              <span>Track Competitor</span>
            </button>
          </div>
        </div>

        {/* 2. FILTER BAR */}
        <div className="bg-white border border-slate-200/90 rounded-[22px] p-3 px-4 shadow-2xs">
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 w-full">
            {/* Meta-Style Autocomplete Search */}
            <div
              ref={searchBoxRef}
              className={`relative basis-full sm:basis-auto sm:flex-1 min-w-0 sm:min-w-[220px] ${
                isSearchOpen ? 'z-50' : 'z-20'
              }`}
            >
              <search>
                <label htmlFor="competitor-meta-search" className="sr-only">
                  Search competitor, handle, city, or Meta pages
                </label>
                <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="competitor-meta-search"
                  type="search"
                  role="combobox"
                  aria-expanded={isSearchOpen}
                  aria-controls="competitor-meta-search-listbox"
                  aria-autocomplete="list"
                  aria-activedescendant={
                    isSearchOpen && activeSearchIdx >= 0 ? `meta-search-opt-${activeSearchIdx}` : undefined
                  }
                  placeholder="Search Meta pages, @handle, keyword, or city..."
                  value={searchQuery}
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="search"
                  onFocus={() => setIsSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchOpen(true);
                    setActiveSearchIdx(-1);
                  }}
                  onKeyDown={(e) => {
                    if (e.nativeEvent.isComposing) return;
                    if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      setIsSearchOpen(true);
                      if (flatSearchActions.length > 0) {
                        setActiveSearchIdx(prev => (prev + 1) % flatSearchActions.length);
                      }
                    } else if (e.key === 'ArrowUp') {
                      e.preventDefault();
                      if (flatSearchActions.length > 0) {
                        setActiveSearchIdx(prev => (prev <= 0 ? flatSearchActions.length - 1 : prev - 1));
                      }
                    } else if (e.key === 'Enter') {
                      if (isSearchOpen && activeSearchIdx >= 0 && flatSearchActions[activeSearchIdx]) {
                        e.preventDefault();
                        const chosen = flatSearchActions[activeSearchIdx];
                        if (chosen.kind === 'tracked') handleSelectTrackedSuggestion(chosen.comp);
                        else if (chosen.kind === 'discover') handleTrackFromSearch(chosen.comp);
                        else {
                          recordRecentSearch(chosen.query);
                          setIsSearchOpen(false);
                        }
                      } else if (searchQuery.trim()) {
                        recordRecentSearch(searchQuery.trim());
                        setIsSearchOpen(false);
                      }
                    } else if (e.key === 'Escape') {
                      setIsSearchOpen(false);
                      setActiveSearchIdx(-1);
                    }
                  }}
                  className={`w-full h-[40px] bg-white border text-[#0F172A] text-[12.5px] font-medium pl-10 pr-9 rounded-xl outline-hidden transition-all placeholder:text-[#94A3B8] [&::-webkit-search-cancel-button]:hidden ${
                    isSearchOpen
                      ? 'border-[#1867FF] ring-2 ring-[#1867FF]/12'
                      : 'border-slate-200/80 hover:border-slate-300'
                  }`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveSearchIdx(-1);
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[#94A3B8] hover:text-[#0F172A] hover:bg-slate-100 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </search>

              {/* Meta-Style Autocomplete Dropdown */}
              {isSearchOpen && (
                <div
                  id="competitor-meta-search-listbox"
                  role="listbox"
                  aria-label="Competitor and Meta page suggestions"
                  className="absolute left-0 top-full mt-2 w-full sm:w-[min(490px,calc(100vw-2rem))] bg-white border border-slate-200/90 shadow-2xl shadow-slate-900/15 rounded-2xl overflow-hidden z-50 max-h-[min(460px,70dvh)] overflow-y-auto custom-scrollbar"
                >
                  {/* Recent Searches (when query is empty) */}
                  {searchQuery.trim() === '' && recentSearches.length > 0 && (
                    <div className="px-3.5 py-2.5 border-b border-slate-100 bg-slate-50/55">
                      <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">
                        Recent Searches
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {recentSearches.map(term => (
                          <span
                            key={term}
                            className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200/90 pl-2.5 pr-1.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-blue-300 transition-colors"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setSearchQuery(term);
                                setActiveSearchIdx(-1);
                              }}
                              className="inline-flex items-center gap-1 cursor-pointer hover:text-[#1867FF]"
                            >
                              <Clock size={11} className="text-slate-400" />
                              <span>{term}</span>
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${term} from recent searches`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setRecentSearches(prev => prev.filter(r => r !== term));
                              }}
                              className="w-4 h-4 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                            >
                              <X size={10} />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tracked Competitor Matches */}
                  {metaSearchSuggestions.trackedMatches.length > 0 && (
                    <div className="p-2 border-b border-slate-100">
                      <div className="px-2.5 py-1 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                        Tracked Accounts
                      </div>
                      {metaSearchSuggestions.trackedMatches.map((comp, idx) => {
                        const isActive = activeSearchIdx === idx;
                        return (
                          <div
                            key={comp.id}
                            id={`meta-search-opt-${idx}`}
                            role="option"
                            aria-selected={isActive}
                            onMouseEnter={() => setActiveSearchIdx(idx)}
                            onClick={() => handleSelectTrackedSuggestion(comp)}
                            className={`flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl cursor-pointer transition-colors ${
                              isActive ? 'bg-blue-50/85' : 'hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200/80 text-slate-700 font-black text-[12px] flex items-center justify-center shrink-0">
                                {comp.name.charAt(0)}
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1 min-w-0">
                                  <span className="text-[12.5px] font-bold text-slate-900 truncate">
                                    {comp.name}
                                  </span>
                                  <BadgeCheck size={13} className="text-[#1867FF] shrink-0" />
                                </div>
                                <div className="text-[11px] text-slate-500 font-medium truncate">
                                  {comp.handle} • {comp.platform} • {formatCompact(comp.followers)} followers
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-[10px] font-bold">
                                <Check size={10} /> Tracked
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedCompetitor(comp);
                                  setIsSearchOpen(false);
                                }}
                                className="px-2 py-1 rounded-lg text-[10.5px] font-bold text-[#1867FF] hover:bg-blue-50 cursor-pointer"
                              >
                                View
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Discover Meta Pages & IG Accounts */}
                  {metaSearchSuggestions.discoverMatches.length > 0 && (
                    <div className="p-2 border-b border-slate-100 last:border-b-0">
                      <div className="px-2.5 py-1 flex items-center justify-between">
                        <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                          Meta Pages &amp; IG Accounts
                        </span>
                        <span className="text-[10px] font-semibold text-slate-400">
                          Click + Track to add
                        </span>
                      </div>
                      {metaSearchSuggestions.discoverMatches.map((profile, dIdx) => {
                        const flatIdx = metaSearchSuggestions.trackedMatches.length + dIdx;
                        const isActive = activeSearchIdx === flatIdx;
                        return (
                          <div
                            key={profile.id}
                            id={`meta-search-opt-${flatIdx}`}
                            role="option"
                            aria-selected={isActive}
                            onMouseEnter={() => setActiveSearchIdx(flatIdx)}
                            onClick={() => handleTrackFromSearch(profile)}
                            className={`flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl cursor-pointer transition-colors ${
                              isActive ? 'bg-blue-50/85' : 'hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="relative w-8 h-8 rounded-full bg-blue-50 border border-blue-200/80 text-[#1867FF] font-black text-[12px] flex items-center justify-center shrink-0">
                                {profile.name.charAt(0)}
                                <span
                                  className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white ${
                                    profile.platform === 'Instagram' ? 'bg-pink-500' : 'bg-blue-600'
                                  }`}
                                />
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1 min-w-0">
                                  <span className="text-[12.5px] font-bold text-slate-900 truncate">
                                    {profile.name}
                                  </span>
                                  {profile.verified && (
                                    <BadgeCheck size={13} className="text-[#1867FF] shrink-0" />
                                  )}
                                </div>
                                <div className="text-[11px] text-slate-500 font-medium truncate">
                                  {profile.handle} • {profile.segment} • {formatCompact(profile.followers)} followers
                                </div>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleTrackFromSearch(profile);
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1867FF] hover:bg-[#0E57E8] text-white text-[11px] font-bold shadow-2xs transition-colors shrink-0 cursor-pointer"
                            >
                              <Plus size={12} strokeWidth={2.5} />
                              <span>Track</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Keyword / Caption Search Footer (Meta Ad Library style) */}
                  {searchQuery.trim() !== '' && (
                    <button
                      type="button"
                      id={`meta-search-opt-${flatSearchActions.length - 1}`}
                      role="option"
                      aria-selected={activeSearchIdx === flatSearchActions.length - 1}
                      onMouseEnter={() => setActiveSearchIdx(flatSearchActions.length - 1)}
                      onClick={() => {
                        recordRecentSearch(searchQuery.trim());
                        setIsSearchOpen(false);
                      }}
                      className={`w-full px-4 py-2.5 text-left flex items-center justify-between gap-2 text-[12px] transition-colors cursor-pointer ${
                        activeSearchIdx === flatSearchActions.length - 1
                          ? 'bg-blue-50/85 text-[#1867FF]'
                          : 'bg-slate-50/60 hover:bg-slate-100/80 text-slate-700'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 min-w-0 truncate">
                        <Search size={13} className="text-[#1867FF] shrink-0" />
                        <span className="truncate">
                          Search competitor posts for <strong className="text-slate-900">"{searchQuery.trim()}"</strong>
                        </span>
                      </span>
                      <span className="text-[10.5px] font-bold text-slate-400 shrink-0">
                        {metaSearchSuggestions.captionMatchCount > 0
                          ? `${metaSearchSuggestions.captionMatchCount} post match${metaSearchSuggestions.captionMatchCount > 1 ? 'es' : ''}`
                          : 'Filter all'}
                      </span>
                    </button>
                  )}

                  {searchQuery.trim() !== '' &&
                    metaSearchSuggestions.trackedMatches.length === 0 &&
                    metaSearchSuggestions.discoverMatches.length === 0 && (
                      <div className="px-4 py-3 text-[11.5px] text-slate-500 font-medium">
                        No matching Meta pages found for "{searchQuery.trim()}". Use <strong>+ Track Competitor</strong> to add custom handles.
                      </div>
                    )}
                </div>
              )}
            </div>

            <SocionixSingleFilter
              label="Platform"
              value={platformFilter}
              defaultValue="All"
              onChange={(val) => setPlatformFilter(val as 'All' | 'Instagram' | 'Facebook')}
              options={[
                { value: 'All', label: 'All Platforms' },
                { value: 'Instagram', label: 'Instagram', dotColor: '#E1306C' },
                { value: 'Facebook', label: 'Facebook', dotColor: '#1877F2' }
              ]}
              className="flex-1 min-w-[145px] lg:max-w-[175px]"
            />

            <SocionixSingleFilter
              label="Segment"
              value={segmentFilter}
              defaultValue="All"
              onChange={setSegmentFilter}
              options={[
                { value: 'All', label: 'All Segments' },
                { value: 'Two Wheeler Dealer', label: 'Two Wheeler Dealer' },
                { value: 'EV Showroom', label: 'EV Showroom' },
                { value: 'Superbike Studio', label: 'Superbike Studio' }
              ]}
              className="flex-1 min-w-[165px] lg:max-w-[205px]"
            />

            <SocionixSingleFilter
              label="Zone"
              value={zoneFilter}
              defaultValue="All"
              onChange={setZoneFilter}
              options={[
                { value: 'All', label: 'All Zones' },
                { value: 'North', label: 'North Zone' },
                { value: 'South', label: 'South Zone' },
                { value: 'West', label: 'West Zone' },
                { value: 'East', label: 'East Zone' }
              ]}
              className="flex-1 min-w-[135px] lg:max-w-[160px]"
            />

            <SocionixSingleFilter
              label="Sort By"
              value={sortBy}
              defaultValue="reach"
              onChange={(val) => setSortBy(val as typeof sortBy)}
              options={[
                { value: 'reach', label: 'Total Reach' },
                { value: 'posts', label: 'Total Posts' },
                { value: 'er', label: 'Engagement Rate' },
                { value: 'avgReach', label: 'Avg Reach / Post' },
                { value: 'followers', label: 'Followers' }
              ]}
              className="flex-1 min-w-[155px] lg:max-w-[180px]"
            />

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="h-[40px] px-3.5 rounded-xl border border-rose-200 bg-rose-50/70 socionix-filter-font text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer shrink-0"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* 3. KPI STRIP (MATCHING SOCIONIX / GEOBIZ CARDS) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: 'Avg. Competitor Posts',
              value: summaryStats.avgPosts,
              icon: FileText,
              iconClass: 'text-blue-600 bg-blue-50/90 border-blue-200/80'
            },
            {
              label: 'Avg. Competitor Reach',
              value: formatCompact(summaryStats.avgReach),
              icon: Eye,
              iconClass: 'text-indigo-600 bg-indigo-50/90 border-indigo-200/80'
            },
            {
              label: 'Avg. Competitor ER',
              value: `${summaryStats.avgEr}%`,
              icon: TrendingUp,
              iconClass: 'text-emerald-600 bg-emerald-50/90 border-emerald-200/80'
            },
            {
              label: 'Your Share of Reach',
              value: ownBrandRow
                ? `${Math.round((ownBrandRow.periodReach / Math.max(1, summaryStats.totalReach + ownBrandRow.periodReach)) * 100)}%`
                : '0%',
              icon: Users,
              iconClass: 'text-amber-600 bg-amber-50/90 border-amber-200/80'
            }
          ].map((kpi, idx) => {
            const IconComp = kpi.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200/90 rounded-[20px] p-4 px-5 shadow-2xs flex items-center gap-3.5"
              >
                <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${kpi.iconClass}`}>
                  <IconComp size={19} strokeWidth={2.3} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10.5px] font-black text-slate-400 uppercase tracking-wider leading-tight">
                    {kpi.label}
                  </span>
                  <div className="text-[22px] font-black text-slate-900 tracking-tight leading-tight mt-0.5 tabular-nums">
                    {kpi.value}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4. VISUAL ANALYTICS: BENCHMARK BARS & CONTENT MIX */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: Brand vs Competitors Benchmark Chart */}
          <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-[22px] p-5 md:p-6 shadow-2xs flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-[15px] font-black text-slate-900 tracking-tight">
                      Competitor Benchmark ({periodCfg.label})
                    </h2>
                    {benchmarkAvg > 0 && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200/80 text-[10.5px] font-bold text-slate-600 tabular-nums">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                        Avg:{' '}
                        {benchmarkMetric === 'posts'
                          ? `${benchmarkAvg.toFixed(1)}`
                          : benchmarkMetric === 'engagementRate'
                            ? `${benchmarkAvg.toFixed(2)}%`
                            : formatCompact(Math.round(benchmarkAvg))}
                      </span>
                    )}
                  </div>
                  <p className="text-[11.5px] text-slate-500 font-medium mt-0.5">
                    Ranked side-by-side comparison against competitor average. Click any account to inspect posts.
                  </p>
                </div>
                <div className="flex items-center bg-slate-100/90 border border-slate-200/80 p-1 rounded-xl">
                  {([
                    { key: 'reach', label: 'Reach' },
                    { key: 'posts', label: 'Posts' },
                    { key: 'engagementRate', label: 'ER %' },
                    { key: 'followers', label: 'Followers' }
                  ] as const).map(tab => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setBenchmarkMetric(tab.key)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                        benchmarkMetric === tab.key
                          ? 'bg-white text-[#1867FF] shadow-2xs'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {benchmarkRows.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-[13px] font-semibold">
                  No competitors match the current filter selection.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {benchmarkRows.map((comp, idx) => {
                    const val = getBenchmarkValue(comp);
                    const pct = Math.max(6, Math.round((val / benchmarkMax) * 100));
                    const avgPct = Math.min(96, Math.max(4, Math.round((benchmarkAvg / benchmarkMax) * 100)));
                    const deltaVsAvg = benchmarkAvg > 0 ? Math.round(((val - benchmarkAvg) / benchmarkAvg) * 100) : 0;
                    const formattedVal =
                      benchmarkMetric === 'posts'
                        ? `${comp.periodPosts}`
                        : benchmarkMetric === 'engagementRate'
                          ? `${comp.engagementRate.toFixed(2)}%`
                          : formatCompact(val);
                    const rank = idx + 1;

                    return (
                      <button
                        key={comp.id}
                        type="button"
                        onClick={() => setSelectedCompetitor(comp)}
                        className={`w-full text-left rounded-2xl p-2.5 px-3 border transition-all cursor-pointer group ${
                          comp.isOwnBrand
                            ? 'bg-blue-50/55 border-blue-200/85 hover:bg-blue-50/90'
                            : 'bg-slate-50/45 border-transparent hover:bg-slate-50 hover:border-slate-200/80'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-5 h-5 rounded-md text-[10px] font-black flex items-center justify-center shrink-0 tabular-nums ${
                                comp.isOwnBrand
                                  ? 'bg-[#1867FF] text-white'
                                  : rank === 1
                                    ? 'bg-amber-100 text-amber-700 border border-amber-200/80'
                                    : 'bg-slate-200/70 text-slate-600'
                              }`}
                            >
                              {rank === 1 && !comp.isOwnBrand ? <Award size={11} /> : rank}
                            </span>

                            <div className="flex items-center gap-1.5 min-w-0">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${
                                  comp.platform === 'Instagram'
                                    ? 'bg-pink-500'
                                    : comp.platform === 'Facebook'
                                      ? 'bg-blue-600'
                                      : 'bg-red-500'
                                }`}
                              />
                              <span
                                className={`text-[12.5px] font-bold truncate ${
                                  comp.isOwnBrand ? 'text-[#1867FF]' : 'text-slate-800 group-hover:text-slate-950'
                                }`}
                              >
                                {comp.name}
                              </span>
                              {comp.isOwnBrand && (
                                <span className="px-1.5 py-0.5 rounded bg-white text-[#1867FF] border border-blue-200 text-[9px] font-black uppercase shrink-0">
                                  You
                                </span>
                              )}
                              <span className="text-[11px] text-slate-400 font-medium hidden md:inline truncate">
                                {comp.handle}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {benchmarkAvg > 0 && (
                              <span
                                className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold tabular-nums hidden sm:inline-flex ${
                                  deltaVsAvg >= 0
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                                    : 'bg-slate-100 text-slate-500 border border-slate-200/70'
                                }`}
                              >
                                {deltaVsAvg >= 0 ? `+${deltaVsAvg}%` : `${deltaVsAvg}%`} avg
                              </span>
                            )}
                            <span
                              className={`text-[13px] font-black tabular-nums min-w-[48px] text-right ${
                                comp.isOwnBrand ? 'text-[#1867FF]' : 'text-slate-900'
                              }`}
                            >
                              {formattedVal}
                            </span>
                          </div>
                        </div>

                        <div className="relative w-full h-2.5 bg-slate-200/60 rounded-full overflow-visible">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              comp.isOwnBrand
                                ? 'bg-gradient-to-r from-[#1867FF] to-[#3B82F6] shadow-[0_1px_6px_rgba(24,103,255,0.28)]'
                                : rank === 1
                                  ? 'bg-gradient-to-r from-indigo-600 to-blue-500'
                                  : 'bg-gradient-to-r from-slate-400 to-slate-500/90'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                          {benchmarkAvg > 0 && (
                            <div
                              title={`Competitor Average (${avgPct}%)`}
                              className="absolute -top-0.5 -bottom-0.5 w-0.5 bg-slate-700/45 rounded-full pointer-events-none"
                              style={{ left: `${avgPct}%` }}
                            />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {benchmarkRows.length > 0 && (
              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-semibold text-slate-400">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2 rounded-full bg-gradient-to-r from-[#1867FF] to-[#3B82F6]" />
                    Your Brand
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500" />
                    Category Leader
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-0.5 h-2.5 bg-slate-600/60 rounded-full" />
                    Competitor Avg Line
                  </span>
                </div>
                <span>Click row to view top posts</span>
              </div>
            )}
          </div>

          {/* Right: Content Format Mix Graph */}
          <div className="lg:col-span-5 bg-white border border-slate-200/90 rounded-[22px] p-5 md:p-6 shadow-2xs flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2.5">
                <div>
                  <h2 className="text-[15px] font-black text-slate-900 tracking-tight">
                    Content Format Mix
                  </h2>
                  <p className="text-[11.5px] text-slate-500 font-medium mt-0.5">
                    Stacked format graph by competitor ({formatMixOverview.avgCadence}/wk avg).
                  </p>
                </div>
                <div className="flex items-center bg-slate-100/90 border border-slate-200/80 p-1 rounded-xl shrink-0">
                  {([
                    { key: 'volume', label: 'Posts' },
                    { key: 'share', label: 'Share %' }
                  ] as const).map(mode => (
                    <button
                      key={mode.key}
                      type="button"
                      onClick={() => setFormatChartMode(mode.key)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                        formatChartMode === mode.key
                          ? 'bg-white text-[#1867FF] shadow-2xs'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredCompetitors.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-[13px] font-semibold">
                  No format data available.
                </div>
              ) : (
                (() => {
                  const maxTotalPosts = Math.max(...benchmarkRows.map(c => c.periodPosts), 1);
                  const step = maxTotalPosts <= 12 ? 3 : maxTotalPosts <= 28 ? 5 : maxTotalPosts <= 60 ? 10 : 20;
                  const yMax = formatChartMode === 'share' ? 100 : Math.ceil(maxTotalPosts / step) * step;
                  const yTicks = [yMax, Math.round((yMax * 2) / 3), Math.round(yMax / 3), 0];
                  const activeComp =
                    benchmarkRows.find(c => c.id === hoveredFormatCompId) ||
                    benchmarkRows.find(c => c.isOwnBrand) ||
                    benchmarkRows[0];

                  return (
                    <div className="space-y-3.5">
                      {/* Overall Format Share Legend Chips */}
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          {
                            label: 'Reels',
                            pct: formatMixOverview.reelPct,
                            count: formatMixOverview.reels,
                            icon: Film,
                            dotClass: 'bg-[#1867FF]'
                          },
                          {
                            label: 'Carousel',
                            pct: formatMixOverview.carPct,
                            count: formatMixOverview.carousels,
                            icon: Layers,
                            dotClass: 'bg-amber-400'
                          },
                          {
                            label: 'Static',
                            pct: formatMixOverview.imgPct,
                            count: formatMixOverview.images,
                            icon: ImageIcon,
                            dotClass: 'bg-slate-400'
                          }
                        ].map(fmt => {
                          const FmtIcon = fmt.icon;
                          return (
                            <div
                              key={fmt.label}
                              className="rounded-xl border border-slate-200/80 bg-slate-50/75 px-2.5 py-2 flex items-center justify-between gap-1.5"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className={`w-2 h-2 rounded-full shrink-0 ${fmt.dotClass}`} />
                                  <span className="text-[10.5px] font-bold text-slate-600 truncate">{fmt.label}</span>
                                </div>
                                <div className="text-[13.5px] font-black text-slate-900 mt-0.5 leading-none tabular-nums">
                                  {fmt.pct}% <span className="text-[10px] font-semibold text-slate-400">({fmt.count})</span>
                                </div>
                              </div>
                              <FmtIcon size={13} className="text-slate-400 shrink-0 hidden sm:block" />
                            </div>
                          );
                        })}
                      </div>

                      {/* Vertical Stacked Column Graph */}
                      <div
                        className="bg-slate-50/65 border border-slate-200/75 rounded-2xl p-3.5 pt-4 pb-3 overflow-x-auto"
                        tabIndex={0}
                        role="region"
                        aria-label="Content format mix column graph"
                      >
                        <div className="min-w-[380px]">
                          <div className="flex gap-2.5 items-start">
                            {/* Y-Axis Ticks aligned directly to 196px plot area */}
                            <div className="h-[196px] flex flex-col justify-between items-end pr-1 text-[10px] font-bold text-slate-400 tabular-nums select-none shrink-0">
                              {yTicks.map((tick, i) => (
                                <span key={i} className="leading-none -translate-y-1">
                                  {formatChartMode === 'share' ? `${tick}%` : tick}
                                </span>
                              ))}
                            </div>

                            {/* Plot Grid (196px) + X-Axis Labels (24px) = 220px */}
                            <div className="flex-1 relative h-[220px]">
                              {/* Horizontal Gridlines inside top 196px */}
                              <div className="h-[196px] relative flex flex-col justify-between pointer-events-none">
                                {yTicks.map((_, i) => (
                                  <div
                                    key={i}
                                    className={`w-full border-t ${
                                      i === yTicks.length - 1 ? 'border-slate-300' : 'border-dashed border-slate-200/90'
                                    }`}
                                  />
                                ))}
                              </div>

                              {/* Interactive Vertical Stacked Columns spanning full 220px height */}
                              <div
                                className="absolute inset-0 grid items-end gap-1.5 px-1"
                                style={{
                                  gridTemplateColumns: `repeat(${benchmarkRows.length}, minmax(0, 1fr))`
                                }}
                              >
                                {benchmarkRows.map(comp => {
                                  const total = Math.max(1, comp.periodPosts);
                                  const denom = formatChartMode === 'share' ? total : yMax;
                                  const reelH = Math.max(0, (comp.periodReels / denom) * 100);
                                  const carH = Math.max(0, (comp.periodCarousels / denom) * 100);
                                  const imgH = Math.max(0, (comp.periodImages / denom) * 100);
                                  const shortName = comp.isOwnBrand
                                    ? 'You'
                                    : comp.name.split(' ')[0];
                                  const isHighlighted = activeComp?.id === comp.id;

                                  return (
                                    <button
                                      key={comp.id}
                                      type="button"
                                      onMouseEnter={() => setHoveredFormatCompId(comp.id)}
                                      onMouseLeave={() => setHoveredFormatCompId(null)}
                                      onFocus={() => setHoveredFormatCompId(comp.id)}
                                      onBlur={() => setHoveredFormatCompId(null)}
                                      onClick={() => setSelectedCompetitor(comp)}
                                      aria-label={`${comp.name}: ${comp.periodReels} Reels, ${comp.periodCarousels} Carousel, ${comp.periodImages} Static (${comp.postsPerWeek} posts per week)`}
                                      className="h-full flex flex-col justify-start items-center group cursor-pointer focus:outline-none relative"
                                    >
                                      {/* Plot Box (196px tall ending cleanly on the baseline gridline) */}
                                      <div className="w-full h-[196px] flex flex-col justify-end items-center relative">
                                        {/* Top value readout */}
                                        <span
                                          className={`text-[9.5px] font-extrabold tabular-nums mb-1 leading-none transition-colors ${
                                            comp.isOwnBrand
                                              ? 'text-[#1867FF]'
                                              : isHighlighted
                                                ? 'text-slate-900'
                                                : 'text-slate-500'
                                          }`}
                                        >
                                          {formatChartMode === 'share' ? `${Math.round((comp.periodReels / total) * 100)}%` : comp.periodPosts}
                                        </span>

                                        {/* Stacked Bar */}
                                        <div
                                          className={`w-full max-w-[28px] rounded-t-lg overflow-hidden flex flex-col-reverse gap-[1.5px] transition-all duration-300 ${
                                            comp.isOwnBrand
                                              ? 'ring-2 ring-[#1867FF]/35 ring-offset-1 ring-offset-slate-50 shadow-sm'
                                              : isHighlighted
                                                ? 'ring-2 ring-slate-300 ring-offset-1 ring-offset-slate-50'
                                                : 'opacity-95 group-hover:opacity-100'
                                          }`}
                                          style={{
                                            height: `${Math.min(92, Math.max(8, reelH + carH + imgH))}%`
                                          }}
                                        >
                                          {comp.periodReels > 0 && (
                                            <div
                                              className="w-full bg-[#1867FF] transition-all duration-300"
                                              style={{
                                                height: `${(comp.periodReels / total) * 100}%`
                                              }}
                                            />
                                          )}
                                          {comp.periodCarousels > 0 && (
                                            <div
                                              className="w-full bg-amber-400 transition-all duration-300"
                                              style={{
                                                height: `${(comp.periodCarousels / total) * 100}%`
                                              }}
                                            />
                                          )}
                                          {comp.periodImages > 0 && (
                                            <div
                                              className="w-full bg-slate-300 transition-all duration-300"
                                              style={{
                                                height: `${(comp.periodImages / total) * 100}%`
                                              }}
                                            />
                                          )}
                                        </div>
                                      </div>

                                      {/* X-Axis Label cleanly below the baseline */}
                                      <div className="h-[24px] w-full flex items-center justify-center pt-1.5">
                                        <span
                                          className={`text-[10px] font-bold truncate max-w-full leading-none ${
                                            comp.isOwnBrand
                                              ? 'px-1.5 py-0.5 rounded bg-blue-100/80 text-[#1867FF]'
                                              : isHighlighted
                                                ? 'text-slate-900'
                                                : 'text-slate-500'
                                          }`}
                                        >
                                          {shortName}
                                        </span>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Active / Hovered Account Graph Detail Strip */}
                      {activeComp && (
                        <div
                          className={`rounded-xl border px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] transition-colors ${
                            activeComp.isOwnBrand
                              ? 'bg-blue-50/70 border-blue-200/80 text-slate-800'
                              : 'bg-slate-50 border-slate-200/80 text-slate-700'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className={`font-extrabold truncate ${activeComp.isOwnBrand ? 'text-[#1867FF]' : 'text-slate-900'}`}>
                              {activeComp.name}
                            </span>
                            {activeComp.isOwnBrand && (
                              <span className="px-1.5 py-0.5 rounded bg-white text-[#1867FF] border border-blue-200 text-[9px] font-black uppercase shrink-0">
                                You
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 font-bold tabular-nums shrink-0 text-[10.5px]">
                            <span className="text-[#1867FF]">{activeComp.periodReels} Reels</span>
                            <span className="text-amber-600">{activeComp.periodCarousels} Car.</span>
                            <span className="text-slate-500">{activeComp.periodImages} Static</span>
                            <span className="px-1.5 py-0.5 rounded bg-white border border-slate-200/80 text-slate-700">
                              {activeComp.postsPerWeek}/wk
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()
              )}
            </div>
          </div>
        </div>

        {/* 5. COMPETITOR PERFORMANCE TABLE */}
        <div className="bg-white border border-slate-200/90 rounded-[22px] overflow-hidden shadow-2xs">
          <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <h2 className="text-[15px] font-black text-slate-900 tracking-tight">
                Competitor Leaderboard
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200/80">
                {filteredCompetitors.length} {filteredCompetitors.length === 1 ? 'Account' : 'Accounts'}
              </span>
            </div>
            <span className="text-[11.5px] font-semibold text-slate-400">
              Showing metrics for {periodCfg.label}
            </span>
          </div>

          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[1050px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10.5px] font-extrabold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                  <th className="py-3.5 px-4 text-center w-14">Rank</th>
                  <th className="py-3.5 px-4">Competitor & Handle</th>
                  <th className="py-3.5 px-3">Platform</th>
                  <th className="py-3.5 px-3 text-right">Followers</th>
                  <th className="py-3.5 px-3 text-right">Total Posts</th>
                  <th className="py-3.5 px-3 text-right">Total Reach</th>
                  <th className="py-3.5 px-3 text-right">Avg Reach / Post</th>
                  <th className="py-3.5 px-3 text-right">Avg. ER</th>
                  <th className="py-3.5 px-3 text-right">Cadence</th>
                  <th className="py-3.5 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[12.5px]">
                {filteredCompetitors.length > 0 ? (
                  filteredCompetitors.map((comp, idx) => (
                    <tr
                      key={comp.id}
                      onClick={() => setSelectedCompetitor(comp)}
                      className={`cursor-pointer transition-colors ${
                        comp.isOwnBrand
                          ? 'bg-blue-50/35 hover:bg-blue-50/60'
                          : 'bg-white hover:bg-slate-50/80'
                      }`}
                    >
                      <td className="py-3.5 px-4 text-center font-mono font-bold text-slate-500">
                        #{idx + 1}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-[12px] font-black shrink-0 ${
                            comp.isOwnBrand
                              ? 'bg-[#1867FF] text-white'
                              : 'bg-slate-100 text-slate-700 border border-slate-200/80'
                          }`}>
                            {comp.name.charAt(0)}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-slate-900">{comp.name}</span>
                              {comp.isOwnBrand && (
                                <span className="px-1.5 py-0.2 rounded bg-blue-100 text-[#1867FF] text-[9.5px] font-black uppercase">
                                  You
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-400 font-medium">
                              {comp.handle} • {comp.city} ({comp.segment})
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-slate-700 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              comp.platform === 'Instagram' ? 'bg-[#E1306C]' : 'bg-[#1877F2]'
                            }`}
                          />
                          {comp.platform}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-right whitespace-nowrap tabular-nums">
                        <div className="font-bold text-slate-800">{formatCompact(comp.followers)}</div>
                        <div className="text-[10.5px] font-semibold text-emerald-600">+{comp.followerGrowthPct}%</div>
                      </td>
                      <td className="py-3.5 px-3 text-right whitespace-nowrap tabular-nums">
                        <div className="font-bold text-slate-900">{comp.periodPosts}</div>
                        <div className="text-[10.5px] text-slate-400 font-medium">
                          {comp.periodReels}R · {comp.periodCarousels}C · {comp.periodImages}I
                        </div>
                      </td>
                      <td className="py-3.5 px-3 text-right font-bold text-slate-900 whitespace-nowrap tabular-nums">
                        {formatCompact(comp.periodReach)}
                      </td>
                      <td className="py-3.5 px-3 text-right font-semibold text-slate-700 whitespace-nowrap tabular-nums">
                        {formatCompact(comp.avgReachPerPost)}
                      </td>
                      <td className="py-3.5 px-3 text-right font-bold text-slate-800 whitespace-nowrap tabular-nums">
                        {comp.engagementRate.toFixed(2)}%
                      </td>
                      <td className="py-3.5 px-3 text-right font-medium text-slate-600 whitespace-nowrap tabular-nums">
                        {comp.postsPerWeek}/wk
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCompetitor(comp);
                          }}
                          className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#1867FF] hover:underline cursor-pointer"
                        >
                          <span>View Posts</span>
                          <ArrowUpRight size={13} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={10} className="py-10 text-center text-slate-400 text-[13px] font-semibold">
                      No competitors match your active filters or search query.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* COMPETITOR DETAIL DRAWER / MODAL */}
      {selectedCompetitor && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={() => setSelectedCompetitor(null)}
        >
          <div
            className="bg-white w-full max-w-xl h-full overflow-y-auto shadow-2xl border-l border-slate-200 p-6 md:p-7 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-[16px] font-black shrink-0 ${
                  selectedCompetitor.isOwnBrand
                    ? 'bg-[#1867FF] text-white'
                    : 'bg-slate-100 text-slate-800 border border-slate-200'
                }`}>
                  {selectedCompetitor.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-[17px] font-black text-slate-900 leading-tight">
                      {selectedCompetitor.name}
                    </h3>
                    {selectedCompetitor.isOwnBrand && (
                      <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[#1867FF] border border-blue-200 text-[10px] font-black uppercase">
                        Your Brand
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-slate-500 font-medium mt-0.5">
                    {selectedCompetitor.handle} • {selectedCompetitor.platform} • {selectedCompetitor.city}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCompetitor(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Snapshot Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Followers', val: formatCompact(selectedCompetitor.followers) },
                { label: `Posts (${period})`, val: String(Math.max(1, Math.round(selectedCompetitor.postsLast30d * periodCfg.factor))) },
                { label: `Reach (${period})`, val: formatCompact(Math.round(selectedCompetitor.reachLast30d * periodCfg.factor)) },
                { label: 'Avg. ER', val: `${selectedCompetitor.engagementRate.toFixed(2)}%` }
              ].map((stat, i) => (
                <div key={i} className="bg-slate-50 border border-slate-200/80 rounded-xl p-3">
                  <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </span>
                  <span className="block text-[18px] font-black text-slate-900 mt-0.5 tabular-nums">
                    {stat.val}
                  </span>
                </div>
              ))}
            </div>

            {/* Engagement Breakdown */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-4 space-y-2.5">
              <h4 className="text-[12px] font-black uppercase tracking-wider text-slate-500">
                Average Engagement Per Post
              </h4>
              <div className="grid grid-cols-3 gap-3">
                <div className="flex items-center gap-2 text-[12.5px] font-bold text-slate-700">
                  <Heart size={15} className="text-rose-500" />
                  <span>{selectedCompetitor.avgLikes} Likes</span>
                </div>
                <div className="flex items-center gap-2 text-[12.5px] font-bold text-slate-700">
                  <MessageCircle size={15} className="text-blue-500" />
                  <span>{selectedCompetitor.avgComments} Comments</span>
                </div>
                <div className="flex items-center gap-2 text-[12.5px] font-bold text-slate-700">
                  <Share2 size={15} className="text-emerald-600" />
                  <span>{selectedCompetitor.avgShares} Shares</span>
                </div>
              </div>
            </div>

            {/* Top Performing Posts */}
            <div className="space-y-3">
              <h4 className="text-[13px] font-black text-slate-900 tracking-tight">
                Recent Top Performing Posts
              </h4>
              {selectedCompetitor.topPosts.map(post => (
                <div key={post.id} className="border border-slate-200/90 rounded-2xl p-4 space-y-2.5 bg-white">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold uppercase tracking-wide">
                      {post.format}
                    </span>
                    <span className="text-slate-400 font-semibold">{post.date}</span>
                  </div>
                  <p className="text-[13px] font-medium text-slate-700 leading-relaxed">
                    {post.caption}
                  </p>
                  <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-bold">
                    <span className="text-slate-900">Reach: {formatCompact(post.reach)}</span>
                    <span className="text-emerald-600">ER: {post.er.toFixed(2)}%</span>
                    <span className="text-slate-500 font-semibold">
                      {post.likes} Likes · {post.comments} Comments · {post.shares} Shares
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TRACK NEW COMPETITOR MODAL */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setShowAddModal(false)}
        >
          <form
            onSubmit={handleAddCompetitor}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[24px] border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-[16px] font-black text-slate-900">Track New Competitor</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Competitor Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Prime Moto Studio"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full h-[38px] px-3.5 rounded-xl border border-slate-200 text-[12.5px] font-medium outline-none focus:border-[#1867FF]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Social Handle *
                </label>
                <input
                  type="text"
                  placeholder="e.g. @primemotostudio"
                  value={newHandle}
                  onChange={(e) => setNewHandle(e.target.value)}
                  className="w-full h-[38px] px-3.5 rounded-xl border border-slate-200 text-[12.5px] font-medium outline-none focus:border-[#1867FF]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Platform
                  </label>
                  <select
                    value={newPlatform}
                    onChange={(e) => setNewPlatform(e.target.value as 'Instagram' | 'Facebook')}
                    className="w-full h-[38px] px-3 rounded-xl border border-slate-200 text-[12.5px] font-medium outline-none focus:border-[#1867FF] bg-white"
                  >
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Zone
                  </label>
                  <select
                    value={newZone}
                    onChange={(e) => setNewZone(e.target.value as CompetitorProfile['zone'])}
                    className="w-full h-[38px] px-3 rounded-xl border border-slate-200 text-[12.5px] font-medium outline-none focus:border-[#1867FF] bg-white"
                  >
                    <option value="North">North</option>
                    <option value="South">South</option>
                    <option value="West">West</option>
                    <option value="East">East</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Segment
                  </label>
                  <select
                    value={newSegment}
                    onChange={(e) => setNewSegment(e.target.value as CompetitorProfile['segment'])}
                    className="w-full h-[38px] px-3 rounded-xl border border-slate-200 text-[12.5px] font-medium outline-none focus:border-[#1867FF] bg-white"
                  >
                    <option value="Two Wheeler Dealer">Two Wheeler Dealer</option>
                    <option value="EV Showroom">EV Showroom</option>
                    <option value="Superbike Studio">Superbike Studio</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Pune"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    className="w-full h-[38px] px-3.5 rounded-xl border border-slate-200 text-[12.5px] font-medium outline-none focus:border-[#1867FF]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-[12px] font-bold hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-[12px] font-bold shadow-sm cursor-pointer"
              >
                Add Competitor
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default CompetitorsView;
