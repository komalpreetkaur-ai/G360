import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Search, 
  MapPin, 
  Star, 
  Phone, 
  Globe, 
  Navigation, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  ChevronRight,
  Info, 
  Sparkles, 
  X, 
  CheckCircle2,
  ExternalLink,
  Store,
  Building2
} from 'lucide-react';

// ============================================================================
// DATA STRUCTURES & INTERFACES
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
  listingKey?: string; // Links to listing profile (e.g. 'TRIUMPH', 'RDB SUZUKI')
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

export interface ScatterBubble {
  id: string;
  name: string;
  rating: number;
  reviews: number;
  shareOfVoice: number;
  isYou?: boolean;
  color: string;
  borderColor: string;
  textColor?: string;
  left: string;
  top: string;
  sizePx: number;
}

export interface ListingProfile {
  id: string;
  name: string; // Key: 'TRIUMPH', 'RDB SUZUKI', 'JSB BAJAJ', 'ROYAL RIDERS', 'CHETAK HUB', 'MALPANI BAJAJ'
  displayName: string;
  brand: string;
  outletName: string;
  pincode: string;
  area: string;
  city: string;
  state: string;
  assignedPincodes: string[];
  rating: number;
  reviews: number;
  rank: number;
  keywordsTracked: number;
  lastUpdated: string;
  plan: string;
  categoriesBreakdown: {
    total: number;
    branded: number;
    navigational: number;
    transactional: number;
    informational: number;
  };
  avgRank: number;
  rankWoW: string;
  improvedKeywords: number;
  decreasedKeywords: number;
  visibilityScore: number;
  visibilityWoW: string;
  competitorStats: {
    totalCompetitors: number;
    density: 'Low' | 'Medium' | 'High';
    densityPercent: number;
    avgRating: number;
    avgReviews: number;
    mostDistantKm: string;
    nearestKm: string;
  };
  topCategories: string[];
  bubbles: ScatterBubble[];
  xAxisTicks: {
    t1: string;
    t2: string;
    you: string;
    t4: string;
  };
}

// ============================================================================
// LISTING PROFILES (DYNAMIC DATA PER SELECTED LISTING)
// ============================================================================

export const LISTING_PROFILES: Record<string, ListingProfile> = {
  'TRIUMPH': {
    id: 'list-triumph',
    name: 'TRIUMPH',
    displayName: 'TRIUMPH',
    brand: 'Triumph',
    outletName: 'Triumph Ashok Nagar',
    pincode: '110018',
    area: 'Ashok Nagar / Tilak Nagar',
    city: 'New Delhi',
    state: 'Delhi NCR',
    assignedPincodes: ['110018', '110027', '110015', '110028', '110001', '110005', '110020'],
    rating: 4.1,
    reviews: 133,
    rank: 19.15,
    keywordsTracked: 27,
    lastUpdated: '3 months ago',
    plan: 'Enterprise Plan',
    categoriesBreakdown: {
      total: 27,
      branded: 0,
      navigational: 7,
      transactional: 20,
      informational: 0
    },
    avgRank: 20.0,
    rankWoW: '0%',
    improvedKeywords: 0,
    decreasedKeywords: 0,
    visibilityScore: 10.00,
    visibilityWoW: '+10.0%',
    competitorStats: {
      totalCompetitors: 31,
      density: 'Medium',
      densityPercent: 60,
      avgRating: 4.35,
      avgReviews: 639.1,
      mostDistantKm: '6.10 km',
      nearestKm: '0.26 km'
    },
    topCategories: [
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
    ],
    xAxisTicks: {
      t1: '3.3',
      t2: '3.7',
      you: '4.1 (You)',
      t4: '4.8'
    },
    bubbles: [
      {
        id: 'b-tz',
        name: 'MotoZone Helmet Shopee',
        rating: 4.7,
        reviews: 1740,
        shareOfVoice: 18.2,
        color: 'rgba(232, 121, 249, 0.45)',
        borderColor: 'rgba(217, 70, 239, 0.8)',
        textColor: 'text-fuchsia-700',
        left: '75%',
        top: '8%',
        sizePx: 64
      },
      {
        id: 'b-re',
        name: 'Royal Enfield Showroom - Rajouri & Ashok Nagar',
        rating: 4.5,
        reviews: 1120,
        shareOfVoice: 14.8,
        color: 'rgba(253, 186, 116, 0.55)',
        borderColor: 'rgba(249, 115, 22, 0.8)',
        textColor: 'text-orange-700',
        left: '86%',
        top: '42%',
        sizePx: 54
      },
      {
        id: 'b-ss',
        name: 'S.S Motors-Second-hand Motorcycle Dealer',
        rating: 4.4,
        reviews: 676,
        shareOfVoice: 4.2,
        color: 'rgba(254, 215, 170, 0.65)',
        borderColor: 'rgba(251, 146, 60, 0.8)',
        textColor: 'text-orange-800',
        left: '68%',
        top: '62%',
        sizePx: 84
      },
      {
        id: 'b-speed',
        name: 'Speed Auto 2 Wheeler Repair Shop',
        rating: 4.8,
        reviews: 340,
        shareOfVoice: 8.5,
        color: 'rgba(244, 114, 182, 0.45)',
        borderColor: 'rgba(236, 72, 153, 0.8)',
        textColor: 'text-pink-700',
        left: '84%',
        top: '78%',
        sizePx: 60
      },
      {
        id: 'b-green',
        name: 'New Royal Enterprises',
        rating: 4.8,
        reviews: 180,
        shareOfVoice: 6.8,
        color: 'rgba(167, 243, 208, 0.55)',
        borderColor: 'rgba(52, 211, 153, 0.7)',
        textColor: 'text-emerald-800',
        left: '78%',
        top: '88%',
        sizePx: 88
      },
      {
        id: 'b-you',
        name: 'Triumph Ashok Nagar',
        rating: 4.1,
        reviews: 133,
        shareOfVoice: 2.5,
        isYou: true,
        color: 'rgba(129, 140, 248, 0.55)',
        borderColor: '#6366f1',
        textColor: 'text-indigo-900',
        left: '52%',
        top: '87%',
        sizePx: 44
      },
      {
        id: 'b-garage',
        name: 'Independent Garage',
        rating: 3.3,
        reviews: 15,
        shareOfVoice: 1.2,
        color: 'rgba(147, 197, 253, 0.6)',
        borderColor: 'rgba(59, 130, 246, 0.8)',
        textColor: 'text-blue-800',
        left: '18%',
        top: '94%',
        sizePx: 36
      }
    ]
  },
  'RDB SUZUKI': {
    id: 'list-rdb-suzuki',
    name: 'RDB SUZUKI',
    displayName: 'RDB SUZUKI',
    brand: 'Suzuki',
    outletName: 'RDB Suzuki - Naraina',
    pincode: '110028',
    area: 'Naraina Industrial Area / Vihar',
    city: 'New Delhi',
    state: 'Delhi NCR',
    assignedPincodes: ['110028', '110018', '110027', '110015', '110008', '110045'],
    rating: 4.3,
    reviews: 845,
    rank: 1.00,
    keywordsTracked: 18,
    lastUpdated: '1 week ago',
    plan: 'Enterprise Plan',
    categoriesBreakdown: {
      total: 18,
      branded: 4,
      navigational: 4,
      transactional: 10,
      informational: 0
    },
    avgRank: 1.85,
    rankWoW: '+18.5%',
    improvedKeywords: 4,
    decreasedKeywords: 0,
    visibilityScore: 78.50,
    visibilityWoW: '+14.2%',
    competitorStats: {
      totalCompetitors: 19,
      density: 'High',
      densityPercent: 85,
      avgRating: 4.28,
      avgReviews: 512.4,
      mostDistantKm: '4.80 km',
      nearestKm: '0.32 km'
    },
    topCategories: [
      'Two Wheeler Dealer',
      'Motor scooter dealer',
      'Two Wheeler Repair Shop',
      'Motorcycle parts store',
      'Used motorcycle dealer',
      'Motorcycle shop',
      'Auto parts store'
    ],
    xAxisTicks: {
      t1: '3.4',
      t2: '3.9',
      you: '4.3 (You)',
      t4: '4.8'
    },
    bubbles: [
      {
        id: 'b-rdb-you',
        name: 'RDB Suzuki - Naraina',
        rating: 4.3,
        reviews: 845,
        shareOfVoice: 22.4,
        isYou: true,
        color: 'rgba(129, 140, 248, 0.55)',
        borderColor: '#6366f1',
        textColor: 'text-indigo-900',
        left: '65%',
        top: '53%',
        sizePx: 64
      },
      {
        id: 'b-apex-honda',
        name: 'Apex Honda Two Wheelers',
        rating: 4.4,
        reviews: 1230,
        shareOfVoice: 16.5,
        color: 'rgba(253, 186, 116, 0.55)',
        borderColor: 'rgba(249, 115, 22, 0.8)',
        textColor: 'text-orange-700',
        left: '72%',
        top: '35%',
        sizePx: 68
      },
      {
        id: 'b-naraina-sb',
        name: 'Naraina Superbike Point',
        rating: 4.8,
        reviews: 1650,
        shareOfVoice: 19.1,
        color: 'rgba(232, 121, 249, 0.45)',
        borderColor: 'rgba(217, 70, 239, 0.8)',
        textColor: 'text-fuchsia-700',
        left: '88%',
        top: '12%',
        sizePx: 62
      },
      {
        id: 'b-maya-spares',
        name: 'Maya Suzuki Spares',
        rating: 4.5,
        reviews: 540,
        shareOfVoice: 8.8,
        color: 'rgba(254, 215, 170, 0.65)',
        borderColor: 'rgba(251, 146, 60, 0.8)',
        textColor: 'text-orange-800',
        left: '76%',
        top: '70%',
        sizePx: 56
      },
      {
        id: 'b-naraina-bp',
        name: 'Naraina Bike Point & Mechanics',
        rating: 4.2,
        reviews: 312,
        shareOfVoice: 6.2,
        color: 'rgba(167, 243, 208, 0.55)',
        borderColor: 'rgba(52, 211, 153, 0.7)',
        textColor: 'text-emerald-800',
        left: '60%',
        top: '80%',
        sizePx: 50
      },
      {
        id: 'b-local-ws',
        name: 'Local Workshop Naraina',
        rating: 3.4,
        reviews: 45,
        shareOfVoice: 1.8,
        color: 'rgba(147, 197, 253, 0.6)',
        borderColor: 'rgba(59, 130, 246, 0.8)',
        textColor: 'text-blue-800',
        left: '22%',
        top: '93%',
        sizePx: 38
      }
    ]
  },
  'JSB BAJAJ': {
    id: 'list-jsb-bajaj',
    name: 'JSB BAJAJ',
    displayName: 'JSB BAJAJ',
    brand: 'Bajaj MC',
    outletName: 'JSB Bajaj, Sector 14, Gurugram',
    pincode: '122001',
    area: 'Sector 14 / Old DLF',
    city: 'Gurugram',
    state: 'Delhi NCR',
    assignedPincodes: ['122001', '122002', '122018', '122003', '122016'],
    rating: 4.7,
    reviews: 491,
    rank: 2.40,
    keywordsTracked: 24,
    lastUpdated: '2 weeks ago',
    plan: 'Enterprise Plan',
    categoriesBreakdown: {
      total: 24,
      branded: 6,
      navigational: 6,
      transactional: 12,
      informational: 0
    },
    avgRank: 2.80,
    rankWoW: '+12.4%',
    improvedKeywords: 5,
    decreasedKeywords: 1,
    visibilityScore: 68.20,
    visibilityWoW: '+8.6%',
    competitorStats: {
      totalCompetitors: 24,
      density: 'Medium',
      densityPercent: 65,
      avgRating: 4.38,
      avgReviews: 540.2,
      mostDistantKm: '5.40 km',
      nearestKm: '0.18 km'
    },
    topCategories: [
      'Two Wheeler Dealer',
      'Motorcycle shop',
      'Two Wheeler Repair Shop',
      'Motor scooter dealer',
      'Helmet Shop',
      'Auto parts store'
    ],
    xAxisTicks: {
      t1: '3.5',
      t2: '4.1',
      you: '4.7 (You)',
      t4: '4.9'
    },
    bubbles: [
      {
        id: 'b-jsb-you',
        name: 'JSB Bajaj, Sector 14, Gurugram',
        rating: 4.7,
        reviews: 491,
        shareOfVoice: 17.5,
        isYou: true,
        color: 'rgba(129, 140, 248, 0.55)',
        borderColor: '#6366f1',
        textColor: 'text-indigo-900',
        left: '80%',
        top: '72%',
        sizePx: 58
      },
      {
        id: 'b-bagga-bajaj',
        name: 'Bagga Link Bajaj',
        rating: 4.3,
        reviews: 1150,
        shareOfVoice: 15.2,
        color: 'rgba(253, 186, 116, 0.55)',
        borderColor: 'rgba(249, 115, 22, 0.8)',
        textColor: 'text-orange-700',
        left: '64%',
        top: '39%',
        sizePx: 64
      },
      {
        id: 'b-aryan-honda',
        name: 'Aryan Honda Sector 14',
        rating: 4.5,
        reviews: 820,
        shareOfVoice: 12.0,
        color: 'rgba(254, 215, 170, 0.65)',
        borderColor: 'rgba(251, 146, 60, 0.8)',
        textColor: 'text-orange-800',
        left: '72%',
        top: '56%',
        sizePx: 56
      },
      {
        id: 'b-ggn-helmet',
        name: 'Gurugram Helmet Galleria',
        rating: 4.8,
        reviews: 1420,
        shareOfVoice: 21.4,
        color: 'rgba(232, 121, 249, 0.45)',
        borderColor: 'rgba(217, 70, 239, 0.8)',
        textColor: 'text-fuchsia-700',
        left: '86%',
        top: '23%',
        sizePx: 60
      },
      {
        id: 'b-dlf-care',
        name: 'Old DLF Two Wheeler Care',
        rating: 4.2,
        reviews: 210,
        shareOfVoice: 5.8,
        color: 'rgba(167, 243, 208, 0.55)',
        borderColor: 'rgba(52, 211, 153, 0.7)',
        textColor: 'text-emerald-800',
        left: '58%',
        top: '85%',
        sizePx: 46
      },
      {
        id: 'b-dlf-quick',
        name: 'DLF Quick Garage',
        rating: 3.5,
        reviews: 28,
        shareOfVoice: 1.5,
        color: 'rgba(147, 197, 253, 0.6)',
        borderColor: 'rgba(59, 130, 246, 0.8)',
        textColor: 'text-blue-800',
        left: '26%',
        top: '94%',
        sizePx: 36
      }
    ]
  },
  'ROYAL RIDERS': {
    id: 'list-royal-riders',
    name: 'ROYAL RIDERS',
    displayName: 'ROYAL RIDERS',
    brand: 'Royal Enfield',
    outletName: 'Royal Enfield Showroom - Rajouri & Ashok Nagar',
    pincode: '110018',
    area: 'Ashok Nagar / Tilak Nagar',
    city: 'New Delhi',
    state: 'Delhi NCR',
    assignedPincodes: ['110018', '110027', '110015', '110005', '110001', '110028'],
    rating: 4.5,
    reviews: 1120,
    rank: 4.20,
    keywordsTracked: 32,
    lastUpdated: '4 days ago',
    plan: 'Enterprise Plan',
    categoriesBreakdown: {
      total: 32,
      branded: 10,
      navigational: 8,
      transactional: 14,
      informational: 0
    },
    avgRank: 4.20,
    rankWoW: '+8.0%',
    improvedKeywords: 6,
    decreasedKeywords: 1,
    visibilityScore: 61.40,
    visibilityWoW: '+9.1%',
    competitorStats: {
      totalCompetitors: 31,
      density: 'Medium',
      densityPercent: 60,
      avgRating: 4.35,
      avgReviews: 639.1,
      mostDistantKm: '6.10 km',
      nearestKm: '0.26 km'
    },
    topCategories: [
      'Two Wheeler Dealer',
      'Motorcycle shop',
      'Helmet Shop',
      'Motorcycle parts store',
      'Two Wheeler Repair Shop',
      'Auto parts store'
    ],
    xAxisTicks: {
      t1: '3.3',
      t2: '3.9',
      you: '4.5 (You)',
      t4: '4.8'
    },
    bubbles: [
      {
        id: 'b-re-you',
        name: 'Royal Enfield Showroom - Rajouri & Ashok Nagar',
        rating: 4.5,
        reviews: 1120,
        shareOfVoice: 14.8,
        isYou: true,
        color: 'rgba(129, 140, 248, 0.55)',
        borderColor: '#6366f1',
        textColor: 'text-indigo-900',
        left: '74%',
        top: '42%',
        sizePx: 64
      },
      {
        id: 'b-motozone',
        name: 'MotoZone Helmet Shopee',
        rating: 4.7,
        reviews: 1740,
        shareOfVoice: 18.2,
        color: 'rgba(232, 121, 249, 0.45)',
        borderColor: 'rgba(217, 70, 239, 0.8)',
        textColor: 'text-fuchsia-700',
        left: '84%',
        top: '8%',
        sizePx: 60
      },
      {
        id: 'b-ssmotors',
        name: 'S.S Motors-Second-hand Motorcycle Dealer',
        rating: 4.4,
        reviews: 676,
        shareOfVoice: 4.2,
        color: 'rgba(254, 215, 170, 0.65)',
        borderColor: 'rgba(251, 146, 60, 0.8)',
        textColor: 'text-orange-800',
        left: '68%',
        top: '62%',
        sizePx: 78
      },
      {
        id: 'b-triumph-comp',
        name: 'Triumph Ashok Nagar',
        rating: 4.1,
        reviews: 133,
        shareOfVoice: 2.5,
        color: 'rgba(147, 197, 253, 0.6)',
        borderColor: 'rgba(59, 130, 246, 0.8)',
        textColor: 'text-blue-800',
        left: '52%',
        top: '87%',
        sizePx: 44
      },
      {
        id: 'b-speedauto',
        name: 'Speed Auto 2 Wheeler Repair Shop',
        rating: 4.8,
        reviews: 340,
        shareOfVoice: 8.5,
        color: 'rgba(167, 243, 208, 0.55)',
        borderColor: 'rgba(52, 211, 153, 0.7)',
        textColor: 'text-emerald-800',
        left: '88%',
        top: '78%',
        sizePx: 56
      },
      {
        id: 'b-garage-ind',
        name: 'Independent Garage',
        rating: 3.3,
        reviews: 15,
        shareOfVoice: 1.2,
        color: 'rgba(253, 186, 116, 0.55)',
        borderColor: 'rgba(249, 115, 22, 0.8)',
        textColor: 'text-orange-700',
        left: '18%',
        top: '94%',
        sizePx: 36
      }
    ]
  },
  'CHETAK HUB': {
    id: 'list-chetak-hub',
    name: 'CHETAK HUB',
    displayName: 'CHETAK HUB',
    brand: 'Chetak EV',
    outletName: 'Chetak Experience Center, Indiranagar',
    pincode: '560001',
    area: 'MG Road / Ashok Nagar',
    city: 'Bangalore',
    state: 'Karnataka',
    assignedPincodes: ['560001', '560038', '560034', '560025', '560008', '560102'],
    rating: 4.8,
    reviews: 340,
    rank: 1.80,
    keywordsTracked: 22,
    lastUpdated: '3 days ago',
    plan: 'Enterprise Plan',
    categoriesBreakdown: {
      total: 22,
      branded: 6,
      navigational: 6,
      transactional: 10,
      informational: 0
    },
    avgRank: 1.80,
    rankWoW: '+16.5%',
    improvedKeywords: 7,
    decreasedKeywords: 0,
    visibilityScore: 82.00,
    visibilityWoW: '+18.4%',
    competitorStats: {
      totalCompetitors: 14,
      density: 'Low',
      densityPercent: 35,
      avgRating: 4.42,
      avgReviews: 685.0,
      mostDistantKm: '7.20 km',
      nearestKm: '0.40 km'
    },
    topCategories: [
      'Electric Motor Vehicle Dealer',
      'Motor scooter dealer',
      'Two Wheeler Dealer',
      'EV Charging Station',
      'Two Wheeler Repair Shop'
    ],
    xAxisTicks: {
      t1: '3.6',
      t2: '4.1',
      you: '4.8 (You)',
      t4: '5.0'
    },
    bubbles: [
      {
        id: 'b-chetak-you',
        name: 'Chetak Experience Center, Indiranagar',
        rating: 4.8,
        reviews: 340,
        shareOfVoice: 28.6,
        isYou: true,
        color: 'rgba(129, 140, 248, 0.55)',
        borderColor: '#6366f1',
        textColor: 'text-indigo-900',
        left: '86%',
        top: '80%',
        sizePx: 58
      },
      {
        id: 'b-ather',
        name: 'Ather Space Indiranagar',
        rating: 4.6,
        reviews: 980,
        shareOfVoice: 22.4,
        color: 'rgba(253, 186, 116, 0.55)',
        borderColor: 'rgba(249, 115, 22, 0.8)',
        textColor: 'text-orange-700',
        left: '76%',
        top: '48%',
        sizePx: 64
      },
      {
        id: 'b-ola-ev',
        name: 'Ola Experience Center MG Road',
        rating: 3.9,
        reviews: 1450,
        shareOfVoice: 16.2,
        color: 'rgba(232, 121, 249, 0.45)',
        borderColor: 'rgba(217, 70, 239, 0.8)',
        textColor: 'text-fuchsia-700',
        left: '45%',
        top: '22%',
        sizePx: 72
      },
      {
        id: 'b-tvs-iqube',
        name: 'TVS iQube Showroom Central',
        rating: 4.3,
        reviews: 520,
        shareOfVoice: 12.5,
        color: 'rgba(254, 215, 170, 0.65)',
        borderColor: 'rgba(251, 146, 60, 0.8)',
        textColor: 'text-orange-800',
        left: '65%',
        top: '70%',
        sizePx: 52
      },
      {
        id: 'b-greendrive',
        name: 'GreenDrive EV Care & Service',
        rating: 4.5,
        reviews: 210,
        shareOfVoice: 7.2,
        color: 'rgba(167, 243, 208, 0.55)',
        borderColor: 'rgba(52, 211, 153, 0.7)',
        textColor: 'text-emerald-800',
        left: '72%',
        top: '86%',
        sizePx: 48
      },
      {
        id: 'b-city-scooter',
        name: 'City Scooter Repairs',
        rating: 3.6,
        reviews: 55,
        shareOfVoice: 2.0,
        color: 'rgba(147, 197, 253, 0.6)',
        borderColor: 'rgba(59, 130, 246, 0.8)',
        textColor: 'text-blue-800',
        left: '32%',
        top: '92%',
        sizePx: 38
      }
    ]
  },
  'MALPANI BAJAJ': {
    id: 'list-malpani-bajaj',
    name: 'MALPANI BAJAJ',
    displayName: 'MALPANI BAJAJ',
    brand: 'Bajaj MC',
    outletName: 'Malpani Bajaj, Suyog Colony, Sangamner',
    pincode: '422605',
    area: 'Suyog Colony / Sangamner',
    city: 'Sangamner',
    state: 'Maharashtra',
    assignedPincodes: ['422605', '422606', '422601', '423107', '422209'],
    rating: 4.1,
    reviews: 466,
    rank: 3.10,
    keywordsTracked: 21,
    lastUpdated: '5 days ago',
    plan: 'Enterprise Plan',
    categoriesBreakdown: {
      total: 21,
      branded: 4,
      navigational: 5,
      transactional: 12,
      informational: 0
    },
    avgRank: 3.10,
    rankWoW: '+5.2%',
    improvedKeywords: 3,
    decreasedKeywords: 1,
    visibilityScore: 54.30,
    visibilityWoW: '+6.0%',
    competitorStats: {
      totalCompetitors: 12,
      density: 'Low',
      densityPercent: 30,
      avgRating: 4.22,
      avgReviews: 342.8,
      mostDistantKm: '9.50 km',
      nearestKm: '0.55 km'
    },
    topCategories: [
      'Two Wheeler Dealer',
      'Motorcycle shop',
      'Two Wheeler Repair Shop',
      'Motorcycle parts store',
      'Auto parts store'
    ],
    xAxisTicks: {
      t1: '3.4',
      t2: '3.8',
      you: '4.1 (You)',
      t4: '4.7'
    },
    bubbles: [
      {
        id: 'b-malpani-you',
        name: 'Malpani Bajaj, Suyog Colony, Sangamner',
        rating: 4.1,
        reviews: 466,
        shareOfVoice: 19.2,
        isYou: true,
        color: 'rgba(129, 140, 248, 0.55)',
        borderColor: '#6366f1',
        textColor: 'text-indigo-900',
        left: '60%',
        top: '74%',
        sizePx: 60
      },
      {
        id: 'b-sangamner-hero',
        name: 'Sangamner Hero MotoCorp',
        rating: 4.2,
        reviews: 510,
        shareOfVoice: 21.0,
        color: 'rgba(253, 186, 116, 0.55)',
        borderColor: 'rgba(249, 115, 22, 0.8)',
        textColor: 'text-orange-700',
        left: '65%',
        top: '71%',
        sizePx: 62
      },
      {
        id: 'b-shree-ganesh',
        name: 'Shree Ganesh Motors',
        rating: 4.6,
        reviews: 290,
        shareOfVoice: 24.5,
        color: 'rgba(232, 121, 249, 0.45)',
        borderColor: 'rgba(217, 70, 239, 0.8)',
        textColor: 'text-fuchsia-700',
        left: '82%',
        top: '82%',
        sizePx: 52
      },
      {
        id: 'b-shinde-spares',
        name: 'Shinde Auto Spares & Helmet Shop',
        rating: 4.4,
        reviews: 180,
        shareOfVoice: 11.2,
        color: 'rgba(167, 243, 208, 0.55)',
        borderColor: 'rgba(52, 211, 153, 0.7)',
        textColor: 'text-emerald-800',
        left: '74%',
        top: '88%',
        sizePx: 48
      },
      {
        id: 'b-sai-service',
        name: 'Sai Service Sangamner',
        rating: 4.0,
        reviews: 120,
        shareOfVoice: 7.5,
        color: 'rgba(254, 215, 170, 0.65)',
        borderColor: 'rgba(251, 146, 60, 0.8)',
        textColor: 'text-orange-800',
        left: '54%',
        top: '91%',
        sizePx: 44
      },
      {
        id: 'b-rural-garage',
        name: 'Rural Garage Point',
        rating: 3.4,
        reviews: 32,
        shareOfVoice: 2.8,
        color: 'rgba(147, 197, 253, 0.6)',
        borderColor: 'rgba(59, 130, 246, 0.8)',
        textColor: 'text-blue-800',
        left: '25%',
        top: '95%',
        sizePx: 36
      }
    ]
  }
};

// ============================================================================
// PINCODES DATA
// ============================================================================

export const PINCODES_DATA: PincodeData[] = [
  {
    pincode: '110018',
    area: 'Ashok Nagar / Tilak Nagar',
    city: 'New Delhi',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 27,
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
    pincode: '110027',
    area: 'Rajouri Garden / Subhash Nagar',
    city: 'New Delhi',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 24,
    keywords: [
      'two wheeler dealer near me',
      'royal enfield showroom near me',
      'sports bike',
      'helmet shop near me',
      'two wheeler spare parts near me',
      'superbike store',
      'motorcycle store',
      '2 wheeler repair shop near me',
      'two wheeler mechanic near me',
      'second hand bikes near me'
    ]
  },
  {
    pincode: '110015',
    area: 'Kirti Nagar / Moti Nagar',
    city: 'New Delhi',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 22,
    keywords: [
      'two wheeler showroom near me',
      'bike repair near me',
      'sports bike',
      'helmet shop near me',
      'two wheeler dealer',
      'honda two wheeler dealer',
      'motorcycle store',
      '2 wheeler repair shop near me'
    ]
  },
  {
    pincode: '110001',
    area: 'Connaught Place / Barakhamba Road',
    city: 'New Delhi',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 26,
    keywords: [
      'two wheeler dealer near me',
      'sports bike showroom',
      'superbike dealership',
      'helmet branded store',
      'motorcycle store',
      'two wheeler accessories',
      'electric scooter showroom'
    ]
  },
  {
    pincode: '110005',
    area: 'Karol Bagh / DB Gupta Road',
    city: 'New Delhi',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 28,
    keywords: [
      'motorcycle parts market karol bagh',
      'helmet shop near me',
      'bike modifications near me',
      'two wheeler spare parts',
      'riding jacket and gears',
      'two wheeler mechanic near me',
      'sports bike store'
    ]
  },
  {
    pincode: '110020',
    area: 'Okhla Industrial Area / Phase 1',
    city: 'New Delhi',
    state: 'Delhi NCR',
    zone: 'South',
    totalTracked: 21,
    keywords: [
      'triumph showroom okhla',
      'superbike service center near me',
      'two wheeler dealer',
      'motorcycle store',
      'riding gear store'
    ]
  },
  {
    pincode: '122001',
    area: 'Sector 14 / Old DLF',
    city: 'Gurugram',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 24,
    keywords: [
      'two wheeler dealer near me',
      'bajaj showroom near me',
      'two wheeler dealer',
      'suzuki bikes near me',
      'sports bike',
      '2 wheeler repair shop near me',
      'two wheeler mechanic near me',
      'motorcycle store',
      'helmet shop near me',
      'two wheeler spare parts near me',
      'second hand bikes near me'
    ]
  },
  {
    pincode: '122002',
    area: 'DLF Phase 1-2 / MG Road',
    city: 'Gurugram',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 23,
    keywords: [
      'superbike showroom gurugram',
      'two wheeler dealer near me',
      'triumph bikes mg road',
      'sports bike',
      'electric scooter store'
    ]
  },
  {
    pincode: '201301',
    area: 'Sector 18 / Atta Market',
    city: 'Noida',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 25,
    keywords: [
      'two wheeler showroom noida',
      'royal enfield showroom near me',
      'helmet shop near me',
      'sports bike',
      'two wheeler mechanic near me'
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
      'electric scooter showroom near me',
      'chetak ev showroom near me',
      'sports bike',
      'two wheeler dealer near me',
      'helmet shop near me',
      'motorcycle store',
      'helmet branded',
      'two wheeler mechanic near me',
      'ev charging station near me',
      'two wheeler spare parts near me'
    ]
  },
  {
    pincode: '422605',
    area: 'Suyog Colony / Sangamner',
    city: 'Sangamner',
    state: 'Maharashtra',
    zone: 'West',
    totalTracked: 21,
    keywords: [
      'two wheeler dealer near me',
      'bajaj showroom sangamner',
      'motorcycle store',
      'two wheeler mechanic near me',
      'helmet shop near me',
      '2 wheeler repair shop near me',
      'two wheeler spare parts near me'
    ]
  },
  {
    pincode: '110008',
    area: 'Patel Nagar / Shadipur',
    city: 'New Delhi',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 22,
    keywords: [
      'two wheeler dealer near me',
      'suzuki bikes near me',
      'sports bike',
      'bike service center near me',
      'helmet shop near me',
      'motorcycle store',
      'two wheeler spare parts near me'
    ]
  },
  {
    pincode: '110045',
    area: 'Delhi Cantt / Palam Colony',
    city: 'New Delhi',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 20,
    keywords: [
      'two wheeler dealer near me',
      'suzuki scooter showroom',
      'sports bike',
      'two wheeler mechanic near me',
      'helmet shop near me',
      '2 wheeler repair shop near me'
    ]
  },
  {
    pincode: '122018',
    area: 'Sohna Road / Badshahpur',
    city: 'Gurugram',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 21,
    keywords: [
      'bajaj showroom sohna road',
      'two wheeler dealer near me',
      'sports bike',
      'motorcycle store',
      'two wheeler mechanic near me',
      'helmet shop near me'
    ]
  },
  {
    pincode: '122003',
    area: 'Sector 49 / South City 2',
    city: 'Gurugram',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 23,
    keywords: [
      'two wheeler dealer near me',
      'bajaj showroom near me',
      'sports bike',
      'two wheeler spare parts near me',
      'bike service center gurugram'
    ]
  },
  {
    pincode: '122016',
    area: 'Golf Course Ext / Sector 56',
    city: 'Gurugram',
    state: 'Delhi NCR',
    zone: 'North',
    totalTracked: 20,
    keywords: [
      'superbike showroom gurugram',
      'two wheeler dealer near me',
      'sports bike',
      'motorcycle store',
      'helmet shop near me'
    ]
  },
  {
    pincode: '560038',
    area: 'Indiranagar / CMH Road',
    city: 'Bangalore',
    state: 'Karnataka',
    zone: 'South',
    totalTracked: 24,
    keywords: [
      'chetak ev showroom indiranagar',
      'electric scooter showroom near me',
      'sports bike',
      'ev charging station near me',
      'two wheeler dealer near me',
      'helmet shop near me'
    ]
  },
  {
    pincode: '560034',
    area: 'Koramangala / 5th Block',
    city: 'Bangalore',
    state: 'Karnataka',
    zone: 'South',
    totalTracked: 25,
    keywords: [
      'electric scooter showroom koramangala',
      'chetak ev experience center',
      'sports bike',
      'two wheeler dealer near me',
      'helmet shop near me',
      'motorcycle store'
    ]
  },
  {
    pincode: '560025',
    area: 'Richmond Town / Shantala Nagar',
    city: 'Bangalore',
    state: 'Karnataka',
    zone: 'South',
    totalTracked: 21,
    keywords: [
      'electric two wheeler dealer',
      'chetak showroom near me',
      'sports bike',
      'two wheeler spare parts near me',
      'motorcycle store'
    ]
  },
  {
    pincode: '560008',
    area: 'Halasuru / Ulsoor',
    city: 'Bangalore',
    state: 'Karnataka',
    zone: 'South',
    totalTracked: 22,
    keywords: [
      'two wheeler dealer near me',
      'chetak ev showroom',
      'sports bike',
      'helmet shop near me',
      'two wheeler mechanic near me'
    ]
  },
  {
    pincode: '560102',
    area: 'HSR Layout / Sector 1-4',
    city: 'Bangalore',
    state: 'Karnataka',
    zone: 'South',
    totalTracked: 23,
    keywords: [
      'electric scooter showroom hsr layout',
      'chetak ev dealer',
      'sports bike',
      'two wheeler dealer near me',
      'helmet branded'
    ]
  },
  {
    pincode: '422606',
    area: 'Gunjalwadi / Akole Road',
    city: 'Sangamner',
    state: 'Maharashtra',
    zone: 'West',
    totalTracked: 18,
    keywords: [
      'bajaj showroom near me',
      'two wheeler dealer sangamner',
      'two wheeler mechanic near me',
      'motorcycle store',
      'two wheeler spare parts near me'
    ]
  },
  {
    pincode: '422601',
    area: 'Akole / Kotul Road',
    city: 'Ahmednagar',
    state: 'Maharashtra',
    zone: 'West',
    totalTracked: 19,
    keywords: [
      'bajaj dealership akole',
      'two wheeler dealer near me',
      'motorcycle store',
      'two wheeler repair shop near me'
    ]
  },
  {
    pincode: '423107',
    area: 'Shirdi / Temple Road',
    city: 'Rahata',
    state: 'Maharashtra',
    zone: 'West',
    totalTracked: 20,
    keywords: [
      'two wheeler showroom shirdi',
      'bajaj motorcycle dealer',
      'two wheeler mechanic near me',
      'helmet shop near me'
    ]
  },
  {
    pincode: '422209',
    area: 'Sinnar MIDC / Industrial Area',
    city: 'Nashik',
    state: 'Maharashtra',
    zone: 'West',
    totalTracked: 22,
    keywords: [
      'two wheeler dealer sinnar',
      'bajaj showroom midc',
      'two wheeler spare parts near me',
      'sports bike'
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
  }
];

// ============================================================================
// OUTLETS BY PINCODE DATA
// ============================================================================

export const OUTLETS_BY_PINCODE: Record<string, CompetitorOutlet[]> = {
  '110018': [
    {
      id: 'out-triumph-110018',
      name: 'Triumph Ashok Nagar',
      listingKey: 'TRIUMPH',
      rating: 4.1,
      reviews: 133,
      rank: 19.15,
      distance: '0 m',
      distanceKm: 0,
      shareOfVoice: 2.5,
      category: 'Two Wheeler Dealer',
      address: 'Plot 14/2, Main Najafgarh Road, Block 14, Ashok Nagar, New Delhi 110018',
      phone: '+91 11 4567 8901',
      openStatus: 'Open ⋅ Closes 8:00 PM',
      color: '#8b5cf6',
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
      id: 'out-re-110018',
      name: 'Royal Enfield Showroom - Rajouri & Ashok Nagar',
      listingKey: 'ROYAL RIDERS',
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
      color: '#f43f5e',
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
      id: 'out-motozone-110018',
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
      color: '#c084fc',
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
      id: 'out-speed-110018',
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
      color: '#34d399',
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
      id: 'out-ssmotors-110018',
      name: 'S.S Motors-Second-hand Motorcycle Dealer',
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
      color: '#f97316',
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
      id: 'out-newroyal-110018',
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
      color: '#10b981',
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
      id: 'out-capital-110018',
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
      color: '#38bdf8',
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
      id: 'out-suzuki-110018',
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
      color: '#facc15',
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
      listingKey: 'RDB SUZUKI',
      rating: 4.3,
      reviews: 845,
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
      websiteUrl: 'https://rdbsuzuki.com',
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
    },
    {
      id: 'out-naraina-3',
      name: 'Naraina Superbike Point',
      rating: 4.8,
      reviews: 1650,
      rank: 1.20,
      distance: '0.7 km',
      distanceKm: 0.7,
      shareOfVoice: 19.1,
      category: 'Motorcycle shop',
      address: 'Shop 12, Main Central Market, Naraina Vihar 110028',
      phone: '+91 98118 77665',
      openStatus: 'Open ⋅ Closes 9:00 PM',
      color: '#c084fc',
      bubbleX: 4.8,
      bubbleY: 1650,
      keywords: [
        'sports bike',
        'motorcycle store',
        'kawasaki bikes near me',
        'helmet branded'
      ]
    },
    {
      id: 'out-naraina-4',
      name: 'Maya Suzuki Spares',
      rating: 4.5,
      reviews: 540,
      rank: 4.10,
      distance: '1.1 km',
      distanceKm: 1.1,
      shareOfVoice: 8.8,
      category: 'Motorcycle parts store',
      address: 'Plot 8, Auto Market, Naraina Phase-2, New Delhi 110028',
      phone: '+91 11 2589 1122',
      openStatus: 'Open ⋅ Closes 8:30 PM',
      color: '#facc15',
      bubbleX: 4.5,
      bubbleY: 540,
      keywords: [
        'two wheeler spare parts near me',
        'bike spare shop near me',
        'suzuki bikes near me'
      ]
    },
    {
      id: 'out-naraina-5',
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
    }
  ],
  '122001': [
    {
      id: 'out-jsb-122001',
      name: 'JSB Bajaj, Sector 14, Gurugram',
      listingKey: 'JSB BAJAJ',
      rating: 4.7,
      reviews: 491,
      rank: 2.40,
      distance: '0 m',
      distanceKm: 0,
      shareOfVoice: 17.5,
      category: 'Two Wheeler Dealer',
      address: 'SCO 23-24, Main Market, Sector 14, Gurugram 122001',
      phone: '+91 124 456 7890',
      openStatus: 'Open ⋅ Closes 8:30 PM',
      color: '#8b5cf6',
      bubbleX: 4.7,
      bubbleY: 491,
      websiteUrl: 'https://jsbbajaj.com',
      keywords: [
        'two wheeler dealer',
        'two wheeler dealer near me',
        'bajaj showroom near me',
        'sports bike',
        'motorcycle store'
      ]
    },
    {
      id: 'out-bagga-122001',
      name: 'Bagga Link Bajaj',
      rating: 4.3,
      reviews: 1150,
      rank: 3.80,
      distance: '1.2 km',
      distanceKm: 1.2,
      shareOfVoice: 15.2,
      category: 'Two Wheeler Dealer',
      address: 'Old Delhi Road, Near Sector 14 Flyover, Gurugram 122001',
      phone: '+91 124 232 1100',
      openStatus: 'Open ⋅ Closes 8:00 PM',
      color: '#f97316',
      bubbleX: 4.3,
      bubbleY: 1150,
      keywords: [
        'two wheeler dealer near me',
        'bajaj showroom near me',
        'two wheeler dealer'
      ]
    },
    {
      id: 'out-aryan-122001',
      name: 'Aryan Honda Sector 14',
      rating: 4.5,
      reviews: 820,
      rank: 4.10,
      distance: '0.8 km',
      distanceKm: 0.8,
      shareOfVoice: 12.0,
      category: 'Two Wheeler Dealer',
      address: 'Booth 15, Huda Commercial Complex, Sector 14, Gurugram',
      phone: '+91 124 411 2233',
      openStatus: 'Open ⋅ Closes 8:00 PM',
      color: '#facc15',
      bubbleX: 4.5,
      bubbleY: 820,
      keywords: [
        'two wheeler dealer near me',
        'sports bike',
        'motorcycle store'
      ]
    },
    {
      id: 'out-helmet-122001',
      name: 'Gurugram Helmet Galleria',
      rating: 4.8,
      reviews: 1420,
      rank: 1.10,
      distance: '0.5 km',
      distanceKm: 0.5,
      shareOfVoice: 21.4,
      category: 'Helmet Shop',
      address: 'Shop 18, Sector 14 Market, Gurugram 122001',
      phone: '+91 98188 99001',
      openStatus: 'Open ⋅ Closes 9:30 PM',
      color: '#c084fc',
      bubbleX: 4.8,
      bubbleY: 1420,
      keywords: [
        'helmet shop near me',
        'sports bike',
        'helmet branded'
      ]
    },
    {
      id: 'out-dlf-care-122001',
      name: 'Old DLF Two Wheeler Care',
      rating: 4.2,
      reviews: 210,
      rank: 6.50,
      distance: '1.5 km',
      distanceKm: 1.5,
      shareOfVoice: 5.8,
      category: 'Two Wheeler Repair Shop',
      address: 'Shop 5, Old DLF Colony, Sector 14 Border, Gurugram',
      phone: '+91 98119 55443',
      openStatus: 'Open ⋅ Closes 8:30 PM',
      color: '#34d399',
      bubbleX: 4.2,
      bubbleY: 210,
      keywords: [
        '2 wheeler repair shop near me',
        'two wheeler mechanic near me',
        'two wheeler spare parts near me'
      ]
    }
  ],
  '560001': [
    {
      id: 'out-chetak-560001',
      name: 'Chetak Experience Center, Indiranagar',
      listingKey: 'CHETAK HUB',
      rating: 4.8,
      reviews: 340,
      rank: 1.80,
      distance: '0 m',
      distanceKm: 0,
      shareOfVoice: 28.6,
      category: 'Electric Motor Vehicle Dealer',
      address: '100 Feet Road, HAL 2nd Stage, Indiranagar, Bangalore 560001',
      phone: '+91 80 4912 3456',
      openStatus: 'Open ⋅ Closes 8:30 PM',
      color: '#8b5cf6',
      bubbleX: 4.8,
      bubbleY: 340,
      websiteUrl: 'https://chetak.com',
      keywords: [
        'electric scooter showroom near me',
        'chetak ev showroom near me',
        'two wheeler dealer near me',
        'ev charging station near me'
      ]
    },
    {
      id: 'out-ather-560001',
      name: 'Ather Space Indiranagar',
      rating: 4.6,
      reviews: 980,
      rank: 2.10,
      distance: '0.9 km',
      distanceKm: 0.9,
      shareOfVoice: 22.4,
      category: 'Electric Motor Vehicle Dealer',
      address: 'Plot 45, 100 Feet Rd, Indiranagar, Bangalore 560038',
      phone: '+91 80 6677 8899',
      openStatus: 'Open ⋅ Closes 8:00 PM',
      color: '#f97316',
      bubbleX: 4.6,
      bubbleY: 980,
      keywords: [
        'electric scooter showroom near me',
        'two wheeler dealer near me',
        'sports bike'
      ]
    },
    {
      id: 'out-ola-560001',
      name: 'Ola Experience Center MG Road',
      rating: 3.9,
      reviews: 1450,
      rank: 4.50,
      distance: '1.6 km',
      distanceKm: 1.6,
      shareOfVoice: 16.2,
      category: 'Electric Motor Vehicle Dealer',
      address: 'Brigade Road Junction, MG Road, Bangalore 560001',
      phone: '+91 80 3344 5566',
      openStatus: 'Open ⋅ Closes 9:00 PM',
      color: '#c084fc',
      bubbleX: 3.9,
      bubbleY: 1450,
      keywords: [
        'electric scooter showroom near me',
        'two wheeler dealer near me'
      ]
    },
    {
      id: 'out-tvs-560001',
      name: 'TVS iQube Showroom Central',
      rating: 4.3,
      reviews: 520,
      rank: 3.40,
      distance: '1.2 km',
      distanceKm: 1.2,
      shareOfVoice: 12.5,
      category: 'Motor scooter dealer',
      address: 'Richmond Road Cross, Bangalore 560001',
      phone: '+91 80 2211 4455',
      openStatus: 'Open ⋅ Closes 8:00 PM',
      color: '#facc15',
      bubbleX: 4.3,
      bubbleY: 520,
      keywords: [
        'two wheeler dealer near me',
        'electric scooter showroom near me'
      ]
    },
    {
      id: 'out-greendrive-560001',
      name: 'GreenDrive EV Care & Service',
      rating: 4.5,
      reviews: 210,
      rank: 5.10,
      distance: '1.8 km',
      distanceKm: 1.8,
      shareOfVoice: 7.2,
      category: 'Two Wheeler Repair Shop',
      address: 'Old Madras Road, Near Ulsoor, Bangalore 560008',
      phone: '+91 98801 23456',
      openStatus: 'Open ⋅ Closes 8:30 PM',
      color: '#34d399',
      bubbleX: 4.5,
      bubbleY: 210,
      keywords: [
        'two wheeler mechanic near me',
        'ev charging station near me',
        'two wheeler spare parts near me'
      ]
    }
  ],
  '422605': [
    {
      id: 'out-malpani-422605',
      name: 'Malpani Bajaj, Suyog Colony, Sangamner',
      listingKey: 'MALPANI BAJAJ',
      rating: 4.1,
      reviews: 466,
      rank: 3.10,
      distance: '0 m',
      distanceKm: 0,
      shareOfVoice: 19.2,
      category: 'Two Wheeler Dealer',
      address: 'Plot 12, Suyog Colony, Akole Road, Sangamner 422605',
      phone: '+91 2425 224 555',
      openStatus: 'Open ⋅ Closes 8:00 PM',
      color: '#8b5cf6',
      bubbleX: 4.1,
      bubbleY: 466,
      websiteUrl: 'https://malpanibajaj.in',
      keywords: [
        'two wheeler dealer near me',
        'bajaj showroom sangamner',
        'motorcycle store',
        'two wheeler dealer'
      ]
    },
    {
      id: 'out-sangamner-hero',
      name: 'Sangamner Hero MotoCorp',
      rating: 4.2,
      reviews: 510,
      rank: 2.40,
      distance: '1.1 km',
      distanceKm: 1.1,
      shareOfVoice: 21.0,
      category: 'Two Wheeler Dealer',
      address: 'Pune-Nashik Highway Bypass, Sangamner 422605',
      phone: '+91 2425 223 111',
      openStatus: 'Open ⋅ Closes 8:00 PM',
      color: '#f97316',
      bubbleX: 4.2,
      bubbleY: 510,
      keywords: [
        'two wheeler dealer near me',
        'motorcycle store'
      ]
    },
    {
      id: 'out-shree-ganesh',
      name: 'Shree Ganesh Motors',
      rating: 4.6,
      reviews: 290,
      rank: 1.50,
      distance: '0.8 km',
      distanceKm: 0.8,
      shareOfVoice: 24.5,
      category: 'Two Wheeler Dealer',
      address: 'Main Market Road, Sangamner 422605',
      phone: '+91 94222 33445',
      openStatus: 'Open ⋅ Closes 8:30 PM',
      color: '#c084fc',
      bubbleX: 4.6,
      bubbleY: 290,
      keywords: [
        'two wheeler dealer near me',
        'helmet shop near me'
      ]
    },
    {
      id: 'out-shinde-spares',
      name: 'Shinde Auto Spares & Helmet Shop',
      rating: 4.4,
      reviews: 180,
      rank: 4.20,
      distance: '1.4 km',
      distanceKm: 1.4,
      shareOfVoice: 11.2,
      category: 'Motorcycle parts store',
      address: 'Near Old Bus Stand, Sangamner 422605',
      phone: '+91 2425 221 889',
      openStatus: 'Open ⋅ Closes 9:00 PM',
      color: '#34d399',
      bubbleX: 4.4,
      bubbleY: 180,
      keywords: [
        'two wheeler spare parts near me',
        'helmet shop near me'
      ]
    }
  ]
};

// Default fallback outlets
const DEFAULT_OUTLETS: CompetitorOutlet[] = [
  {
    id: 'out-def-1',
    name: 'Triumph Experience Centre',
    rating: 4.5,
    reviews: 980,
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

// Rich Pool of Regional Competitors to ensure Top 5, Top 10, Top 15, and Top 20 show complete data
const REGIONAL_COMPETITORS_POOL = [
  { name: 'Royal Enfield Experience Studio', cat: 'Two Wheeler Dealer', rating: 4.6, reviews: 1420, baseDist: 0.6, web: 'https://royalenfield.com', phone: '+91 11 4111 2233' },
  { name: 'Apex Honda Two Wheelers', cat: 'Two Wheeler Dealer', rating: 4.4, reviews: 1250, baseDist: 1.1, web: 'https://www.honda2wheelersindia.com', phone: '+91 11 2577 9900' },
  { name: 'KTM & Husqvarna Showroom', cat: 'Two Wheeler Dealer', rating: 4.5, reviews: 890, baseDist: 1.5, web: 'https://www.ktm.com', phone: '+91 11 4545 6789' },
  { name: 'Delhi Helmet House & Riding Gears', cat: 'Helmet Shop', rating: 4.7, reviews: 960, baseDist: 1.8, web: 'https://www.studds.com', phone: '+91 98111 23456' },
  { name: 'Yamaha Blue Square Pavilion', cat: 'Two Wheeler Dealer', rating: 4.3, reviews: 780, baseDist: 2.2, web: 'https://www.yamaha-motor-india.com', phone: '+91 11 2875 4400' },
  { name: 'Bawa Two Wheelers & Trade-in', cat: 'Used motorcycle dealer', rating: 4.2, reviews: 540, baseDist: 2.5, web: 'https://www.bikewale.com', phone: '+91 98100 55667' },
  { name: 'Speed Motors & Performance Bikes', cat: 'Motorcycle store', rating: 4.5, reviews: 670, baseDist: 2.9, web: 'https://kawasaki-india.com', phone: '+91 11 4755 8899' },
  { name: 'Hero MotoCorp Authorized Agency', cat: 'Two Wheeler Dealer', rating: 4.1, reviews: 1100, baseDist: 3.2, web: 'https://www.heromotocorp.com', phone: '+91 11 2544 3322' },
  { name: 'TVS Superbike & Scooter Lounge', cat: 'Two Wheeler Dealer', rating: 4.3, reviews: 820, baseDist: 3.6, web: 'https://www.tvsmotor.com', phone: '+91 11 2599 1100' },
  { name: 'Chawla Auto Spare Parts & Accessories', cat: 'Motorcycle parts store', rating: 4.6, reviews: 430, baseDist: 3.9, web: 'https://www.bikedekho.com', phone: '+91 98102 33445' },
  { name: 'A-One Helmet Zone & Touring Gears', cat: 'Helmet Shop', rating: 4.8, reviews: 510, baseDist: 4.2, web: 'https://www.axorhelmets.com', phone: '+91 98765 43210' },
  { name: 'Ride On Motors & Pre-Owned Bikes', cat: 'Used motorcycle dealer', rating: 4.3, reviews: 390, baseDist: 4.6, web: 'https://www.droom.in', phone: '+91 98112 99887' },
  { name: 'Castrol Bike Point & Quick Service', cat: 'Two Wheeler Repair Shop', rating: 4.5, reviews: 620, baseDist: 4.9, web: 'https://www.castrol.com', phone: '+91 97111 44556' },
  { name: 'Sharma Motorcycle Mechanics & Care', cat: 'Two Wheeler Repair Shop', rating: 4.4, reviews: 310, baseDist: 5.2, web: 'https://www.google.com/search?q=bike+mechanic', phone: '+91 98990 12345' },
  { name: 'Vespa & Aprilia Motoplex Store', cat: 'Two Wheeler Dealer', rating: 4.4, reviews: 480, baseDist: 5.5, web: 'https://www.apriliaindia.com', phone: '+91 11 4655 7788' },
  { name: 'Ather Space Electric Scooter Hub', cat: 'Two Wheeler Dealer', rating: 4.7, reviews: 920, baseDist: 5.8, web: 'https://www.atherenergy.com', phone: '+91 80 6666 7777' },
  { name: 'Chetak EV Experience Lounge', cat: 'Two Wheeler Dealer', rating: 4.6, reviews: 740, baseDist: 6.2, web: 'https://www.chetak.com', phone: '+91 11 4333 8899' },
  { name: 'Ola Electric Experience Center', cat: 'Two Wheeler Dealer', rating: 4.2, reviews: 1350, baseDist: 6.6, web: 'https://www.olaelectric.com', phone: '+91 11 4999 0000' },
  { name: 'Biker\'s Den Safety Gears & Helmets', cat: 'Helmet Shop', rating: 4.9, reviews: 380, baseDist: 7.0, web: 'https://www.smkhelmets.com', phone: '+91 98188 77665' },
  { name: 'National Auto Electricals & Batteries', cat: 'Motorcycle parts store', rating: 4.4, reviews: 290, baseDist: 7.4, web: 'https://www.exideindustries.com', phone: '+91 98115 44332' },
  { name: 'Kawasaki Superbike Lounge', cat: 'Two Wheeler Dealer', rating: 4.8, reviews: 460, baseDist: 7.8, web: 'https://kawasaki-india.com', phone: '+91 11 4888 9900' },
  { name: 'Suzuki Motorcycle Pavilion', cat: 'Two Wheeler Dealer', rating: 4.3, reviews: 670, baseDist: 8.2, web: 'https://www.suzukimotorcycle.co.in', phone: '+91 11 4222 3344' },
  { name: 'Precision Auto Tuning & Dyno Lab', cat: 'Two Wheeler Repair Shop', rating: 4.7, reviews: 340, baseDist: 8.6, web: 'https://www.google.com/search?q=dyno+tuning', phone: '+91 98711 22334' },
  { name: 'Revolt Electric Hub & Service', cat: 'Two Wheeler Dealer', rating: 4.1, reviews: 520, baseDist: 9.0, web: 'https://www.revoltmotors.com', phone: '+91 11 4111 8877' }
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export function GeoBizKeywordTracker() {
  // Selected Listing state (defaults to TRIUMPH)
  const [selectedListing, setSelectedListing] = useState<string>('TRIUMPH');
  const [isListingDropdownOpen, setIsListingDropdownOpen] = useState<boolean>(false);

  // Active Listing Profile object
  const activeListing = useMemo(() => {
    return LISTING_PROFILES[selectedListing] || LISTING_PROFILES['TRIUMPH'];
  }, [selectedListing]);

  // Pincodes list state (initialized with PINCODES_DATA, dynamically expandable via search)
  const [pincodesList, setPincodesList] = useState<PincodeData[]>(PINCODES_DATA);

  // Pincode state (initialized with active listing's pincode)
  const [selectedPincode, setSelectedPincode] = useState<string>('110018');
  const [pincodeSearchQuery, setPincodeSearchQuery] = useState<string>('');
  const [isPincodeDropdownOpen, setIsPincodeDropdownOpen] = useState<boolean>(false);

  // Selected Keyword (from the Sort by Keywords pill list)
  const [selectedKeyword, setSelectedKeyword] = useState<string>('helmet shop near me');
  const [showAllKeywords, setShowAllKeywords] = useState<boolean>(false);
  
  // Sort By pills (Top 5, Top 10, Top 15, Top 20)
  const [topSort, setTopSort] = useState<'Top 5' | 'Top 10' | 'Top 15' | 'Top 20'>('Top 10');

  // View Mode: 'table' vs 'google'
  const [viewMode, setViewMode] = useState<'table' | 'google'>('table');

  // Detail Modal for competitor
  const [inspectedOutlet, setInspectedOutlet] = useState<CompetitorOutlet | null>(null);

  // Toast / feedback message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Dropdown refs for click-outside detection
  const listingDropdownRef = useRef<HTMLDivElement>(null);
  const pincodeDropdownRef = useRef<HTMLDivElement>(null);
  const globalSearchRef = useRef<HTMLDivElement>(null);

  // Global Search state (searches all outlets and pincodes across the whole screen)
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [isGlobalSearchOpen, setIsGlobalSearchOpen] = useState<boolean>(false);

  // Outlet dropdown search query inside Step 1
  const [outletSearchQuery, setOutletSearchQuery] = useState<string>('');

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        listingDropdownRef.current && 
        !listingDropdownRef.current.contains(event.target as Node)
      ) {
        setIsListingDropdownOpen(false);
      }
      if (
        pincodeDropdownRef.current && 
        !pincodeDropdownRef.current.contains(event.target as Node)
      ) {
        setIsPincodeDropdownOpen(false);
      }
      if (
        globalSearchRef.current && 
        !globalSearchRef.current.contains(event.target as Node)
      ) {
        setIsGlobalSearchOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Switch listing handler: updates outlet, sets its primary pincode, and default keyword simultaneously
  const handleSelectListing = (brandKey: string, targetPincode?: string) => {
    const profile = LISTING_PROFILES[brandKey];
    if (profile) {
      setSelectedListing(brandKey);
      // Immediately set selected pincode to specified pincode or this outlet's base/primary assigned pincode
      const chosenPin = targetPincode || profile.pincode;
      setSelectedPincode(chosenPin);
      setPincodeSearchQuery('');
      setGlobalSearchQuery('');
      setOutletSearchQuery('');
      setIsListingDropdownOpen(false);
      setIsGlobalSearchOpen(false);

      // Find keywords for this pincode
      const pData = pincodesList.find(p => p.pincode === chosenPin) || PINCODES_DATA.find(p => p.pincode === chosenPin);
      if (pData && pData.keywords.length > 0) {
        setSelectedKeyword(pData.keywords[0]);
      }

      triggerToast(`Selected Outlet: ${profile.displayName} — Loaded ${profile.assignedPincodes?.length || 1} associated pincodes`);
    }
  };

  // Switch pincode handler: updates pincode and filters data below
  const handleSelectPincode = (pincode: string) => {
    setSelectedPincode(pincode);
    setPincodeSearchQuery('');
    setIsPincodeDropdownOpen(false);

    const pData = pincodesList.find(p => p.pincode === pincode) || PINCODES_DATA.find(p => p.pincode === pincode);
    if (pData && pData.keywords.length > 0) {
      setSelectedKeyword(pData.keywords[0]);
    }
    triggerToast(`Selected Pincode: ${pincode} (${pData?.area || ''}) — Filtered rankings`);
  };

  // Custom Pincode search & assign handler
  const handleSelectCustomPincode = (query: string) => {
    const q = query.trim();
    if (!q) return;
    const existing = pincodesList.find(p => p.pincode === q || p.area.toLowerCase().includes(q.toLowerCase()));
    if (existing) {
      if (!activeListing.assignedPincodes.includes(existing.pincode)) {
        activeListing.assignedPincodes.push(existing.pincode);
      }
      handleSelectPincode(existing.pincode);
      return;
    }

    const isNumericPincode = /^\d{4,6}$/.test(q);
    const pin = isNumericPincode ? q : `${Math.floor(110000 + Math.random() * 900)}`;
    const areaName = isNumericPincode ? `Area ${q}` : q;
    const newEntry: PincodeData = {
      pincode: pin,
      area: areaName,
      city: activeListing.city,
      state: activeListing.state,
      zone: 'North',
      totalTracked: 22,
      keywords: [
        'two wheeler dealer near me',
        'helmet shop near me',
        'royal enfield showroom near me',
        'sports bike',
        'two wheeler spare parts near me',
        '2 wheeler repair shop near me',
        'motorcycle store',
        'second hand bikes near me',
        'two wheeler mechanic near me',
        'helmet branded'
      ]
    };

    if (!activeListing.assignedPincodes.includes(pin)) {
      activeListing.assignedPincodes.push(pin);
    }

    setPincodesList(prev => [newEntry, ...prev]);
    setSelectedPincode(pin);
    setSelectedKeyword(newEntry.keywords[0]);
    setPincodeSearchQuery('');
    setIsPincodeDropdownOpen(false);
    triggerToast(`Assigned & filtered Pincode: ${pin} (${areaName}) to ${activeListing.displayName}`);
  };

  // Pincodes assigned to the currently selected outlet
  const assignedPincodesList = useMemo(() => {
    const assignedCodes = activeListing.assignedPincodes || [activeListing.pincode];
    const matches = pincodesList.filter(p => assignedCodes.includes(p.pincode));
    if (matches.length > 0) return matches;
    const fallback = pincodesList.find(p => p.pincode === activeListing.pincode) || PINCODES_DATA[0];
    return [fallback];
  }, [activeListing, pincodesList]);

  // Current Pincode Object
  const currentPincodeObj = useMemo(() => {
    return pincodesList.find(p => p.pincode === selectedPincode) || assignedPincodesList[0] || PINCODES_DATA[0];
  }, [selectedPincode, pincodesList, assignedPincodesList]);

  // Global search matching outlets & pincodes across the whole screen
  const globalSearchResults = useMemo(() => {
    const q = globalSearchQuery.trim().toLowerCase();
    const allOutletKeys = Object.keys(LISTING_PROFILES);

    if (!q) {
      return {
        matchingOutlets: allOutletKeys.map(k => ({ key: k, profile: LISTING_PROFILES[k] })),
        matchingPincodes: []
      };
    }

    const matchingOutlets = allOutletKeys
      .map(k => ({ key: k, profile: LISTING_PROFILES[k] }))
      .filter(({ key, profile }) => {
        return (
          key.toLowerCase().includes(q) ||
          profile.displayName.toLowerCase().includes(q) ||
          profile.brand.toLowerCase().includes(q) ||
          profile.outletName.toLowerCase().includes(q) ||
          profile.area.toLowerCase().includes(q) ||
          profile.city.toLowerCase().includes(q) ||
          profile.pincode.includes(q) ||
          profile.assignedPincodes.some(pin => pin.includes(q))
        );
      });

    const matchingPincodes = pincodesList
      .filter(p => p.pincode.includes(q) || p.area.toLowerCase().includes(q) || p.city.toLowerCase().includes(q))
      .map(p => {
        const associatedOutlets = allOutletKeys
          .filter(k => LISTING_PROFILES[k].assignedPincodes.includes(p.pincode) || LISTING_PROFILES[k].pincode === p.pincode)
          .map(k => ({ key: k, profile: LISTING_PROFILES[k] }));
        return {
          ...p,
          associatedOutlets
        };
      });

    return { matchingOutlets, matchingPincodes };
  }, [globalSearchQuery, pincodesList]);

  // Filtered outlets for Step 1 dropdown
  const filteredStep1Outlets = useMemo(() => {
    const q = outletSearchQuery.trim().toLowerCase();
    const allKeys = Object.keys(LISTING_PROFILES);
    if (!q) return allKeys;
    return allKeys.filter(k => {
      const p = LISTING_PROFILES[k];
      return (
        k.toLowerCase().includes(q) ||
        p.displayName.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.outletName.toLowerCase().includes(q) ||
        p.area.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.pincode.includes(q)
      );
    });
  }, [outletSearchQuery]);

  // Filtered pincodes for the search dropdown — scoped to the active outlet's assigned pincodes
  const filteredPincodes = useMemo(() => {
    if (!pincodeSearchQuery.trim()) return assignedPincodesList;
    const q = pincodeSearchQuery.toLowerCase();
    return assignedPincodesList.filter(p => 
      p.pincode.includes(q) || 
      p.area.toLowerCase().includes(q) || 
      p.city.toLowerCase().includes(q)
    );
  }, [pincodeSearchQuery, assignedPincodesList]);

  // Outlets in this pincode
  const currentOutlets = useMemo(() => {
    return OUTLETS_BY_PINCODE[selectedPincode] || DEFAULT_OUTLETS;
  }, [selectedPincode]);

  // Filter outlets by selected keyword and ensure the active listing is marked as "You":
  const keywordFilteredOutlets = useMemo(() => {
    const rawOutlets = currentOutlets;
    
    // Check if active listing is in rawOutlets
    const hasActiveListing = rawOutlets.some(outlet => 
      outlet.listingKey === activeListing.name ||
      outlet.name.toLowerCase().includes(activeListing.outletName.toLowerCase().slice(0, 8)) ||
      (activeListing.name === 'ROYAL RIDERS' && outlet.name.toLowerCase().includes('royal enfield'))
    );

    const isSamePincode = activeListing.pincode === selectedPincode;
    const activeEntry: CompetitorOutlet = {
      id: `out-active-${activeListing.name.toLowerCase()}-${selectedPincode}`,
      name: activeListing.outletName,
      listingKey: activeListing.name,
      rating: activeListing.rating,
      reviews: activeListing.reviews,
      rank: activeListing.rank,
      distance: isSamePincode ? '0 m' : '3.8 km',
      distanceKm: isSamePincode ? 0 : 3.8,
      shareOfVoice: 6.8,
      category: 'Two Wheeler Dealer',
      address: `${activeListing.area}, ${activeListing.city} - ${activeListing.pincode}`,
      phone: '+91 11 4567 8901',
      openStatus: 'Open ⋅ Closes 8:00 PM',
      color: '#8b5cf6',
      bubbleX: activeListing.rating,
      bubbleY: activeListing.reviews,
      websiteUrl: 'https://www.triumphmotorcycles.in',
      keywords: currentPincodeObj.keywords,
      isYou: true
    };

    // Separate matching and non-matching outlets from the primary pincode list
    const primaryMatches = rawOutlets.filter(outlet => 
      outlet.keywords.some(k => k.toLowerCase() === selectedKeyword.toLowerCase()) ||
      outlet.category.toLowerCase().includes(selectedKeyword.toLowerCase().replace('near me', '').trim())
    );
    const primaryOthers = rawOutlets.filter(outlet => !primaryMatches.includes(outlet));

    // Combine primary matches and others
    let combinedPool: CompetitorOutlet[] = hasActiveListing 
      ? [...primaryMatches, ...primaryOthers]
      : [activeEntry, ...primaryMatches, ...primaryOthers];

    // Supplement from regional competitors pool to guarantee at least 25 items for Top 5, 10, 15, 20
    if (combinedPool.length < 25) {
      REGIONAL_COMPETITORS_POOL.forEach((item, idx) => {
        const id = `out-pool-${selectedPincode}-${idx}`;
        if (!combinedPool.some(p => p.name.toLowerCase().includes(item.name.toLowerCase().slice(0, 10)))) {
          combinedPool.push({
            id,
            name: `${item.name} - ${currentPincodeObj.area}`,
            rating: item.rating,
            reviews: item.reviews,
            rank: +(idx + 2.15).toFixed(2),
            distance: `${item.baseDist.toFixed(1)} km`,
            distanceKm: item.baseDist,
            shareOfVoice: +(18 / (idx + 2)).toFixed(1),
            category: item.cat,
            address: `${currentPincodeObj.area}, ${currentPincodeObj.city} - ${selectedPincode}`,
            phone: item.phone,
            openStatus: 'Open ⋅ Closes 8:00 PM',
            color: idx % 2 === 0 ? '#f43f5e' : '#3b82f6',
            bubbleX: item.rating,
            bubbleY: item.reviews,
            websiteUrl: item.web,
            keywords: [selectedKeyword, ...currentPincodeObj.keywords]
          });
        }
      });
    }

    // Determine target count from topSort
    const targetLimit = topSort === 'Top 5' ? 5 : topSort === 'Top 10' ? 10 : topSort === 'Top 15' ? 15 : 20;

    // Slice to exact target limit so Top 5 = 5, Top 10 = 10, Top 15 = 15, Top 20 = 20
    const sliced = combinedPool.slice(0, targetLimit);

    // Ensure active listing is properly marked as "You" with distance
    return sliced.map(outlet => {
      const isThisYou = outlet.listingKey === activeListing.name ||
        outlet.name.toLowerCase().includes(activeListing.outletName.toLowerCase().slice(0, 8)) ||
        (activeListing.name === 'ROYAL RIDERS' && outlet.name.toLowerCase().includes('royal enfield'));

      return {
        ...outlet,
        isYou: isThisYou,
        distance: isThisYou ? (isSamePincode ? '0 m' : outlet.distance || '3.8 km') : outlet.distance
      };
    });
  }, [currentOutlets, selectedKeyword, topSort, activeListing, selectedPincode, currentPincodeObj]);

  // Keywords to display (first 10 or all)
  const displayedKeywords = useMemo(() => {
    if (showAllKeywords) {
      return currentPincodeObj.keywords;
    }
    return currentPincodeObj.keywords.slice(0, 10);
  }, [currentPincodeObj, showAllKeywords]);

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
      {/* 1. TOP HEADER & STRUCTURED CONTROL CENTER (OUTLET & PINCODE SEARCH)  */}
      {/* ==================================================================== */}
      <div className="bg-white border border-border-default rounded-[22px] p-6 shadow-xs flex flex-col gap-5">
        {/* Top Row: Title, Eyebrow & Status Badge */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="text-[11.5px] font-bold text-primary uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>Keyword Tracker & Local Rankings</span>
            </div>
            <h1 className="text-[21px] font-black text-slate-900 tracking-tight">
              HyperLocal Search Performance
            </h1>
            <p className="text-[12.5px] text-slate-500 font-medium">
              Select your dealership outlet and target pincode to analyze local Google 3-pack visibility and competitor rankings.
            </p>
          </div>

          {/* Live Status Badge */}
          <div className="flex items-center gap-2 bg-emerald-50/80 border border-emerald-200/80 px-3.5 py-1.5 rounded-full text-[12px] font-semibold text-emerald-800 shadow-2xs">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Live Local Tracking</span>
          </div>
        </div>

        {/* ==================================================================== */}
        {/* GLOBAL SEARCH: SEARCH ANY OUTLET OR PINCODE                          */}
        {/* ==================================================================== */}
        <div className="relative w-full" ref={globalSearchRef}>
          <div className="relative flex items-center bg-slate-50/90 hover:bg-white focus-within:bg-white border-2 border-slate-200/90 hover:border-[#6366f1] focus-within:border-[#6366f1] focus-within:ring-4 focus-within:ring-[#6366f1]/15 rounded-2xl px-4 py-3 shadow-2xs transition-all">
            <Search className="w-5 h-5 text-[#6366f1] mr-3 shrink-0" />
            <input
              type="text"
              value={globalSearchQuery}
              onChange={(e) => {
                setGlobalSearchQuery(e.target.value);
                setIsGlobalSearchOpen(true);
              }}
              onFocus={() => setIsGlobalSearchOpen(true)}
              onClick={() => setIsGlobalSearchOpen(true)}
              placeholder="Global Search: Search dealership outlet, brand, area, city or pincode..."
              className="w-full text-[13.5px] text-slate-900 bg-transparent outline-none placeholder:text-slate-400 font-semibold"
            />
            {globalSearchQuery && (
              <button
                type="button"
                onClick={() => {
                  setGlobalSearchQuery('');
                  setIsGlobalSearchOpen(false);
                }}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition-colors mr-2 cursor-pointer"
                title="Clear global search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-bold text-slate-500 bg-white border border-slate-200 px-2.5 py-1 rounded-lg shrink-0 shadow-2xs">
              <Store className="w-3.5 h-3.5 text-[#6366f1]" />
              <span>Global Search</span>
            </div>
          </div>

          {/* GLOBAL SEARCH RESULTS POPOVER */}
          {isGlobalSearchOpen && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 p-3 max-h-96 overflow-y-auto custom-scrollbar animate-in fade-in zoom-in-95">
              {/* Matching Outlets Section */}
              {globalSearchResults.matchingOutlets.length > 0 && (
                <div className="mb-3">
                  <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 px-3 py-1 flex items-center justify-between border-b border-slate-100 mb-1.5">
                    <span className="flex items-center gap-1.5 text-[#6366f1]">
                      <Store className="w-3.5 h-3.5" />
                      <span>Dealership Outlets ({globalSearchResults.matchingOutlets.length}) — Click to Select & Load Pincodes</span>
                    </span>
                    <span>{globalSearchResults.matchingOutlets.length} Outlets</span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    {globalSearchResults.matchingOutlets.map(({ key, profile }) => {
                      const isSelected = selectedListing === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleSelectListing(key)}
                          className={`w-full text-left p-3 rounded-xl transition-all border flex flex-col gap-2 cursor-pointer ${
                            isSelected 
                              ? 'bg-indigo-50/70 border-indigo-200 text-[#6366f1] shadow-2xs' 
                              : 'bg-white hover:bg-slate-50/80 border-slate-100 hover:border-slate-200 text-slate-800'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-8 h-8 rounded-lg bg-indigo-100/70 text-[#6366f1] font-black text-[13px] flex items-center justify-center shrink-0">
                                G
                              </div>
                              <div className="flex flex-col min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="font-extrabold text-[13.5px] text-slate-900 truncate">
                                    {profile.displayName}
                                  </span>
                                  <span className="text-[11px] text-slate-500 font-semibold">
                                    ({profile.brand})
                                  </span>
                                  {isSelected && (
                                    <span className="text-[9.5px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800">
                                      Active
                                    </span>
                                  )}
                                </div>
                                <span className="text-[11.5px] text-slate-500 truncate">
                                  {profile.outletName} • {profile.city}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-[11px] font-bold text-amber-600">
                                ★ {profile.rating}
                              </span>
                              <div className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#6366f1] text-white flex items-center gap-1 shadow-2xs">
                                <span>Select Outlet</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </div>
                            </div>
                          </div>

                          {/* Preview of Associated Pincodes for this Outlet */}
                          <div className="flex items-center gap-1.5 flex-wrap pt-1 border-t border-slate-100/80 text-[11px]">
                            <span className="text-slate-400 font-medium">
                              Associated Pincodes ({profile.assignedPincodes.length}):
                            </span>
                            {profile.assignedPincodes.map(pin => (
                              <span
                                key={pin}
                                className={`px-2 py-0.5 rounded font-mono text-[10.5px] font-bold ${
                                  pin === profile.pincode
                                    ? 'bg-amber-100 text-amber-900 border border-amber-200'
                                    : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {pin} {pin === profile.pincode && '★ Base'}
                              </span>
                            ))}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Matching Pincodes Section */}
              {globalSearchResults.matchingPincodes.length > 0 && (
                <div>
                  <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 px-3 py-1 flex items-center justify-between border-b border-slate-100 mb-1.5">
                    <span className="flex items-center gap-1.5 text-emerald-600">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Matching Pincodes & Associated Outlets</span>
                    </span>
                    <span>{globalSearchResults.matchingPincodes.length} Pincodes</span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    {globalSearchResults.matchingPincodes.map(p => {
                      const firstAssociated = p.associatedOutlets[0];
                      return (
                        <div
                          key={p.pincode}
                          className="p-2.5 rounded-xl border border-slate-100 hover:border-slate-200 bg-white hover:bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px]"
                        >
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-[#6366f1] shrink-0" />
                            <div className="flex flex-col">
                              <span className="font-bold text-slate-900 font-mono text-[13px]">
                                {p.pincode} <span className="font-sans font-medium text-slate-600 text-[12px]">({p.area}, {p.city})</span>
                              </span>
                              <span className="text-[11px] text-slate-400">
                                {p.associatedOutlets.length > 0 
                                  ? `Associated Outlets: ${p.associatedOutlets.map(o => o.profile.displayName).join(', ')}`
                                  : 'General Pincode'}
                              </span>
                            </div>
                          </div>

                          {firstAssociated && (
                            <button
                              type="button"
                              onClick={() => handleSelectListing(firstAssociated.key, p.pincode)}
                              className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-[#6366f1] text-[#6366f1] hover:text-white font-bold text-[11px] transition-colors border border-indigo-200 hover:border-[#6366f1] shrink-0 cursor-pointer text-center"
                            >
                              Select {firstAssociated.profile.displayName} & Show Pincodes →
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {globalSearchResults.matchingOutlets.length === 0 && globalSearchResults.matchingPincodes.length === 0 && (
                <div className="p-6 text-center text-slate-400 text-[13px] font-medium">
                  No outlets or pincodes matching "{globalSearchQuery}".
                  <div className="mt-1 text-[11.5px] text-slate-400">
                    Try searching: <strong>RDB Suzuki</strong>, <strong>Triumph</strong>, <strong>Bajaj</strong>, <strong>110028</strong>, or <strong>110018</strong>.
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Structured Two-Column Control Center */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          
          {/* CONTROL CARD 1: SELECT DEALERSHIP OUTLET */}
          <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-4 flex flex-col justify-between gap-3 relative" ref={listingDropdownRef}>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Store className="w-3.5 h-3.5 text-[#6366f1]" />
                <span>Step 1 · Dealership Outlet</span>
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                {Object.keys(LISTING_PROFILES).length} Outlets Available
              </span>
            </div>

            {/* Outlet Selector Button */}
            <button
              type="button"
              onClick={() => {
                setIsListingDropdownOpen(!isListingDropdownOpen);
                setIsPincodeDropdownOpen(false);
              }}
              className="w-full bg-white border border-slate-200 hover:border-[#6366f1] focus:border-[#6366f1] focus:ring-2 focus:ring-[#6366f1]/20 rounded-xl px-3.5 py-2.5 text-left flex items-center justify-between transition-all shadow-2xs group cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-[14px] shrink-0 text-[#1a73e8] shadow-2xs group-hover:scale-105 transition-transform">
                  G
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[14px] font-black text-slate-900 group-hover:text-[#6366f1] transition-colors truncate">
                    {activeListing.displayName} <span className="text-slate-400 font-medium text-[12px]">({activeListing.brand})</span>
                  </span>
                  <span className="text-[11.5px] text-slate-500 truncate">
                    {activeListing.outletName} • {activeListing.city}
                  </span>
                </div>
              </div>
              <ChevronDown className={`w-4 h-4 text-slate-400 group-hover:text-[#6366f1] transition-transform shrink-0 ml-2 ${isListingDropdownOpen ? 'rotate-180 text-[#6366f1]' : ''}`} />
            </button>

            {/* Outlet Dropdown Popover */}
            {isListingDropdownOpen && (
              <div className="absolute left-4 right-4 top-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 p-2.5 animate-in fade-in zoom-in-95">
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1.5 flex items-center justify-between border-b border-slate-100 mb-1.5">
                  <span>Choose Dealership</span>
                  <span>{filteredStep1Outlets.length} Locations</span>
                </div>

                {/* Search filter input inside Step 1 dropdown */}
                <div className="px-1 pb-2">
                  <div className="flex items-center bg-slate-50 border border-slate-200 focus-within:border-[#6366f1] rounded-xl px-2.5 py-1.5">
                    <Search className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                    <input
                      type="text"
                      value={outletSearchQuery}
                      onChange={(e) => setOutletSearchQuery(e.target.value)}
                      placeholder="Filter dealership outlets..."
                      className="w-full text-[12px] bg-transparent outline-none placeholder:text-slate-400 font-medium"
                      onClick={(e) => e.stopPropagation()}
                    />
                    {outletSearchQuery && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setOutletSearchQuery('');
                        }}
                        className="text-slate-400 hover:text-slate-600 p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1 max-h-72 overflow-y-auto custom-scrollbar">
                  {filteredStep1Outlets.map((brandKey) => {
                    const prof = LISTING_PROFILES[brandKey];
                    const isSelected = selectedListing === brandKey;
                    return (
                      <button
                        key={brandKey}
                        type="button"
                        onClick={() => handleSelectListing(brandKey)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-[13px] flex items-center justify-between transition-all cursor-pointer ${
                          isSelected 
                            ? 'bg-[#6366f1]/10 text-[#6366f1] font-bold border border-[#6366f1]/25' 
                            : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 flex items-center gap-1.5">
                            <span>{prof.displayName}</span>
                            <span className="text-[11px] text-slate-400 font-normal">({prof.brand})</span>
                          </span>
                          <span className="text-[11px] text-slate-500">{prof.area} • Base {prof.pincode}</span>
                          <span className="text-[10.5px] text-indigo-600 font-semibold mt-0.5">
                            {prof.assignedPincodes.length} Associated Pincodes
                          </span>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-[#6366f1] shrink-0" />}
                      </button>
                    );
                  })}
                  {filteredStep1Outlets.length === 0 && (
                    <div className="py-4 text-center text-slate-400 text-[12px]">
                      No outlets match "{outletSearchQuery}"
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Mini info footer for outlet */}
            <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
              <span className="text-slate-400">Base Pincode:</span>
              <span className="font-bold text-slate-800">{activeListing.pincode}</span>
              <span>•</span>
              <span className="text-amber-600 font-bold">★ {activeListing.rating}</span>
              <span className="text-slate-400">({activeListing.reviews} reviews)</span>
            </div>
          </div>

          {/* CONTROL CARD 2: SEARCH & SELECT PINCODE (ASSIGNED TO OUTLET) */}
          <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-4 flex flex-col justify-between gap-3 relative" ref={pincodeDropdownRef}>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#6366f1]" />
                <span>Step 2 · Assigned Pincodes ({assignedPincodesList.length})</span>
              </span>
              <span className="text-[11px] font-bold text-[#6366f1] bg-[#6366f1]/10 px-2 py-0.5 rounded-md border border-[#6366f1]/20">
                Active: {currentPincodeObj.pincode}
              </span>
            </div>

            {/* Outlet Associated Pincode Indicator Banner */}
            <div className="text-[11px] text-indigo-700 bg-indigo-50/80 border border-indigo-200/60 rounded-xl px-2.5 py-1.5 flex items-center justify-between">
              <span className="truncate">
                Showing <strong>{assignedPincodesList.length} pincodes</strong> mapped to <strong>{activeListing.displayName}</strong>
              </span>
              <span className="text-[9.5px] font-bold bg-[#6366f1] text-white px-2 py-0.5 rounded-md shrink-0 ml-1 shadow-2xs">
                Outlet Filtered
              </span>
            </div>

            {/* Prominent Search Input Box */}
            <div className="relative">
              <div className="flex items-center bg-white border border-slate-200 hover:border-[#6366f1] focus-within:border-[#6366f1] focus-within:ring-2 focus-within:ring-[#6366f1]/20 rounded-xl px-3 py-2 shadow-2xs transition-all">
                <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                <input
                  type="text"
                  value={pincodeSearchQuery}
                  onChange={(e) => {
                    setPincodeSearchQuery(e.target.value);
                    setIsPincodeDropdownOpen(true);
                  }}
                  onFocus={() => setIsPincodeDropdownOpen(true)}
                  placeholder={`Search ${assignedPincodesList.length} assigned pincodes for ${activeListing.displayName}...`}
                  className="w-full text-[13px] text-slate-800 bg-transparent outline-none placeholder:text-slate-400 font-medium"
                />
                {pincodeSearchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setPincodeSearchQuery('');
                      setIsPincodeDropdownOpen(false);
                    }}
                    className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors mr-1 cursor-pointer"
                    title="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsPincodeDropdownOpen(!isPincodeDropdownOpen)}
                  className="text-slate-400 hover:text-[#6366f1] p-1 transition-colors cursor-pointer"
                  title="Toggle pincodes list"
                >
                  <ChevronDown className={`w-4 h-4 transition-transform ${isPincodeDropdownOpen ? 'rotate-180 text-[#6366f1]' : ''}`} />
                </button>
              </div>

              {/* Pincode Search Results Popover */}
              {isPincodeDropdownOpen && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 p-2.5 animate-in fade-in zoom-in-95">
                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1 flex items-center justify-between border-b border-slate-100 mb-1.5">
                    <span>{pincodeSearchQuery ? 'Matching Assigned Pincodes' : `Assigned to ${activeListing.displayName}`}</span>
                    <span>{filteredPincodes.length} Pincodes</span>
                  </div>

                  <div className="flex flex-col gap-1 max-h-60 overflow-y-auto custom-scrollbar">
                    {filteredPincodes.length > 0 ? (
                      filteredPincodes.map((p) => {
                        const isSelected = selectedPincode === p.pincode;
                        const isOutletLocation = p.pincode === activeListing.pincode;
                        return (
                          <button
                            key={p.pincode}
                            type="button"
                            onClick={() => handleSelectPincode(p.pincode)}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-[12.5px] flex items-center justify-between transition-all cursor-pointer ${
                              isSelected 
                                ? 'bg-[#6366f1]/10 text-[#6366f1] font-bold border border-[#6366f1]/25' 
                                : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                            }`}
                          >
                            <div>
                              <div className="font-bold flex items-center gap-1.5">
                                <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-[#6366f1]' : 'text-slate-400'}`} />
                                <span className="text-[13px]">{p.pincode}</span>
                                <span className="text-slate-500 font-normal">({p.area})</span>
                                {isOutletLocation ? (
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                                    Base Outlet
                                  </span>
                                ) : (
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-600 border border-indigo-200">
                                    Assigned
                                  </span>
                                )}
                              </div>
                              <div className="text-[10.5px] text-slate-500 ml-5 mt-0.5">
                                {p.city}, {p.state} • <span className="font-semibold text-slate-700">{p.totalTracked} keywords tracked</span>
                              </div>
                            </div>
                            {isSelected && <Check className="w-4 h-4 text-[#6366f1] shrink-0" />}
                          </button>
                        );
                      })
                    ) : (
                      <div className="py-3 px-3 text-center text-[12px] text-slate-400">
                        No assigned pincode matches "{pincodeSearchQuery}" for this outlet
                      </div>
                    )}

                    {/* If custom query entered, allow assigning to this outlet */}
                    {pincodeSearchQuery.trim().length >= 3 && (
                      <button
                        type="button"
                        onClick={() => handleSelectCustomPincode(pincodeSearchQuery.trim())}
                        className="w-full text-left px-3.5 py-2 rounded-xl text-[12px] bg-[#6366f1]/5 hover:bg-[#6366f1]/10 text-[#6366f1] font-bold border border-[#6366f1]/20 flex items-center justify-between transition-all mt-1 cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-[#6366f1]" />
                          <span>Assign & track pincode/area <strong>"{pincodeSearchQuery.trim()}"</strong></span>
                        </div>
                        <span className="text-[10.5px] bg-white px-2 py-0.5 rounded border border-[#6366f1]/30">
                          + Assign to {activeListing.displayName}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Pincode Pills for 1-click switching (Only assigned pincodes for this outlet) */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 shrink-0 mr-1">
                Assigned:
              </span>
              {assignedPincodesList.map((p) => {
                const isSelected = selectedPincode === p.pincode;
                const isBase = p.pincode === activeListing.pincode;
                return (
                  <button
                    key={p.pincode}
                    type="button"
                    onClick={() => handleSelectPincode(p.pincode)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-[#6366f1] text-white shadow-2xs font-bold'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span>{p.pincode}</span>
                    {isBase && (
                      <span className={`text-[8.5px] px-1 py-0.2 rounded font-bold uppercase ${isSelected ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-800'}`}>
                        Base
                      </span>
                    )}
                    <span className={`text-[10px] ${isSelected ? 'text-indigo-100' : 'text-slate-400'}`}>
                      ({p.area.split('/')[0].trim().slice(0, 10)})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Structured Metadata & Context Strip (Bottom) - WITHOUT Subscription Status */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[12px] text-slate-600 font-medium pt-3.5 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/80 px-2.5 py-1 rounded-lg">
              <MapPin className="w-3.5 h-3.5 text-[#6366f1]" />
              <span>Location:</span>
              <strong className="text-slate-900">{currentPincodeObj.area}, {currentPincodeObj.city}</strong>
              <span className="text-slate-400 font-mono text-[11px]">({currentPincodeObj.pincode})</span>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/80 px-2.5 py-1 rounded-lg">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Tracked Keywords:</span>
              <strong className="text-slate-900">{currentPincodeObj.keywords.length}</strong>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/80 px-2.5 py-1 rounded-lg">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Rating:</span>
              <strong className="text-amber-600">★ {activeListing.rating}</strong>
              <span className="text-slate-400">({activeListing.reviews} reviews)</span>
            </div>
          </div>

          {/* Active Selection Summary */}
          <div className="text-[11.5px] text-slate-500 flex items-center gap-1.5">
            <span>Filtering data for:</span>
            <span className="font-bold text-slate-900">{activeListing.outletName}</span>
            <span className="text-slate-300">/</span>
            <span className="font-bold text-[#6366f1]">{currentPincodeObj.pincode}</span>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 2. SORT BY KEYWORDS CHIPS                                            */}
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

        {/* Array of Green Rounded Pill Buttons with Checkmark */}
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
      {/* 3. COMPETITORS RANKING ANALYSIS & GOOGLE VIEW                        */}
      {/* ==================================================================== */}
      <div className="bg-white border border-border-default rounded-[22px] p-6 shadow-xs flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-[19px] font-black text-text-primary tracking-tight">Competitors Ranking Analysis</h2>
            <p className="text-[12px] text-text-secondary mt-0.5">
              Showing <strong className="text-slate-900 font-bold">{keywordFilteredOutlets.length} competitors ({topSort})</strong> in Pincode <span className="font-bold text-[#6366f1]">{currentPincodeObj.pincode}</span> using keyword: <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">"{selectedKeyword}"</span>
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

            {/* Sort By Pills */}
            <div className="flex items-center gap-1 text-[12px] text-text-secondary">
              <span className="font-bold mr-1">Sort By :</span>
              {(['Top 5', 'Top 10', 'Top 15', 'Top 20'] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => {
                    setTopSort(tier);
                    triggerToast(`Filtering to ${tier} competitors for "${selectedKeyword}"`);
                  }}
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
        {/* VIEW A: COMPETITORS RANKING TABLE                                  */}
        {/* ------------------------------------------------------------------ */}
        {viewMode === 'table' ? (
          <div className="overflow-x-auto rounded-[16px] border border-border-default">
            <table className="w-full text-left text-[12.5px] border-collapse select-none">
              <thead className="bg-[#f8fafc] text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-border-default">
                <tr>
                  <th className="px-4 py-3.5 w-16 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <span>S.No.</span>
                    </div>
                  </th>
                  <th className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <span>Competitor</span>
                      <Info className="w-3 h-3 text-slate-400" />
                    </div>
                  </th>
                  <th className="px-4 py-3.5 w-44">
                    <div className="flex items-center gap-1.5">
                      <span>Rating</span>
                      <Info className="w-3 h-3 text-slate-400" />
                    </div>
                  </th>
                  <th className="px-4 py-3.5 text-center w-28">
                    <div className="flex items-center justify-center gap-1.5">
                      <span>Distance</span>
                      <Info className="w-3 h-3 text-slate-400" />
                    </div>
                  </th>
                  <th className="px-4 py-3.5 w-32 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <span>Website Link</span>
                    </div>
                  </th>
                  <th className="px-4 py-3.5 w-32 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <span>Direction</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-border-default">
                {keywordFilteredOutlets.map((outlet, idx) => (
                  <tr key={outlet.id} className={`hover:bg-slate-50/70 transition-colors ${outlet.isYou ? 'bg-indigo-50/20' : ''}`}>
                    {/* S.No. Serial Number */}
                    <td className="px-4 py-3.5 align-middle text-center">
                      <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-[12px] flex items-center justify-center font-mono border border-slate-200/80 mx-auto">
                        {idx + 1}
                      </span>
                    </td>

                    {/* Competitor details */}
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

                    {/* Rating & Reviews */}
                    <td className="px-4 py-3.5 align-middle">
                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-1.5 font-bold text-slate-800">
                          <span className="text-[13px] font-black">{outlet.rating.toFixed(1)}</span>
                          <div className="flex text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-3.5 h-3.5 ${i < Math.floor(outlet.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} 
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-[11px] text-slate-400 font-medium">({outlet.reviews.toLocaleString()} reviews)</span>
                      </div>
                    </td>

                    {/* Distance */}
                    <td className="px-4 py-3.5 align-middle text-center font-bold text-slate-700 font-mono">
                      {outlet.distance}
                    </td>

                    {/* Website Link */}
                    <td className="px-4 py-3.5 align-middle text-center">
                      <a
                        href={outlet.websiteUrl || `https://www.google.com/search?q=${encodeURIComponent(outlet.name + ' ' + currentPincodeObj.city)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-blue-50/70 hover:border-blue-300 text-slate-700 hover:text-[#1a73e8] text-[11.5px] font-bold shadow-2xs transition-all cursor-pointer group whitespace-nowrap"
                        title={`Visit website of ${outlet.name}`}
                      >
                        <Globe className="w-3.5 h-3.5 text-[#1a73e8] group-hover:scale-110 transition-transform" />
                        <span>Website</span>
                        <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-[#1a73e8]" />
                      </a>
                    </td>

                    {/* Direction */}
                    <td className="px-4 py-3.5 align-middle text-center">
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(outlet.name + ', ' + (outlet.address || currentPincodeObj.area + ', ' + currentPincodeObj.city))}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-emerald-50/70 hover:border-emerald-300 text-slate-700 hover:text-emerald-700 text-[11.5px] font-bold shadow-2xs transition-all cursor-pointer group whitespace-nowrap"
                        title={`Get directions to ${outlet.name}`}
                      >
                        <Navigation className="w-3.5 h-3.5 text-emerald-600 group-hover:scale-110 transition-transform" />
                        <span>Direction</span>
                        <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-emerald-700" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* ------------------------------------------------------------------ */
          /* VIEW B: GOOGLE LOCAL 3-PACK / SEARCH VIEW                          */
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
                  className={`bg-white border rounded-2xl p-4 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-3 relative ${
                    outlet.isYou ? 'border-[#6366f1]/40 ring-1 ring-[#6366f1]/20' : 'border-slate-200'
                  }`}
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
      {/* 4. INSPECTED COMPETITOR GOOGLE PROFILE MODAL                         */}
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
                <div className="flex items-center gap-2 mt-1">
                  <h2 className="text-[20px] font-black text-slate-900">{inspectedOutlet.name}</h2>
                  {inspectedOutlet.isYou && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-black text-white bg-[#5b21b6] uppercase">
                      You
                    </span>
                  )}
                </div>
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
                <span className="text-slate-500">{inspectedOutlet.distance} from location</span>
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
                className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-[12px] font-bold hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  triggerToast(`Exporting competitor intelligence report for ${inspectedOutlet.name}...`);
                  setInspectedOutlet(null);
                }}
                className="px-4 py-2 rounded-xl bg-[#6366f1] text-white text-[12px] font-bold hover:bg-[#4f46e5] shadow-xs cursor-pointer"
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
