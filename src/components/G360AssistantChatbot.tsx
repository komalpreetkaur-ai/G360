import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Compass,
  Pin,
  PinOff,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { GlocalNavTab } from './GlocalHomeView';

export interface ChatNavigationTarget {
  workspace: string;
  glocalTab?: GlocalNavTab;
  socionixTab?:
    | 'recent'
    | 'calendar'
    | 'accounts'
    | 'reports'
    | 'competitors'
    | 'approvals'
    | 'activity-logs'
    | 'learning';
  socionixView?: 'dashboard' | 'create-image-post';
  bamTab?: 'repository' | 'creative-approval' | 'translation' | 'image-editor';
  mint360Tab?: 'dashboard' | 'leads' | 'followups' | 'settings' | 'lead-listing' | 'open-leads';
  geoBizTab?:
    | 'recent'
    | 'geobiz-keywords'
    | 'geobiz-status'
    | 'geobiz-reviews'
    | 'geobiz-updates'
    | 'geobiz-audit'
    | 'geobiz-reports';
  account?: string;
  campnexQuery?: string;
  label: string;
}

interface ChatOutputCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  metric?: string;
  target: ChatNavigationTarget;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  outputs?: ChatOutputCard[];
  followUps?: string[];
  timestamp: string;
}

export interface G360AssistantChatbotProps {
  selectedWorkspace: string;
  selectedAccount: string;
  activeGlocalTab: GlocalNavTab;
  activeSocionixTab: string;
  activeBamTab: string;
  activeMint360Tab: string;
  postsCount: number;
  pendingApprovalCount: number;
  bamCreativesCount: number;
  availableAccounts: readonly string[];
  onNavigate: (target: ChatNavigationTarget) => void;
}

function nowTimeLabel() {
  try {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return 'Now';
  }
}

function getWorkspaceLabel(workspace: string): string {
  const lower = workspace.toLowerCase();
  if (lower === 'glocal home') return 'Glocal Home (Global)';
  if (lower === 'campnex') return 'campnex';
  if (lower === 'mint-360' || lower === 'mint360') return 'Mint360';
  return workspace;
}

function getQuickPromptsForWorkspace(workspace: string): string[] {
  const lower = workspace.toLowerCase();
  if (lower === 'geobiz') {
    return [
      'Show pending reviews',
      'Locations needing verification',
      'Schedule a CSV report',
      'Check GMB audit score',
      'Open Keyword Tracker',
    ];
  }
  if (lower === 'socionix') {
    return [
      'Posts awaiting approval',
      'Create a new image post',
      'Open content calendar',
      'View competitor insights',
      'Check social reports',
    ];
  }
  if (lower === 'campnex') {
    return [
      'Show KTM India ads',
      'Show PUMA ads',
      'Show Bajaj Auto ads',
      'Show Royal Enfield ads',
      'Go to Main Dashboard',
    ];
  }
  if (lower === 'bam') {
    return [
      'Open asset repository',
      'Pending creative approvals',
      'AI image editor',
      'Translation & localization',
    ];
  }
  if (lower === 'mint360' || lower === 'mint-360') {
    return [
      'Open leads pipeline',
      'Check CRM dashboard',
      'Open lead listing',
      'Switch to GeoBiz',
    ];
  }
  if (lower === 'trendvizor') {
    return [
      'Browse live creatives',
      'Compare competitor ads in Campnex',
      'Go to Main Dashboard',
    ];
  }
  return [
    'What needs attention today?',
    'Open GeoBiz reviews',
    'Show competitor ads',
    'Manage Dealer Master',
    'Posts awaiting approval',
    'Create a CSV report',
  ];
}

function getContextWelcomeMessage(props: G360AssistantChatbotProps): ChatMessage {
  const {
    selectedWorkspace,
    selectedAccount,
    postsCount,
    pendingApprovalCount,
    bamCreativesCount,
  } = props;
  const lower = selectedWorkspace.toLowerCase();

  if (lower === 'geobiz') {
    return {
      id: `welcome-${Date.now()}`,
      role: 'assistant',
      timestamp: nowTimeLabel(),
      text: `GeoBiz Assistant active for ${selectedAccount}. Ask about GMB health, reviews, audits, local keywords, or CSV report scheduling—click any output card to open that screen.`,
      outputs: [
        {
          id: 'gb-rev',
          badge: 'GeoBiz • Reviews',
          title: 'Customer Reviews & Auto Responder',
          subtitle: 'View rating breakdown, sentiment & reply to pending customer reviews',
          metric: '4.5★ avg • 9,067 total',
          target: { workspace: 'GeoBiz', geoBizTab: 'geobiz-reviews', label: 'GeoBiz → Reviews' },
        },
        {
          id: 'gb-stat',
          badge: 'GeoBiz • Status',
          title: 'Verification Status Monitor',
          subtitle: 'Inspect verified, unverified & action-needed Google Business profiles',
          metric: '683 GMB outlets',
          target: { workspace: 'GeoBiz', geoBizTab: 'geobiz-status', label: 'GeoBiz → Status' },
        },
        {
          id: 'gb-rep',
          badge: 'GeoBiz • Reports',
          title: 'Schedule or Email CSV Report',
          subtitle: 'Configure automated Daily / Weekly / Monthly CSV report delivery',
          metric: 'CSV Scheduler',
          target: { workspace: 'GeoBiz', geoBizTab: 'geobiz-reports', label: 'GeoBiz → Create Report' },
        },
      ],
      followUps: getQuickPromptsForWorkspace(selectedWorkspace),
    };
  }

  if (lower === 'socionix') {
    return {
      id: `welcome-${Date.now()}`,
      role: 'assistant',
      timestamp: nowTimeLabel(),
      text: `Socionix Assistant active for ${selectedAccount}. You have ${postsCount} tracked social posts and ${pendingApprovalCount} awaiting approval. Click any output to jump right to it.`,
      outputs: [
        {
          id: 'soc-app',
          badge: 'Socionix • Approvals',
          title: 'Post Approval Queue',
          subtitle: 'Review, approve, or request changes on dealer and brand posts',
          metric: `${pendingApprovalCount} pending`,
          target: { workspace: 'Socionix', socionixTab: 'approvals', label: 'Socionix → Approvals' },
        },
        {
          id: 'soc-create',
          badge: 'Socionix • Composer',
          title: 'Create New Image Post',
          subtitle: 'Draft, attach BAM creatives, and schedule multi-channel posts',
          metric: 'Publisher',
          target: {
            workspace: 'Socionix',
            socionixView: 'create-image-post',
            label: 'Socionix → Create Post',
          },
        },
        {
          id: 'soc-cal',
          badge: 'Socionix • Calendar',
          title: 'Publishing Calendar',
          subtitle: 'View and reschedule planned campaigns across outlets',
          metric: `${postsCount} posts`,
          target: { workspace: 'Socionix', socionixTab: 'calendar', label: 'Socionix → Calendar' },
        },
      ],
      followUps: getQuickPromptsForWorkspace(selectedWorkspace),
    };
  }

  if (lower === 'campnex') {
    return {
      id: `welcome-${Date.now()}`,
      role: 'assistant',
      timestamp: nowTimeLabel(),
      text: `Campnex Ad Library Assistant ready. Search any competitor brand or click a shortcut below to inspect their active ads, regional reach, and multiple versions.`,
      outputs: [
        {
          id: 'cmp-ktm',
          badge: 'Campnex • Ad Library',
          title: 'KTM India Active Ads',
          subtitle: 'View 390 Duke, Adventure carousel, and year-end Pro-XP creatives',
          metric: '3 active ads',
          target: { workspace: 'campnex', campnexQuery: 'KTM India', label: 'Campnex → KTM India Ads' },
        },
        {
          id: 'cmp-puma',
          badge: 'Campnex • Ad Library',
          title: 'PUMA Active Ads',
          subtitle: 'Inspect motorsport & holiday outlet campaigns across India & US',
          metric: '3 active ads',
          target: { workspace: 'campnex', campnexQuery: 'PUMA', label: 'Campnex → PUMA Ads' },
        },
        {
          id: 'cmp-bajaj',
          badge: 'Campnex • Ad Library',
          title: 'Bajaj Auto Active Ads',
          subtitle: 'Explore Chetak electric scooter carousel ads & regional delivery',
          metric: '1 active ad',
          target: { workspace: 'campnex', campnexQuery: 'Bajaj Auto', label: 'Campnex → Bajaj Auto Ads' },
        },
      ],
      followUps: getQuickPromptsForWorkspace(selectedWorkspace),
    };
  }

  if (lower === 'bam') {
    return {
      id: `welcome-${Date.now()}`,
      role: 'assistant',
      timestamp: nowTimeLabel(),
      text: `BAM Assistant active with ${bamCreativesCount} creatives in your repository. Click any output below to open that tool.`,
      outputs: [
        {
          id: 'bam-repo',
          badge: 'BAM • Repository',
          title: 'Brand Asset Repository',
          subtitle: 'Browse approved templates, campaigns, and downloadable media',
          metric: `${bamCreativesCount} assets`,
          target: { workspace: 'BAM', bamTab: 'repository', label: 'BAM → Repository' },
        },
        {
          id: 'bam-app',
          badge: 'BAM • Approvals',
          title: 'Creative Approval Workflow',
          subtitle: 'Approve localized dealer creatives before publishing',
          target: { workspace: 'BAM', bamTab: 'creative-approval', label: 'BAM → Creative Approval' },
        },
      ],
      followUps: getQuickPromptsForWorkspace(selectedWorkspace),
    };
  }

  if (lower === 'mint360' || lower === 'mint-360') {
    return {
      id: `welcome-${Date.now()}`,
      role: 'assistant',
      timestamp: nowTimeLabel(),
      text: `Mint360 Lead CRM Assistant ready for ${selectedAccount}. Click an output card to jump straight to your leads or pipeline overview.`,
      outputs: [
        {
          id: 'm360-dash',
          badge: 'Mint360 • Overview',
          title: 'Lead CRM Dashboard',
          subtitle: 'Track lead velocity, conversion funnel, and outlet response SLAs',
          target: { workspace: 'Mint360', mint360Tab: 'dashboard', label: 'Mint360 → Dashboard' },
        },
        {
          id: 'm360-leads',
          badge: 'Mint360 • Pipeline',
          title: 'Active Leads Management',
          subtitle: 'Filter open leads, call logs, and dealer follow-up tasks',
          target: { workspace: 'Mint360', mint360Tab: 'leads', label: 'Mint360 → Leads' },
        },
      ],
      followUps: getQuickPromptsForWorkspace(selectedWorkspace),
    };
  }

  if (lower === 'trendvizor') {
    return {
      id: `welcome-${Date.now()}`,
      role: 'assistant',
      timestamp: nowTimeLabel(),
      text: `TrendVizor Assistant ready. Explore trending creative inspirations or compare live competitor ads across G360.`,
      outputs: [
        {
          id: 'tv-live',
          badge: 'TrendVizor • Studio',
          title: 'Live Creatives Feed',
          subtitle: 'Discover high-engagement visual formats and automotive trends',
          target: { workspace: 'TrendVizor', label: 'TrendVizor → Live Creatives' },
        },
        {
          id: 'tv-cmp',
          badge: 'Campnex • Ad Library',
          title: 'Search Competitor Ads',
          subtitle: 'Switch to Campnex Ad Library to check active competitor campaigns',
          target: { workspace: 'campnex', campnexQuery: 'KTM India', label: 'Campnex → Ad Library' },
        },
      ],
      followUps: getQuickPromptsForWorkspace(selectedWorkspace),
    };
  }

  // Global Glocal Home welcome
  return {
    id: `welcome-${Date.now()}`,
    role: 'assistant',
    timestamp: nowTimeLabel(),
    text: `Hello! I'm your global G360 Assistant for ${selectedAccount}. Ask me to find any feature, metric, competitor ad, or admin screen—clicking any output card takes you straight there.`,
    outputs: [
      {
        id: 'home-geobiz',
        badge: 'GeoBiz • GMB & Local SEO',
        title: 'GMB Profiles, Reviews & CSV Reports',
        subtitle: 'Monitor 683 outlets, customer reviews, verification status & audits',
        metric: '4.5★ rating',
        target: { workspace: 'GeoBiz', geoBizTab: 'recent', label: 'GeoBiz → Dashboard' },
      },
      {
        id: 'home-socionix',
        badge: 'Socionix • Social Publishing',
        title: 'Social Posts, Calendar & Approvals',
        subtitle: 'Create posts, approve dealer content, and review channel analytics',
        metric: `${pendingApprovalCount} pending`,
        target: { workspace: 'Socionix', socionixTab: 'recent', label: 'Socionix → Dashboard' },
      },
      {
        id: 'home-campnex',
        badge: 'Campnex • Ad Library',
        title: 'Competitor Ad Intelligence',
        subtitle: 'Search active Meta competitor ads for KTM India, PUMA, Bajaj & more',
        metric: 'Ad Library',
        target: { workspace: 'campnex', label: 'Campnex → Ad Library' },
      },
      {
        id: 'home-admin',
        badge: 'Glocal Home • Masters',
        title: 'Accounts, Agency Users & Dealer Master',
        subtitle: 'Onboard new accounts, configure outlets, and inspect activity logs',
        metric: 'Admin Suite',
        target: { workspace: 'Glocal Home', glocalTab: 'dealer-master', label: 'Glocal Home → Dealer Master' },
      },
    ],
    followUps: getQuickPromptsForWorkspace(selectedWorkspace),
  };
}

function buildAssistantResponse(
  rawQuery: string,
  props: G360AssistantChatbotProps
): Omit<ChatMessage, 'id' | 'role' | 'timestamp'> {
  const q = rawQuery.trim().toLowerCase();
  const ws = props.selectedWorkspace.toLowerCase();
  const { selectedAccount, postsCount, pendingApprovalCount, bamCreativesCount, availableAccounts } = props;

  // 1. Account switching intent
  const matchedAccount = availableAccounts.find(
    (acc) => q.includes(acc.toLowerCase()) && (q.includes('switch') || q.includes('account') || q.includes('open') || q.includes('select'))
  );
  if (matchedAccount) {
    return {
      text: `Ready to switch active account context to ${matchedAccount}. Click below to switch immediately or manage account settings:`,
      outputs: [
        {
          id: 'acc-switch-stay',
          badge: 'Account Switch',
          title: `Switch Active Account to ${matchedAccount}`,
          subtitle: `Update current workspace (${getWorkspaceLabel(props.selectedWorkspace)}) to ${matchedAccount}`,
          metric: 'Switch now',
          target: {
            workspace: props.selectedWorkspace,
            account: matchedAccount,
            label: `Switched account to ${matchedAccount}`,
          },
        },
        {
          id: 'acc-switch-admin',
          badge: 'Glocal Home • Accounts',
          title: `View ${matchedAccount} in Accounts Directory`,
          subtitle: 'Inspect active services, users, onboarding status & limits',
          target: {
            workspace: 'Glocal Home',
            glocalTab: 'account',
            account: matchedAccount,
            label: `Accounts (${matchedAccount})`,
          },
        },
      ],
      followUps: ['What needs attention today?', 'Open GeoBiz reviews', 'Show competitor ads'],
    };
  }

  // 2. Competitor / Campnex Ad Library specific brand queries
  const adBrands: Array<{ keys: string[]; brand: string; info: string; count: string }> = [
    { keys: ['ktm'], brand: 'KTM India', info: '390 Duke, Adventure carousel & year-end Pro-XP ads', count: '3 active ads' },
    { keys: ['puma'], brand: 'PUMA', info: 'Motorsport, Classics & holiday outlet promotions', count: '3 active ads' },
    { keys: ['bajaj auto', 'chetak', 'bajaj ad'], brand: 'Bajaj Auto', info: 'Chetak EV 153 km range carousel campaign', count: '1 active ad' },
    { keys: ['triumph'], brand: 'Triumph India', info: 'Speed 400 & Scrambler 400 X test ride ads', count: '1 active ad' },
    { keys: ['royal enfield', 'himalayan'], brand: 'Royal Enfield', info: 'Himalayan 450 Sherpa video campaign', count: '1 active ad' },
  ];
  const matchedBrand = adBrands.find((b) => b.keys.some((k) => q.includes(k)));
  if (matchedBrand && (q.includes('ad') || q.includes('campnex') || q.includes('competitor') || ws === 'campnex')) {
    return {
      text: `Found ${matchedBrand.brand} campaigns in Campnex Ad Library (${matchedBrand.count}). Click to open their ads directly:`,
      outputs: [
        {
          id: `cmp-brand-${matchedBrand.brand}`,
          badge: 'Campnex • Ad Library',
          title: `Open ${matchedBrand.brand} Competitor Ads`,
          subtitle: matchedBrand.info,
          metric: matchedBrand.count,
          target: {
            workspace: 'campnex',
            campnexQuery: matchedBrand.brand,
            label: `Campnex → ${matchedBrand.brand}`,
          },
        },
        {
          id: 'cmp-all-hist',
          badge: 'Campnex • Search History',
          title: 'Open Campnex Ad Library Home',
          subtitle: 'Browse recent competitor searches or filter by location & category',
          target: { workspace: 'campnex', label: 'Campnex → Ad Library' },
        },
      ],
      followUps: ['Show PUMA ads', 'Show Royal Enfield ads', 'Open Socionix Competitors'],
    };
  }

  // 3. Attention / Overview / Help across platform or global
  if (
    q.includes('attention') ||
    q.includes('overview') ||
    q.includes('summary') ||
    q.includes('status today') ||
    q.includes('what should i') ||
    q === 'help' ||
    q.includes('what can you do')
  ) {
    if (ws === 'geobiz') {
      return {
        text: `Here is your GeoBiz priority checklist for ${selectedAccount}. Click any item to open the corresponding screen:`,
        outputs: [
          {
            id: 'ov-gb-rev',
            badge: 'GeoBiz • Reviews',
            title: 'Reply to Unanswered Reviews',
            subtitle: 'Review customer sentiment and configure Auto Responder rules',
            metric: '6,642 pending',
            target: { workspace: 'GeoBiz', geoBizTab: 'geobiz-reviews', label: 'GeoBiz → Reviews' },
          },
          {
            id: 'ov-gb-stat',
            badge: 'GeoBiz • Status',
            title: 'Resolve Unverified & Action Needed Profiles',
            subtitle: 'Check listing verification health across outlets',
            metric: 'Status Tracker',
            target: { workspace: 'GeoBiz', geoBizTab: 'geobiz-status', label: 'GeoBiz → Status' },
          },
          {
            id: 'ov-gb-aud',
            badge: 'GeoBiz • Audit',
            title: 'Inspect GMB Audit Scores',
            subtitle: 'Verify missing hours, photos, and profile completeness',
            metric: 'Audit Table',
            target: { workspace: 'GeoBiz', geoBizTab: 'geobiz-audit', label: 'GeoBiz → Audit' },
          },
        ],
        followUps: ['Schedule a CSV report', 'Open Keyword Tracker', 'Go to Main Dashboard'],
      };
    }

    if (ws === 'socionix') {
      return {
        text: `Here is your Socionix priority summary for ${selectedAccount}. Click an output to navigate:`,
        outputs: [
          {
            id: 'ov-soc-app',
            badge: 'Socionix • Approvals',
            title: 'Review Pending Social Approvals',
            subtitle: 'Approve or reject dealer posts queued for publishing',
            metric: `${pendingApprovalCount} pending`,
            target: { workspace: 'Socionix', socionixTab: 'approvals', label: 'Socionix → Approvals' },
          },
          {
            id: 'ov-soc-cal',
            badge: 'Socionix • Calendar',
            title: 'Check Scheduled Content Calendar',
            subtitle: 'Verify upcoming Facebook, Instagram & GMB post dates',
            metric: `${postsCount} posts`,
            target: { workspace: 'Socionix', socionixTab: 'calendar', label: 'Socionix → Calendar' },
          },
          {
            id: 'ov-soc-new',
            badge: 'Socionix • Composer',
            title: 'Publish a New Post',
            subtitle: 'Create an image or carousel post across selected dealers',
            target: { workspace: 'Socionix', socionixView: 'create-image-post', label: 'Socionix → Create Post' },
          },
        ],
        followUps: ['Open competitor insights', 'View social reports', 'Go to Main Dashboard'],
      };
    }

    // Global summary across entire G360 suite
    return {
      text: `Here's a cross-platform snapshot for ${selectedAccount}. Click any item below to jump straight to that screen:`,
      outputs: [
        {
          id: 'gl-gb-rev',
          badge: 'GeoBiz • Reviews',
          title: '6,642 Customer Reviews Pending Reply',
          subtitle: '4.5★ average across 9,067 reviews • Open Reviews & Auto Responder',
          metric: 'Action needed',
          target: { workspace: 'GeoBiz', geoBizTab: 'geobiz-reviews', label: 'GeoBiz → Reviews' },
        },
        {
          id: 'gl-soc-app',
          badge: 'Socionix • Approvals',
          title: `${pendingApprovalCount} Social Posts Awaiting Approval`,
          subtitle: `Out of ${postsCount} total posts across connected outlets`,
          metric: 'Queue ready',
          target: { workspace: 'Socionix', socionixTab: 'approvals', label: 'Socionix → Approvals' },
        },
        {
          id: 'gl-cmp-ads',
          badge: 'Campnex • Ad Library',
          title: 'Competitor Ads Running (KTM, PUMA, Bajaj)',
          subtitle: 'Inspect active Meta creatives, platforms & regional spend',
          metric: 'Ad Library',
          target: { workspace: 'campnex', campnexQuery: 'KTM India', label: 'Campnex → KTM India Ads' },
        },
        {
          id: 'gl-bam-app',
          badge: 'BAM • Creative Approval',
          title: `Review ${bamCreativesCount} Brand Assets`,
          subtitle: 'Open BAM repository or creative approval queue',
          metric: 'Creative Studio',
          target: { workspace: 'BAM', bamTab: 'creative-approval', label: 'BAM → Creative Approval' },
        },
      ],
      followUps: ['Manage Dealer Master', 'Schedule GeoBiz CSV Report', 'Open Mint360 Leads'],
    };
  }

  // 4. GeoBiz specific intents (Reviews, Verification/Status, Audit, Keywords, Updates, Reports)
  if (q.includes('review') || q.includes('rating') || q.includes('sentiment') || q.includes('auto responder')) {
    return {
      text: 'GeoBiz tracks 9,067 total customer reviews (4.5★ average) with 2,425 responded and 6,642 awaiting replies. Click to open Reviews or configure Auto Responder:',
      outputs: [
        {
          id: 'gb-reviews-go',
          badge: 'GeoBiz • Reviews',
          title: 'Open GMB Reviews & Auto Responder',
          subtitle: 'Filter by rating, sentiment trend, and reply status',
          metric: '4.5★ • 9,067',
          target: { workspace: 'GeoBiz', geoBizTab: 'geobiz-reviews', label: 'GeoBiz → Reviews' },
        },
        {
          id: 'gb-rep-rev',
          badge: 'GeoBiz • Create Report',
          title: 'Schedule Review Report (CSV)',
          subtitle: 'Set Daily / Weekly / Monthly review summaries by email',
          target: { workspace: 'GeoBiz', geoBizTab: 'geobiz-reports', label: 'GeoBiz → Create Report' },
        },
      ],
      followUps: ['Check GMB audit score', 'Locations needing verification', 'Back to Main Dashboard'],
    };
  }

  if (q.includes('verif') || q.includes('status') || q.includes('unverified')) {
    return {
      text: 'You can inspect Verified, Unverified, In Verification, and Action Needed Google Business outlets in GeoBiz Status:',
      outputs: [
        {
          id: 'gb-status-go',
          badge: 'GeoBiz • Status',
          title: 'Open Listing Verification Status',
          subtitle: 'View counts by status and export verification breakdowns',
          metric: '5 status tiers',
          target: { workspace: 'GeoBiz', geoBizTab: 'geobiz-status', label: 'GeoBiz → Status' },
        },
        {
          id: 'gb-dash-go',
          badge: 'GeoBiz • Dashboard',
          title: 'Open GeoBiz Main Dashboard',
          subtitle: 'Filter regional performance by Channel, Zone, Region, City & Outlet',
          target: { workspace: 'GeoBiz', geoBizTab: 'recent', label: 'GeoBiz → Dashboard' },
        },
      ],
      followUps: ['Show pending reviews', 'Check GMB audit score'],
    };
  }

  if (q.includes('audit') || q.includes('completeness') || q.includes('score')) {
    return {
      text: 'Audit scores evaluate each dealership outlet’s Google Business profile completeness, hours, categories, and media coverage:',
      outputs: [
        {
          id: 'gb-audit-go',
          badge: 'GeoBiz • Audit',
          title: 'Open GMB Profile Audit',
          subtitle: 'Review store-level audit scores and download CSV audit data',
          metric: 'Store Audit',
          target: { workspace: 'GeoBiz', geoBizTab: 'geobiz-audit', label: 'GeoBiz → Audit' },
        },
      ],
      followUps: ['Open Keyword Tracker', 'Schedule a CSV report'],
    };
  }

  if (q.includes('keyword')) {
    return {
      text: 'Track local search keyword rankings and map pack visibility across dealership cities in GeoBiz Keyword Tracker:',
      outputs: [
        {
          id: 'gb-kw-go',
          badge: 'GeoBiz • Keyword Tracker',
          title: 'Open Local Keyword Tracker',
          subtitle: 'Monitor city-wise keyword rank movements and search share',
          metric: 'Rank Tracker',
          target: { workspace: 'GeoBiz', geoBizTab: 'geobiz-keywords', label: 'GeoBiz → Keyword Tracker' },
        },
      ],
      followUps: ['Open GMB Updates', 'Check GMB audit score'],
    };
  }

  if (q.includes('update') || q.includes('gmb post')) {
    return {
      text: 'Manage Google Business Profile offers, events, and announcement updates across outlets:',
      outputs: [
        {
          id: 'gb-upd-go',
          badge: 'GeoBiz • Updates',
          title: 'Open GMB Updates Publisher',
          subtitle: 'View and push local Google Business updates & offers',
          target: { workspace: 'GeoBiz', geoBizTab: 'geobiz-updates', label: 'GeoBiz → Updates' },
        },
      ],
      followUps: ['Show pending reviews', 'Create a new image post'],
    };
  }

  // 5. Reports / Schedule CSV Report (context-aware: GeoBiz vs Socionix vs Global)
  if (q.includes('report') || q.includes('csv') || q.includes('schedule report')) {
    const geoBizCard: ChatOutputCard = {
      id: 'rep-gb',
      badge: 'GeoBiz • Create Report',
      title: 'GeoBiz Create & Schedule CSV Report',
      subtitle: 'Select GMB outlets and schedule Daily / Weekly / Monthly email delivery',
      metric: 'CSV Scheduler',
      target: { workspace: 'GeoBiz', geoBizTab: 'geobiz-reports', label: 'GeoBiz → Create Report' },
    };
    const socionixCard: ChatOutputCard = {
      id: 'rep-soc',
      badge: 'Socionix • Reports',
      title: 'Socionix Social Analytics Reports',
      subtitle: 'Download channel engagement, reach, and dealer posting metrics',
      metric: 'Analytics',
      target: { workspace: 'Socionix', socionixTab: 'reports', label: 'Socionix → Reports' },
    };

    if (ws === 'geobiz') {
      return {
        text: 'Open GeoBiz Create Report to pick GMB locations, schedule recurring CSV delivery (Daily / Weekly / Monthly), or send via email:',
        outputs: [geoBizCard, socionixCard],
        followUps: ['Show pending reviews', 'Locations needing verification'],
      };
    }
    if (ws === 'socionix') {
      return {
        text: 'Open Socionix Reports for social performance metrics, or switch to GeoBiz to schedule GMB CSV reports:',
        outputs: [socionixCard, geoBizCard],
        followUps: ['Open content calendar', 'Posts awaiting approval'],
      };
    }
    return {
      text: 'Choose which reporting workspace you want to open:',
      outputs: [geoBizCard, socionixCard],
      followUps: ['What needs attention today?', 'Show competitor ads'],
    };
  }

  // 6. Socionix intents (Create post, Approvals, Calendar, Accounts, Competitors, Learning)
  if (q.includes('create post') || q.includes('new post') || q.includes('publish') || q.includes('image post')) {
    return {
      text: 'Launch the Socionix post composer to create, preview, and publish content across Facebook, Instagram, LinkedIn, and dealer outlets:',
      outputs: [
        {
          id: 'soc-compose-go',
          badge: 'Socionix • Composer',
          title: 'Open Create Image Post',
          subtitle: 'Attach creatives from upload or BAM repository and select outlets',
          metric: 'New Post',
          target: {
            workspace: 'Socionix',
            socionixView: 'create-image-post',
            label: 'Socionix → Create Post',
          },
        },
        {
          id: 'soc-bam-go',
          badge: 'BAM • Repository',
          title: 'Pick Approved Assets in BAM',
          subtitle: `Browse ${bamCreativesCount} reusable brand creatives first`,
          target: { workspace: 'BAM', bamTab: 'repository', label: 'BAM → Repository' },
        },
      ],
      followUps: ['Open content calendar', 'Posts awaiting approval'],
    };
  }

  if (q.includes('calendar') || q.includes('upcoming')) {
    return {
      text: `Inspect scheduled and published social campaigns for ${selectedAccount} in the Socionix Content Calendar:`,
      outputs: [
        {
          id: 'soc-cal-go',
          badge: 'Socionix • Calendar',
          title: 'Open Publishing Calendar',
          subtitle: `Browse ${postsCount} posts arranged by scheduled date & channel`,
          metric: `${postsCount} posts`,
          target: { workspace: 'Socionix', socionixTab: 'calendar', label: 'Socionix → Calendar' },
        },
      ],
      followUps: ['Create a new image post', 'Posts awaiting approval'],
    };
  }

  if (q.includes('approval') || q.includes('pending') || q.includes('approve')) {
    const socCard: ChatOutputCard = {
      id: 'app-soc',
      badge: 'Socionix • Approvals',
      title: 'Social Post Approval Queue',
      subtitle: `${pendingApprovalCount} posts currently waiting for review`,
      metric: `${pendingApprovalCount} pending`,
      target: { workspace: 'Socionix', socionixTab: 'approvals', label: 'Socionix → Approvals' },
    };
    const bamCard: ChatOutputCard = {
      id: 'app-bam',
      badge: 'BAM • Creative Approval',
      title: 'Brand Asset Creative Approvals',
      subtitle: 'Review and approve localized brand creative variations',
      metric: 'BAM Queue',
      target: { workspace: 'BAM', bamTab: 'creative-approval', label: 'BAM → Creative Approval' },
    };
    return {
      text:
        ws === 'bam'
          ? 'Open Creative Approval in BAM to review pending creative assets:'
          : 'You can review pending approvals in Socionix or BAM:',
      outputs: ws === 'bam' ? [bamCard, socCard] : [socCard, bamCard],
      followUps: ['Open content calendar', 'Open asset repository'],
    };
  }

  if (q.includes('competitor') || q.includes('ad library') || q.includes('campnex') || q.includes('ads')) {
    const cmpCard: ChatOutputCard = {
      id: 'cmp-main',
      badge: 'Campnex • Ad Library',
      title: 'Campnex Competitor Ad Library',
      subtitle: 'Search Meta ads by competitor (KTM India, PUMA, Bajaj Auto, Royal Enfield)',
      metric: 'Live Ads',
      target: { workspace: 'campnex', label: 'Campnex → Ad Library' },
    };
    const socCompCard: ChatOutputCard = {
      id: 'soc-comp',
      badge: 'Socionix • Competitors',
      title: 'Socionix Competitor Benchmarking',
      subtitle: 'Compare engagement rate, posting frequency & share of voice',
      metric: 'Social Share',
      target: { workspace: 'Socionix', socionixTab: 'competitors', label: 'Socionix → Competitors' },
    };
    return {
      text: 'Inspect live competitor ads in Campnex Ad Library or social benchmarking in Socionix Competitors:',
      outputs: ws === 'socionix' ? [socCompCard, cmpCard] : [cmpCard, socCompCard],
      followUps: ['Show KTM India ads', 'Show PUMA ads', 'Show Royal Enfield ads'],
    };
  }

  if (q.includes('learn') || q.includes('training') || q.includes('guide')) {
    return {
      text: 'Explore social playbooks, reel creation guides, and dealership tutorials in Socionix Learning:',
      outputs: [
        {
          id: 'soc-learn-go',
          badge: 'Socionix • Learning',
          title: 'Open Learning & Playbooks',
          subtitle: 'Dealer onboarding guides and campaign best practices',
          target: { workspace: 'Socionix', socionixTab: 'learning', label: 'Socionix → Learning' },
        },
      ],
    };
  }

  // 7. BAM intents
  if (q.includes('bam') || q.includes('asset') || q.includes('repository') || q.includes('creative') || q.includes('image editor') || q.includes('translat')) {
    if (q.includes('trend') || q.includes('trendvizor')) {
      return {
        text: 'Browse trending creatives in TrendVizor:',
        outputs: [
          {
            id: 'tv-go',
            badge: 'TrendVizor • Studio',
            title: 'Open TrendVizor Live Creatives',
            subtitle: 'Explore top trending visuals across automotive & lifestyle',
            target: { workspace: 'TrendVizor', label: 'TrendVizor → Live Creatives' },
          },
        ],
      };
    }
    if (q.includes('translat')) {
      return {
        text: 'Localize creative taglines and copy in BAM Translation:',
        outputs: [
          {
            id: 'bam-tr',
            badge: 'BAM • Translation',
            title: 'Open Translation & Localization',
            subtitle: 'Translate asset copy across regional Indian languages',
            target: { workspace: 'BAM', bamTab: 'translation', label: 'BAM → Translation' },
          },
        ],
      };
    }
    if (q.includes('editor')) {
      return {
        text: 'Open the BAM AI Image Editor to resize or enhance brand creatives:',
        outputs: [
          {
            id: 'bam-ed',
            badge: 'BAM • AI Editor',
            title: 'Open AI Image Editor',
            subtitle: 'Resize dimensions, apply filters, and upscale creatives',
            target: { workspace: 'BAM', bamTab: 'image-editor', label: 'BAM → AI Image Editor' },
          },
        ],
      };
    }
    return {
      text: `You have ${bamCreativesCount} creatives in BAM along with TrendVizor inspiration:`,
      outputs: [
        {
          id: 'bam-repo-go',
          badge: 'BAM • Repository',
          title: 'Open Brand Asset Repository',
          subtitle: `Search, filter, and deploy ${bamCreativesCount} brand creatives`,
          metric: `${bamCreativesCount} assets`,
          target: { workspace: 'BAM', bamTab: 'repository', label: 'BAM → Repository' },
        },
        {
          id: 'tv-go2',
          badge: 'TrendVizor • Studio',
          title: 'Open TrendVizor Live Creatives',
          subtitle: 'Discover trending formats across competitors',
          target: { workspace: 'TrendVizor', label: 'TrendVizor → Live Creatives' },
        },
      ],
      followUps: ['Pending creative approvals', 'Create a new image post'],
    };
  }

  // 8. Mint360 CRM intents
  if (q.includes('lead') || q.includes('crm') || q.includes('mint') || q.includes('followup') || q.includes('follow-up')) {
    return {
      text: 'Manage dealership inquiries, follow-ups, and lead configuration in Mint360:',
      outputs: [
        {
          id: 'm360-d',
          badge: 'Mint360 • Dashboard',
          title: 'Open Mint360 Lead Dashboard',
          subtitle: 'Track total leads, conversions, and response SLA',
          target: { workspace: 'Mint360', mint360Tab: 'dashboard', label: 'Mint360 → Dashboard' },
        },
        {
          id: 'm360-l',
          badge: 'Mint360 • Leads',
          title: 'Open Leads Pipeline',
          subtitle: 'Inspect incoming customer leads and dealer follow-ups',
          target: { workspace: 'Mint360', mint360Tab: 'leads', label: 'Mint360 → Leads' },
        },
        {
          id: 'm360-ll',
          badge: 'Mint360 • Settings',
          title: 'Lead Listing Configuration',
          subtitle: 'Manage lead source mappings & routing rules',
          target: { workspace: 'Mint360', mint360Tab: 'lead-listing', label: 'Mint360 → Lead Listing' },
        },
      ],
      followUps: ['What needs attention today?', 'Go to Main Dashboard'],
    };
  }

  // 9. Glocal Home Admin / Masters / Dealer / Product / Account / Users / Activity Logs
  if (q.includes('dealer') || q.includes('outlet')) {
    return {
      text: 'Add single/bulk dealer outlets, contact details, digital URLs, and working hours in Dealer Master:',
      outputs: [
        {
          id: 'gl-dm',
          badge: 'Glocal Home • Master',
          title: 'Open Dealer Master',
          subtitle: 'Onboard outlets via the 4-step Dealer & Location workflow',
          metric: '4-Step Setup',
          target: { workspace: 'Glocal Home', glocalTab: 'dealer-master', label: 'Glocal Home → Dealer Master' },
        },
        {
          id: 'gb-outlets',
          badge: 'GeoBiz • Outlets',
          title: 'View Outlets Performance in GeoBiz',
          subtitle: 'Check store codes, views, calls & direction clicks',
          target: { workspace: 'GeoBiz', geoBizTab: 'recent', label: 'GeoBiz → Dashboard' },
        },
      ],
      followUps: ['Open Product Master', 'Manage Agency Users', 'Open Accounts'],
    };
  }

  if (q.includes('product master') || q.includes('catalog') || q.includes('product')) {
    return {
      text: 'Manage SKU models, categories, and brand catalogs inside Product Master:',
      outputs: [
        {
          id: 'gl-pm',
          badge: 'Glocal Home • Master',
          title: 'Open Product Master',
          subtitle: 'View and configure product lines attached to accounts',
          target: { workspace: 'Glocal Home', glocalTab: 'product-master', label: 'Glocal Home → Product Master' },
        },
      ],
    };
  }

  if (q.includes('master')) {
    return {
      text: 'Open Glocal Home Masters to manage global master keys, Dealer Master, or Product Master:',
      outputs: [
        {
          id: 'gl-m-dm',
          badge: 'Glocal Home • Master',
          title: 'Dealer Master',
          subtitle: 'Create and manage dealer outlets and business hours',
          target: { workspace: 'Glocal Home', glocalTab: 'dealer-master', label: 'Glocal Home → Dealer Master' },
        },
        {
          id: 'gl-m-pm',
          badge: 'Glocal Home • Master',
          title: 'Product Master',
          subtitle: 'Manage vehicle / product catalogs across accounts',
          target: { workspace: 'Glocal Home', glocalTab: 'product-master', label: 'Glocal Home → Product Master' },
        },
        {
          id: 'gl-m-all',
          badge: 'Glocal Home • Master',
          title: 'Masters Directory',
          subtitle: 'Add custom master keys and active configurations',
          target: { workspace: 'Glocal Home', glocalTab: 'masters', label: 'Glocal Home → Masters' },
        },
      ],
    };
  }

  if (q.includes('user') || q.includes('agency')) {
    return {
      text: 'Manage agency team members, roles, and platform permissions in Agency Users:',
      outputs: [
        {
          id: 'gl-users',
          badge: 'Glocal Home • Agency Users',
          title: 'Open Agency Users Directory',
          subtitle: 'Add users, assign platform apps, and export CSV user lists',
          target: { workspace: 'Glocal Home', glocalTab: 'agency-users', label: 'Glocal Home → Agency Users' },
        },
      ],
    };
  }

  if (q.includes('account') || q.includes('onboard')) {
    const glAcc: ChatOutputCard = {
      id: 'gl-acc-go',
      badge: 'Glocal Home • Accounts',
      title: 'Accounts & Onboarding Directory',
      subtitle: 'Inspect client accounts, active services, secret keys & onboarding dashboard',
      metric: 'Account Management',
      target: { workspace: 'Glocal Home', glocalTab: 'account', label: 'Glocal Home → Accounts' },
    };
    const socAcc: ChatOutputCard = {
      id: 'soc-acc-go',
      badge: 'Socionix • Accounts',
      title: 'Connected Social Channels',
      subtitle: 'Check connected Facebook, Instagram & LinkedIn pages',
      target: { workspace: 'Socionix', socionixTab: 'accounts', label: 'Socionix → Accounts' },
    };
    return {
      text: 'Open client account onboarding in Glocal Home or social channel connections in Socionix:',
      outputs: ws === 'socionix' ? [socAcc, glAcc] : [glAcc, socAcc],
    };
  }

  if (q.includes('activity') || q.includes('log') || q.includes('history')) {
    const glLog: ChatOutputCard = {
      id: 'gl-log',
      badge: 'Glocal Home • Activity Logs',
      title: 'Global Platform Activity Logs',
      subtitle: 'Audit changes across accounts, users, and masters',
      target: { workspace: 'Glocal Home', glocalTab: 'activity-logs', label: 'Glocal Home → Activity Logs' },
    };
    const socLog: ChatOutputCard = {
      id: 'soc-log',
      badge: 'Socionix • Activity Logs',
      title: 'Social Publishing Activity Logs',
      subtitle: 'Inspect post approvals, edits & scheduling events',
      target: { workspace: 'Socionix', socionixTab: 'activity-logs', label: 'Socionix → Activity Logs' },
    };
    return {
      text: 'Inspect audit trails in Activity Logs:',
      outputs: ws === 'socionix' ? [socLog, glLog] : [glLog, socLog],
    };
  }

  if (q.includes('main dashboard') || q.includes('home') || q.includes('applications') || q.includes('all platform')) {
    return {
      text: 'Jump back to the Glocal Home Main Dashboard to view all connected applications and global administration:',
      outputs: [
        {
          id: 'go-home',
          badge: 'Glocal Home',
          title: 'Open Main Dashboard (Applications)',
          subtitle: `View all active platforms enabled for ${selectedAccount}`,
          target: { workspace: 'Glocal Home', glocalTab: 'my-applications', label: 'Glocal Home → Dashboard' },
        },
      ],
    };
  }

  // 10. Context-aware Fallback — always returns helpful clickable outputs for current workspace + global links
  const welcome = getContextWelcomeMessage(props);
  return {
    text: `I searched ${getWorkspaceLabel(props.selectedWorkspace)} and the G360 suite for "${rawQuery.trim()}". Click any matching screen below to open it:`,
    outputs: [
      ...(welcome.outputs || []).slice(0, 3),
      ...(ws !== 'glocal home'
        ? [
            {
              id: 'fb-home',
              badge: 'Glocal Home • Global',
              title: 'Open Main Dashboard',
              subtitle: 'Switch platforms or access Accounts, Users & Masters',
              target: { workspace: 'Glocal Home', glocalTab: 'my-applications' as const, label: 'Glocal Home → Dashboard' },
            },
          ]
        : []),
    ],
    followUps: getQuickPromptsForWorkspace(props.selectedWorkspace),
  };
}

export function G360AssistantChatbot(props: G360AssistantChatbotProps) {
  const { selectedWorkspace, selectedAccount, onNavigate } = props;
  const [isOpen, setIsOpen] = useState(false);
  const [pinOnNavigate, setPinOnNavigate] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [getContextWelcomeMessage(props)]);

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const prevWorkspaceRef = useRef(selectedWorkspace);

  // When switching workspaces and conversation only has the initial greeting (or user resets), update scope cleanly;
  // if conversation already has user messages, append a subtle context update pill!
  useEffect(() => {
    if (prevWorkspaceRef.current === selectedWorkspace) return;
    prevWorkspaceRef.current = selectedWorkspace;

    setMessages((prev) => {
      const hasUserTurns = prev.some((m) => m.role === 'user');
      if (!hasUserTurns) {
        return [getContextWelcomeMessage(props)];
      }
      const contextMsg = getContextWelcomeMessage(props);
      return [
        ...prev,
        {
          ...contextMsg,
          id: `ctx-${Date.now()}`,
          text: `Context updated to ${getWorkspaceLabel(selectedWorkspace)} (${selectedAccount}). Click any screen below or ask a question:`,
        },
      ];
    });
  }, [selectedWorkspace, selectedAccount]);

  useEffect(() => {
    if (!isOpen) return;
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  const activeQuickPrompts = useMemo(
    () => getQuickPromptsForWorkspace(selectedWorkspace),
    [selectedWorkspace]
  );

  const handleSendQuery = (textToSend?: string) => {
    const query = (textToSend ?? inputValue).trim();
    if (!query || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query,
      timestamp: nowTimeLabel(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = buildAssistantResponse(query, props);
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        timestamp: nowTimeLabel(),
        ...reply,
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 220);
  };

  const handleOutputClick = (card: ChatOutputCard) => {
    onNavigate(card.target);
    if (!pinOnNavigate) {
      setIsOpen(false);
    }
  };

  const handleResetChat = () => {
    setMessages([getContextWelcomeMessage(props)]);
    setInputValue('');
    setIsTyping(false);
  };

  return (
    <>
      {/* Floating Chat Launcher Button (Global + All Platforms) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            transition={{ duration: 0.18 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open G360 Assistant Chatbot"
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 pl-3.5 pr-4 rounded-full bg-primary text-white shadow-xl hover:bg-primary-dark active:scale-95 transition-all cursor-pointer border border-white/20"
          >
            <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center shrink-0">
              <Sparkles size={15} />
            </span>
            <div className="text-left leading-tight">
              <div className="text-[13px] font-bold tracking-tight">G360 Assistant</div>
              <div className="text-[10.5px] font-normal text-white/85">
                {selectedWorkspace.toLowerCase() === 'glocal home'
                  ? 'Global Mode'
                  : `${getWorkspaceLabel(selectedWorkspace)} Mode`}
              </div>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Interactive Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed bottom-5 right-5 z-50 w-[410px] max-w-[calc(100vw-2rem)] h-[600px] max-h-[calc(100vh-3.5rem)] bg-bg-surface border border-border-default rounded-2xl shadow-2xl flex flex-col overflow-hidden font-sans"
          >
            {/* Header */}
            <div className="px-4 py-3.5 bg-gradient-to-r from-primary to-blue-600 text-white flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Bot size={18} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-[14.5px] font-bold leading-tight truncate">
                      G360 Assistant
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-normal uppercase tracking-wider shrink-0">
                      {selectedWorkspace.toLowerCase() === 'glocal home'
                        ? 'Global'
                        : getWorkspaceLabel(selectedWorkspace)}
                    </span>
                  </div>
                  <p className="text-[11px] font-normal text-white/85 truncate mt-0.5">
                    Account: {selectedAccount} • Click any output to navigate
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setPinOnNavigate((v) => !v)}
                  title={pinOnNavigate ? 'Unpin on navigate' : 'Keep chat open when navigating'}
                  aria-label="Toggle keep chat open when navigating"
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                    pinOnNavigate ? 'bg-white/25 text-white' : 'hover:bg-white/15 text-white/85'
                  }`}
                >
                  {pinOnNavigate ? <Pin size={14} /> : <PinOff size={14} />}
                </button>
                <button
                  type="button"
                  onClick={handleResetChat}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="w-8 h-8 rounded-lg hover:bg-white/15 text-white/85 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <RotateCcw size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close assistant"
                  aria-label="Close assistant"
                  className="w-8 h-8 rounded-lg hover:bg-white/15 text-white/85 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Quick Context Scope Bar */}
            <div className="px-4 py-2 bg-bg-page border-b border-border-default flex items-center justify-between gap-2 text-[11px] font-normal text-text-secondary shrink-0">
              <div className="flex items-center gap-1.5 min-w-0 truncate">
                <Compass size={12} className="text-primary shrink-0" />
                <span className="truncate">
                  Scope: <span className="text-text-primary">{getWorkspaceLabel(selectedWorkspace)}</span>
                </span>
              </div>
              {selectedWorkspace.toLowerCase() !== 'glocal home' && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      workspace: 'Glocal Home',
                      glocalTab: 'my-applications',
                      label: 'Glocal Home → Main Dashboard',
                    })
                  }
                  className="text-primary hover:underline cursor-pointer shrink-0"
                >
                  Main Dashboard
                </button>
              )}
            </div>

            {/* Message Thread */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-bg-page/40">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col gap-2 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[13px] font-normal leading-relaxed shadow-2xs ${
                      msg.role === 'user'
                        ? 'bg-primary text-white rounded-br-sm'
                        : 'bg-bg-surface border border-border-default text-text-primary rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Interactive Clickable Outputs */}
                  {msg.role === 'assistant' && msg.outputs && msg.outputs.length > 0 && (
                    <div className="w-full space-y-2">
                      {msg.outputs.map((card) => (
                        <button
                          key={card.id}
                          type="button"
                          onClick={() => handleOutputClick(card)}
                          className="w-full text-left bg-bg-surface border border-border-default hover:border-primary/50 hover:bg-primary-container/25 rounded-xl p-3 transition-all shadow-2xs hover:shadow-sm group cursor-pointer flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex items-center flex-wrap gap-1.5">
                              <span className="px-2 py-0.5 rounded-full bg-primary-container text-primary text-[10.5px] font-normal">
                                {card.badge}
                              </span>
                              {card.metric && (
                                <span className="px-2 py-0.5 rounded-full bg-bg-page border border-border-default text-text-secondary text-[10.5px] font-normal tabular-nums">
                                  {card.metric}
                                </span>
                              )}
                            </div>
                            <div className="text-[13px] font-bold text-text-primary group-hover:text-primary transition-colors truncate">
                              {card.title}
                            </div>
                            <p className="text-[11.5px] font-normal text-text-secondary line-clamp-2 leading-snug">
                              {card.subtitle}
                            </p>
                          </div>
                          <span className="w-7 h-7 rounded-lg bg-bg-page border border-border-default group-hover:bg-primary group-hover:border-primary group-hover:text-white text-text-secondary flex items-center justify-center shrink-0 transition-colors">
                            <ArrowUpRight size={14} />
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Contextual Follow-up Prompts */}
                  {msg.role === 'assistant' && msg.followUps && msg.followUps.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {msg.followUps.slice(0, 4).map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => handleSendQuery(prompt)}
                          className="px-2.5 py-1 rounded-full bg-bg-surface border border-border-default hover:border-primary/40 hover:text-primary text-[11.5px] font-normal text-text-secondary transition-colors cursor-pointer"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start">
                  <div className="bg-bg-surface border border-border-default rounded-2xl rounded-bl-sm px-3.5 py-2.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Footer Input + Suggested Prompts Strip */}
            <div className="p-3 bg-bg-surface border-t border-border-default space-y-2 shrink-0">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 custom-scrollbar">
                {activeQuickPrompts.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleSendQuery(chip)}
                    className="px-2.5 py-1 rounded-full bg-bg-page border border-border-default hover:border-primary/40 hover:text-primary text-[11px] font-normal text-text-secondary whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendQuery();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={
                    selectedWorkspace.toLowerCase() === 'glocal home'
                      ? 'Ask across G360 (reviews, ads, dealers, reports)...'
                      : `Ask ${getWorkspaceLabel(selectedWorkspace)} Assistant or jump anywhere...`
                  }
                  className="flex-1 h-10 px-3.5 rounded-xl border border-border-default bg-bg-page text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:bg-bg-surface focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  aria-label="Send message"
                  className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center hover:bg-primary-dark active:scale-95 transition-all cursor-pointer disabled:opacity-45 shrink-0"
                >
                  <Send size={15} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
