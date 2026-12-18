import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BadgeCheck,
  Check,
  Clock,
  Download,
  Eye,
  FileText,
  Info,
  Plus,
  Search,
  TrendingUp,
  Users,
  X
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

export const CompetitorsView: React.FC<CompetitorsViewProps> = ({ setToast }) => {
  const [competitors, setCompetitors] = useState<CompetitorProfile[]>(INITIAL_COMPETITORS);
  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'reach' | 'posts' | 'er' | 'followers' | 'avgReach'>('reach');
  const [publishedPostTypeFilter, setPublishedPostTypeFilter] = useState<'all' | 'reels' | 'carousels' | 'images'>('all');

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
  }, [scaledCompetitors, searchQuery, sortBy]);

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

  const publishedPercentileStats = useMemo(() => {
    const getPostCount = (c: CompetitorProfile & { periodPosts: number; periodReels: number; periodCarousels: number; periodImages: number }) => {
      if (publishedPostTypeFilter === 'reels') return c.periodReels;
      if (publishedPostTypeFilter === 'carousels') return c.periodCarousels;
      if (publishedPostTypeFilter === 'images') return c.periodImages;
      return c.periodPosts;
    };

    const peerSource =
      externalCompetitors.length > 0
        ? externalCompetitors
        : scaledCompetitors.filter(c => !c.isOwnBrand);
    const sortedCounts = peerSource.map(getPostCount).sort((a, b) => a - b);

    const calcQuantile = (arr: number[], q: number) => {
      if (arr.length === 0) return 0;
      const pos = (arr.length - 1) * q;
      const base = Math.floor(pos);
      const rest = pos - base;
      if (arr[base + 1] !== undefined) {
        return Math.round(arr[base] + rest * (arr[base + 1] - arr[base]));
      }
      return Math.round(arr[base]);
    };

    const p25 = calcQuantile(sortedCounts, 0.25);
    const p50 = calcQuantile(sortedCounts, 0.5);
    const p75 = calcQuantile(sortedCounts, 0.75);
    const yourPosts = ownBrandRow ? getPostCount(ownBrandRow) : 0;

    let standingLabel = 'Similar to others';
    let standingClass = 'bg-bg-surface-secondary text-text-secondary border-border-default/80';
    if (yourPosts >= p75 && p75 > 0) {
      standingLabel = 'Top quartile';
      standingClass = 'bg-success-container text-on-success-container border-success/80';
    } else if (yourPosts < p25) {
      standingLabel = 'Below peers';
      standingClass = 'bg-warning-container text-on-warning-container border-warning/80';
    }

    const bars = [
      { key: 'p25', label: '25th percentile', value: p25, isOwn: false },
      { key: 'p50', label: '50th percentile', value: p50, isOwn: false },
      { key: 'p75', label: '75th percentile', value: p75, isOwn: false },
      { key: 'you', label: 'Your posts', value: yourPosts, isOwn: true }
    ].sort((a, b) => a.value - b.value || (a.isOwn ? 1 : -1));

    const maxVal = Math.max(...bars.map(b => b.value), 5);
    const step = maxVal <= 10 ? 2 : maxVal <= 25 ? 5 : maxVal <= 60 ? 10 : maxVal <= 120 ? 20 : 30;
    const yMax = Math.ceil(maxVal / step) * step;
    const tickCount = Math.max(2, Math.round(yMax / step));
    const yTicks = Array.from({ length: tickCount + 1 }, (_, idx) =>
      Math.round((yMax * (tickCount - idx)) / tickCount)
    );

    const typeLabel =
      publishedPostTypeFilter === 'reels'
        ? 'Reels'
        : publishedPostTypeFilter === 'carousels'
          ? 'Carousel posts'
          : publishedPostTypeFilter === 'images'
            ? 'Static posts'
            : 'posts';

    return {
      yourPosts,
      p25,
      p50,
      p75,
      standingLabel,
      standingClass,
      bars,
      yMax,
      yTicks,
      typeLabel
    };
  }, [externalCompetitors, scaledCompetitors, ownBrandRow, publishedPostTypeFilter]);

  const hasActiveFilters = searchQuery.trim() !== '';

  const handleResetFilters = () => {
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
    <div className="flex-1 flex flex-col min-w-0 bg-bg-page overflow-hidden font-sans">
      {/* ─── HEADER (Canonical Socionix Topbar) ──────────────────────────── */}
      <header className="min-h-[64px] lg:h-[72px] px-4 sm:px-6 lg:px-8 py-3 lg:py-0 flex flex-wrap items-center justify-between gap-3 bg-bg-surface shrink-0 border-b border-border-default z-20 relative select-none">
        <h1 className="text-[24px] leading-[30px] sm:text-[24px] leading-[30px] font-normal tracking-tight text-text-primary">
          Competitors
        </h1>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Period Switcher */}
          <div className="flex items-center p-0.5 bg-bg-surface-secondary rounded-xl border border-border-default text-[12px] font-normal">
            {(['7d', '30d', '90d'] as const).map(key => (
              <button
                key={key}
                type="button"
                onClick={() => setPeriod(key)}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  period === key
                    ? 'bg-bg-surface text-primary shadow-2xs font-normal'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {key.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportCSV}
            className="flex h-10 items-center gap-2 border border-border-default bg-bg-surface px-4 rounded-xl text-[13px] font-normal text-text-secondary hover:bg-bg-surface-secondary shadow-sm cursor-pointer transition-all active:scale-[0.98]"
            title="Export Competitor Data (CSV)"
            aria-label="Export Competitor Data"
          >
            <Download size={14} className="text-text-tertiary" />
            <span>Download</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="flex h-[40px] items-center gap-1.5 rounded-full bg-primary px-4 sm:px-5 text-[13px] sm:text-[14px] font-normal text-white transition-all hover:bg-primary-dark active:scale-95 cursor-pointer shadow-sm shadow-primary/10 hover:shadow-md shrink-0 whitespace-nowrap"
          >
            <Plus size={15} strokeWidth={2.5} />
            <span>Track Competitor</span>
          </button>
        </div>
      </header>

      {/* Main Scrollable Body */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar">
        <div className="space-y-5 sm:space-y-6 pb-8">

        {/* 2. FILTER BAR */}
        <div className="bg-bg-surface border border-border-default rounded-[20px] p-3 px-3.5 sm:px-4 shadow-xs relative z-30">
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
                <Search className="w-4 h-4 text-text-tertiary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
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
                  className={`w-full h-[40px] bg-bg-surface border text-text-primary text-[13px] font-normal pl-10 pr-9 rounded-xl outline-hidden transition-all placeholder:text-text-tertiary [&::-webkit-search-cancel-button]:hidden ${
                    isSearchOpen
                      ? 'border-primary ring-2 ring-primary/12'
                      : 'border-border-default/80 hover:border-border-emphasis'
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
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-text-tertiary hover:text-text-primary hover:bg-bg-surface-secondary cursor-pointer"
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
                  className="absolute left-0 top-full mt-2 w-full sm:w-[min(490px,calc(100vw-2rem))] bg-bg-surface border border-border-default/90 shadow-lg shadow-slate-900/15 rounded-xl overflow-hidden z-50 max-h-[min(460px,70dvh)] overflow-y-auto custom-scrollbar"
                >
                  {/* Recent Searches (when query is empty) */}
                  {searchQuery.trim() === '' && recentSearches.length > 0 && (
                    <div className="px-3.5 py-2.5 border-b border-border-default bg-bg-page/55">
                      <div className="text-[10px] font-normal text-text-tertiary uppercase tracking-wider mb-2">
                        Recent Searches
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {recentSearches.map(term => (
                          <span
                            key={term}
                            className="inline-flex items-center gap-1 rounded-full bg-bg-surface border border-border-default/90 pl-2.5 pr-1.5 py-1 text-[11px] font-normal text-text-secondary hover:border-primary/40 transition-colors"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setSearchQuery(term);
                                setActiveSearchIdx(-1);
                              }}
                              className="inline-flex items-center gap-1 cursor-pointer hover:text-primary"
                            >
                              <Clock size={11} className="text-text-tertiary" />
                              <span>{term}</span>
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${term} from recent searches`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setRecentSearches(prev => prev.filter(r => r !== term));
                              }}
                              className="w-4 h-4 rounded-full flex items-center justify-center text-text-tertiary hover:text-text-secondary hover:bg-bg-surface-secondary cursor-pointer"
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
                    <div className="p-2 border-b border-border-default">
                      <div className="px-2.5 py-1 text-[10px] font-normal text-text-tertiary uppercase tracking-wider">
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
                              isActive ? 'bg-primary-container/85' : 'hover:bg-bg-surface-secondary'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-8 h-8 rounded-full bg-bg-surface-secondary border border-border-default/80 text-text-secondary font-normal text-[12px] flex items-center justify-center shrink-0">
                                {comp.name.charAt(0)}
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1 min-w-0">
                                  <span className="text-[13px] font-normal text-text-primary truncate">
                                    {comp.name}
                                  </span>
                                  <BadgeCheck size={13} className="text-primary shrink-0" />
                                </div>
                                <div className="text-[11px] text-text-secondary font-normal truncate">
                                  {comp.handle} • {comp.platform} • {formatCompact(comp.followers)} followers
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container border border-success/80 text-on-success-container text-[10px] font-normal">
                                <Check size={10} /> Tracked
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Discover Meta Pages & IG Accounts */}
                  {metaSearchSuggestions.discoverMatches.length > 0 && (
                    <div className="p-2 border-b border-border-default last:border-b-0">
                      <div className="px-2.5 py-1 flex items-center justify-between">
                        <span className="text-[10px] font-normal text-text-tertiary uppercase tracking-wider">
                          Meta Pages &amp; IG Accounts
                        </span>
                        <span className="text-[10px] font-normal text-text-tertiary">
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
                              isActive ? 'bg-primary-container/85' : 'hover:bg-bg-surface-secondary'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="relative w-8 h-8 rounded-full bg-primary-container border border-primary/80 text-primary font-normal text-[12px] flex items-center justify-center shrink-0">
                                {profile.name.charAt(0)}
                                <span
                                  className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white ${
                                    profile.platform === 'Instagram' ? 'bg-pink-500' : 'bg-primary'
                                  }`}
                                />
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1 min-w-0">
                                  <span className="text-[13px] font-normal text-text-primary truncate">
                                    {profile.name}
                                  </span>
                                  {profile.verified && (
                                    <BadgeCheck size={13} className="text-primary shrink-0" />
                                  )}
                                </div>
                                <div className="text-[11px] text-text-secondary font-normal truncate">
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
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary hover:bg-primary-dark text-white text-[11px] font-normal shadow-2xs transition-colors shrink-0 cursor-pointer"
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
                          ? 'bg-primary-container/85 text-primary'
                          : 'bg-bg-page/60 hover:bg-bg-surface-secondary/80 text-text-secondary'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 min-w-0 truncate">
                        <Search size={13} className="text-primary shrink-0" />
                        <span className="truncate">
                          Search competitor posts for <strong className="text-text-primary">"{searchQuery.trim()}"</strong>
                        </span>
                      </span>
                      <span className="text-[11px] font-normal text-text-tertiary shrink-0">
                        {metaSearchSuggestions.captionMatchCount > 0
                          ? `${metaSearchSuggestions.captionMatchCount} post match${metaSearchSuggestions.captionMatchCount > 1 ? 'es' : ''}`
                          : 'Filter all'}
                      </span>
                    </button>
                  )}

                  {searchQuery.trim() !== '' &&
                    metaSearchSuggestions.trackedMatches.length === 0 &&
                    metaSearchSuggestions.discoverMatches.length === 0 && (
                      <div className="px-4 py-3 text-[12px] text-text-secondary font-normal">
                        No matching Meta pages found for "{searchQuery.trim()}". Use <strong>+ Track Competitor</strong> to add custom handles.
                      </div>
                    )}
                </div>
              )}
            </div>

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
              align="right"
              className="flex-1 min-w-[165px] lg:max-w-[200px]"
            />

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="h-[40px] px-3.5 rounded-xl border border-error/30 bg-error-container/70 socionix-filter-font text-on-error-container hover:bg-error-container transition-colors cursor-pointer shrink-0"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* 3. KPI STRIP (Canonical Socionix Cards matching Calendar & Approvals) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 select-none">
          {[
            {
              label: 'Avg. Competitor Posts',
              value: summaryStats.avgPosts,
              icon: FileText,
              iconClass: 'bg-primary-container text-primary'
            },
            {
              label: 'Avg. Competitor Reach',
              value: formatCompact(summaryStats.avgReach),
              icon: Eye,
              iconClass: 'bg-primary-container text-primary'
            },
            {
              label: 'Avg. Competitor ER',
              value: `${summaryStats.avgEr}%`,
              icon: TrendingUp,
              iconClass: 'bg-success-container text-success-dark'
            },
            {
              label: 'Your Share of Reach',
              value: ownBrandRow
                ? `${Math.round((ownBrandRow.periodReach / Math.max(1, summaryStats.totalReach + ownBrandRow.periodReach)) * 100)}%`
                : '0%',
              icon: Users,
              iconClass: 'bg-purple-50 text-purple-600'
            }
          ].map((kpi, idx) => {
            const IconComp = kpi.icon;
            return (
              <div
                key={idx}
                className="group relative flex items-center gap-3.5 rounded-[20px] bg-bg-surface border border-border-default p-4 sm:px-5 shadow-xs transition-all hover:shadow-md hover:border-primary/50 duration-200"
              >
                <div className={`flex items-center justify-center w-10 h-10 rounded-full shrink-0 ${kpi.iconClass}`}>
                  <IconComp size={17} strokeWidth={2.3} />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[11px] font-normal text-text-tertiary uppercase tracking-wide leading-tight whitespace-nowrap">
                    {kpi.label}
                  </span>
                  <span className="text-[25px] font-normal text-text-primary mt-1 leading-none tracking-tight tabular-nums">
                    {kpi.value}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4. VISUAL ANALYTICS: PUBLISHED CONTENT PERCENTILE */}
        <div className="bg-bg-surface border border-border-default rounded-[20px] p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-[16px] sm:text-[16px] font-normal text-text-primary tracking-tight">
                        Published content
                      </h2>
                      <div className="group relative inline-flex items-center">
                        <Info className="w-3.5 h-3.5 text-text-tertiary cursor-help" />
                        <div className="pointer-events-none opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all absolute left-1/2 -translate-x-1/2 top-full mt-1.5 w-60 rounded-xl bg-slate-900 text-white text-[11px] font-normal p-2.5 shadow-xl z-30 leading-snug">
                          Compares your published {publishedPercentileStats.typeLabel} ({publishedPercentileStats.yourPosts}) in {periodCfg.label} against the 25th, 50th, and 75th post percentiles of tracked competitors.
                        </div>
                      </div>
                      <span className="text-[12px] font-normal text-primary bg-primary-container px-2.5 py-0.5 rounded-full border border-primary/25 shrink-0">
                        {periodCfg.label}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-2.5 mt-2">
                      <span className="text-[25px] sm:text-[25px] font-normal text-text-primary tracking-tight leading-none tabular-nums">
                        {publishedPercentileStats.yourPosts}
                      </span>
                      <span className="text-[13px] font-normal text-text-secondary">
                        {publishedPercentileStats.typeLabel}
                      </span>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-normal ${publishedPercentileStats.standingClass}`}
                      >
                        {publishedPercentileStats.standingLabel}
                      </span>
                    </div>

                    <p className="text-[12px] text-text-secondary font-normal mt-1.5">
                      How your published {publishedPercentileStats.typeLabel} volume compares across competitor posts in this category
                    </p>
                  </div>

                  {/* Post Format Switcher */}
                  <div className="flex items-center p-0.5 bg-bg-surface-secondary rounded-lg border border-border-default text-[12px] font-normal shrink-0">
                    {([
                      { key: 'all', label: 'All Posts' },
                      { key: 'reels', label: 'Reels' },
                      { key: 'carousels', label: 'Carousel' },
                      { key: 'images', label: 'Static' }
                    ] as const).map(tab => (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setPublishedPostTypeFilter(tab.key)}
                        className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                          publishedPostTypeFilter === tab.key
                            ? 'bg-bg-surface text-primary shadow-2xs font-normal'
                            : 'text-text-secondary hover:text-text-primary'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Percentile Column Chart */}
              <div className="bg-bg-page/65 border border-border-default/75 rounded-xl p-3.5 pt-6 pb-3">
                <div className="flex gap-2.5 items-start">
                  {/* Y-Axis Ticks */}
                  <div className="h-[186px] flex flex-col justify-between items-end pr-1 text-[11px] font-normal text-text-tertiary tabular-nums select-none shrink-0">
                    {publishedPercentileStats.yTicks.map((tick, i) => (
                      <span
                        key={i}
                        className="leading-none -translate-y-1/2"
                      >
                        {tick}
                      </span>
                    ))}
                  </div>

                  {/* Plot Area + Baseline Labels */}
                  <div className="flex-1 relative h-[218px]">
                    {/* Horizontal Gridlines */}
                    <div className="h-[186px] relative flex flex-col justify-between pointer-events-none">
                      {publishedPercentileStats.yTicks.map((_, i) => (
                        <div
                          key={i}
                          className={`w-full border-t ${
                            i === publishedPercentileStats.yTicks.length - 1
                              ? 'border-border-emphasis'
                              : 'border-dashed border-border-default/90'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Bars Grid */}
                    <div className="absolute inset-0 grid grid-cols-4 items-end gap-2 sm:gap-3 px-1 sm:px-2">
                      {publishedPercentileStats.bars.map(bar => {
                        const heightPct =
                          publishedPercentileStats.yMax > 0
                            ? Math.min(100, Math.max(bar.value > 0 ? 4 : 0, (bar.value / publishedPercentileStats.yMax) * 100))
                            : 0;
                        return (
                          <div
                            key={bar.key}
                            className="h-full flex flex-col justify-start items-center"
                            title={`${bar.label}: ${bar.value} ${publishedPercentileStats.typeLabel}`}
                          >
                            <div className="w-full h-[186px] relative flex justify-center">
                              <span
                                className={`absolute text-[11px] font-normal tabular-nums leading-none transition-all duration-500 ${
                                  bar.isOwn ? 'text-primary' : 'text-text-secondary'
                                }`}
                                style={{ bottom: `calc(${heightPct}% + 5px)` }}
                              >
                                {bar.value}
                              </span>
                              <div
                                className={`absolute bottom-0 w-full max-w-[64px] rounded-t-lg transition-all duration-500 ${
                                  bar.isOwn
                                    ? 'bg-gradient-to-t from-[#1867FF] to-[#3B82F6] shadow-[0_2px_10px_rgba(24,103,255,0.28)] ring-2 ring-primary/25 ring-offset-1 ring-offset-slate-50'
                                    : 'bg-sky-300/85 hover:bg-sky-400/90'
                                }`}
                                style={{ height: `${heightPct}%` }}
                              />
                            </div>

                            <div className="h-[32px] w-full flex items-center justify-center pt-1.5 text-center">
                              <span
                                className={`text-[10px] leading-[1.15] font-normal ${
                                  bar.isOwn
                                    ? 'px-1.5 py-0.5 rounded bg-primary-container text-primary border border-primary/70'
                                    : 'text-text-secondary'
                                }`}
                              >
                                {bar.label}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-border-default flex flex-wrap items-center justify-between gap-2 text-[11px] font-normal text-text-tertiary">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2 rounded-full bg-gradient-to-r from-[#1867FF] to-[#3B82F6]" />
                  Your Posts
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2 rounded-full bg-sky-300" />
                  Peer Post Percentiles
                </span>
              </div>
              <span className="tabular-nums">Median: {publishedPercentileStats.p50} {publishedPercentileStats.typeLabel}</span>
            </div>
        </div>

        {/* 5. COMPETITOR PERFORMANCE TABLE */}
        <div className="bg-bg-surface border border-border-default rounded-[20px] overflow-hidden shadow-xs">
          <div className="px-5 sm:px-6 py-4 border-b border-border-default flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-[16px] sm:text-[16px] font-normal text-text-primary tracking-tight">
                Competitor Leaderboard
              </h2>
            </div>

            {filteredCompetitors.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { label: 'Reels', pct: formatMixOverview.reelPct, count: formatMixOverview.reels },
                  { label: 'Carousel', pct: formatMixOverview.carPct, count: formatMixOverview.carousels },
                  { label: 'Static', pct: formatMixOverview.imgPct, count: formatMixOverview.images }
                ].map(fmt => (
                    <span
                      key={fmt.label}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border-default/80 bg-bg-page/80 px-2.5 py-1 text-[11px] font-normal text-text-secondary tabular-nums"
                    >
                      <span className="text-text-secondary">{fmt.label}</span>
                      <span className="text-text-primary font-normal">{fmt.pct}%</span>
                      <span className="text-text-tertiary font-normal">({fmt.count})</span>
                    </span>
                  ))}
              </div>
            )}
          </div>

          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-bg-page border-b border-border-default text-[10px] font-normal text-text-secondary uppercase tracking-wide whitespace-nowrap">
                  <th className="py-3 pl-3.5 pr-1.5 text-center w-10">Rank</th>
                  <th className="py-3 pl-1.5 pr-2">Competitor & Handle</th>
                  <th className="py-3 px-1.5">Platform</th>
                  <th className="py-3 px-1.5 text-right">Followers</th>
                  <th className="py-3 px-1.5 text-right">Total Posts</th>
                  <th className="py-3 px-1.5 text-right">
                    <span className="inline-flex items-center justify-end gap-1">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      Reels
                    </span>
                  </th>
                  <th className="py-3 px-1.5 text-right">
                    <span className="inline-flex items-center justify-end gap-1">
                      <span className="w-2 h-2 rounded-full bg-warning" />
                      Carousel
                    </span>
                  </th>
                  <th className="py-3 px-1.5 text-right">
                    <span className="inline-flex items-center justify-end gap-1">
                      <span className="w-2 h-2 rounded-full bg-slate-400" />
                      Static
                    </span>
                  </th>
                  <th className="py-3 px-1.5 text-right">Total Reach</th>
                  <th className="py-3 px-1.5 text-right">Avg Reach / Post</th>
                  <th className="py-3 pl-1.5 pr-3.5 text-right">Avg. ER</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-default text-[13px]">
                {filteredCompetitors.length > 0 ? (
                  filteredCompetitors.map((comp, idx) => {
                    const total = Math.max(1, comp.periodPosts);
                    const reelPct = Math.round((comp.periodReels / total) * 100);
                    const carPct = Math.round((comp.periodCarousels / total) * 100);
                    const imgPct = Math.max(0, 100 - reelPct - carPct);

                    return (
                    <tr
                      key={comp.id}
                      className={`transition-colors ${
                        comp.isOwnBrand
                          ? 'bg-primary-container/35 hover:bg-primary-container/60'
                          : 'bg-bg-surface hover:bg-bg-surface-secondary/80'
                      }`}
                    >
                      <td className="py-3 pl-3.5 pr-1.5 text-center font-mono font-normal text-text-secondary whitespace-nowrap">
                        #{idx + 1}
                      </td>
                      <td className="py-3 pl-1.5 pr-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-7 h-7 rounded-xl flex items-center justify-center text-[12px] font-normal shrink-0 ${
                            comp.isOwnBrand
                              ? 'bg-primary text-white'
                              : 'bg-bg-surface-secondary text-text-secondary border border-border-default/80'
                          }`}>
                            {comp.name.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-normal text-text-primary leading-snug whitespace-nowrap">{comp.name}</span>
                              {comp.isOwnBrand && (
                                <span className="px-1.5 py-0.5 rounded bg-primary-container text-primary text-[10px] font-normal uppercase leading-none shrink-0">
                                  You
                                </span>
                              )}
                            </div>
                            <span className="block text-[11px] text-text-tertiary font-normal truncate max-w-[225px]">
                              {comp.handle} • {comp.city} ({comp.segment})
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-1.5 font-normal text-text-secondary whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              comp.platform === 'Instagram' ? 'bg-[#E1306C]' : 'bg-[#1877F2]'
                            }`}
                          />
                          {comp.platform}
                        </span>
                      </td>
                      <td className="py-3 px-1.5 text-right whitespace-nowrap tabular-nums">
                        <div className="font-normal text-text-primary">{formatCompact(comp.followers)}</div>
                        <div className="text-[11px] font-normal text-success-dark">+{comp.followerGrowthPct}%</div>
                      </td>
                      <td className="py-3 px-1.5 text-right whitespace-nowrap tabular-nums font-normal text-text-primary">
                        {comp.periodPosts}
                      </td>
                      <td className="py-3 px-1.5 text-right whitespace-nowrap tabular-nums">
                        <div className="font-normal text-primary">{comp.periodReels}</div>
                        <div className="text-[11px] text-text-tertiary font-normal">{reelPct}%</div>
                      </td>
                      <td className="py-3 px-1.5 text-right whitespace-nowrap tabular-nums">
                        <div className="font-normal text-on-warning-container">{comp.periodCarousels}</div>
                        <div className="text-[11px] text-text-tertiary font-normal">{carPct}%</div>
                      </td>
                      <td className="py-3 px-1.5 text-right whitespace-nowrap tabular-nums">
                        <div className="font-normal text-text-secondary">{comp.periodImages}</div>
                        <div className="text-[11px] text-text-tertiary font-normal">{imgPct}%</div>
                      </td>
                      <td className="py-3 px-1.5 text-right font-normal text-text-primary whitespace-nowrap tabular-nums">
                        {formatCompact(comp.periodReach)}
                      </td>
                      <td className="py-3 px-1.5 text-right font-normal text-text-secondary whitespace-nowrap tabular-nums">
                        {formatCompact(comp.avgReachPerPost)}
                      </td>
                      <td className="py-3 pl-1.5 pr-3.5 text-right font-normal text-text-primary whitespace-nowrap tabular-nums">
                        {comp.engagementRate.toFixed(2)}%
                      </td>
                    </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={11} className="py-10 text-center text-text-tertiary text-[13px] font-normal">
                      No competitors match your active filters or search query.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        </div>
      </div>

      {/* TRACK NEW COMPETITOR MODAL */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setShowAddModal(false)}
        >
          <form
            onSubmit={handleAddCompetitor}
            onClick={(e) => e.stopPropagation()}
            className="bg-bg-surface rounded-xl border border-border-default shadow-2xl max-w-md w-full p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-border-default pb-3">
              <h3 className="text-[16px] font-normal text-text-primary">Track New Competitor</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full bg-bg-surface-secondary hover:bg-border-default flex items-center justify-center text-text-secondary cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-normal uppercase tracking-wider text-text-secondary mb-1">
                  Competitor Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Prime Moto Studio"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full h-[38px] px-3.5 rounded-xl border border-border-default text-[13px] font-normal outline-none focus:border-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-normal uppercase tracking-wider text-text-secondary mb-1">
                  Social Handle *
                </label>
                <input
                  type="text"
                  placeholder="e.g. @primemotostudio"
                  value={newHandle}
                  onChange={(e) => setNewHandle(e.target.value)}
                  className="w-full h-[38px] px-3.5 rounded-xl border border-border-default text-[13px] font-normal outline-none focus:border-primary"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-normal uppercase tracking-wider text-text-secondary mb-1">
                    Platform
                  </label>
                  <select
                    value={newPlatform}
                    onChange={(e) => setNewPlatform(e.target.value as 'Instagram' | 'Facebook')}
                    className="w-full h-[38px] px-3 rounded-xl border border-border-default text-[13px] font-normal outline-none focus:border-primary bg-bg-surface"
                  >
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-normal uppercase tracking-wider text-text-secondary mb-1">
                    Zone
                  </label>
                  <select
                    value={newZone}
                    onChange={(e) => setNewZone(e.target.value as CompetitorProfile['zone'])}
                    className="w-full h-[38px] px-3 rounded-xl border border-border-default text-[13px] font-normal outline-none focus:border-primary bg-bg-surface"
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
                  <label className="block text-[11px] font-normal uppercase tracking-wider text-text-secondary mb-1">
                    Segment
                  </label>
                  <select
                    value={newSegment}
                    onChange={(e) => setNewSegment(e.target.value as CompetitorProfile['segment'])}
                    className="w-full h-[38px] px-3 rounded-xl border border-border-default text-[13px] font-normal outline-none focus:border-primary bg-bg-surface"
                  >
                    <option value="Two Wheeler Dealer">Two Wheeler Dealer</option>
                    <option value="EV Showroom">EV Showroom</option>
                    <option value="Superbike Studio">Superbike Studio</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-normal uppercase tracking-wider text-text-secondary mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Pune"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    className="w-full h-[38px] px-3.5 rounded-xl border border-border-default text-[13px] font-normal outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-border-default">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-xl border border-border-default text-text-secondary text-[12px] font-normal hover:bg-bg-surface-secondary cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-[12px] font-normal shadow-sm cursor-pointer"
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
