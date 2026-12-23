import React, { useMemo, useRef, useState } from 'react';
import {
  BadgeCheck,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Filter,
  Globe,
  Info,
  Layers,
  MoreHorizontal,
  Play,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';

type AdPlatform = 'Facebook' | 'Instagram' | 'Audience Network' | 'Messenger';
type AdMediaType = 'Image' | 'Video' | 'Carousel';

interface AdVersion {
  id: string;
  body: string;
  headline: string;
  caption: string;
  ctaLabel: string;
  mediaUrl: string;
  carouselUrls?: string[];
  videoDuration?: string;
}

interface CompetitorAdItem {
  id: string;
  libraryId: string;
  advertiserId: string;
  advertiserName: string;
  advertiserCategory: string;
  location: string;
  category: string;
  status: 'Active' | 'Inactive';
  startedRunning: string;
  startedTimestamp: number;
  endedOn?: string;
  platforms: AdPlatform[];
  mediaType: AdMediaType;
  language: 'English' | 'Hindi' | 'Spanish';
  transparencyByLocation: boolean;
  impressionsEstimate: number;
  impressionsLabel: string;
  spendLabel: string;
  audienceReachLabel: string;
  domain: string;
  landingUrl: string;
  topRegions: { name: string; pct: number }[];
  demographics: { group: string; pct: number }[];
  versions: AdVersion[];
}

interface CompetitorAdvertiser {
  id: string;
  name: string;
  handle: string;
  category: string;
  primaryLocation: string;
  verified: boolean;
  initials: string;
  avatarBg: string;
  pageId: string;
  createdDate: string;
  pageHistoryNote: string;
  regionalPages: {
    id: string;
    name: string;
    category: string;
    location: string;
    initials: string;
    avatarBg: string;
    targetAdvertiserId: string;
  }[];
}

const LOCATIONS = [
  'India',
  'All locations',
  'United States',
  'United Kingdom',
  'United Arab Emirates',
  'Germany',
  'South Africa',
  'Italy',
] as const;

const AD_CATEGORIES = [
  'All ads',
  'Automotive & Mobility',
  'Retail & E-commerce',
  'Issues, elections or politics',
  'Housing',
  'Employment',
  'Financial products and services',
] as const;

const ADVERTISERS: CompetitorAdvertiser[] = [
  {
    id: 'adv-ktm',
    name: 'KTM India',
    handle: '@ktmindiaofficial',
    category: 'Motorcycle brand',
    primaryLocation: 'India',
    verified: true,
    initials: 'KT',
    avatarBg: 'bg-orange-600 text-white',
    pageId: '184290471220319',
    createdDate: '12 March 2013',
    pageHistoryNote: 'Page name unchanged since creation',
    regionalPages: [
      { id: 'reg-1', name: 'KTM India', category: 'Motorcycle brand', location: 'Maharashtra & West', initials: 'KT', avatarBg: 'bg-orange-600 text-white', targetAdvertiserId: 'adv-ktm' },
      { id: 'reg-2', name: 'Bajaj Auto', category: 'Automotive manufacturer', location: 'India', initials: 'BA', avatarBg: 'bg-blue-700 text-white', targetAdvertiserId: 'adv-bajaj' },
      { id: 'reg-3', name: 'Triumph India', category: 'Motorcycle manufacturer', location: 'India & UK', initials: 'TR', avatarBg: 'bg-slate-900 text-white', targetAdvertiserId: 'adv-triumph' },
      { id: 'reg-4', name: 'Royal Enfield', category: 'Motorcycles', location: 'India', initials: 'RE', avatarBg: 'bg-amber-800 text-white', targetAdvertiserId: 'adv-re' },
      { id: 'reg-5', name: 'PUMA', category: 'Clothing (brand)', location: 'India & Global', initials: 'PM', avatarBg: 'bg-zinc-900 text-white', targetAdvertiserId: 'adv-puma' },
    ],
  },
  {
    id: 'adv-puma',
    name: 'PUMA',
    handle: '@pumaindia',
    category: 'Clothing (brand)',
    primaryLocation: 'India',
    verified: true,
    initials: 'PM',
    avatarBg: 'bg-zinc-900 text-white',
    pageId: '104928172635412',
    createdDate: '04 August 2011',
    pageHistoryNote: 'Consolidated regional verified storefront in 2022',
    regionalPages: [
      { id: 'puma-1', name: 'PUMA', category: 'Clothing (brand)', location: 'Armenia and other loc...', initials: 'PM', avatarBg: 'bg-zinc-900 text-white', targetAdvertiserId: 'adv-puma' },
      { id: 'puma-2', name: 'PUMA', category: 'Clothing (brand)', location: 'South Africa', initials: 'PM', avatarBg: 'bg-rose-700 text-white', targetAdvertiserId: 'adv-puma' },
      { id: 'puma-3', name: 'PUMA', category: 'Clothing (brand)', location: 'Italy', initials: 'PM', avatarBg: 'bg-zinc-900 text-white', targetAdvertiserId: 'adv-puma' },
      { id: 'puma-4', name: 'PUMA', category: 'Clothing (brand)', location: 'Ireland and other loc...', initials: 'PM', avatarBg: 'bg-zinc-900 text-white', targetAdvertiserId: 'adv-puma' },
      { id: 'puma-5', name: 'KTM India', category: 'Motorcycle brand', location: 'India', initials: 'KT', avatarBg: 'bg-orange-600 text-white', targetAdvertiserId: 'adv-ktm' },
    ],
  },
  {
    id: 'adv-bajaj',
    name: 'Bajaj Auto',
    handle: '@bajajauto',
    category: 'Automotive manufacturer',
    primaryLocation: 'India',
    verified: true,
    initials: 'BA',
    avatarBg: 'bg-blue-700 text-white',
    pageId: '291840192837465',
    createdDate: '19 January 2012',
    pageHistoryNote: 'Verified brand account managed from Pune, India',
    regionalPages: [
      { id: 'baj-1', name: 'Bajaj Auto', category: 'Automotive manufacturer', location: 'Pune & Maharashtra', initials: 'BA', avatarBg: 'bg-blue-700 text-white', targetAdvertiserId: 'adv-bajaj' },
      { id: 'baj-2', name: 'KTM India', category: 'Motorcycle brand', location: 'India', initials: 'KT', avatarBg: 'bg-orange-600 text-white', targetAdvertiserId: 'adv-ktm' },
      { id: 'baj-3', name: 'Royal Enfield', category: 'Motorcycles', location: 'India', initials: 'RE', avatarBg: 'bg-amber-800 text-white', targetAdvertiserId: 'adv-re' },
      { id: 'baj-4', name: 'Triumph India', category: 'Motorcycle manufacturer', location: 'India', initials: 'TR', avatarBg: 'bg-slate-900 text-white', targetAdvertiserId: 'adv-triumph' },
    ],
  },
  {
    id: 'adv-triumph',
    name: 'Triumph India',
    handle: '@indiatriumph',
    category: 'Motorcycle manufacturer',
    primaryLocation: 'India',
    verified: true,
    initials: 'TR',
    avatarBg: 'bg-slate-900 text-white',
    pageId: '449102938475610',
    createdDate: '27 November 2013',
    pageHistoryNote: 'Official Triumph Motorcycles distributor page',
    regionalPages: [
      { id: 'tri-1', name: 'Triumph India', category: 'Motorcycle manufacturer', location: 'India', initials: 'TR', avatarBg: 'bg-slate-900 text-white', targetAdvertiserId: 'adv-triumph' },
      { id: 'tri-2', name: 'KTM India', category: 'Motorcycle brand', location: 'India', initials: 'KT', avatarBg: 'bg-orange-600 text-white', targetAdvertiserId: 'adv-ktm' },
      { id: 'tri-3', name: 'Royal Enfield', category: 'Motorcycles', location: 'India & UK', initials: 'RE', avatarBg: 'bg-amber-800 text-white', targetAdvertiserId: 'adv-re' },
    ],
  },
  {
    id: 'adv-re',
    name: 'Royal Enfield',
    handle: '@royalenfield',
    category: 'Motorcycles',
    primaryLocation: 'India',
    verified: true,
    initials: 'RE',
    avatarBg: 'bg-amber-800 text-white',
    pageId: '551920192837102',
    createdDate: '10 May 2010',
    pageHistoryNote: 'Global flagship motorcycle brand page',
    regionalPages: [
      { id: 're-1', name: 'Royal Enfield', category: 'Motorcycles', location: 'India', initials: 'RE', avatarBg: 'bg-amber-800 text-white', targetAdvertiserId: 'adv-re' },
      { id: 're-2', name: 'Triumph India', category: 'Motorcycle manufacturer', location: 'India', initials: 'TR', avatarBg: 'bg-slate-900 text-white', targetAdvertiserId: 'adv-triumph' },
      { id: 're-3', name: 'KTM India', category: 'Motorcycle brand', location: 'India', initials: 'KT', avatarBg: 'bg-orange-600 text-white', targetAdvertiserId: 'adv-ktm' },
    ],
  },
];

const COMPETITOR_ADS: CompetitorAdItem[] = [
  {
    id: 'ad-ktm-1',
    libraryId: '1254618412894155',
    advertiserId: 'adv-ktm',
    advertiserName: 'KTM India',
    advertiserCategory: 'Motorcycle brand',
    location: 'India',
    category: 'Automotive & Mobility',
    status: 'Active',
    startedRunning: '16 Mar 2026',
    startedTimestamp: new Date('2026-03-16').getTime(),
    platforms: ['Facebook', 'Instagram', 'Audience Network', 'Messenger'],
    mediaType: 'Image',
    language: 'English',
    transparencyByLocation: false,
    impressionsEstimate: 485000,
    impressionsLabel: '450K – 500K',
    spendLabel: '₹2.5L – ₹3.0L',
    audienceReachLabel: '18 – 44 yrs • Urban & Tier-1',
    domain: 'KTMINDIA.COM',
    landingUrl: 'https://www.ktmindia.com/ktm-bikes/naked-bike/ktm-390-duke',
    topRegions: [
      { name: 'Maharashtra', pct: 28 },
      { name: 'Karnataka', pct: 22 },
      { name: 'Delhi NCR', pct: 18 },
      { name: 'Tamil Nadu', pct: 14 },
    ],
    demographics: [
      { group: 'Men 18–24', pct: 39 },
      { group: 'Men 25–34', pct: 41 },
      { group: 'Men 35–44', pct: 12 },
      { group: 'Women 18–34', pct: 8 },
    ],
    versions: [
      {
        id: 'v1',
        body: 'Built for corner carving. Experience the all-new KTM 390 DUKE with Cornering MTC, Quickshifter+ and 5" TFT display.',
        headline: 'Book Your 390 DUKE Test Ride',
        caption: 'Low down payment starting ₹19,999* at nearby showrooms',
        ctaLabel: 'Learn More',
        mediaUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=900',
      },
      {
        id: 'v2',
        body: 'Ready to Race on every city turn. Visit your nearest KTM dealership for an exclusive weekend track preview.',
        headline: 'Experience Pure Cornering Precision',
        caption: 'Instant exchange bonus on two-wheelers this month',
        ctaLabel: 'Book Test Ride',
        mediaUrl: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=900',
      },
    ],
  },
  {
    id: 'ad-ktm-2',
    libraryId: '2452475515562913',
    advertiserId: 'adv-ktm',
    advertiserName: 'KTM India',
    advertiserCategory: 'Motorcycle brand',
    location: 'India',
    category: 'Automotive & Mobility',
    status: 'Active',
    startedRunning: '23 Nov 2026',
    startedTimestamp: new Date('2026-11-23').getTime(),
    platforms: ['Facebook', 'Instagram'],
    mediaType: 'Carousel',
    language: 'English',
    transparencyByLocation: true,
    impressionsEstimate: 310000,
    impressionsLabel: '300K – 350K',
    spendLabel: '₹1.8L – ₹2.2L',
    audienceReachLabel: '21 – 44 yrs • Pan-India',
    domain: 'KTMINDIA.COM/ADVENTURE',
    landingUrl: 'https://www.ktmindia.com/ktm-bikes/travel/ktm-390-adventure',
    topRegions: [
      { name: 'Karnataka', pct: 26 },
      { name: 'Maharashtra', pct: 24 },
      { name: 'Himachal & Uttarakhand', pct: 19 },
      { name: 'Kerala', pct: 15 },
    ],
    demographics: [
      { group: 'Men 25–34', pct: 46 },
      { group: 'Men 35–44', pct: 26 },
      { group: 'Men 18–24', pct: 19 },
      { group: 'Women 25–34', pct: 9 },
    ],
    versions: [
      {
        id: 'v1',
        body: 'Make trail exploration effortless. Discover the KTM Adventure range with WP APEX suspension and Offroad ABS.',
        headline: 'Explore KTM Adventure Range',
        caption: 'Guided weekend trail rides across 18 cities',
        ctaLabel: 'Learn More',
        mediaUrl: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&q=80&w=900',
        carouselUrls: [
          'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&q=80&w=900',
          'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=900',
          'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=900',
        ],
      },
    ],
  },
  {
    id: 'ad-ktm-3',
    libraryId: '1675838793994063',
    advertiserId: 'adv-ktm',
    advertiserName: 'KTM India',
    advertiserCategory: 'Motorcycle brand',
    location: 'India',
    category: 'Automotive & Mobility',
    status: 'Active',
    startedRunning: '10 Dec 2026',
    startedTimestamp: new Date('2026-12-10').getTime(),
    platforms: ['Instagram'],
    mediaType: 'Video',
    language: 'Hindi',
    transparencyByLocation: true,
    impressionsEstimate: 620000,
    impressionsLabel: '600K – 700K',
    spendLabel: '₹3.2L – ₹3.8L',
    audienceReachLabel: '18 – 34 yrs • Youth Metro',
    domain: 'KTMINDIA.COM/OFFERS',
    landingUrl: 'https://www.ktmindia.com/offers',
    topRegions: [
      { name: 'Delhi NCR', pct: 29 },
      { name: 'Punjab', pct: 21 },
      { name: 'Gujarat', pct: 18 },
      { name: 'Rajasthan', pct: 16 },
    ],
    demographics: [
      { group: 'Men 18–24', pct: 48 },
      { group: 'Men 25–34', pct: 37 },
      { group: 'Women 18–24', pct: 9 },
      { group: 'Men 35–44', pct: 6 },
    ],
    versions: [
      {
        id: 'v1',
        body: 'Year-end Pro-XP Upgrade Benefits up to ₹15,000* + complimentary 5-year extended warranty on select KTM Duke & RC models.',
        headline: 'Unlock Year-End Ownership Benefits',
        caption: 'Limited period December showroom showcase',
        ctaLabel: 'Get Offer',
        mediaUrl: 'https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&q=80&w=900',
        videoDuration: '0:24',
      },
      {
        id: 'v2',
        body: 'Zero processing fee & instant approval on KTM finance schemes across 400+ dealerships.',
        headline: 'Ride Home Your KTM Today',
        caption: 'Fast-track showroom delivery available',
        ctaLabel: 'Learn More',
        mediaUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=900',
        videoDuration: '0:18',
      },
    ],
  },
  {
    id: 'ad-ktm-4',
    libraryId: '998120384716502',
    advertiserId: 'adv-ktm',
    advertiserName: 'KTM India',
    advertiserCategory: 'Motorcycle brand',
    location: 'India',
    category: 'Automotive & Mobility',
    status: 'Inactive',
    startedRunning: '04 Aug 2026',
    startedTimestamp: new Date('2026-08-04').getTime(),
    endedOn: '30 Sep 2026',
    platforms: ['Facebook', 'Instagram'],
    mediaType: 'Image',
    language: 'English',
    transparencyByLocation: false,
    impressionsEstimate: 195000,
    impressionsLabel: '180K – 210K',
    spendLabel: '₹95K – ₹1.2L',
    audienceReachLabel: '18 – 34 yrs • South Zone',
    domain: 'KTMINDIA.COM/TRACKDAY',
    landingUrl: 'https://www.ktmindia.com/pro-xp',
    topRegions: [
      { name: 'Tamil Nadu', pct: 34 },
      { name: 'Karnataka', pct: 31 },
      { name: 'Telangana', pct: 20 },
      { name: 'Kerala', pct: 15 },
    ],
    demographics: [
      { group: 'Men 18–24', pct: 44 },
      { group: 'Men 25–34', pct: 42 },
      { group: 'Men 35–44', pct: 10 },
      { group: 'Women 18–34', pct: 4 },
    ],
    versions: [
      {
        id: 'v1',
        body: 'FMSCI certified instructors, telemetry feedback & full paddock access. Register for KTM Track Day Chennai.',
        headline: 'Register for KTM Track Day',
        caption: 'Limited slots for RC 390 & 200 owners',
        ctaLabel: 'Learn More',
        mediaUrl: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=900',
      },
    ],
  },
  {
    id: 'ad-puma-1',
    libraryId: '1254618412894155',
    advertiserId: 'adv-puma',
    advertiserName: 'PUMA',
    advertiserCategory: 'Clothing (brand)',
    location: 'India',
    category: 'Retail & E-commerce',
    status: 'Active',
    startedRunning: '16 Mar 2026',
    startedTimestamp: new Date('2026-03-16').getTime(),
    platforms: ['Facebook', 'Instagram', 'Audience Network', 'Messenger'],
    mediaType: 'Image',
    language: 'English',
    transparencyByLocation: false,
    impressionsEstimate: 840000,
    impressionsLabel: '800K – 900K',
    spendLabel: '₹4.5L – ₹5.5L',
    audienceReachLabel: '18 – 35 yrs • Pan-India',
    domain: 'IN.PUMA.COM',
    landingUrl: 'https://in.puma.com/in/en/collections',
    topRegions: [
      { name: 'Maharashtra', pct: 27 },
      { name: 'Delhi NCR', pct: 23 },
      { name: 'Karnataka', pct: 19 },
      { name: 'West Bengal', pct: 12 },
    ],
    demographics: [
      { group: 'Men 18–24', pct: 32 },
      { group: 'Women 18–24', pct: 27 },
      { group: 'Men 25–34', pct: 24 },
      { group: 'Women 25–34', pct: 17 },
    ],
    versions: [
      {
        id: 'v1',
        body: 'Get the Latest in Performance & Lifestyle. Shop New PUMA Motorsport & Training Collections Now.',
        headline: 'New Season Performance Gear',
        caption: 'Free express shipping on orders over ₹1,999',
        ctaLabel: 'Shop Now',
        mediaUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=900',
      },
      {
        id: 'v2',
        body: 'Step out in classic motorsport silhouettes built for everyday comfort.',
        headline: 'Shop PUMA Classics',
        caption: 'Exclusive online & outlet drops',
        ctaLabel: 'Learn More',
        mediaUrl: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=900',
      },
    ],
  },
  {
    id: 'ad-puma-2',
    libraryId: '2452475515562913',
    advertiserId: 'adv-puma',
    advertiserName: 'PUMA',
    advertiserCategory: 'Clothing (brand)',
    location: 'India',
    category: 'Retail & E-commerce',
    status: 'Active',
    startedRunning: '23 Nov 2026',
    startedTimestamp: new Date('2026-11-23').getTime(),
    platforms: ['Facebook', 'Instagram'],
    mediaType: 'Image',
    language: 'English',
    transparencyByLocation: false,
    impressionsEstimate: 540000,
    impressionsLabel: '500K – 600K',
    spendLabel: '₹2.8L – ₹3.4L',
    audienceReachLabel: '18 – 44 yrs • Metro Cities',
    domain: 'PUMA.COM/OUTLETS',
    landingUrl: 'https://in.puma.com/store-locator',
    topRegions: [
      { name: 'Delhi NCR', pct: 28 },
      { name: 'Maharashtra', pct: 25 },
      { name: 'Karnataka', pct: 22 },
      { name: 'Telangana', pct: 15 },
    ],
    demographics: [
      { group: 'Women 25–34', pct: 31 },
      { group: 'Men 25–34', pct: 30 },
      { group: 'Women 18–24', pct: 21 },
      { group: 'Men 18–24', pct: 18 },
    ],
    versions: [
      {
        id: 'v1',
        body: 'Make holiday gifting easy. Shop a PUMA outlet near you for curated footwear and apparel sets.',
        headline: 'Gift PUMA Classics',
        caption: 'Up to 40% off festive gift bundles in store',
        ctaLabel: 'Learn More',
        mediaUrl: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=900',
      },
      {
        id: 'v2',
        body: 'Find your nearest PUMA flagship store and explore holiday exclusive sneakers.',
        headline: 'Visit PUMA Outlets Nearby',
        caption: 'Same-day store pickup available',
        ctaLabel: 'Learn More',
        mediaUrl: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&q=80&w=900',
      },
    ],
  },
  {
    id: 'ad-puma-3',
    libraryId: '1675838793994063',
    advertiserId: 'adv-puma',
    advertiserName: 'PUMA',
    advertiserCategory: 'Clothing (brand)',
    location: 'United States',
    category: 'Retail & E-commerce',
    status: 'Active',
    startedRunning: '10 Dec 2026',
    startedTimestamp: new Date('2026-12-10').getTime(),
    platforms: ['Instagram'],
    mediaType: 'Video',
    language: 'Spanish',
    transparencyByLocation: true,
    impressionsEstimate: 410000,
    impressionsLabel: '400K – 450K',
    spendLabel: '₹2.0L – ₹2.5L',
    audienceReachLabel: '18 – 34 yrs • Bilingual',
    domain: 'US.PUMA.COM',
    landingUrl: 'https://us.puma.com/sale',
    topRegions: [
      { name: 'California', pct: 32 },
      { name: 'Texas', pct: 26 },
      { name: 'Florida', pct: 24 },
      { name: 'New York', pct: 18 },
    ],
    demographics: [
      { group: 'Women 18–24', pct: 34 },
      { group: 'Men 18–24', pct: 28 },
      { group: 'Women 25–34', pct: 22 },
      { group: 'Men 25–34', pct: 16 },
    ],
    versions: [
      {
        id: 'v1',
        body: 'Disfruta hasta un 50% de descuento extra en estilos seleccionados de temporada.',
        headline: 'Hasta un 50% de descuento extra',
        caption: 'Mira cómo llegar a tu tienda más cercana',
        ctaLabel: 'Learn More',
        mediaUrl: 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=900',
        videoDuration: '0:15',
      },
    ],
  },
  {
    id: 'ad-bajaj-1',
    libraryId: '774129048120394',
    advertiserId: 'adv-bajaj',
    advertiserName: 'Bajaj Auto',
    advertiserCategory: 'Automotive manufacturer',
    location: 'India',
    category: 'Automotive & Mobility',
    status: 'Active',
    startedRunning: '05 Dec 2026',
    startedTimestamp: new Date('2026-12-05').getTime(),
    platforms: ['Facebook', 'Instagram', 'Audience Network'],
    mediaType: 'Carousel',
    language: 'English',
    transparencyByLocation: true,
    impressionsEstimate: 710000,
    impressionsLabel: '700K – 800K',
    spendLabel: '₹3.9L – ₹4.5L',
    audienceReachLabel: '21 – 49 yrs • Urban India',
    domain: 'BAJAJAUTO.COM/CHETAK',
    landingUrl: 'https://www.chetak.com/',
    topRegions: [
      { name: 'Maharashtra', pct: 31 },
      { name: 'Karnataka', pct: 24 },
      { name: 'Gujarat', pct: 20 },
      { name: 'Delhi NCR', pct: 15 },
    ],
    demographics: [
      { group: 'Men 25–34', pct: 36 },
      { group: 'Men 35–44', pct: 29 },
      { group: 'Women 25–34', pct: 21 },
      { group: 'Women 35–44', pct: 14 },
    ],
    versions: [
      {
        id: 'v1',
        body: 'Solid metal body. 153 km* certified range. Experience the all-new Chetak electric scooter with sequential turn indicators.',
        headline: 'Lifeproof Metal Body Electric',
        caption: 'Book online for ₹2,000 at your nearby showroom',
        ctaLabel: 'Book Now',
        mediaUrl: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=900',
        carouselUrls: [
          'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=900',
          'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=900',
        ],
      },
    ],
  },
  {
    id: 'ad-triumph-1',
    libraryId: '883019284756129',
    advertiserId: 'adv-triumph',
    advertiserName: 'Triumph India',
    advertiserCategory: 'Motorcycle manufacturer',
    location: 'India',
    category: 'Automotive & Mobility',
    status: 'Active',
    startedRunning: '11 Nov 2026',
    startedTimestamp: new Date('2026-11-11').getTime(),
    platforms: ['Facebook', 'Instagram'],
    mediaType: 'Image',
    language: 'English',
    transparencyByLocation: true,
    impressionsEstimate: 365000,
    impressionsLabel: '350K – 400K',
    spendLabel: '₹2.1L – ₹2.6L',
    audienceReachLabel: '24 – 45 yrs • Tier-1 & Tier-2',
    domain: 'TRIUMPHMOTORCYCLES.IN',
    landingUrl: 'https://www.triumphmotorcycles.in/motorcycles/classic/speed-400',
    topRegions: [
      { name: 'Karnataka', pct: 28 },
      { name: 'Maharashtra', pct: 26 },
      { name: 'Delhi NCR', pct: 21 },
      { name: 'Assam & North East', pct: 12 },
    ],
    demographics: [
      { group: 'Men 25–34', pct: 44 },
      { group: 'Men 35–44', pct: 32 },
      { group: 'Men 18–24', pct: 15 },
      { group: 'Women 25–34', pct: 9 },
    ],
    versions: [
      {
        id: 'v1',
        body: 'Iconic Triumph DNA meets class-leading torque. Test ride the Speed 400 & Scrambler 400 X at your nearest Triumph World showroom.',
        headline: 'Triumph Speed 400 — Born From A Legend',
        caption: '10,000 km / 1-year service interval',
        ctaLabel: 'Book Test Ride',
        mediaUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=900',
      },
    ],
  },
  {
    id: 'ad-re-1',
    libraryId: '910293847561029',
    advertiserId: 'adv-re',
    advertiserName: 'Royal Enfield',
    advertiserCategory: 'Motorcycles',
    location: 'India',
    category: 'Automotive & Mobility',
    status: 'Active',
    startedRunning: '01 Dec 2026',
    startedTimestamp: new Date('2026-12-01').getTime(),
    platforms: ['Facebook', 'Instagram', 'Audience Network'],
    mediaType: 'Video',
    language: 'English',
    transparencyByLocation: true,
    impressionsEstimate: 790000,
    impressionsLabel: '750K – 850K',
    spendLabel: '₹4.1L – ₹4.9L',
    audienceReachLabel: '22 – 48 yrs • Pan-India',
    domain: 'ROYALENFIELD.COM',
    landingUrl: 'https://www.royalenfield.com/in/en/motorcycles/himalayan/',
    topRegions: [
      { name: 'Maharashtra', pct: 24 },
      { name: 'Tamil Nadu', pct: 22 },
      { name: 'Delhi NCR', pct: 20 },
      { name: 'Karnataka', pct: 18 },
    ],
    demographics: [
      { group: 'Men 25–34', pct: 43 },
      { group: 'Men 35–44', pct: 28 },
      { group: 'Men 18–24', pct: 18 },
      { group: 'Women 25–34', pct: 11 },
    ],
    versions: [
      {
        id: 'v1',
        body: 'Built for all roads. Built for no roads. Configure the Himalayan 450 with Tripper Dash navigation and Sherpa 450 engine.',
        headline: 'Explore Himalayan 450',
        caption: 'Schedule a showroom test ride today',
        ctaLabel: 'Learn More',
        mediaUrl: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=900',
        videoDuration: '0:30',
      },
    ],
  },
];

function PlatformBadge({ platform }: { platform: AdPlatform }) {
  const shortMap: Record<AdPlatform, { letter: string; title: string; cls: string }> = {
    Facebook: { letter: 'f', title: 'Facebook', cls: 'bg-slate-800 text-white' },
    Instagram: { letter: 'ig', title: 'Instagram', cls: 'bg-slate-700 text-white' },
    'Audience Network': { letter: 'AN', title: 'Audience Network', cls: 'bg-slate-600 text-white' },
    Messenger: { letter: 'm', title: 'Messenger', cls: 'bg-slate-700 text-white' },
  };
  const cfg = shortMap[platform];
  return (
    <span
      title={cfg.title}
      className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[9px] font-bold tracking-tight ${cfg.cls}`}
    >
      {cfg.letter}
    </span>
  );
}

export function CampnexView({
  onShowToast,
}: {
  selectedAccount?: string;
  onShowToast?: (message: string, type?: 'success' | 'info' | 'error') => void;
}) {
  // Top Search Bar states (nothing selected by default until user searches)
  const [selectedLocation, setSelectedLocation] = useState<string>('India');
  const [selectedCategory, setSelectedCategory] = useState<string>('All ads');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAutocomplete, setShowAutocomplete] = useState<boolean>(false);
  const [activeAdvertiserId, setActiveAdvertiserId] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [searchHistory, setSearchHistory] = useState<
    Array<{ id: string; query: string; advertiserId?: string; subtitle: string; timeLabel: string }>
  >(() => {
    const defaults = [
      { id: 'hist-ktm', query: 'KTM India', advertiserId: 'adv-ktm', subtitle: 'Motorcycle brand • India', timeLabel: 'Recent search' },
      { id: 'hist-puma', query: 'PUMA', advertiserId: 'adv-puma', subtitle: 'Clothing (brand) • India', timeLabel: 'Recent search' },
      { id: 'hist-bajaj', query: 'Bajaj Auto', advertiserId: 'adv-bajaj', subtitle: 'Automotive manufacturer • India', timeLabel: 'Recent search' },
    ];
    try {
      const saved = window.localStorage.getItem('campnex_search_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return defaults;
  });

  // Sub-tabs & Secondary Filters (matches Meta Ad Library results toolbar)
  const [librarySubTab, setLibrarySubTab] = useState<'ads' | 'about'>('ads');
  const [inlineKeyword, setInlineKeyword] = useState<string>('');
  const [activeStatusFilter, setActiveStatusFilter] = useState<'Active' | 'Inactive' | 'All'>('Active');
  const [platformFilter, setPlatformFilter] = useState<AdPlatform[]>([]);
  const [mediaFilter, setMediaFilter] = useState<'All' | AdMediaType>('All');
  const [languageFilter, setLanguageFilter] = useState<'All' | 'English' | 'Hindi' | 'Spanish'>('All');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'impressions'>('impressions');

  // UI overlays & per-card states
  const [showSearchTipsModal, setShowSearchTipsModal] = useState(false);
  const [showFiltersModal, setShowFiltersModal] = useState(false);
  const [selectedAdDetail, setSelectedAdDetail] = useState<CompetitorAdItem | null>(null);
  const [modalVersionIdx, setModalVersionIdx] = useState(0);
  const [openMenuAdId, setOpenMenuAdId] = useState<string | null>(null);
  const [carouselSlideByAd, setCarouselSlideByAd] = useState<Record<string, number>>({});
  const [savedAdIds, setSavedAdIds] = useState<string[]>([]);
  const regionalScrollRef = useRef<HTMLDivElement>(null);

  const activeAdvertiser = useMemo(
    () => ADVERTISERS.find((a) => a.id === activeAdvertiserId) || null,
    [activeAdvertiserId]
  );

  const matchingAdvertisers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ADVERTISERS;
    return ADVERTISERS.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.handle.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredAds = useMemo(() => {
    const topQ = searchQuery.trim().toLowerCase();
    const innerQ = inlineKeyword.trim().toLowerCase();

    const list = COMPETITOR_ADS.filter((ad) => {
      if (selectedLocation !== 'All locations' && ad.location !== selectedLocation) {
        // Keep Indian ads visible when searching specific global brands if exact match, else enforce location
        if (!activeAdvertiserId || ad.advertiserId !== activeAdvertiserId) return false;
      }
      if (selectedCategory !== 'All ads' && ad.category !== selectedCategory) {
        return false;
      }
      if (activeAdvertiserId) {
        if (ad.advertiserId !== activeAdvertiserId) return false;
      } else if (topQ) {
        const matchesTop =
          ad.advertiserName.toLowerCase().includes(topQ) ||
          ad.libraryId.includes(topQ) ||
          ad.domain.toLowerCase().includes(topQ) ||
          ad.versions.some(
            (v) =>
              v.body.toLowerCase().includes(topQ) ||
              v.headline.toLowerCase().includes(topQ) ||
              v.caption.toLowerCase().includes(topQ)
          );
        if (!matchesTop) return false;
      }

      if (activeStatusFilter !== 'All' && ad.status !== activeStatusFilter) return false;
      if (platformFilter.length > 0 && !platformFilter.some((p) => ad.platforms.includes(p))) {
        return false;
      }
      if (mediaFilter !== 'All' && ad.mediaType !== mediaFilter) return false;
      if (languageFilter !== 'All' && ad.language !== languageFilter) return false;

      if (innerQ) {
        const matchesInner =
          ad.libraryId.includes(innerQ) ||
          ad.domain.toLowerCase().includes(innerQ) ||
          ad.versions.some(
            (v) =>
              v.body.toLowerCase().includes(innerQ) ||
              v.headline.toLowerCase().includes(innerQ) ||
              v.caption.toLowerCase().includes(innerQ) ||
              v.ctaLabel.toLowerCase().includes(innerQ)
          );
        if (!matchesInner) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'newest') return b.startedTimestamp - a.startedTimestamp;
      if (sortBy === 'oldest') return a.startedTimestamp - b.startedTimestamp;
      return b.impressionsEstimate - a.impressionsEstimate;
    });
  }, [
    selectedLocation,
    selectedCategory,
    searchQuery,
    activeAdvertiserId,
    inlineKeyword,
    activeStatusFilter,
    platformFilter,
    mediaFilter,
    languageFilter,
    sortBy,
  ]);

  const recordSearchHistory = (query: string, adv?: CompetitorAdvertiser) => {
    const clean = query.trim();
    if (!clean) return;
    const entry = {
      id: adv ? `hist-${adv.id}` : `hist-${clean.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      query: adv ? adv.name : clean,
      advertiserId: adv?.id,
      subtitle: adv ? `${adv.category} • ${adv.primaryLocation}` : `Keyword search • ${selectedLocation}`,
      timeLabel: 'Just now',
    };
    setSearchHistory((prev) => {
      const next = [entry, ...prev.filter((item) => item.query.toLowerCase() !== entry.query.toLowerCase())].slice(0, 8);
      try {
        window.localStorage.setItem('campnex_search_history', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleSelectAdvertiser = (adv: CompetitorAdvertiser) => {
    setActiveAdvertiserId(adv.id);
    setSearchQuery(adv.name);
    setHasSearched(true);
    setLibrarySubTab('ads');
    setShowAutocomplete(false);
    recordSearchHistory(adv.name, adv);
  };

  const handleRunTextSearch = (rawQuery: string) => {
    const q = rawQuery.trim();
    if (!q) return;
    const exactAdv = ADVERTISERS.find(
      (a) => a.name.toLowerCase() === q.toLowerCase() || a.handle.toLowerCase() === q.toLowerCase()
    );
    if (exactAdv) {
      handleSelectAdvertiser(exactAdv);
      return;
    }
    setActiveAdvertiserId(null);
    setSearchQuery(q);
    setHasSearched(true);
    setLibrarySubTab('ads');
    setShowAutocomplete(false);
    recordSearchHistory(q);
  };

  const handleRemoveHistoryItem = (id: string) => {
    setSearchHistory((prev) => {
      const next = prev.filter((item) => item.id !== id);
      try {
        window.localStorage.setItem('campnex_search_history', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleClearHistory = () => {
    setSearchHistory([]);
    try {
      window.localStorage.removeItem('campnex_search_history');
    } catch {
      // ignore storage errors
    }
  };

  const handleClearTopSearch = () => {
    setSearchQuery('');
    setActiveAdvertiserId(null);
    setHasSearched(false);
    setShowAutocomplete(false);
  };

  const regionalPages = useMemo(() => {
    if (activeAdvertiser) return activeAdvertiser.regionalPages;
    return ADVERTISERS[0].regionalPages;
  }, [activeAdvertiser]);

  const openAdDetails = (ad: CompetitorAdItem) => {
    setSelectedAdDetail(ad);
    setModalVersionIdx(0);
    setOpenMenuAdId(null);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-bg-page p-4 sm:p-6 lg:p-8 custom-scrollbar">
      <div className="max-w-[1320px] mx-auto flex flex-col gap-5">
        {/* 1. SEARCH ADS CARD (Meta Ad Library Search Header) */}
        <div className="bg-bg-surface border border-border-default/85 rounded-xl shadow-2xs p-5 sm:p-6 space-y-3.5 relative z-30">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-[16px] font-bold text-text-primary tracking-tight">
                Search ads
              </h1>
              <p className="text-[13px] font-normal text-text-secondary mt-0.5">
                Set your location and choose an ad category to start your search.{' '}
                <button
                  type="button"
                  onClick={() => setShowSearchTipsModal(true)}
                  className="font-bold text-text-primary hover:text-primary hover:underline cursor-pointer"
                >
                  View search tips.
                </button>
              </p>
            </div>
            {searchHistory.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11.5px] font-normal text-text-tertiary mr-1">
                  Search history:
                </span>
                {searchHistory.slice(0, 5).map((item) => {
                  const isCurrent = hasSearched && searchQuery.trim().toLowerCase() === item.query.toLowerCase();
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        const matchedAdv = item.advertiserId
                          ? ADVERTISERS.find((a) => a.id === item.advertiserId)
                          : undefined;
                        if (matchedAdv) handleSelectAdvertiser(matchedAdv);
                        else handleRunTextSearch(item.query);
                      }}
                      className={`px-2.5 py-1 rounded-full text-[11.5px] font-normal border transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-primary-container border-primary/40 text-primary'
                          : 'bg-bg-page border-border-default text-text-secondary hover:border-primary/40 hover:text-text-primary'
                      }`}
                    >
                      {item.query}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
            {/* Location Selector */}
            <div className="relative shrink-0">
              <Globe
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
              />
              <select
                aria-label="Ad location"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="h-10 pl-8 pr-8 rounded-lg border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 appearance-none cursor-pointer w-full md:w-auto"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
              />
            </div>

            {/* Category Selector */}
            <div className="relative shrink-0">
              <Layers
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
              />
              <select
                aria-label="Ad category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="h-10 pl-8 pr-8 rounded-lg border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 appearance-none cursor-pointer w-full md:w-auto"
              >
                {AD_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
              />
            </div>

            {/* Search Input + Advertiser Autocomplete */}
            <div className="relative flex-1 min-w-0">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setShowAutocomplete(true)}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  if (activeAdvertiserId && val !== activeAdvertiser?.name) {
                    setActiveAdvertiserId(null);
                  }
                  setShowAutocomplete(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim()) {
                    handleRunTextSearch(searchQuery);
                  }
                }}
                placeholder="Search by keyword or advertiser"
                className="w-full h-10 pl-10 pr-9 rounded-lg border border-border-default bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={handleClearTopSearch}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full hover:bg-bg-surface-secondary flex items-center justify-center text-text-tertiary hover:text-text-primary cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}

              {showAutocomplete && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowAutocomplete(false)}
                  />
                  <div className="absolute left-0 right-0 top-full mt-1.5 bg-bg-surface border border-border-default rounded-xl shadow-xl z-20 p-1.5 max-h-72 overflow-y-auto custom-scrollbar">
                    <div className="px-3 py-1.5 text-[11px] font-normal uppercase tracking-wider text-text-tertiary">
                      Advertisers
                    </div>
                    {matchingAdvertisers.map((adv) => (
                      <button
                        key={adv.id}
                        type="button"
                        onClick={() => handleSelectAdvertiser(adv)}
                        className="w-full px-3 py-2 rounded-lg hover:bg-bg-surface-secondary flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${adv.avatarBg}`}
                          >
                            {adv.initials}
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[13px] font-normal text-text-primary truncate">
                                {adv.name}
                              </span>
                              {adv.verified && (
                                <BadgeCheck size={14} className="text-primary shrink-0" />
                              )}
                            </div>
                            <span className="text-[11.5px] font-normal text-text-secondary">
                              {adv.category} • {adv.handle}
                            </span>
                          </div>
                        </div>
                        <span className="text-[11.5px] font-normal text-text-tertiary shrink-0">
                          {COMPETITOR_ADS.filter((a) => a.advertiserId === adv.id).length} ads
                        </span>
                      </button>
                    ))}
                    {searchQuery.trim() && (
                      <button
                        type="button"
                        onClick={() => handleRunTextSearch(searchQuery)}
                        className="w-full mt-1 px-3 py-2 rounded-lg bg-primary-container/50 hover:bg-primary-container text-primary text-[12.5px] font-normal flex items-center gap-2 cursor-pointer transition-colors"
                      >
                        <Search size={13} />
                        <span>Search all competitor ads matching "{searchQuery.trim()}"</span>
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* 2. INITIAL SEARCH HISTORY VIEW OR ACTIVE ADVERTISER RESULTS */}
        {!hasSearched ? (
          <div className="bg-bg-surface border border-border-default/85 rounded-xl shadow-2xs p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-default pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-primary-container/60 text-primary flex items-center justify-center shrink-0">
                  <Clock size={17} />
                </div>
                <div>
                  <h2 className="text-[16px] font-bold text-text-primary tracking-tight">
                    Search history
                  </h2>
                  <p className="text-[12.5px] font-normal text-text-secondary">
                    Select a previous search or search a business above to view active and past ads.
                  </p>
                </div>
              </div>
              {searchHistory.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearHistory}
                  className="px-3 py-1.5 rounded-lg border border-border-default bg-bg-page hover:bg-bg-surface-secondary text-[12px] font-normal text-text-secondary hover:text-text-primary cursor-pointer transition-colors"
                >
                  Clear history
                </button>
              )}
            </div>

            {searchHistory.length === 0 ? (
              <div className="py-10 flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 rounded-full bg-bg-page border border-border-default flex items-center justify-center text-text-tertiary mb-3">
                  <Search size={20} />
                </div>
                <h3 className="text-[14.5px] font-bold text-text-primary">No recent searches</h3>
                <p className="text-[12.5px] font-normal text-text-secondary mt-1 max-w-md">
                  Type a business name (for example KTM India, PUMA, or Bajaj Auto) in the search bar above and press Enter to see their ads.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-border-default border border-border-default rounded-xl overflow-hidden bg-bg-page/40">
                {searchHistory.map((item) => {
                  const matchedAdv = item.advertiserId
                    ? ADVERTISERS.find((a) => a.id === item.advertiserId)
                    : undefined;
                  const adCount = matchedAdv
                    ? COMPETITOR_ADS.filter((a) => a.advertiserId === matchedAdv.id).length
                    : COMPETITOR_ADS.filter((a) =>
                        a.advertiserName.toLowerCase().includes(item.query.toLowerCase()) ||
                        a.versions.some(
                          (v) =>
                            v.body.toLowerCase().includes(item.query.toLowerCase()) ||
                            v.headline.toLowerCase().includes(item.query.toLowerCase())
                        )
                      ).length;

                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-bg-surface-secondary/70 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (matchedAdv) handleSelectAdvertiser(matchedAdv);
                          else handleRunTextSearch(item.query);
                        }}
                        className="flex-1 min-w-0 flex items-center gap-3 text-left cursor-pointer"
                      >
                        {matchedAdv ? (
                          <span
                            className={`w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${matchedAdv.avatarBg}`}
                          >
                            {matchedAdv.initials}
                          </span>
                        ) : (
                          <span className="w-9 h-9 rounded-full bg-bg-surface border border-border-default flex items-center justify-center text-text-tertiary shrink-0">
                            <Clock size={15} />
                          </span>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[13.5px] font-normal text-text-primary truncate">
                              {item.query}
                            </span>
                            {matchedAdv?.verified && (
                              <BadgeCheck size={14} className="text-primary shrink-0" />
                            )}
                          </div>
                          <p className="text-[12px] font-normal text-text-secondary truncate">
                            {item.subtitle} • {adCount} {adCount === 1 ? 'ad' : 'ads'}
                          </p>
                        </div>
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="hidden sm:inline text-[11.5px] font-normal text-text-tertiary">
                          {item.timeLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            if (matchedAdv) handleSelectAdvertiser(matchedAdv);
                            else handleRunTextSearch(item.query);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-bg-surface border border-border-default hover:border-primary/40 hover:text-primary text-[12px] font-normal text-text-secondary cursor-pointer transition-colors"
                        >
                          View Ads
                        </button>
                        <button
                          type="button"
                          aria-label={`Remove ${item.query} from search history`}
                          onClick={() => handleRemoveHistoryItem(item.id)}
                          className="w-7 h-7 rounded-full hover:bg-border-default/50 flex items-center justify-center text-text-tertiary hover:text-text-primary cursor-pointer transition-colors"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
        <div className="bg-bg-surface border border-border-default/85 rounded-xl shadow-2xs p-5 sm:p-6 space-y-5">
          {activeAdvertiser ? (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center text-[17px] font-bold shrink-0 shadow-xs ${activeAdvertiser.avatarBg}`}
                >
                  {activeAdvertiser.initials}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-[18px] font-bold text-text-primary tracking-tight truncate">
                      {activeAdvertiser.name}
                    </h2>
                    {activeAdvertiser.verified && (
                      <BadgeCheck size={16} className="text-primary shrink-0" />
                    )}
                  </div>
                  <p className="text-[12.5px] font-normal text-text-secondary">
                    {activeAdvertiser.category} • {activeAdvertiser.primaryLocation}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveAdvertiserId(null);
                  setSearchQuery('');
                  setHasSearched(false);
                }}
                className="px-3.5 py-1.5 rounded-lg border border-border-default bg-bg-page hover:bg-bg-surface-secondary text-[12.5px] font-normal text-text-secondary cursor-pointer transition-colors"
              >
                Back to Search History
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[16px] font-bold text-text-primary tracking-tight">
                  {searchQuery.trim()
                    ? `Results matching "${searchQuery.trim()}"`
                    : 'All Competitor Campaigns'}
                </h2>
                <p className="text-[12.5px] font-normal text-text-secondary mt-0.5">
                  Showing paid ads running across tracked competitors in {selectedLocation}
                </p>
              </div>
            </div>
          )}

          {/* Ads / About Tabs + Result Count */}
          {activeAdvertiser && (
            <div className="flex items-center gap-6 border-b border-border-default">
              <button
                type="button"
                onClick={() => setLibrarySubTab('ads')}
                className={`pb-2.5 text-[13px] font-normal border-b-2 transition-colors cursor-pointer ${
                  librarySubTab === 'ads'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary'
                }`}
              >
                Ads
              </button>
              <button
                type="button"
                onClick={() => setLibrarySubTab('about')}
                className={`pb-2.5 text-[13px] font-normal border-b-2 transition-colors cursor-pointer ${
                  librarySubTab === 'about'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary'
                }`}
              >
                About
              </button>
            </div>
          )}

          {librarySubTab === 'about' && activeAdvertiser ? (
            /* ABOUT TAB (Page Transparency Details matching Ad Library) */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
              <div className="p-5 rounded-xl border border-border-default bg-bg-page/60 space-y-3">
                <h3 className="text-[14.5px] font-bold text-text-primary">Page Transparency</h3>
                <div className="space-y-2.5 text-[13px] font-normal">
                  <div className="flex justify-between gap-4 py-1.5 border-b border-border-default/70">
                    <span className="text-text-secondary">Page ID</span>
                    <span className="text-text-primary tabular-nums">{activeAdvertiser.pageId}</span>
                  </div>
                  <div className="flex justify-between gap-4 py-1.5 border-b border-border-default/70">
                    <span className="text-text-secondary">Page Created</span>
                    <span className="text-text-primary">{activeAdvertiser.createdDate}</span>
                  </div>
                  <div className="flex justify-between gap-4 py-1.5 border-b border-border-default/70">
                    <span className="text-text-secondary">Primary Location</span>
                    <span className="text-text-primary">{activeAdvertiser.primaryLocation}</span>
                  </div>
                  <div className="flex justify-between gap-4 py-1.5">
                    <span className="text-text-secondary">Page History</span>
                    <span className="text-text-primary text-right">{activeAdvertiser.pageHistoryNote}</span>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-xl border border-border-default bg-bg-page/60 space-y-3">
                <h3 className="text-[14.5px] font-bold text-text-primary">Advertiser Ad Summary</h3>
                <div className="space-y-2.5 text-[13px] font-normal">
                  <div className="flex justify-between gap-4 py-1.5 border-b border-border-default/70">
                    <span className="text-text-secondary">Active Library Ads</span>
                    <span className="text-text-primary tabular-nums">
                      {COMPETITOR_ADS.filter((a) => a.advertiserId === activeAdvertiser.id && a.status === 'Active').length}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 py-1.5 border-b border-border-default/70">
                    <span className="text-text-secondary">Confirmed Organization</span>
                    <span className="text-text-primary flex items-center gap-1">
                      <BadgeCheck size={14} className="text-primary" /> Verified Brand Page
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 py-1.5">
                    <span className="text-text-secondary">Formats Used</span>
                    <span className="text-text-primary">Image, Carousel, Video</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Result Counter */}
              <div className="text-[13.5px] font-bold text-text-primary">
                ~{filteredAds.length} {filteredAds.length === 1 ? 'result' : 'results'}
              </div>

              {/* 3. SIMILAR REGIONAL ADS CAROUSEL */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-[13px] font-bold text-text-primary">
                    Similar regional ads
                  </h3>
                  <button
                    type="button"
                    aria-label="Scroll similar regional ads"
                    onClick={() =>
                      regionalScrollRef.current?.scrollBy({ left: 300, behavior: 'smooth' })
                    }
                    className="w-7 h-7 rounded-full border border-border-default bg-bg-surface hover:bg-bg-surface-secondary flex items-center justify-center text-text-secondary cursor-pointer shadow-2xs"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>

                <div
                  ref={regionalScrollRef}
                  className="flex items-stretch gap-3 overflow-x-auto pb-1 custom-scrollbar"
                >
                  {regionalPages.map((rp) => (
                    <div
                      key={rp.id}
                      className="min-w-[270px] max-w-[300px] shrink-0 rounded-xl border border-border-default bg-bg-surface p-3 flex items-center justify-between gap-3 shadow-2xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-10 h-10 rounded-lg flex items-center justify-center text-[12px] font-bold shrink-0 ${rp.avatarBg}`}
                        >
                          {rp.initials}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="text-[13px] font-bold text-text-primary truncate">
                              {rp.name}
                            </span>
                            <BadgeCheck size={13} className="text-primary shrink-0" />
                          </div>
                          <span className="block text-[11.5px] font-normal text-text-secondary truncate">
                            {rp.category}
                          </span>
                          <span className="block text-[11px] font-normal text-text-tertiary truncate">
                            {rp.location}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const target = ADVERTISERS.find((a) => a.id === rp.targetAdvertiserId);
                          if (target) handleSelectAdvertiser(target);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-bg-surface-secondary hover:bg-border-default/70 text-[12px] font-normal text-text-primary shrink-0 cursor-pointer transition-colors"
                      >
                        View Ads
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. FILTER & SORT BAR + ACTIVE CHIPS */}
              <div className="pt-2 space-y-2.5">
                <div className="flex flex-wrap items-center justify-end gap-2.5">
                  <div className="relative w-full sm:w-56">
                    <input
                      type="text"
                      value={inlineKeyword}
                      onChange={(e) => setInlineKeyword(e.target.value)}
                      placeholder="Keyword"
                      className="w-full h-9 pl-3 pr-8 rounded-lg border border-border-default bg-bg-surface text-[12.5px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary"
                    />
                    <Search
                      size={14}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowFiltersModal(true)}
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-bg-surface-secondary hover:bg-border-default/70 text-[12.5px] font-normal text-text-primary cursor-pointer transition-colors"
                  >
                    <Filter size={13} />
                    <span>Filters</span>
                  </button>

                  <div className="relative">
                    <SlidersHorizontal
                      size={13}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none"
                    />
                    <select
                      aria-label="Sort ads"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="h-9 pl-8 pr-7 rounded-lg bg-bg-surface-secondary hover:bg-border-default/70 text-[12.5px] font-normal text-text-primary outline-none appearance-none cursor-pointer"
                    >
                      <option value="impressions">Sort by: High impressions</option>
                      <option value="newest">Sort by: Newest first</option>
                      <option value="oldest">Sort by: Oldest first</option>
                    </select>
                    <ChevronDown
                      size={13}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none"
                    />
                  </div>
                </div>

                {/* Active Filter Chips */}
                <div className="flex flex-wrap items-center justify-end gap-2">
                  {activeStatusFilter !== 'All' && (
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-primary-container/80 text-primary text-[12px] font-normal">
                      <span>
                        <strong className="font-bold">Active status:</strong>{' '}
                        {activeStatusFilter === 'Active' ? 'Active ads' : 'Inactive ads'}
                      </span>
                      <button
                        type="button"
                        aria-label="Clear active status filter"
                        onClick={() => setActiveStatusFilter('All')}
                        className="hover:text-primary-dark cursor-pointer"
                      >
                        <X size={13} />
                      </button>
                    </span>
                  )}

                  {platformFilter.map((p) => (
                    <span
                      key={p}
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-primary-container/80 text-primary text-[12px] font-normal"
                    >
                      <span>
                        <strong className="font-bold">Platform:</strong> {p}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPlatformFilter((prev) => prev.filter((item) => item !== p))}
                        className="hover:text-primary-dark cursor-pointer"
                      >
                        <X size={13} />
                      </button>
                    </span>
                  ))}

                  {mediaFilter !== 'All' && (
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-primary-container/80 text-primary text-[12px] font-normal">
                      <span>
                        <strong className="font-bold">Media:</strong> {mediaFilter}
                      </span>
                      <button
                        type="button"
                        onClick={() => setMediaFilter('All')}
                        className="hover:text-primary-dark cursor-pointer"
                      >
                        <X size={13} />
                      </button>
                    </span>
                  )}

                  {languageFilter !== 'All' && (
                    <span
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-primary-container/80 text-primary text-[12px] font-normal"
                    >
                      <span>
                        <strong className="font-bold">Language:</strong> {languageFilter}
                      </span>
                      <button
                        type="button"
                        onClick={() => setLanguageFilter('All')}
                        className="hover:text-primary-dark cursor-pointer"
                      >
                        <X size={13} />
                      </button>
                    </span>
                  )}
                </div>
              </div>

              {/* 5. AD LIBRARY CARDS GRID */}
              {filteredAds.length === 0 ? (
                <div className="py-16 text-center rounded-xl border border-dashed border-border-default bg-bg-page/50">
                  <Search size={28} className="mx-auto text-text-tertiary mb-2.5" />
                  <h4 className="text-[15px] font-bold text-text-primary">
                    No matching ads found
                  </h4>
                  <p className="text-[13px] font-normal text-text-secondary mt-1 mb-4">
                    Try clearing one of your active filters or searching a different keyword.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setInlineKeyword('');
                      setActiveStatusFilter('All');
                      setPlatformFilter([]);
                      setMediaFilter('All');
                      setLanguageFilter('All');
                    }}
                    className="px-4 py-2 rounded-lg bg-primary text-white text-[13px] font-normal hover:bg-primary-dark cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-start">
                  {filteredAds.map((ad) => {
                    const firstVersion = ad.versions[0];
                    const slideIdx = carouselSlideByAd[ad.id] || 0;
                    const slides = firstVersion.carouselUrls || [firstVersion.mediaUrl];
                    const currentSlideUrl = slides[slideIdx] || firstVersion.mediaUrl;
                    const advMeta = ADVERTISERS.find((a) => a.id === ad.advertiserId);
                    const isSaved = savedAdIds.includes(ad.id);

                    return (
                      <div
                        key={ad.id}
                        className="bg-bg-surface border border-border-default rounded-xl shadow-2xs hover:shadow-md transition-all flex flex-col overflow-hidden"
                      >
                        {/* Top Metadata Block */}
                        <div className="p-4 space-y-2 border-b border-border-default/80 relative">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11.5px] font-normal ${
                                ad.status === 'Active'
                                  ? 'bg-success-container text-on-success-container'
                                  : 'bg-bg-surface-secondary text-text-secondary'
                              }`}
                            >
                              {ad.status === 'Active' && <Check size={11} strokeWidth={3} />}
                              {ad.status}
                            </span>

                            <div className="relative">
                              <button
                                type="button"
                                aria-label="Ad actions menu"
                                onClick={() =>
                                  setOpenMenuAdId(openMenuAdId === ad.id ? null : ad.id)
                                }
                                className="w-7 h-7 rounded-lg hover:bg-bg-surface-secondary flex items-center justify-center text-text-secondary cursor-pointer"
                              >
                                <MoreHorizontal size={15} />
                              </button>
                              {openMenuAdId === ad.id && (
                                <>
                                  <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setOpenMenuAdId(null)}
                                  />
                                  <div className="absolute right-0 top-full mt-1 w-44 bg-bg-surface border border-border-default rounded-xl shadow-lg p-1.5 z-20 text-[12.5px] font-normal">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        navigator.clipboard?.writeText(ad.libraryId);
                                        onShowToast?.(`Copied Library ID: ${ad.libraryId}`, 'success');
                                        setOpenMenuAdId(null);
                                      }}
                                      className="w-full px-3 py-2 rounded-lg text-left hover:bg-bg-surface-secondary flex items-center gap-2 text-text-primary cursor-pointer"
                                    >
                                      <Copy size={13} />
                                      Copy Library ID
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSavedAdIds((prev) =>
                                          prev.includes(ad.id)
                                            ? prev.filter((id) => id !== ad.id)
                                            : [...prev, ad.id]
                                        );
                                        onShowToast?.(
                                          isSaved
                                            ? 'Removed ad from Saved Swipe File.'
                                            : 'Saved competitor ad to Swipe File.',
                                          'success'
                                        );
                                        setOpenMenuAdId(null);
                                      }}
                                      className="w-full px-3 py-2 rounded-lg text-left hover:bg-bg-surface-secondary flex items-center gap-2 text-text-primary cursor-pointer"
                                    >
                                      <Sparkles size={13} />
                                      {isSaved ? 'Saved ✓' : 'Save Ad Reference'}
                                    </button>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>

                          <div className="text-[12px] font-normal text-text-secondary space-y-1">
                            <p className="tabular-nums">Library ID: {ad.libraryId}</p>
                            <p>
                              Started running on {ad.startedRunning}
                              {ad.endedOn ? ` • Ended ${ad.endedOn}` : ''}
                            </p>
                            <div className="flex items-center gap-1.5">
                              <span>Platforms</span>
                              <div className="flex items-center gap-1">
                                {ad.platforms.map((plat) => (
                                  <React.Fragment key={plat}>
                                    <PlatformBadge platform={plat} />
                                  </React.Fragment>
                                ))}
                              </div>
                            </div>
                            {ad.versions.length > 1 && (
                              <p className="flex items-center gap-1 text-text-secondary">
                                <span>This ad has multiple versions</span>
                                <Info size={12} className="text-text-tertiary" />
                              </p>
                            )}
                            {ad.transparencyByLocation && (
                              <p className="flex items-center gap-1 text-text-secondary">
                                <span>Transparency by location</span>
                                <Info size={12} className="text-text-tertiary" />
                              </p>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => openAdDetails(ad)}
                            className="w-full mt-2 py-2 rounded-lg bg-bg-surface-secondary hover:bg-border-default/70 text-[12.5px] font-normal text-text-primary transition-colors cursor-pointer"
                          >
                            See ad details
                          </button>
                        </div>

                        {/* Ad Preview Body */}
                        <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                          <div className="space-y-2.5">
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                                  advMeta?.avatarBg || 'bg-slate-800 text-white'
                                }`}
                              >
                                {advMeta?.initials || ad.advertiserName.slice(0, 2).toUpperCase()}
                              </span>
                              <div className="min-w-0">
                                <p className="text-[13px] font-bold text-text-primary truncate leading-tight">
                                  {ad.advertiserName}
                                </p>
                                <p className="text-[11px] font-normal text-text-tertiary">
                                  Sponsored
                                </p>
                              </div>
                            </div>

                            <p className="text-[12.5px] font-normal text-text-primary leading-relaxed line-clamp-3">
                              {firstVersion.body}
                            </p>
                          </div>

                          {/* Media Box + Carousel / Video Controls */}
                          <div className="space-y-0 rounded-lg overflow-hidden border border-border-default/80 bg-bg-page">
                            <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                              <img
                                src={currentSlideUrl}
                                alt={firstVersion.headline}
                                className="w-full h-full object-cover"
                              />
                              {ad.mediaType === 'Video' && (
                                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                  <button
                                    type="button"
                                    onClick={() => openAdDetails(ad)}
                                    className="w-11 h-11 rounded-full bg-black/70 text-white flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                                    aria-label="Preview video ad"
                                  >
                                    <Play size={18} className="ml-0.5" fill="currentColor" />
                                  </button>
                                  {firstVersion.videoDuration && (
                                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/75 text-white text-[10.5px] tabular-nums">
                                      {firstVersion.videoDuration}
                                    </span>
                                  )}
                                </div>
                              )}
                              {slides.length > 1 && (
                                <>
                                  <button
                                    type="button"
                                    aria-label="Previous carousel slide"
                                    onClick={() =>
                                      setCarouselSlideByAd((prev) => ({
                                        ...prev,
                                        [ad.id]: (slideIdx - 1 + slides.length) % slides.length,
                                      }))
                                    }
                                    className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer"
                                  >
                                    <ChevronLeft size={14} />
                                  </button>
                                  <button
                                    type="button"
                                    aria-label="Next carousel slide"
                                    onClick={() =>
                                      setCarouselSlideByAd((prev) => ({
                                        ...prev,
                                        [ad.id]: (slideIdx + 1) % slides.length,
                                      }))
                                    }
                                    className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer"
                                  >
                                    <ChevronRight size={14} />
                                  </button>
                                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                                    {slides.map((_, sIdx) => (
                                      <span
                                        key={sIdx}
                                        className={`w-1.5 h-1.5 rounded-full ${
                                          sIdx === slideIdx ? 'bg-white' : 'bg-white/50'
                                        }`}
                                      />
                                    ))}
                                  </div>
                                </>
                              )}
                            </div>

                            {/* Card Ad CTA Bar */}
                            <div className="px-3.5 py-2.5 bg-bg-surface-secondary/70 flex items-center justify-between gap-2.5 border-t border-border-default/80">
                              <div className="min-w-0">
                                <span className="block text-[10px] font-normal text-text-tertiary uppercase tracking-wider truncate">
                                  {ad.domain}
                                </span>
                                <span className="block text-[12.5px] font-bold text-text-primary truncate">
                                  {firstVersion.headline}
                                </span>
                                <span className="block text-[11px] font-normal text-text-secondary truncate">
                                  {firstVersion.caption}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => openAdDetails(ad)}
                                className="px-3 py-1.5 rounded-lg border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-[12px] font-normal text-text-primary shrink-0 cursor-pointer transition-colors"
                              >
                                {firstVersion.ctaLabel}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
        )}
      </div>

      {/* FILTERS MODAL */}
      {showFiltersModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4">
          <div className="bg-bg-surface border border-border-default rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-border-default flex items-center justify-between">
              <h3 className="text-[16px] font-bold text-text-primary">Filters</h3>
              <button
                type="button"
                onClick={() => setShowFiltersModal(false)}
                className="w-8 h-8 rounded-full hover:bg-bg-surface-secondary flex items-center justify-center text-text-secondary cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 space-y-5 text-[13px] font-normal">
              <div>
                <label className="block text-text-primary font-bold mb-2">Active status</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Active', 'Inactive', 'All'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setActiveStatusFilter(status)}
                      className={`py-2 px-3 rounded-lg border text-[12.5px] cursor-pointer transition-colors ${
                        activeStatusFilter === status
                          ? 'bg-primary-container border-primary/40 text-primary'
                          : 'bg-bg-page border-border-default text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      {status === 'All' ? 'All ads' : `${status} ads`}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-text-primary font-bold mb-2">Platform</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Facebook', 'Instagram', 'Audience Network', 'Messenger'] as AdPlatform[]).map(
                    (plat) => {
                      const active = platformFilter.includes(plat);
                      return (
                        <button
                          key={plat}
                          type="button"
                          onClick={() =>
                            setPlatformFilter((prev) =>
                              active ? prev.filter((p) => p !== plat) : [...prev, plat]
                            )
                          }
                          className={`py-2 px-3 rounded-lg border text-[12.5px] text-left flex items-center justify-between cursor-pointer transition-colors ${
                            active
                              ? 'bg-primary-container border-primary/40 text-primary'
                              : 'bg-bg-page border-border-default text-text-secondary hover:text-text-primary'
                          }`}
                        >
                          <span>{plat}</span>
                          {active && <Check size={14} />}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-text-primary font-bold mb-2">Media type</label>
                  <select
                    value={mediaFilter}
                    onChange={(e) => setMediaFilter(e.target.value as any)}
                    className="w-full h-9 px-3 rounded-lg border border-border-default bg-bg-surface text-text-primary"
                  >
                    <option value="All">All media</option>
                    <option value="Image">Images</option>
                    <option value="Video">Videos</option>
                    <option value="Carousel">Carousels</option>
                  </select>
                </div>

                <div>
                  <label className="block text-text-primary font-bold mb-2">Language</label>
                  <select
                    value={languageFilter}
                    onChange={(e) => setLanguageFilter(e.target.value as any)}
                    className="w-full h-9 px-3 rounded-lg border border-border-default bg-bg-surface text-text-primary"
                  >
                    <option value="All">All languages</option>
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Spanish">Spanish</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-border-default flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setActiveStatusFilter('Active');
                  setPlatformFilter([]);
                  setMediaFilter('All');
                  setLanguageFilter('All');
                }}
                className="text-[12.5px] font-normal text-text-secondary hover:text-text-primary cursor-pointer"
              >
                Clear all
              </button>
              <button
                type="button"
                onClick={() => setShowFiltersModal(false)}
                className="px-5 py-2 rounded-lg bg-primary text-white text-[13px] font-normal hover:bg-primary-dark cursor-pointer"
              >
                Apply filters ({filteredAds.length})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SEARCH TIPS MODAL */}
      {showSearchTipsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4">
          <div className="bg-bg-surface border border-border-default rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-border-default flex items-center justify-between">
              <h3 className="text-[16px] font-bold text-text-primary">Ad Library Search Tips</h3>
              <button
                type="button"
                onClick={() => setShowSearchTipsModal(false)}
                className="w-8 h-8 rounded-full hover:bg-bg-surface-secondary flex items-center justify-center text-text-secondary cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-6 space-y-3 text-[13px] font-normal text-text-secondary">
              <p>
                <strong className="text-text-primary">1. Search by Advertiser:</strong> Type a brand name like <em>KTM India</em>, <em>Bajaj Auto</em>, <em>Triumph</em>, or <em>PUMA</em> and select the page to view all their active campaigns.
              </p>
              <p>
                <strong className="text-text-primary">2. Search by Keyword:</strong> Enter product terms (e.g. <em>390 DUKE</em>, <em>Chetak</em>, <em>Test Ride</em>, <em>offer</em>) to compare creative copy across competitors.
              </p>
              <p>
                <strong className="text-text-primary">3. Inspect Versions &amp; Transparency:</strong> Click <em>See ad details</em> on any card to compare multiple creative versions, reach estimates, and regional distribution.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* AD DETAILS MODAL (Versions, Targeting & Transparency) */}
      {selectedAdDetail && (() => {
        const version = selectedAdDetail.versions[modalVersionIdx] || selectedAdDetail.versions[0];
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
            <div className="bg-bg-surface border border-border-default rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
              <div className="px-6 py-4 border-b border-border-default flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-[16px] font-bold text-text-primary">
                    Ad Details — {selectedAdDetail.advertiserName}
                  </h3>
                  <p className="text-[12px] font-normal text-text-secondary tabular-nums">
                    Library ID: {selectedAdDetail.libraryId} • Started running on{' '}
                    {selectedAdDetail.startedRunning}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAdDetail(null)}
                  className="w-8 h-8 rounded-full hover:bg-bg-surface-secondary flex items-center justify-center text-text-secondary cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto custom-scrollbar grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left: Creative & Version Switcher */}
                <div className="lg:col-span-7 space-y-4">
                  {selectedAdDetail.versions.length > 1 && (
                    <div className="flex items-center justify-between px-3.5 py-2 rounded-lg bg-bg-page border border-border-default text-[12.5px] font-normal">
                      <span>
                        Multiple versions: Version {modalVersionIdx + 1} of{' '}
                        {selectedAdDetail.versions.length}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setModalVersionIdx((i) =>
                              (i - 1 + selectedAdDetail.versions.length) %
                              selectedAdDetail.versions.length
                            )
                          }
                          className="w-7 h-7 rounded-md border border-border-default bg-bg-surface flex items-center justify-center cursor-pointer"
                        >
                          <ChevronLeft size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setModalVersionIdx((i) => (i + 1) % selectedAdDetail.versions.length)
                          }
                          className="w-7 h-7 rounded-md border border-border-default bg-bg-surface flex items-center justify-center cursor-pointer"
                        >
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="border border-border-default rounded-xl overflow-hidden bg-bg-surface">
                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-bold text-text-primary">
                          {selectedAdDetail.advertiserName}
                        </span>
                        <span className="text-[11px] font-normal text-text-tertiary">Sponsored</span>
                      </div>
                      <p className="text-[13px] font-normal text-text-primary leading-relaxed">
                        {version.body}
                      </p>
                    </div>
                    <div className="aspect-[16/10] bg-slate-100">
                      <img
                        src={version.mediaUrl}
                        alt={version.headline}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3.5 bg-bg-surface-secondary/70 border-t border-border-default flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <span className="block text-[10.5px] text-text-tertiary uppercase">
                          {selectedAdDetail.domain}
                        </span>
                        <span className="block text-[13px] font-bold text-text-primary truncate">
                          {version.headline}
                        </span>
                        <span className="block text-[12px] text-text-secondary truncate">
                          {version.caption}
                        </span>
                      </div>
                      <a
                        href={selectedAdDetail.landingUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border-default bg-bg-surface hover:bg-bg-surface-secondary text-[12px] font-normal text-text-primary shrink-0"
                      >
                        <span>{version.ctaLabel}</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right: Transparency, Spend & Audience Breakdown */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="p-4 rounded-xl border border-border-default bg-bg-page/60 space-y-2.5 text-[12.5px] font-normal">
                    <h4 className="text-[13.5px] font-bold text-text-primary">
                      Transparency &amp; Delivery Summary
                    </h4>
                    <div className="flex justify-between py-1 border-b border-border-default/60">
                      <span className="text-text-secondary">Status</span>
                      <span className="text-on-success-container">{selectedAdDetail.status}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-border-default/60">
                      <span className="text-text-secondary">Est. Impressions</span>
                      <span className="text-text-primary tabular-nums">{selectedAdDetail.impressionsLabel}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-border-default/60">
                      <span className="text-text-secondary">Est. Ad Spend</span>
                      <span className="text-text-primary tabular-nums">{selectedAdDetail.spendLabel}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-text-secondary">Target Audience</span>
                      <span className="text-text-primary text-right">{selectedAdDetail.audienceReachLabel}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl border border-border-default bg-bg-page/60 space-y-2.5">
                    <h4 className="text-[13.5px] font-bold text-text-primary">
                      Impressions by Region
                    </h4>
                    {selectedAdDetail.topRegions.map((reg) => (
                      <div key={reg.name} className="space-y-1 text-[12px] font-normal">
                        <div className="flex justify-between">
                          <span className="text-text-secondary">{reg.name}</span>
                          <span className="text-text-primary tabular-nums">{reg.pct}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-bg-surface-secondary overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${reg.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl border border-border-default bg-bg-page/60 space-y-2.5">
                    <h4 className="text-[13.5px] font-bold text-text-primary">
                      Age &amp; Gender Distribution
                    </h4>
                    {selectedAdDetail.demographics.map((demo) => (
                      <div key={demo.group} className="space-y-1 text-[12px] font-normal">
                        <div className="flex justify-between">
                          <span className="text-text-secondary">{demo.group}</span>
                          <span className="text-text-primary tabular-nums">{demo.pct}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-bg-surface-secondary overflow-hidden">
                          <div
                            className="h-full bg-indigo-500 rounded-full"
                            style={{ width: `${demo.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
