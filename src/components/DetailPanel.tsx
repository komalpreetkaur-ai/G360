import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, ChevronLeft, ChevronRight, Star, Settings2, Share, 
  User, Image as ImageIcon, Trash2, PlayCircle, Play, 
  ListFilter, ChevronDown, Facebook, Instagram, Check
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

  // Filters State
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);
  const [filterOutletName, setFilterOutletName] = useState('');
  const [filterZone, setFilterZone] = useState('');

  // Dynamic status breakdown calculations
  const totalOutletsCount = post ? post.outlets.length : 0;
  const approvedCount = post ? post.outlets.filter(o => o.status === 'Published').length : 0;
  const pendingCount = post ? post.outlets.filter(o => o.status === 'Pending').length : 0;
  const rejectedCount = post ? post.outlets.filter(o => o.status === 'Rejected').length : 0;
  const failedCount = post ? post.outlets.filter(o => o.status === 'Failed').length : 0;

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
  const [expandedOutletId, setExpandedOutletId] = useState<string | null>(null);

  const toggleOutletMetrics = (id: string) => {
    setExpandedOutletId(prev => prev === id ? null : id);
  };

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
    // Reset filters when a new post is selected
    setFilterOutletName('');
    setFilterZone('');
    setFilterRegion('');
    setFilterCity('');
    setFilterStatus('');
    setOutletToDelete(null);
    setSelectedOutlets([]);
    setIsBulkDeleteModalOpen(false);
    setExpandedOutletId(null);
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
    setExpandedOutletId(null);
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
          <div className="flex items-center justify-center w-6 h-6 rounded-md bg-[#E3F0FC] text-[#1976D2] border border-[#BAE0FF]/45 shadow-sm shrink-0">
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
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold border border-success-dark/15 bg-success-container text-success-dark leading-none whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-success" />
            Published
          </span>
        );
      case 'Failed':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold border border-error/15 bg-error-container text-on-error-container leading-none whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-error" />
            Failed
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold border border-warning/15 bg-warning-container text-on-warning-container leading-none whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-warning" />
            {post.postedBy === 'Editor' ? 'Pending Approval' : 'Pending'}
          </span>
        );
      case 'Rejected':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold border border-slate-300 bg-slate-100 text-slate-700 leading-none whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
            Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold border border-border-emphasis/25 bg-bg-surface-secondary text-text-secondary leading-none whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-text-tertiary" />
            {status}
          </span>
        );
    }
  };

  const renderPostPreview = () => {
    if (post.type === 'REEL') {
      return (
        <div className="flex justify-center w-full my-4 mb-8">
          <div className="relative w-[260px] aspect-[9/16] rounded-2xl bg-black shadow-xl overflow-hidden shrink-0 flex flex-col justify-between select-none">
            {/* Header info */}
            <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-black/50 to-transparent z-10 p-3 flex justify-between items-center text-white">
              <span className="text-[11px] font-bold tracking-wide uppercase">Reels</span>
              <svg className="w-4 h-4 cursor-pointer opacity-90 hover:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>
            </div>

            {/* Media Image */}
            {imageError ? (
              <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-black/60 text-white/50 gap-1.5 z-0">
                <ImageIcon className="w-6 h-6" />
                <span className="text-[9px]">Preview not available</span>
              </div>
            ) : (
              <img 
                src={imagesList[currentImageIndex]} 
                alt="Reel preview" 
                className="absolute inset-0 w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            )}

            {/* Play overlay in center */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/5 z-0">
              <Play className="w-10 h-10 text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]" fill="currentColor" />
            </div>

            {/* Bottom Overlay & Right-side action bar */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 pt-12 text-white z-10 flex items-end justify-between gap-3">
              {/* Account + Caption */}
              <div className="flex-1 flex flex-col gap-1.5 min-w-0">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary text-white border border-white/50 shrink-0 overflow-hidden flex items-center justify-center text-[10px] font-bold">
                    {post.accountName.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold leading-tight truncate">{post.accountName}</div>
                    <div className="text-[8px] opacity-80 leading-none">Sponsored</div>
                  </div>
                </div>
                <p className="text-[10px] leading-relaxed line-clamp-3 opacity-95">
                  {post.caption}
                </p>
                <div className="flex items-center gap-1.5 mt-0.5 text-[9px] bg-white/10 backdrop-blur-md rounded-full px-2.5 py-0.5 w-fit border border-white/10 max-w-full">
                  <svg className="w-2.5 h-2.5 shrink-0 animate-spin" style={{ animationDuration: '6s' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
                  <span className="truncate">Original Audio • {post.accountName}</span>
                </div>
              </div>

              {/* Action column */}
              <div className="flex flex-col items-center gap-3.5 shrink-0">
                <div className="flex flex-col items-center gap-1 cursor-pointer group/icon">
                  <svg className="w-5 h-5 text-white/90 group-hover/icon:scale-110 transition-transform drop-shadow-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                  <span className="text-[8.5px] font-medium drop-shadow-md">1.2k</span>
                </div>
                <div className="flex flex-col items-center gap-1 cursor-pointer group/icon">
                  <svg className="w-5 h-5 text-white/90 group-hover/icon:scale-110 transition-transform drop-shadow-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                  <span className="text-[8.5px] font-medium drop-shadow-md">45</span>
                </div>
                <div className="flex flex-col items-center gap-1 cursor-pointer group/icon">
                  <svg className="w-5 h-5 text-white/90 group-hover/icon:scale-110 transition-transform drop-shadow-md -rotate-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                  <span className="text-[8.5px] font-medium drop-shadow-md">120</span>
                </div>
                <div className="w-5.5 h-5.5 rounded bg-white/20 border border-white/40 flex items-center justify-center overflow-hidden cursor-pointer">
                  <div className="w-3.5 h-3.5 rounded-full bg-primary flex items-center justify-center text-[5px] font-bold text-white uppercase">{post.accountName.slice(0, 1)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (post.type === 'STORY') {
      return (
        <div className="flex justify-center w-full my-4 mb-8">
          <div className="relative w-[260px] aspect-[9/16] rounded-2xl bg-black shadow-xl overflow-hidden shrink-0 flex flex-col justify-between select-none">
            {/* Story Progress Bars at top */}
            <div className="absolute top-2.5 inset-x-2.5 z-20 flex gap-1 px-1">
              <div className="h-0.5 flex-1 bg-white/40 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-white" /> {/* Mock active bar */}
              </div>
            </div>

            {/* Header: user info and controls */}
            <div className="absolute top-4.5 inset-x-0 h-12 bg-gradient-to-b from-black/50 to-transparent z-10 px-3 flex justify-between items-center text-white">
              <div className="flex items-center gap-2">
                <div className="w-6.5 h-6.5 rounded-full bg-primary text-white border border-white/50 shrink-0 overflow-hidden flex items-center justify-center text-[9px] font-bold">
                  {post.accountName.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="text-[10px] font-bold leading-tight flex items-center gap-1">
                     <span>{post.accountName}</span>
                     <span className="text-[8px] opacity-70 font-normal">2h</span>
                  </div>
                  <div className="text-[7.5px] opacity-80 leading-none">Sponsored</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5 cursor-pointer opacity-90 hover:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                <X className="w-4 h-4 cursor-pointer opacity-90 hover:opacity-100" onClick={(e) => { e.stopPropagation(); onClose(); }} />
              </div>
            </div>

            {/* Media Image */}
            {imageError ? (
              <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-black/60 text-white/50 gap-1.5 z-0">
                <ImageIcon className="w-6 h-6" />
                <span className="text-[9px]">Preview not available</span>
              </div>
            ) : (
              <img 
                src={imagesList[currentImageIndex]} 
                alt="Story preview" 
                className="absolute inset-0 w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            )}

            {/* Bottom text overlay */}
            {post.caption && (
              <div className="absolute inset-x-3 bottom-16 bg-black/45 backdrop-blur-md border border-white/10 rounded-xl p-2.5 text-white z-10 text-[9.5px] leading-relaxed max-h-[80px] overflow-hidden text-center">
                {post.caption}
              </div>
            )}

            {/* Story Reply bar at the very bottom */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-6 text-white z-10 flex items-center justify-between gap-3">
              <div className="flex-1 h-8.5 rounded-full border border-white/40 bg-black/20 backdrop-blur-md px-3.5 flex items-center text-white/60 text-[10px]">
                Send message...
              </div>
              <div className="flex items-center gap-3 text-white">
                <svg className="w-5 h-5 cursor-pointer hover:scale-105 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                <svg className="w-5 h-5 -rotate-12 cursor-pointer hover:scale-105 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (post.type === 'VIDEO' || post.type === 'COVER_IMAGE') {
      // 16:9 Landscape Desktop Browser Mockup
      return (
        <div className="flex justify-center w-full my-4 mb-8">
          <div className="w-full border border-border-default rounded-xl bg-white shadow-sm overflow-hidden flex flex-col shrink-0">
            {/* Browser Header Bar */}
            <div className="h-6.5 bg-bg-surface-secondary border-b border-border-default flex items-center px-3 gap-1.5 shrink-0 select-none">
              <div className="w-2 h-2 rounded-full bg-red-400" />
              <div className="w-2 h-2 rounded-full bg-yellow-400" />
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <div className="h-3.5 bg-white/80 rounded px-2 flex items-center text-[7.5px] text-text-tertiary font-medium flex-1 max-w-[160px] mx-auto truncate">
                glocal-preview.com/{post.accountName.toLowerCase().replace(' ', '-')}
              </div>
            </div>

            {/* Browser Content */}
            <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
              {imageError ? (
                <div className="w-full h-full flex flex-col items-center justify-center bg-black text-text-tertiary gap-1.5">
                  <ImageIcon className="w-8 h-8 opacity-45" />
                  <span className="text-[10px]">Preview not available</span>
                </div>
              ) : (
                <img 
                  src={imagesList[currentImageIndex]} 
                  alt="Landscape preview" 
                  className="w-full h-full object-cover"
                  onError={() => setImageError(true)}
                />
              )}
              {post.type === 'VIDEO' && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/15">
                  <PlayCircle className="w-10 h-10 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]" strokeWidth={1.5} />
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    // Default: 1:1 Instagram Post Feed Mockup
    return (
      <div className="flex justify-center w-full my-4 mb-8">
        <div className="w-full border border-border-default rounded-xl bg-white shadow-sm overflow-hidden flex flex-col shrink-0">
          {/* Post Header */}
          <div className="flex items-center gap-2 p-3 border-b border-slate-50">
            <div className="w-6.5 h-6.5 rounded-full bg-primary text-white flex items-center justify-center text-[9px] font-bold">
              {post.accountName.slice(0, 2).toUpperCase()}
            </div>
            <span className="text-[11px] font-semibold text-text-primary">{post.accountName}</span>
          </div>

          {/* Square Media with Carousel Controls */}
          <div className="relative aspect-square bg-bg-surface-secondary flex items-center justify-center overflow-hidden">
            {imageError ? (
              <div className="w-full h-full flex flex-col items-center justify-center bg-bg-surface-secondary text-text-tertiary gap-1.5 select-none">
                <ImageIcon className="w-8 h-8 text-slate-300" strokeWidth={1.5} />
                <span className="text-[10px] font-bold uppercase tracking-wider text-text-tertiary">Image not available</span>
              </div>
            ) : (
              <img 
                src={imagesList[currentImageIndex]} 
                alt="Square post preview" 
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            )}

            {hasCarousel && (
              <>
                <button 
                  type="button"
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-6.5 h-6.5 flex items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors backdrop-blur-sm z-30"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button 
                  type="button"
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-6.5 h-6.5 flex items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors backdrop-blur-sm z-30"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-30 bg-black/20 px-2 py-0.5 rounded-full backdrop-blur-sm">
                  {imagesList.map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`w-1 h-1 rounded-full transition-all duration-300 ${idx === currentImageIndex ? 'bg-white scale-110' : 'bg-white/50'}`} 
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Social Icons Strip */}
          <div className="flex items-center gap-3.5 px-3.5 py-2.5 border-t border-slate-50 text-text-secondary select-none">
            <svg className="w-4 h-4 cursor-pointer hover:text-red-500 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            <svg className="w-4 h-4 cursor-pointer hover:text-primary-light transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
            <svg className="w-4 h-4 cursor-pointer hover:text-primary-light transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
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
            className="fixed top-0 right-0 bottom-0 w-full max-w-[850px] border-l border-border-default bg-white z-50 shadow-2xl flex flex-col font-sans"
            role="dialog"
            aria-modal="true"
          >
            {/* Header */}
            <div className="h-[64px] px-6 flex items-center justify-between border-b border-border-default shrink-0 bg-white select-none">
              <h2 className="text-[15px] font-semibold text-text-primary">Post Details</h2>
              <button 
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-all focus:outline-none cursor-pointer text-text-secondary"
                aria-label="Close panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto w-full px-6 py-6 custom-scrollbar">
              {/* Caption Section */}
              <div className="mb-6 space-y-3">
                <div className="text-[12.5px] leading-relaxed text-text-secondary">
                  {post.caption}
                </div>
                <div className="inline-flex items-center rounded-full bg-primary-container px-3 py-1 text-[11px] font-bold text-primary">
                  {post.hashtags.length} hashtags
                </div>
              </div>

              {post.status === 'Rejected' && post.rejectionReason && (
                <div className="bg-red-50 border border-red-200/80 rounded-2xl p-4 mb-6 shadow-xs select-none">
                  <span className="text-[11.5px] font-extrabold text-red-700 block mb-1 uppercase tracking-wider">Rejection Reason from Publisher</span>
                  <p className="text-[13px] text-red-800 italic font-medium leading-relaxed">"{post.rejectionReason}"</p>
                </div>
              )}

              {/* Dynamic Post Preview mockup */}
              {renderPostPreview()}

              {/* Details Grid */}
              <div className="mb-8 grid grid-cols-2 gap-y-5 select-none">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-text-tertiary">Post Title</span>
                  <span className="text-[13.5px] font-bold text-primary leading-tight">{post.accountName}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-text-tertiary">Category</span>
                  <div className="flex w-fit items-center gap-1 rounded-[6px] bg-warning-container px-2 py-0.5 text-[11px] font-extrabold text-on-warning-container">
                    <Star className="w-3 h-3" />
                    {post.category}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-text-tertiary">Posted Outlets</span>
                  <span className="text-[13px] font-bold text-text-primary leading-tight">{post.outletsCount} Outlets</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-text-tertiary">Posted By</span>
                  <span className="text-[13px] font-bold text-text-primary leading-tight">{post.postedBy}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-text-tertiary">Post Reach</span>
                  <span className="text-[13px] font-bold text-text-primary leading-tight">{post.reach || '15.1K'}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-text-tertiary">Engagement Rate (ER)</span>
                  <span className="text-[13px] font-bold text-emerald-600 leading-tight">{post.er || '3.6%'}</span>
                </div>
              </div>

              {/* Status & Stats Row */}
              <div className="mb-8 select-none">
                <div className="bg-bg-surface-secondary/40 border border-border-default rounded-2xl p-5 flex flex-col gap-4">
                  {/* Title and Summary Text */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-text-tertiary">
                        Approval & Publication Progress
                      </span>
                      <span className="text-[12.5px] font-bold text-text-primary">
                        {approvedCount} / {totalOutletsCount} Outlets Approved
                      </span>
                    </div>
                    {approvedCount === totalOutletsCount && totalOutletsCount > 0 ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border border-success-dark/15 bg-[#E8F5E9]/50 text-emerald-700 leading-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-success" />
                        Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border border-[#BAE0FF]/45 bg-[#E3F0FC]/50 text-[#1976D2] leading-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1976D2] animate-pulse" />
                        Publishing
                      </span>
                    )}
                  </div>

                  {/* Segmented Progress Bar */}
                  {totalOutletsCount > 0 ? (
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden flex">
                      {approvedCount > 0 && (
                        <div 
                          style={{ width: `${approvedPct}%` }} 
                          className="bg-emerald-500 h-full transition-all duration-500" 
                          title={`Approved: ${approvedCount}`}
                        />
                      )}
                      {pendingCount > 0 && (
                        <div 
                          style={{ width: `${pendingPct}%` }} 
                          className="bg-amber-400 h-full transition-all duration-500" 
                          title={`Pending: ${pendingCount}`}
                        />
                      )}
                      {rejectedCount > 0 && (
                        <div 
                          style={{ width: `${rejectedPct}%` }} 
                          className="bg-rose-500 h-full transition-all duration-500" 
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
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden" />
                  )}

                  {/* Detailed Legend Pills */}
                  <div className="flex flex-wrap gap-2.5">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-100 bg-[#E8F5E9]/50 text-emerald-700 text-[11px] font-bold shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span>{approvedCount} Approved</span>
                    </div>

                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-amber-100 bg-amber-50/50 text-amber-700 text-[11px] font-bold shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      <span>{pendingCount} Pending</span>
                    </div>

                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-100 bg-rose-50/50 text-rose-700 text-[11px] font-bold shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-rose-500" />
                      <span>{rejectedCount} Rejected</span>
                    </div>

                    {failedCount > 0 && (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-100/50 text-slate-700 text-[11px] font-bold shadow-xs">
                        <span className="w-2 h-2 rounded-full bg-slate-700" />
                        <span>{failedCount} Failed</span>
                      </div>
                    )}
                  </div>

                  {/* Context Helper Summary Description */}
                  <div className="text-[12px] text-text-secondary leading-relaxed font-medium">
                    {approvedCount === totalOutletsCount && totalOutletsCount > 0 ? (
                      <span className="text-[#388E3C] font-semibold">✓ Fully published across all outlets.</span>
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
                    <h3 className="text-[13px] font-bold uppercase tracking-wider text-text-primary">
                      Outlet-wise Posting Details
                    </h3>
                    {selectedOutlets.length > 0 && (
                      <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200 text-slate-700 animate-fade-in shadow-xs">
                        <span className="text-[10px] font-bold mr-1">
                          {selectedOutlets.length} selected
                        </span>
                        {showApproveRejectActions && (
                          <>
                            <button
                              onClick={handleBulkApproveOutlets}
                              className="flex items-center gap-1 text-emerald-700 hover:text-emerald-900 text-[10px] font-bold bg-emerald-50 hover:bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-200 transition-all cursor-pointer shadow-xs active:scale-95"
                              title="Approve selected pending outlets"
                            >
                              <Check className="w-2.5 h-2.5" />
                              Approve
                            </button>
                            <button
                              onClick={handleBulkRejectOutlets}
                              className="flex items-center gap-1 text-rose-700 hover:text-rose-900 text-[10px] font-bold bg-rose-50 hover:bg-rose-100 px-2.5 py-0.5 rounded-full border border-rose-200 transition-all cursor-pointer shadow-xs active:scale-95"
                              title="Reject selected pending outlets"
                            >
                              <X className="w-2.5 h-2.5" />
                              Reject
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => setIsBulkDeleteModalOpen(true)}
                          className="flex items-center gap-1 text-red-700 hover:text-red-900 text-[10px] font-bold bg-white hover:bg-red-50 px-2 py-0.5 rounded-full border border-red-200 transition-all cursor-pointer shadow-xs active:scale-95"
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
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-bold transition-all shadow-xs cursor-pointer focus:outline-none ${
                      isFiltersVisible || filterOutletName || filterZone || filterRegion || filterCity || filterStatus
                        ? 'bg-primary-container border-primary-light/50 text-primary'
                        : 'bg-white border-border-default text-text-secondary hover:bg-bg-surface-secondary'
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
                      <div className="bg-[#F8F9FA] border border-border-default rounded-2xl p-4 flex flex-col gap-3 shadow-inner">
                        {/* Row 1: Outlet Name, Zone, Region */}
                        <div className="grid grid-cols-3 gap-3">
                          <input 
                            type="text" 
                            value={filterOutletName}
                            onChange={e => setFilterOutletName(e.target.value)}
                            placeholder="Outlet Name"
                            className="w-full h-[36px] px-3 rounded-lg border border-border-default bg-white text-[12px] placeholder-slate-400 text-text-primary focus:border-primary focus:outline-none transition-colors"
                          />
                          
                          <div className="relative">
                            <select
                              value={filterZone}
                              onChange={e => setFilterZone(e.target.value)}
                              className="w-full appearance-none h-[36px] px-3 pr-8 rounded-lg border border-border-default bg-white text-[12px] text-text-secondary outline-none focus:border-primary cursor-pointer font-medium"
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
                              className="w-full appearance-none h-[36px] px-3 pr-8 rounded-lg border border-border-default bg-white text-[12px] text-text-secondary outline-none focus:border-primary cursor-pointer font-medium"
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
                              className="w-full appearance-none h-[36px] px-3 pr-8 rounded-lg border border-border-default bg-white text-[12px] text-text-secondary outline-none focus:border-primary cursor-pointer font-medium"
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
                              className="w-full appearance-none h-[36px] px-3 pr-8 rounded-lg border border-border-default bg-white text-[12px] text-text-secondary outline-none focus:border-primary cursor-pointer font-medium"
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
                              className="w-full h-[36px] rounded-lg border border-red-200 text-red-600 bg-red-50 hover:bg-red-100 text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center"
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
                <div className="bg-white border border-border-default rounded-[20px] shadow-sm overflow-hidden flex flex-col">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[11.5px] border-collapse select-none whitespace-nowrap">
                      <thead className="bg-bg-surface-secondary select-none text-[10px] font-bold text-text-tertiary uppercase tracking-widest border-b border-border-default">
                        <tr>
                          {!isFullyPublished && (
                            <th className="w-10 px-2.5 py-2.5 text-center">
                              <input 
                                type="checkbox" 
                                disabled={selectableOutlets.length === 0}
                                checked={isAllSelectableChecked} 
                                onChange={handleSelectAllOutlets}
                                className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary cursor-pointer accent-primary disabled:opacity-40 disabled:cursor-not-allowed" 
                              />
                            </th>
                          )}
                          <th className="px-2.5 py-2.5">Outlet Name</th>
                          <th className="px-2.5 py-2.5">Time of posting</th>
                          <th className="px-2.5 py-2.5">Outlet Code</th>
                          <th className="px-2.5 py-2.5">Zone</th>
                          <th className="px-2.5 py-2.5">Region</th>
                          <th className="px-2.5 py-2.5">City</th>
                          <th className="px-2.5 py-2.5">Status</th>
                          <th className="px-2.5 py-2.5 text-right">Platform</th>
                          <th className="px-3 py-2.5 text-center bg-slate-50 font-bold border-l border-border-default/80">reach</th>
                          <th className="px-3 py-2.5 text-center bg-slate-50 font-bold text-emerald-700">Engagement rate</th>
                          <th className="px-3 py-2.5 text-center bg-slate-50 font-bold">keep</th>
                          <th className="px-3 py-2.5 text-center bg-slate-50 font-bold">nice</th>
                          <th className="px-3 py-2.5 text-center bg-slate-50 font-bold">comment</th>
                          <th className="px-3 py-2.5 text-center bg-slate-50 font-bold border-r border-border-default/80">share</th>
                          <th className="px-2 py-2.5 text-center w-14">Card</th>
                          <th className="px-2.5 py-2.5 text-center w-10">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white">
                        {filteredOutlets.map((outlet) => {
                          const metrics = getOutletMetrics(outlet);
                          const isExpanded = expandedOutletId === outlet.id;
                          return (
                            <React.Fragment key={outlet.id}>
                              <tr 
                                className={`group border-b border-border-default bg-white transition-colors hover:bg-bg-surface-secondary cursor-pointer ${isExpanded ? 'bg-slate-50/80' : ''}`}
                                onClick={() => toggleOutletMetrics(outlet.id)}
                              >
                                {!isFullyPublished && (
                                  <td className="w-10 px-2.5 py-2.5 text-center align-middle" onClick={(e) => e.stopPropagation()}>
                                    {outlet.status === 'Published' ? (
                                      <input 
                                        type="checkbox" 
                                        disabled={true}
                                        checked={false}
                                        className="w-4 h-4 rounded border-slate-200 text-slate-300 bg-slate-50 cursor-not-allowed opacity-40 accent-slate-300" 
                                        title="Approved outlets cannot be selected"
                                      />
                                    ) : (
                                      <input 
                                        type="checkbox" 
                                        checked={selectedOutlets.includes(outlet.id)} 
                                        onChange={() => handleToggleOutlet(outlet.id)}
                                        className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary cursor-pointer accent-primary" 
                                      />
                                    )}
                                  </td>
                                )}
                                <td className="px-2.5 py-2.5 text-text-primary font-bold">{outlet.name}</td>
                                <td className="px-2.5 py-2.5 text-text-secondary">{outlet.time}</td>
                                <td className="px-2.5 py-2.5 text-text-secondary font-mono font-medium">{outlet.code}</td>
                                <td className="px-2.5 py-2.5 text-text-secondary font-medium">{outlet.zone}</td>
                                <td className="px-2.5 py-2.5 text-text-secondary font-medium">{outlet.region}</td>
                                <td className="px-2.5 py-2.5 text-text-secondary font-medium">{outlet.city}</td>
                                <td className="px-2.5 py-2.5">
                                  {getStatusBadge(outlet.status)}
                                </td>
                                <td className="px-2.5 py-2.5 text-right">
                                  <div className="inline-block align-middle">{getPlatformIcon(outlet.platform)}</div>
                                </td>
                                <td className="px-3 py-2.5 text-center font-bold text-text-primary bg-slate-50/40 border-l border-border-default/60">{metrics.reach}</td>
                                <td className="px-3 py-2.5 text-center font-bold text-emerald-600 bg-slate-50/40">{metrics.engagementRate}</td>
                                <td className="px-3 py-2.5 text-center font-bold text-text-primary bg-slate-50/40">{metrics.keep}</td>
                                <td className="px-3 py-2.5 text-center font-bold text-text-primary bg-slate-50/40">{metrics.nice}</td>
                                <td className="px-3 py-2.5 text-center font-bold text-text-primary bg-slate-50/40">{metrics.comment}</td>
                                <td className="px-3 py-2.5 text-center font-bold text-text-primary bg-slate-50/40 border-r border-border-default/60">{metrics.share}</td>
                                <td className="px-2 py-2.5 text-center" onClick={(e) => e.stopPropagation()}>
                                  <button
                                    type="button"
                                    onClick={() => toggleOutletMetrics(outlet.id)}
                                    className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all border cursor-pointer ${
                                      isExpanded 
                                        ? 'bg-[#191b1f] text-white border-[#191b1f] shadow-xs' 
                                        : 'bg-white text-text-secondary border-border-default hover:bg-slate-100 hover:text-primary'
                                    }`}
                                    title="View 6-parameters dark metrics card"
                                  >
                                    {isExpanded ? 'Hide' : 'Card'}
                                  </button>
                                </td>
                                <td className="px-2.5 py-2.5 text-center" onClick={(e) => e.stopPropagation()}>
                                  <button
                                    type="button"
                                    onClick={() => setOutletToDelete({ id: outlet.id, name: outlet.name })}
                                    className="p-1 rounded-lg hover:bg-red-50 text-text-secondary hover:text-red-600 transition-colors cursor-pointer"
                                    title="Delete outlet"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </td>
                              </tr>
                              {isExpanded && (
                                <tr className="bg-[#0f1113]/5 border-b border-border-default">
                                  <td colSpan={isFullyPublished ? 16 : 17} className="p-4 py-3 bg-slate-100/60">
                                    <div className="max-w-2xl mx-auto rounded-[16px] bg-[#191b1f] border border-[#2e3337] overflow-hidden shadow-xl select-none">
                                      <div className="px-4 py-2.5 border-b border-[#2e3337]/80 flex items-center justify-between text-[11px] text-[#878b92]">
                                        <div className="flex items-center gap-2">
                                          <span className="font-bold text-white text-[12px]">{outlet.name}</span>
                                          <span className="font-mono text-[#878b92] text-[10.5px]">#{outlet.code}</span>
                                          <span className="text-slate-500">•</span>
                                          <span className="text-slate-300 text-[11px]">{outlet.city}, {outlet.region}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{outlet.platform}</span>
                                          <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-white/10 text-white">{outlet.status}</span>
                                        </div>
                                      </div>
                                      <div className="grid grid-cols-3 divide-x divide-[#2e3337] border-b border-[#2e3337]">
                                        <div className="p-4 py-3 flex flex-col gap-1.5">
                                          <span className="text-[12px] text-[#878b92] font-medium leading-none">reach</span>
                                          <span className="text-[22px] font-bold text-[#eceef0] leading-tight tracking-tight">{metrics.reach}</span>
                                        </div>
                                        <div className="p-4 py-3 flex flex-col gap-1.5">
                                          <span className="text-[12px] text-[#878b92] font-medium leading-none">Engagement rate</span>
                                          <span className="text-[22px] font-bold text-[#eceef0] leading-tight tracking-tight">{metrics.engagementRate}</span>
                                        </div>
                                        <div className="p-4 py-3 flex flex-col gap-1.5">
                                          <span className="text-[12px] text-[#878b92] font-medium leading-none">keep</span>
                                          <span className="text-[22px] font-bold text-[#eceef0] leading-tight tracking-tight">{metrics.keep}</span>
                                        </div>
                                      </div>
                                      <div className="grid grid-cols-3 divide-x divide-[#2e3337]">
                                        <div className="p-4 py-3 flex flex-col gap-1.5">
                                          <span className="text-[12px] text-[#878b92] font-medium leading-none">nice</span>
                                          <span className="text-[22px] font-bold text-[#eceef0] leading-tight tracking-tight">{metrics.nice}</span>
                                        </div>
                                        <div className="p-4 py-3 flex flex-col gap-1.5">
                                          <span className="text-[12px] text-[#878b92] font-medium leading-none">comment</span>
                                          <span className="text-[22px] font-bold text-[#eceef0] leading-tight tracking-tight">{metrics.comment}</span>
                                        </div>
                                        <div className="p-4 py-3 flex flex-col gap-1.5">
                                          <span className="text-[12px] text-[#878b92] font-medium leading-none">share</span>
                                          <span className="text-[22px] font-bold text-[#eceef0] leading-tight tracking-tight">{metrics.share}</span>
                                        </div>
                                      </div>
                                    </div>
                                  </td>
                                </tr>
                              )}
                            </React.Fragment>
                          );
                        })}
                        {filteredOutlets.length === 0 && (
                          <tr>
                            <td colSpan={isFullyPublished ? 16 : 17} className="py-12 text-center text-text-tertiary text-[12.5px] bg-bg-surface-secondary/10 font-medium">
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
                  <div className="text-[11px] text-text-tertiary text-center mt-3.5 font-bold tracking-wide select-none">
                    No more outlets to load
                  </div>
                )}

              </div>
            </div>

            {/* Sticky Action Bar */}
            <div className="absolute bottom-0 flex h-[72px] w-full items-center gap-3 border-t border-border-default bg-white px-6 py-3 z-10 shadow-[0_-4px_12px_rgba(0,0,0,0.03)] select-none">
              {post.postedBy === 'Editor' && post.status === 'Pending' && currentUserRole === 'publisher' ? (
                <>
                  <button 
                    onClick={() => {
                      onApprove?.(post);
                      onClose();
                    }}
                    className="flex-1 flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white h-10 text-[13.5px] font-bold transition-all cursor-pointer shadow-sm active:scale-95 animate-fade-in"
                  >
                    Approve Post
                  </button>
                  <button 
                    onClick={() => {
                      onReject?.(post);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white h-10 text-[13.5px] font-bold transition-all cursor-pointer shadow-sm active:scale-95 animate-fade-in"
                  >
                    Reject Post
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => onEdit?.(post)}
                    className="flex-1 flex items-center justify-center gap-2 rounded-full border border-border-default h-10 text-[13px] font-medium text-primary hover:bg-primary/5 transition-colors cursor-pointer"
                  >
                    Edit post
                  </button>
                  <button 
                    onClick={() => onDuplicate?.(post)}
                    className="flex items-center justify-center rounded-full border border-border-default h-10 px-4 text-[13px] font-medium text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                  >
                    Duplicate
                  </button>
                </>
              )}
              <button 
                onClick={() => onDelete?.(post)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-text-secondary hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer shrink-0"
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
                  className="relative bg-white rounded-[20px] shadow-2xl max-w-sm w-full overflow-hidden border border-border-default p-6 flex flex-col items-center text-center z-50"
                >
                  <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-500 mb-4">
                    <Trash2 className="w-6 h-6" />
                  </div>

                  <h3 className="text-[16px] font-semibold text-text-primary mb-2">Delete Outlet?</h3>
                  <p className="text-[13px] text-text-secondary mb-6 leading-relaxed">
                    Are you sure you want to remove <span className="font-semibold text-text-secondary">"{outletToDelete.name}"</span> from this post?
                  </p>

                  <div className="flex w-full gap-3">
                    <button
                      type="button"
                      onClick={() => setOutletToDelete(null)}
                      className="flex-1 py-2.5 rounded-full border border-border-default text-xs font-semibold text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleDeleteOutlet(outletToDelete.id);
                        setOutletToDelete(null);
                      }}
                      className="flex-1 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition-all shadow-sm shadow-red-900/10 cursor-pointer"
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
                  className="relative bg-white rounded-[20px] shadow-2xl max-w-sm w-full overflow-hidden border border-border-default p-6 flex flex-col items-center text-center z-50"
                >
                  <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-500 mb-4">
                    <Trash2 className="w-6 h-6" />
                  </div>

                  <h3 className="text-[16px] font-semibold text-text-primary mb-2">Delete Selected Outlets?</h3>
                  <p className="text-[13px] text-text-secondary mb-6 leading-relaxed">
                    Are you sure you want to remove the <span className="font-semibold text-text-secondary">{selectedOutlets.length} selected outlets</span> from this post?
                  </p>

                  <div className="flex w-full gap-3">
                    <button
                      type="button"
                      onClick={() => setIsBulkDeleteModalOpen(false)}
                      className="flex-1 py-2.5 rounded-full border border-border-default text-xs font-semibold text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleBulkDeleteOutlets}
                      className="flex-1 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition-all shadow-sm shadow-red-900/10 cursor-pointer"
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
