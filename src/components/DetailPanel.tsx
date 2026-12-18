import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, ChevronLeft, ChevronRight, Star, Settings2, Share, 
  User, Image as ImageIcon, Trash2, PlayCircle, Play, 
  ListFilter, ChevronDown, Facebook, Instagram, Check,
  BadgeCheck, Bookmark, Globe, Heart, MessageCircle, Moon, Send, Sun, ThumbsUp
} from 'lucide-react';
import { Post } from '../types';

interface DetailPanelProps {
  post: Post | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit?: (post: Post) => void;
  onDuplicate?: (post: Post) => void;
  onDelete?: (post: Post) => void;
  onApprove?: (post: Post) => void;
  onReject?: (post: Post) => void;
  onUpdatePost?: (post: Post) => void;
  currentUserRole?: string;
}

export function DetailPanel({ post, isOpen, onClose, onEdit, onDuplicate, onDelete, onApprove, onReject, onUpdatePost, currentUserRole }: DetailPanelProps) {
  const [imageError, setImageError] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [previewPlatform, setPreviewPlatform] = useState<'instagram' | 'facebook'>('instagram');
  const [previewTheme, setPreviewTheme] = useState<'light' | 'dark'>('light');
  const [isLiked, setIsLiked] = useState(false);
  const [isCaptionExpanded, setIsCaptionExpanded] = useState(false);

  // Filters State
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);
  const [filterOutletName, setFilterOutletName] = useState('');
  const [filterZone, setFilterZone] = useState('');

  // Dynamic status breakdown calculations
  const totalOutletsCount = post?.outlets?.length || 0;
  const approvedCount = post?.outlets?.filter(o => o.status === 'Published').length || 0;
  const pendingCount = post?.outlets?.filter(o => o.status === 'Pending').length || 0;
  const rejectedCount = post?.outlets?.filter(o => o.status === 'Rejected').length || 0;
  const failedCount = post?.outlets?.filter(o => o.status === 'Failed').length || 0;

  // Percentages for the progress bar
  const approvedPct = totalOutletsCount > 0 ? (approvedCount / totalOutletsCount) * 100 : 0;
  const pendingPct = totalOutletsCount > 0 ? (pendingCount / totalOutletsCount) * 100 : 0;
  const rejectedPct = totalOutletsCount > 0 ? (rejectedCount / totalOutletsCount) * 100 : 0;
  const failedPct = totalOutletsCount > 0 ? (failedCount / totalOutletsCount) * 100 : 0;
  const [filterRegion, setFilterRegion] = useState('');
  const [filterCity, setFilterCity] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [outletToDelete, setOutletToDelete] = useState<{ id: string; name: string } | null>(null);
  const [selectedOutlets, setSelectedOutlets] = useState<string[]>([]);
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);

  // Robustly extract and format hashtags from post
  const postHashtags = useMemo(() => {
    if (!post) return [];
    if (Array.isArray(post.hashtags) && post.hashtags.length > 0) {
      return post.hashtags.map(h => h.startsWith('#') ? h : `#${h}`);
    }
    if (typeof post.hashtags === 'string' && (post.hashtags as string).trim()) {
      return (post.hashtags as string).split(/[,\s]+/).filter(Boolean).map(h => h.startsWith('#') ? h : `#${h}`);
    }
    const fromCaption = post.caption?.match(/(?:^|\s)(#[a-zA-Z0-9_]+)/g);
    if (fromCaption && fromCaption.length > 0) {
      return fromCaption.map(h => h.trim());
    }
    if (post.id === 'new-process-post' || post.caption?.includes('ADV 390')) {
      return ['#KTMAdventure', '#ADV390', '#Publishing'];
    }
    return [];
  }, [post]);

  const getOutletMetrics = (outlet: any) => {
    const hash = (outlet.code || outlet.name || '0').split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0);
    const reachDefault = `${(12 + (hash % 80) / 10).toFixed(1)}K`;
    const erDefault = `${(3.0 + (hash % 200) / 100).toFixed(2)}%`;
    const keepDefault = 25 + (hash % 30);
    const niceDefault = 350 + (hash % 200);
    const commentDefault = 20 + (hash % 25);
    const shareDefault = 30 + (hash % 35);

    return {
      reach: outlet.reach || (outlet.status === 'Published' ? '15.1K' : reachDefault),
      engagementRate: outlet.engagementRate || outlet.er || (outlet.status === 'Published' ? '3.65%' : erDefault),
      keep: outlet.keep !== undefined ? outlet.keep : (outlet.status === 'Published' ? 39 : keepDefault),
      nice: outlet.nice !== undefined ? outlet.nice : (outlet.status === 'Published' ? 433 : niceDefault),
      comment: outlet.comment !== undefined ? outlet.comment : (outlet.status === 'Published' ? 30 : commentDefault),
      share: outlet.share !== undefined ? outlet.share : (outlet.status === 'Published' ? 48 : shareDefault),
    };
  };

  useEffect(() => {
    setImageError(false);
    setCurrentImageIndex(0);
    setPreviewPlatform(post?.platform === 'facebook' ? 'facebook' : 'instagram');
    setIsLiked(false);
    setIsCaptionExpanded(false);
    // Reset filters when a new post is selected
    setFilterOutletName('');
    setFilterZone('');
    setFilterRegion('');
    setFilterCity('');
    setFilterStatus('');
    setOutletToDelete(null);
    setSelectedOutlets([]);
    setIsBulkDeleteModalOpen(false);
  }, [post?.id, post?.image]);

  const handleDeleteOutlet = (outletId: string) => {
    if (!post) return;
    const updatedOutlets = post.outlets.filter(o => o.id !== outletId);
    const updatedPost: Post = {
      ...post,
      outlets: updatedOutlets,
      outletsCount: updatedOutlets.length,
      totalCount: updatedOutlets.length,
      publishedCount: updatedOutlets.filter(o => o.status === 'Published').length
    };
    onUpdatePost?.(updatedPost);
  };
  if (!post) return null;

  const imagesList = post.images && post.images.length > 0 ? post.images : [post.image];
  const hasCarousel = post.type === 'CAROUSEL' && imagesList.length > 1;

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setImageError(false);
    setCurrentImageIndex((prev) => (prev === imagesList.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setImageError(false);
    setCurrentImageIndex((prev) => (prev === 0 ? imagesList.length - 1 : prev - 1));
  };

  // Unique options lists for filters
  const zones = Array.from(new Set(post.outlets.map(o => o.zone).filter(Boolean))).sort();
  const regions = Array.from(new Set(post.outlets.map(o => o.region).filter(Boolean))).sort();
  const cities = Array.from(new Set(post.outlets.map(o => o.city).filter(Boolean))).sort();
  const statuses = Array.from(new Set(post.outlets.map(o => o.status).filter(Boolean))).sort();

  // Filter outlets list
  const filteredOutlets = post.outlets.filter(outlet => {
    if (filterOutletName && !outlet.name.toLowerCase().includes(filterOutletName.toLowerCase())) return false;
    if (filterZone && outlet.zone !== filterZone) return false;
    if (filterRegion && outlet.region !== filterRegion) return false;
    if (filterCity && outlet.city !== filterCity) return false;
    if (filterStatus && outlet.status !== filterStatus) return false;
    return true;
  });

  const handleSelectAllOutlets = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const selectable = filteredOutlets.filter(o => o.status !== 'Published');
      setSelectedOutlets(selectable.map(o => o.id));
    } else {
      setSelectedOutlets([]);
    }
  };

  const handleToggleOutlet = (outletId: string) => {
    setSelectedOutlets(prev => 
      prev.includes(outletId) 
        ? prev.filter(id => id !== outletId) 
        : [...prev, outletId]
    );
  };

  const handleBulkDeleteOutlets = () => {
    if (!post) return;
    const updatedOutlets = post.outlets.filter(o => !selectedOutlets.includes(o.id));
    const updatedPost: Post = {
      ...post,
      outlets: updatedOutlets,
      outletsCount: updatedOutlets.length,
      totalCount: updatedOutlets.length,
      publishedCount: updatedOutlets.filter(o => o.status === 'Published').length
    };
    onUpdatePost?.(updatedPost);
    setSelectedOutlets([]);
    setIsBulkDeleteModalOpen(false);
  };

  const handleBulkApproveOutlets = () => {
    if (!post) return;
    const updatedOutlets = post.outlets.map(o => {
      if (selectedOutlets.includes(o.id) && o.status === 'Pending') {
        return { ...o, status: 'Published' as const };
      }
      return o;
    });
    const updatedPost: Post = {
      ...post,
      outlets: updatedOutlets,
      publishedCount: updatedOutlets.filter(o => o.status === 'Published').length
    };
    onUpdatePost?.(updatedPost);
    setSelectedOutlets([]);
  };

  const handleBulkRejectOutlets = () => {
    if (!post) return;
    const updatedOutlets = post.outlets.map(o => {
      if (selectedOutlets.includes(o.id) && o.status === 'Pending') {
        return { ...o, status: 'Rejected' as const };
      }
      return o;
    });
    const updatedPost: Post = {
      ...post,
      outlets: updatedOutlets,
      publishedCount: updatedOutlets.filter(o => o.status === 'Published').length
    };
    onUpdatePost?.(updatedPost);
    setSelectedOutlets([]);
  };

  const isFullyPublished = post.status === 'Published' && post.publishedCount === post.totalCount;
  const selectableOutlets = filteredOutlets.filter(o => o.status !== 'Published');
  const isAllSelectableChecked = selectableOutlets.length > 0 && 
    selectableOutlets.every(o => selectedOutlets.includes(o.id));

  const selectedPendingOutlets = post.outlets.filter(
    o => selectedOutlets.includes(o.id) && o.status === 'Pending'
  );
  const showApproveRejectActions = selectedPendingOutlets.length > 0;

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'instagram':
        return (
          <div className="flex items-center justify-center w-6 h-6 rounded-md bg-[#FFF0F6] text-[#D0176F] border border-[#FFD6E8]/45 shadow-sm shrink-0">
            <Instagram className="w-3.5 h-3.5" />
          </div>
        );
      case 'facebook':
        return (
          <div className="flex items-center justify-center w-6 h-6 rounded-md bg-[#E3F0FC] text-primary border border-[#BAE0FF]/45 shadow-sm shrink-0">
            <Facebook className="w-3.5 h-3.5" />
          </div>
        );
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Published':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-normal border border-success-dark/15 bg-success-container text-success-dark leading-none whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-success" />
            Published
          </span>
        );
      case 'Failed':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-normal border border-error/15 bg-error-container text-on-error-container leading-none whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-error" />
            Failed
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-normal border border-warning/15 bg-warning-container text-on-warning-container leading-none whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-warning" />
            {post.postedBy === 'Editor' ? 'Pending Approval' : 'Pending'}
          </span>
        );
      case 'Rejected':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-normal border border-border-emphasis bg-bg-surface-secondary text-text-secondary leading-none whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
            Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-normal border border-border-emphasis/25 bg-bg-surface-secondary text-text-secondary leading-none whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-text-tertiary" />
            {status}
          </span>
        );
    }
  };

  const renderPostPreview = () => {
    const isDark = previewTheme === 'dark';
    const handleSlug = post.accountName.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'brand_official';
    const captionText = post.caption?.trim() || '';
    const shouldTruncate = captionText.length > 95 && !isCaptionExpanded;
    const displayCaption = shouldTruncate ? `${captionText.slice(0, 95)}...` : captionText;
    const formattedHashtags = postHashtags.filter(tag => !captionText.toLowerCase().includes(tag.toLowerCase()));
    const mediaSrc = imagesList[currentImageIndex];

    const renderMediaContent = (aspectClass: string, isVerticalOverlay = false) => (
      <div className={`relative w-full ${aspectClass} ${isDark ? 'bg-neutral-950' : 'bg-bg-surface-secondary'} flex items-center justify-center overflow-hidden`}>
        {imageError ? (
          <div className={`w-full h-full flex flex-col items-center justify-center gap-1.5 select-none ${isDark ? 'bg-neutral-900 text-neutral-500' : 'bg-bg-surface-secondary text-text-tertiary'}`}>
            <ImageIcon className="w-8 h-8 opacity-60" strokeWidth={1.5} />
            <span className="text-[10px] font-normal uppercase tracking-wider">Preview not available</span>
          </div>
        ) : (
          <img
            src={mediaSrc}
            alt={`${post.accountName} ${previewPlatform} preview`}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        )}

        {(post.type === 'VIDEO' || post.type === 'REEL') && !isVerticalOverlay && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/15">
            <PlayCircle className="w-11 h-11 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]" strokeWidth={1.5} />
          </div>
        )}

        {hasCarousel && (
          <>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/75 transition-colors backdrop-blur-xs z-20 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/75 transition-colors backdrop-blur-xs z-20 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/60 text-white text-[10px] font-normal tabular-nums backdrop-blur-xs z-20">
              {currentImageIndex + 1}/{imagesList.length}
            </span>
          </>
        )}
      </div>
    );

    return (
      <div className="mb-7 rounded-[20px] border border-border-default/90 bg-bg-page/70 p-2.5 sm:p-5 relative overflow-hidden">
        {/* Subtle studio dot grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:14px_14px] opacity-40 pointer-events-none" />

        {/* Preview Stage Toolbar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-normal uppercase tracking-wider text-text-secondary">
              Live Platform Preview
            </span>
            <span className="px-2 py-0.5 rounded-full bg-bg-surface border border-border-default/80 text-[10px] font-normal text-text-secondary uppercase">
              {post.type.replace('_', ' ')}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Platform Switcher */}
            <div className="flex items-center bg-bg-surface border border-border-default/90 p-0.5 rounded-xl shadow-2xs">
              <button
                type="button"
                onClick={() => setPreviewPlatform('instagram')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-normal transition-all cursor-pointer ${
                  previewPlatform === 'instagram'
                    ? 'bg-pink-50 text-[#D0176F] shadow-2xs'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewPlatform('facebook')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-normal transition-all cursor-pointer ${
                  previewPlatform === 'facebook'
                    ? 'bg-primary-container text-primary shadow-2xs'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Facebook className="w-3.5 h-3.5" />
                <span>Facebook</span>
              </button>
            </div>

            {/* Light / Dark Mode Switch */}
            <div className="flex items-center bg-bg-surface border border-border-default/90 p-0.5 rounded-xl shadow-2xs">
              <button
                type="button"
                aria-label="Light preview theme"
                onClick={() => setPreviewTheme('light')}
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  !isDark ? 'bg-warning-container text-warning' : 'text-text-tertiary hover:text-text-secondary'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Dark preview theme"
                onClick={() => setPreviewTheme('dark')}
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  isDark ? 'bg-slate-900 text-indigo-300' : 'text-text-tertiary hover:text-text-secondary'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Device Frame Preview Canvas */}
        <div className="relative z-10 flex justify-center">
          <div className="relative mx-auto flex w-[332px] max-w-full h-[660px] shrink-0 flex-col overflow-hidden rounded-[42px] border-[11px] border-[#181A1F] bg-[#181A1F] shadow-2xl">
            {/* Dynamic Island */}
            <div className="absolute left-1/2 top-2 z-40 h-[24px] w-[86px] -translate-x-1/2 rounded-full bg-[#181A1F] flex items-center justify-between px-2.5 pointer-events-none">
              <div className="w-2 h-2 rounded-full bg-slate-800" />
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-950" />
            </div>

            <div className={`flex-1 min-h-0 flex flex-col overflow-hidden relative select-none ${isDark ? 'bg-[#0B0B0D] text-white' : 'bg-bg-surface text-text-primary'}`}>
              {/* Status Bar */}
              <div className="h-10 pt-4 px-5 flex justify-between items-center text-[10px] font-normal shrink-0 z-20">
                <span>9:41</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-normal">5G</span>
                  <div className={`w-4 h-2 border rounded-[3px] p-[1px] flex items-center ${isDark ? 'border-white/70' : 'border-slate-900/70'}`}>
                    <div className={`h-full w-full rounded-[1px] ${isDark ? 'bg-bg-surface' : 'bg-slate-900'}`} />
                  </div>
                </div>
              </div>

              {/* Scrollable Phone Viewport */}
              <div className="flex-1 min-h-0 flex flex-col overflow-y-auto custom-scrollbar relative">
              {/* ── CASE 1: REEL / STORY VERTICAL AD & POST PREVIEW ── */}
              {(post.type === 'REEL' || post.type === 'STORY') ? (
                <div className="relative w-full flex-1 min-h-0 bg-black overflow-hidden flex flex-col justify-between text-white">
                  {imageError ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 text-white/50 gap-1.5">
                      <ImageIcon className="w-7 h-7" />
                      <span className="text-[10px]">Preview not available</span>
                    </div>
                  ) : (
                    <img
                      src={mediaSrc}
                      alt={`${post.type} preview`}
                      className="absolute inset-0 w-full h-full object-cover"
                      onError={() => setImageError(true)}
                    />
                  )}

                  {post.type === 'REEL' && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/10">
                      <Play className="w-11 h-11 text-white/90 drop-shadow-md" fill="currentColor" />
                    </div>
                  )}

                  {/* Top Chrome */}
                  <div className="relative z-10 bg-gradient-to-b from-black/70 via-black/25 to-transparent p-3 pt-2.5">
                    {post.type === 'STORY' && (
                      <div className="flex gap-1 mb-2">
                        <div className="h-0.5 flex-1 bg-bg-surface/35 rounded-full overflow-hidden">
                          <div className="h-full w-2/3 bg-bg-surface" />
                        </div>
                        <div className="h-0.5 flex-1 bg-bg-surface/35 rounded-full" />
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className={`w-7 h-7 rounded-full p-[1.5px] shrink-0 ${previewPlatform === 'instagram' ? 'bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600' : 'bg-[#1877F2]'}`}>
                          <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-[10px] font-normal">
                            {post.accountName.slice(0, 2).toUpperCase()}
                          </div>
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="text-[11px] font-normal truncate">{previewPlatform === 'instagram' ? handleSlug : post.accountName}</span>
                            <BadgeCheck className="w-3 h-3 text-[#3897F0] shrink-0" />
                          </div>
                          <span className="text-[10px] text-white/80 block leading-none">
                            Sponsored
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] font-normal px-2 py-0.5 rounded bg-bg-surface/15 border border-white/25 backdrop-blur-xs">
                        {previewPlatform === 'instagram' ? 'Instagram' : 'Facebook'}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Overlay + Sponsored CTA */}
                  <div className="relative z-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 pt-10 flex flex-col gap-2.5">
                    <div className="flex items-end justify-between gap-2">
                      <div className="flex-1 min-w-0 space-y-1">
                        <p className="text-[11px] leading-snug text-white/95 line-clamp-3">
                          {captionText}{' '}
                          {formattedHashtags.length > 0 && (
                            <span className="text-sky-300 font-normal">{formattedHashtags.join(' ')}</span>
                          )}
                        </p>
                        <div className="text-[10px] text-white/75 truncate">
                          ♫ Original Audio • {post.accountName}
                        </div>
                      </div>
                      <div className="flex flex-col items-center gap-2.5 shrink-0 text-[10px] font-normal">
                        <button
                          type="button"
                          onClick={() => setIsLiked(v => !v)}
                          className="flex flex-col items-center gap-0.5 cursor-pointer"
                        >
                          <Heart className={`w-4.5 h-4.5 ${isLiked ? 'fill-rose-500 text-error' : 'text-white'}`} />
                          <span>{isLiked ? '1.3K' : '1.2K'}</span>
                        </button>
                        <div className="flex flex-col items-center gap-0.5">
                          <MessageCircle className="w-4.5 h-4.5" />
                          <span>45</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5">
                          <Send className="w-4 h-4 -rotate-12" />
                          <span>120</span>
                        </div>
                      </div>
                    </div>

                    <div className="w-full h-8 rounded-lg bg-primary hover:bg-primary-dark text-white px-3 flex items-center justify-between text-[11px] font-normal shadow-sm">
                      <span>Learn More</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              ) : previewPlatform === 'facebook' ? (
                /* ── CASE 2: FACEBOOK FEED / AD PREVIEW ── */
                <div className="flex flex-col flex-1">
                  {/* FB Page Header */}
                  <div className="px-3.5 py-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8.5 h-8.5 rounded-full bg-[#1877F2] text-white flex items-center justify-center text-[11px] font-normal shrink-0 shadow-2xs">
                        {post.accountName.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-[13px] font-normal leading-tight truncate">{post.accountName}</span>
                          <BadgeCheck className="w-3.5 h-3.5 text-[#1877F2] shrink-0" />
                        </div>
                        <div className={`flex items-center gap-1 text-[10px] mt-0.5 ${isDark ? 'text-neutral-400' : 'text-text-secondary'}`}>
                          <span>Sponsored</span>
                          <span>•</span>
                          <Globe className="w-2.5 h-2.5" />
                        </div>
                      </div>
                    </div>
                    <span className={`text-[14px] font-normal px-1 ${isDark ? 'text-neutral-400' : 'text-text-secondary'}`}>⋯</span>
                  </div>

                  {/* FB Primary Text + Hashtags ABOVE Media */}
                  <div className="px-3.5 pb-2.5">
                    <p className={`text-[12px] leading-relaxed ${isDark ? 'text-neutral-200' : 'text-text-primary'}`}>
                      {displayCaption}
                      {shouldTruncate && (
                        <button
                          type="button"
                          onClick={() => setIsCaptionExpanded(true)}
                          className="ml-1 font-normal text-text-tertiary hover:underline cursor-pointer"
                        >
                          See more
                        </button>
                      )}
                      {formattedHashtags.length > 0 && (
                        <span className="text-[#1877F2] font-normal"> {formattedHashtags.join(' ')}</span>
                      )}
                    </p>
                  </div>

                  {/* FB Media */}
                  {renderMediaContent(post.type === 'VIDEO' || post.type === 'COVER_IMAGE' ? 'aspect-video' : 'aspect-[4/3]')}

                  {/* FB Ad Headline & CTA Strip */}
                  <div className={`px-3.5 py-2.5 flex items-center justify-between gap-2 border-b ${isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-bg-page border-border-default/80'}`}>
                    <div className="min-w-0">
                      <div className={`text-[10px] font-normal uppercase tracking-wider ${isDark ? 'text-neutral-400' : 'text-text-secondary'}`}>
                        {handleSlug}.socionix.in
                      </div>
                      <div className="text-[12px] font-normal truncate">
                        {post.accountName} • {post.category}
                      </div>
                    </div>
                    <span className={`px-3 py-1.5 rounded-md text-[11px] font-normal shrink-0 ${isDark ? 'bg-neutral-800 text-white' : 'bg-border-default/85 text-text-primary'}`}>
                      Learn More
                    </span>
                  </div>

                  {/* FB Reactions & Actions */}
                  <div className={`px-3.5 py-2 flex items-center justify-between text-[11px] border-b ${isDark ? 'border-neutral-800 text-neutral-400' : 'border-border-default text-text-secondary'}`}>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#1877F2] text-white">
                        <ThumbsUp className="w-2.5 h-2.5 fill-white" />
                      </span>
                      <span>{isLiked ? '483' : '482'}</span>
                    </div>
                    <span>36 comments • 54 shares</span>
                  </div>

                  <div className={`px-2 py-1 border-b flex items-center justify-between text-[11px] font-normal ${isDark ? 'border-neutral-800 text-neutral-300' : 'border-border-default text-text-secondary'}`}>
                    <button
                      type="button"
                      onClick={() => setIsLiked(v => !v)}
                      className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                        isLiked ? 'text-[#1877F2]' : isDark ? 'hover:bg-neutral-800' : 'hover:bg-bg-surface-secondary'
                      }`}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${isLiked ? 'fill-[#1877F2]' : ''}`} />
                      <span>Like</span>
                    </button>
                    <div className="flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1.5">
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Comment</span>
                    </div>
                    <div className="flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1.5">
                      <Share className="w-3.5 h-3.5" />
                      <span>Share</span>
                    </div>
                  </div>
                </div>
              ) : (
                /* ── CASE 3: INSTAGRAM FEED / AD PREVIEW ── */
                <div className="flex flex-col flex-1">
                  {/* IG Header */}
                  <div className={`px-3.5 py-2.5 flex items-center justify-between border-b ${isDark ? 'border-neutral-800' : 'border-border-default'}`}>
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[1.5px] shrink-0">
                        <div className={`w-full h-full rounded-full flex items-center justify-center text-[10px] font-normal border ${isDark ? 'bg-neutral-900 border-black text-white' : 'bg-bg-surface border-white text-text-primary'}`}>
                          {post.accountName.slice(0, 2).toUpperCase()}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-[12px] font-normal leading-tight truncate">{handleSlug}</span>
                          <BadgeCheck className="w-3.5 h-3.5 text-[#0095F6] shrink-0" />
                        </div>
                        <span className={`text-[10px] block leading-none mt-0.5 truncate ${isDark ? 'text-neutral-400' : 'text-text-secondary'}`}>
                          Sponsored
                        </span>
                      </div>
                    </div>
                    <span className={`text-[14px] font-normal px-1 ${isDark ? 'text-neutral-400' : 'text-text-secondary'}`}>⋮</span>
                  </div>

                  {/* IG Media */}
                  {renderMediaContent(post.type === 'VIDEO' || post.type === 'COVER_IMAGE' ? 'aspect-video' : 'aspect-square')}

                  {/* IG Sponsored CTA Banner */}
                  <div className={`px-3.5 py-2 flex items-center justify-between text-[11px] font-normal border-b ${isDark ? 'bg-[#12253E] text-sky-300 border-neutral-800' : 'bg-primary-container text-primary border-primary-container'}`}>
                    <span>Learn More</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>

                  {/* IG Action Icons */}
                  <div className="px-3.5 pt-2.5 pb-1.5 flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <button
                        type="button"
                        aria-label={isLiked ? 'Unlike preview' : 'Like preview'}
                        onClick={() => setIsLiked(v => !v)}
                        className="cursor-pointer hover:scale-110 active:scale-95 transition-transform"
                      >
                        <Heart className={`w-5 h-5 ${isLiked ? 'fill-rose-500 text-error' : ''}`} />
                      </button>
                      <MessageCircle className="w-5 h-5" />
                      <Send className="w-5 h-5 -rotate-12" />
                    </div>
                    {hasCarousel && (
                      <div className="flex items-center gap-1">
                        {imagesList.map((_, idx) => (
                          <span
                            key={idx}
                            className={`w-1.5 h-1.5 rounded-full transition-colors ${
                              idx === currentImageIndex
                                ? 'bg-[#0095F6]'
                                : isDark ? 'bg-neutral-700' : 'bg-border-emphasis'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                    <Bookmark className="w-5 h-5" />
                  </div>

                  {/* IG Likes + Caption + Inline Hashtags */}
                  <div className="px-3.5 pb-3.5 space-y-1">
                    <div className="text-[12px] font-normal tabular-nums">
                      {isLiked ? '1,249 likes' : '1,248 likes'}
                    </div>
                    <p className={`text-[12px] leading-snug ${isDark ? 'text-neutral-200' : 'text-text-primary'}`}>
                      <span className="font-normal mr-1.5">{handleSlug}</span>
                      {displayCaption}
                      {shouldTruncate && (
                        <button
                          type="button"
                          onClick={() => setIsCaptionExpanded(true)}
                          className="ml-1 font-normal text-text-tertiary hover:underline cursor-pointer"
                        >
                          more
                        </button>
                      )}
                      {formattedHashtags.length > 0 && (
                        <span className="text-[#0095F6] font-normal"> {formattedHashtags.join(' ')}</span>
                      )}
                    </p>
                    <div className={`text-[10px] uppercase tracking-wide pt-0.5 ${isDark ? 'text-neutral-500' : 'text-text-tertiary'}`}>
                      {post.outletsCount > 0 ? `${post.outletsCount} outlets • ` : ''}{post.date}
                    </div>
                  </div>

                  {/* Fake Comment Bar to anchor feed height */}
                  <div className={`mt-auto border-t px-3.5 py-2.5 flex items-center justify-between text-[11px] ${isDark ? 'border-neutral-800 text-neutral-500' : 'border-border-default text-text-tertiary'}`}>
                    <span>Add a comment...</span>
                    <span>❤️ 👏 🙌</span>
                  </div>
                </div>
              )}
              </div>

              {/* iPhone Home Indicator */}
              <div className="h-5 flex items-center justify-center shrink-0 z-20 pb-1">
                <div className={`w-[110px] h-[4px] rounded-full ${isDark ? 'bg-bg-surface/45' : 'bg-black/35'}`} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-transparent z-40"
            onClick={onClose}
          />
          
          {/* Panel - Widened to max-w-[620px] for the multi-column table view */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ 
              type: 'tween', 
              ease: [0.34, 1.56, 0.64, 1], 
              duration: 0.32 
            }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-[850px] border-l border-border-default bg-bg-surface z-50 shadow-xl flex flex-col font-sans"
            role="dialog"
            aria-modal="true"
          >
            {/* Header */}
            <div className="h-[64px] px-4 sm:px-6 flex items-center justify-between border-b border-border-default shrink-0 bg-bg-surface select-none">
              <h2 className="text-[16px] font-bold text-text-primary">Post Details</h2>
              <button 
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-bg-surface-secondary transition-all focus:outline-none cursor-pointer text-text-secondary"
                aria-label="Close panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto w-full px-4 sm:px-6 py-5 sm:py-6 custom-scrollbar">
              {post.status === 'Rejected' && post.rejectionReason && (
                <div className="bg-error-container border border-error/80 rounded-xl p-4 mb-6 shadow-xs select-none">
                  <span className="text-[12px] font-normal text-on-error-container block mb-1 uppercase tracking-wider">Rejection Reason from Publisher</span>
                  <p className="text-[13px] text-on-error-container italic font-normal leading-relaxed">"{post.rejectionReason}"</p>
                </div>
              )}

              {/* Dynamic Post Preview mockup */}
              {renderPostPreview()}

              {/* Caption & Hashtags Summary */}
              <div className="mb-6 space-y-2.5 bg-bg-page/70 border border-border-default/75 rounded-xl p-4">
                <span className="text-[10px] font-normal uppercase tracking-wider text-text-tertiary block">
                  Post Copy &amp; Tags
                </span>
                <div className="text-[13px] leading-relaxed text-text-secondary">
                  {post.caption}
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-primary-container px-3.5 py-1.5 text-[12px] font-normal text-primary shadow-xs">
                    <span>{postHashtags.length} hashtags:</span>
                    <span className="font-normal text-primary">
                      {postHashtags.length > 0 ? postHashtags.join(' ') : 'None'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Details Grid */}
              <div className="mb-8 grid grid-cols-2 gap-y-5 select-none">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-normal uppercase tracking-wider text-text-tertiary">Post Title</span>
                  <span className="text-[14px] font-normal text-primary leading-tight">{post.accountName}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-normal uppercase tracking-wider text-text-tertiary">Category</span>
                  <div className="flex w-fit items-center gap-1 rounded-md bg-warning-container px-2 py-0.5 text-[11px] font-normal text-on-warning-container">
                    <Star className="w-3 h-3" />
                    {post.category}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-normal uppercase tracking-wider text-text-tertiary">Posted Outlets</span>
                  <span className="text-[13px] font-normal text-text-primary leading-tight">{post.outletsCount} Outlets</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-normal uppercase tracking-wider text-text-tertiary">Posted By</span>
                  <span className="text-[13px] font-normal text-text-primary leading-tight">{post.postedBy}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-normal uppercase tracking-wider text-text-tertiary">Post Reach</span>
                  <span className="text-[13px] font-normal text-text-primary leading-tight">{post.reach || '15.1K'}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-normal uppercase tracking-wider text-text-tertiary">Engagement Rate (ER)</span>
                  <span className="text-[13px] font-normal text-success-dark leading-tight">{post.er || '3.6%'}</span>
                </div>
              </div>

              {/* Status & Stats Row */}
              <div className="mb-8 select-none">
                <div className="bg-bg-surface-secondary/40 border border-border-default rounded-xl p-5 flex flex-col gap-4">
                  {/* Title and Summary Text */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] font-normal uppercase tracking-wider text-text-tertiary">
                        Approval & Publication Progress
                      </span>
                      <span className="text-[13px] font-normal text-text-primary">
                        {approvedCount} / {totalOutletsCount} Outlets Approved
                      </span>
                    </div>
                    {approvedCount === totalOutletsCount && totalOutletsCount > 0 ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-normal border border-success-dark/15 bg-[#E8F5E9]/50 text-on-success-container leading-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-success" />
                        Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-normal border border-[#BAE0FF]/45 bg-[#E3F0FC]/50 text-primary leading-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1976D2] animate-pulse" />
                        Publishing
                      </span>
                    )}
                  </div>

                  {/* Segmented Progress Bar */}
                  {totalOutletsCount > 0 ? (
                    <div className="w-full h-2.5 bg-bg-surface-secondary rounded-full overflow-hidden flex">
                      {approvedCount > 0 && (
                        <div 
                          style={{ width: `${approvedPct}%` }} 
                          className="bg-success h-full transition-all duration-500" 
                          title={`Approved: ${approvedCount}`}
                        />
                      )}
                      {pendingCount > 0 && (
                        <div 
                          style={{ width: `${pendingPct}%` }} 
                          className="bg-warning h-full transition-all duration-500" 
                          title={`Pending: ${pendingCount}`}
                        />
                      )}
                      {rejectedCount > 0 && (
                        <div 
                          style={{ width: `${rejectedPct}%` }} 
                          className="bg-error h-full transition-all duration-500" 
                          title={`Rejected: ${rejectedCount}`}
                        />
                      )}
                      {failedCount > 0 && (
                        <div 
                          style={{ width: `${failedPct}%` }} 
                          className="bg-slate-700 h-full transition-all duration-500" 
                          title={`Failed: ${failedCount}`}
                        />
                      )}
                    </div>
                  ) : (
                    <div className="w-full h-2.5 bg-bg-surface-secondary rounded-full overflow-hidden" />
                  )}

                  {/* Detailed Legend Pills */}
                  <div className="flex flex-wrap gap-2.5">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-success-container bg-[#E8F5E9]/50 text-on-success-container text-[11px] font-normal shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-success" />
                      <span>{approvedCount} Approved</span>
                    </div>

                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-warning-container bg-warning-container/50 text-on-warning-container text-[11px] font-normal shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-warning" />
                      <span>{pendingCount} Pending</span>
                    </div>

                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-error-container bg-error-container/50 text-on-error-container text-[11px] font-normal shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-error" />
                      <span>{rejectedCount} Rejected</span>
                    </div>

                    {failedCount > 0 && (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border-default bg-bg-surface-secondary/50 text-text-secondary text-[11px] font-normal shadow-xs">
                        <span className="w-2 h-2 rounded-full bg-slate-700" />
                        <span>{failedCount} Failed</span>
                      </div>
                    )}
                  </div>

                  {/* Context Helper Summary Description */}
                  <div className="text-[12px] text-text-secondary leading-relaxed font-normal">
                    {approvedCount === totalOutletsCount && totalOutletsCount > 0 ? (
                      <span className="text-[#388E3C] font-normal">✓ Fully published across all outlets.</span>
                    ) : (
                      <span>
                        Outlets are processing approvals independently. {approvedCount} published, {pendingCount} awaiting approval, {rejectedCount} rejected.
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Outlet-wise Posting Details Table Section */}
              <div className="pb-24">
                
                {/* Header Row with Title and collapsible Filter toggle */}
                <div className="flex items-center justify-between mb-4 select-none">
                  <div className="flex items-center gap-3">
                    <h3 className="text-[14.5px] font-bold uppercase tracking-wider text-text-primary">
                      Outlet-wise Posting Details
                    </h3>
                    {selectedOutlets.length > 0 && (
                      <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-bg-page border border-border-default text-text-secondary animate-fade-in shadow-xs">
                        <span className="text-[10px] font-normal mr-1">
                          {selectedOutlets.length} selected
                        </span>
                        {showApproveRejectActions && (
                          <>
                            <button
                              onClick={handleBulkApproveOutlets}
                              className="flex items-center gap-1 text-on-success-container hover:text-emerald-900 text-[10px] font-normal bg-success-container hover:bg-success-container px-2.5 py-0.5 rounded-full border border-success/25 transition-all cursor-pointer shadow-xs active:scale-95"
                              title="Approve selected pending outlets"
                            >
                              <Check className="w-2.5 h-2.5" />
                              Approve
                            </button>
                            <button
                              onClick={handleBulkRejectOutlets}
                              className="flex items-center gap-1 text-on-error-container hover:text-rose-900 text-[10px] font-normal bg-error-container hover:bg-error-container px-2.5 py-0.5 rounded-full border border-error/30 transition-all cursor-pointer shadow-xs active:scale-95"
                              title="Reject selected pending outlets"
                            >
                              <X className="w-2.5 h-2.5" />
                              Reject
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => setIsBulkDeleteModalOpen(true)}
                          className="flex items-center gap-1 text-on-error-container hover:text-red-900 text-[10px] font-normal bg-bg-surface hover:bg-error-container px-2 py-0.5 rounded-full border border-error/30 transition-all cursor-pointer shadow-xs active:scale-95"
                          title="Delete selected outlets"
                        >
                          <Trash2 className="w-2.5 h-2.5" />
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                  <button 
                    onClick={() => setIsFiltersVisible(!isFiltersVisible)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-normal transition-all shadow-xs cursor-pointer focus:outline-none ${
                      isFiltersVisible || filterOutletName || filterZone || filterRegion || filterCity || filterStatus
                        ? 'bg-primary-container border-primary-light/50 text-primary'
                        : 'bg-bg-surface border-border-default text-text-secondary hover:bg-bg-surface-secondary'
                    }`}
                  >
                    <ListFilter className="w-3.5 h-3.5" />
                    Filters
                  </button>
                </div>

                {/* Collapsible Filter box panel */}
                <AnimatePresence>
                  {isFiltersVisible && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: 'easeInOut' }}
                      className="overflow-hidden mb-4"
                    >
                      <div className="bg-[#F8F9FA] border border-border-default rounded-xl p-4 flex flex-col gap-3 shadow-inner">
                        {/* Row 1: Outlet Name, Zone, Region */}
                        <div className="grid grid-cols-3 gap-3">
                          <input 
                            type="text" 
                            value={filterOutletName}
                            onChange={e => setFilterOutletName(e.target.value)}
                            placeholder="Outlet Name"
                            className="w-full h-[36px] px-3 rounded-lg border border-border-default bg-bg-surface text-[12px] placeholder:text-text-tertiary text-text-primary focus:border-primary focus:outline-none transition-colors"
                          />
                          
                          <div className="relative">
                            <select
                              value={filterZone}
                              onChange={e => setFilterZone(e.target.value)}
                              className="w-full appearance-none h-[36px] px-3 pr-8 rounded-lg border border-border-default bg-bg-surface text-[12px] text-text-secondary outline-none focus:border-primary cursor-pointer font-normal"
                            >
                              <option value="">Zone</option>
                              {zones.map(z => <option key={z} value={z}>{z}</option>)}
                            </select>
                            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-tertiary pointer-events-none" />
                          </div>

                          <div className="relative">
                            <select
                              value={filterRegion}
                              onChange={e => setFilterRegion(e.target.value)}
                              className="w-full appearance-none h-[36px] px-3 pr-8 rounded-lg border border-border-default bg-bg-surface text-[12px] text-text-secondary outline-none focus:border-primary cursor-pointer font-normal"
                            >
                              <option value="">Region</option>
                              {regions.map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-tertiary pointer-events-none" />
                          </div>
                        </div>

                        {/* Row 2: City, All Status */}
                        <div className="grid grid-cols-3 gap-3">
                          <div className="relative">
                            <select
                              value={filterCity}
                              onChange={e => setFilterCity(e.target.value)}
                              className="w-full appearance-none h-[36px] px-3 pr-8 rounded-lg border border-border-default bg-bg-surface text-[12px] text-text-secondary outline-none focus:border-primary cursor-pointer font-normal"
                            >
                              <option value="">City</option>
                              {cities.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-tertiary pointer-events-none" />
                          </div>

                          <div className="relative">
                            <select
                              value={filterStatus}
                              onChange={e => setFilterStatus(e.target.value)}
                              className="w-full appearance-none h-[36px] px-3 pr-8 rounded-lg border border-border-default bg-bg-surface text-[12px] text-text-secondary outline-none focus:border-primary cursor-pointer font-normal"
                            >
                              <option value="">All Status</option>
                              {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-tertiary pointer-events-none" />
                          </div>

                          {/* Reset button inside grid */}
                          {(filterOutletName || filterZone || filterRegion || filterCity || filterStatus) && (
                            <button
                              onClick={() => {
                                setFilterOutletName('');
                                setFilterZone('');
                                setFilterRegion('');
                                setFilterCity('');
                                setFilterStatus('');
                              }}
                              className="w-full h-[36px] rounded-lg border border-error/30 text-on-error-container bg-error-container hover:bg-error-container text-[11px] font-normal transition-all cursor-pointer flex items-center justify-center"
                            >
                              Clear Filters
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Outlet Horizontal Scrolling Table */}
                <div className="bg-bg-surface border border-border-default rounded-[20px] shadow-sm overflow-hidden flex flex-col">
                  <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Post outlets table">
                    <table className="w-full text-left text-[12.5px] border-collapse select-none whitespace-nowrap">
                      <thead className="bg-bg-surface-secondary select-none text-[12.5px] font-normal text-text-secondary border-b border-border-default">
                        <tr>
                          {!isFullyPublished && (
                            <th className="w-10 px-2.5 py-2.5 text-center font-normal">
                              <input 
                                type="checkbox" 
                                disabled={selectableOutlets.length === 0}
                                checked={isAllSelectableChecked} 
                                onChange={handleSelectAllOutlets}
                                className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer accent-primary disabled:opacity-40 disabled:cursor-not-allowed" 
                              />
                            </th>
                          )}
                          <th className="px-2.5 py-2.5 font-normal">Outlet Name</th>
                          <th className="px-2.5 py-2.5 font-normal">Time of posting</th>
                          <th className="px-2.5 py-2.5 font-normal">Outlet Code</th>
                          <th className="px-2.5 py-2.5 font-normal">Zone</th>
                          <th className="px-2.5 py-2.5 font-normal">Region</th>
                          <th className="px-2.5 py-2.5 font-normal">City</th>
                          <th className="px-2.5 py-2.5 font-normal">ER</th>
                          <th className="px-2.5 py-2.5 font-normal">Reach</th>
                          <th className="px-2.5 py-2.5 text-center font-normal">Platform</th>
                          <th className="px-2.5 py-2.5 font-normal">Status</th>
                        </tr>
                      </thead>
                      <tbody className="bg-bg-surface">
                        {filteredOutlets.map((outlet) => {
                          const metrics = getOutletMetrics(outlet);
                          return (
                            <tr 
                              key={outlet.id}
                              className="group border-b border-border-default bg-bg-surface transition-colors hover:bg-bg-surface-secondary"
                            >
                              {!isFullyPublished && (
                                <td className="w-10 px-2.5 py-2.5 text-center align-middle">
                                  {outlet.status === 'Published' ? (
                                    <input 
                                      type="checkbox" 
                                      disabled={true}
                                      checked={false}
                                      className="w-4 h-4 rounded border-border-default text-text-tertiary bg-bg-page cursor-not-allowed opacity-40 accent-slate-300" 
                                      title="Approved outlets cannot be selected"
                                    />
                                  ) : (
                                    <input 
                                      type="checkbox" 
                                      checked={selectedOutlets.includes(outlet.id)} 
                                      onChange={() => handleToggleOutlet(outlet.id)}
                                      className="w-4 h-4 rounded border-border-emphasis text-primary focus:ring-primary cursor-pointer accent-primary" 
                                    />
                                  )}
                                </td>
                              )}
                              <td className="px-2.5 py-2.5 text-text-primary font-normal">{outlet.name}</td>
                              <td className="px-2.5 py-2.5 text-text-secondary">{outlet.time}</td>
                              <td className="px-2.5 py-2.5 text-text-secondary font-sans tabular-nums font-normal">{outlet.code}</td>
                              <td className="px-2.5 py-2.5 text-text-secondary font-normal">{outlet.zone}</td>
                              <td className="px-2.5 py-2.5 text-text-secondary font-normal">{outlet.region}</td>
                              <td className="px-2.5 py-2.5 text-text-secondary font-normal">{outlet.city}</td>
                              <td className="px-2.5 py-2.5 text-text-secondary font-normal">{metrics.engagementRate}</td>
                              <td className="px-2.5 py-2.5 text-text-secondary font-normal">{metrics.reach}</td>
                              <td className="px-2.5 py-2.5 text-center">
                                <div className="inline-block align-middle">{getPlatformIcon(outlet.platform)}</div>
                              </td>
                              <td className="px-2.5 py-2.5">
                                {getStatusBadge(outlet.status)}
                              </td>
                            </tr>
                          );
                        })}
                        {filteredOutlets.length === 0 && (
                          <tr>
                            <td colSpan={isFullyPublished ? 10 : 11} className="py-12 text-center text-text-tertiary text-[13px] bg-bg-surface-secondary/10 font-normal">
                              No matching outlets found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                 </div>

                {/* Footnote matching screenshot */}
                {filteredOutlets.length > 0 && (
                  <div className="text-[11px] text-text-tertiary text-center mt-3.5 font-normal tracking-wide select-none">
                    No more outlets to load
                  </div>
                )}

              </div>
            </div>

            {/* Sticky Action Bar */}
            <div className="absolute bottom-0 flex h-[72px] w-full items-center gap-3 border-t border-border-default bg-bg-surface px-6 py-3 z-10 shadow-[0_-4px_12px_rgba(0,0,0,0.03)] select-none">
              {post.postedBy === 'Editor' && post.status === 'Pending' && currentUserRole === 'publisher' ? (
                <>
                  <button 
                    onClick={() => {
                      onApprove?.(post);
                      onClose();
                    }}
                    className="flex-1 flex items-center justify-center gap-2 rounded-full bg-success-dark hover:bg-emerald-700 text-white h-10 text-[14px] font-normal transition-all cursor-pointer shadow-sm active:scale-95 animate-fade-in"
                  >
                    Approve Post
                  </button>
                  <button 
                    onClick={() => {
                      onReject?.(post);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 rounded-full bg-error-strong hover:bg-rose-700 text-white h-10 text-[14px] font-normal transition-all cursor-pointer shadow-sm active:scale-95 animate-fade-in"
                  >
                    Reject Post
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => onEdit?.(post)}
                    className="flex-1 flex items-center justify-center gap-2 rounded-full border border-border-default h-10 text-[13px] font-normal text-primary hover:bg-primary/5 transition-colors cursor-pointer"
                  >
                    Edit post
                  </button>
                  <button 
                    onClick={() => onDuplicate?.(post)}
                    className="flex items-center justify-center rounded-full border border-border-default h-10 px-4 text-[13px] font-normal text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                  >
                    Duplicate
                  </button>
                </>
              )}
              <button 
                onClick={() => onDelete?.(post)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-text-secondary hover:text-on-error-container hover:bg-error-container transition-all cursor-pointer shrink-0"
                title="Delete post"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          {/* Outlet Delete Confirmation Modal */}
          <AnimatePresence>
            {outletToDelete && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
                  onClick={() => setOutletToDelete(null)}
                />

                {/* Modal Content */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  className="relative bg-bg-surface rounded-[20px] shadow-2xl max-w-sm w-full overflow-hidden border border-border-default p-6 flex flex-col items-center text-center z-50"
                >
                  <div className="w-12 h-12 rounded-full bg-error-container flex items-center justify-center text-error mb-4">
                    <Trash2 className="w-6 h-6" />
                  </div>

                  <h3 className="text-[16px] font-bold text-text-primary mb-2">Delete Outlet?</h3>
                  <p className="text-[13px] text-text-secondary mb-6 leading-relaxed">
                    Are you sure you want to remove <span className="font-normal text-text-secondary">"{outletToDelete.name}"</span> from this post?
                  </p>

                  <div className="flex w-full gap-3">
                    <button
                      type="button"
                      onClick={() => setOutletToDelete(null)}
                      className="flex-1 py-2.5 rounded-full border border-border-default text-xs font-normal text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleDeleteOutlet(outletToDelete.id);
                        setOutletToDelete(null);
                      }}
                      className="flex-1 py-2.5 rounded-full bg-error-strong hover:bg-error-strong text-white text-xs font-normal transition-all shadow-sm shadow-red-900/10 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Bulk Outlet Delete Confirmation Modal */}
          <AnimatePresence>
            {isBulkDeleteModalOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
                  onClick={() => setIsBulkDeleteModalOpen(false)}
                />

                {/* Modal Content */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  className="relative bg-bg-surface rounded-[20px] shadow-2xl max-w-sm w-full overflow-hidden border border-border-default p-6 flex flex-col items-center text-center z-50"
                >
                  <div className="w-12 h-12 rounded-full bg-error-container flex items-center justify-center text-error mb-4">
                    <Trash2 className="w-6 h-6" />
                  </div>

                  <h3 className="text-[16px] font-bold text-text-primary mb-2">Delete Selected Outlets?</h3>
                  <p className="text-[13px] text-text-secondary mb-6 leading-relaxed">
                    Are you sure you want to remove the <span className="font-normal text-text-secondary">{selectedOutlets.length} selected outlets</span> from this post?
                  </p>

                  <div className="flex w-full gap-3">
                    <button
                      type="button"
                      onClick={() => setIsBulkDeleteModalOpen(false)}
                      className="flex-1 py-2.5 rounded-full border border-border-default text-xs font-normal text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleBulkDeleteOutlets}
                      className="flex-1 py-2.5 rounded-full bg-error-strong hover:bg-error-strong text-white text-xs font-normal transition-all shadow-sm shadow-red-900/10 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
}
