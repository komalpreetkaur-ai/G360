import React, { useState } from 'react';
import { Image as ImageIcon, Copy, Edit2, Trash2, Send, Tag, User, Instagram, Facebook, Layers, Video, ChevronLeft, ChevronRight, Film, Smartphone, Monitor, PlayCircle, Play } from 'lucide-react';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
  onClick: () => void;
  onEdit?: (post: Post) => void;
  onDuplicate?: (post: Post) => void;
  onDelete?: (post: Post) => void;
  onApprove?: (post: Post) => void;
  onReject?: (post: Post) => void;
  currentUserRole?: string;
  key?: React.Key;
}

export function PostCard({ post, onClick, onEdit, onDuplicate, onDelete, onApprove, onReject, currentUserRole }: PostCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const imagesList = post.images && post.images.length > 0 ? post.images : [post.image];
  const hasCarousel = post.type === 'CAROUSEL' && imagesList.length > 1;

  const postOutlets = post.outlets || [];
  const cardApproved = postOutlets.filter(o => o.status === 'Published').length;
  const cardPending = postOutlets.filter(o => o.status === 'Pending').length;
  const cardRejected = postOutlets.filter(o => o.status === 'Rejected').length;

  const hasMixedStatuses = post.status !== 'Draft' && postOutlets.length > 0 && 
    ((cardApproved > 0 && cardPending > 0) || 
     (cardApproved > 0 && cardRejected > 0) || 
     (cardPending > 0 && cardRejected > 0));

  // Reach & ER metrics calculation
  const displayReach = post.reach 
    ? (typeof post.reach === 'number' 
        ? (post.reach >= 1000 ? `${(post.reach / 1000).toFixed(1).replace(/\.0$/, '')}K` : post.reach.toLocaleString())
        : post.reach)
    : (post.status === 'Published' ? '15.1K' : undefined);

  const displayER = post.er 
    ? (typeof post.er === 'number' ? `${post.er.toFixed(1)}%` : post.er)
    : (post.status === 'Published' ? '3.6%' : undefined);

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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'CAROUSEL': return <Layers className="w-3 h-3" />;
      case 'IMAGE': return <ImageIcon className="w-3 h-3" />;
      case 'VIDEO': return <Video className="w-3 h-3" />;
      case 'REEL': return <Film className="w-3 h-3" />;
      case 'STORY': return <Smartphone className="w-3 h-3" />;
      case 'COVER_IMAGE': return <Monitor className="w-3 h-3" />;
      default: return null;
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'instagram': return <Instagram className="w-3.5 h-3.5 text-white" />;
      case 'facebook': return <Facebook className="w-3.5 h-3.5 text-white" />;
      default: return null;
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'instagram': return 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500';
      case 'facebook': return 'bg-[#1877F2]';
      default: return 'bg-slate-800';
    }
  };

  const cardBorderClass = post.isClone
    ? 'border-dashed border-sky-400 bg-sky-50/15 shadow-sm hover:border-primary'
    : post.status === 'Draft'
    ? 'border-dashed border-amber-300 bg-amber-50/20 shadow-sm hover:border-amber-400'
    : post.status === 'Rejected'
    ? 'border-red-200 bg-red-50/5 shadow-sm hover:border-red-400'
    : post.postedBy === 'Editor' && post.status === 'Pending'
    ? 'border-amber-250 bg-amber-50/5 shadow-sm hover:border-amber-400'
    : 'border-border-default bg-white shadow-sm hover:border-primary';

  return (
    <div 
      className={`group relative flex flex-col overflow-hidden rounded-[16px] border transition-all hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer h-[435px] ${cardBorderClass}`}
      onClick={onClick}
      tabIndex={0}
      role="button"
    >
      {/* HEADER ZONE */}
      <div className="flex items-center justify-between p-3 select-none">
        <div className="flex items-center gap-2">
          <div className={`flex h-8 w-8 items-center justify-center rounded-full shrink-0 ${getPlatformColor(post.platform)}`}>
             {getPlatformIcon(post.platform)}
          </div>
          <div>
            <div className="text-[13px] font-medium text-text-primary leading-tight">{post.accountName}</div>
            <div className="text-[11px] text-text-tertiary mt-0.5 leading-none">{post.date}</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 rounded-[6px] bg-bg-page px-2 py-1 text-text-secondary shrink-0">
          {getTypeIcon(post.type)}
          <span className="text-[11px] font-medium uppercase tracking-wider">{post.type.replace('_', ' ').toLowerCase()}</span>
        </div>
      </div>

      {/* IMAGE ZONE */}
      <div className={`relative w-full overflow-hidden bg-bg-surface-secondary shrink-0 h-[172px]`}>
        <div className="absolute top-2 left-2 z-10 flex gap-1.5 select-none">
          {post.isClone ? (
            <div className="px-2 py-0.5 rounded-[6px] bg-[#E0F2FE]/95 backdrop-blur-sm text-[#0369A1] border border-[#BAE6FD] text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center select-none">
              Duplicate
            </div>
          ) : (
            post.status === 'Draft' && (
              <div className="px-2 py-0.5 rounded-[6px] bg-amber-100/95 backdrop-blur-sm text-amber-700 border border-amber-200 text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1 select-none">
                <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                Draft
              </div>
            )
          )}
          {post.postedBy === 'Editor' && post.status === 'Pending' && (
            <div className="px-2.5 py-1 rounded-[6px] bg-amber-500/95 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1.5 border border-amber-400 select-none">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Pending Approval
            </div>
          )}
          {post.status === 'Rejected' && (
            <div className="px-2.5 py-1 rounded-[6px] bg-red-600/95 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1.5 border border-red-500 select-none">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              Rejected
            </div>
          )}
        </div>

        {imageError ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-bg-surface-secondary text-text-tertiary gap-1.5 select-none border-b border-border-default">
            <ImageIcon className="w-8 h-8 text-slate-300" strokeWidth={1.5} />
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-tertiary">Preview not available</span>
          </div>
        ) : (
          <img 
            src={imagesList[currentImageIndex]} 
            alt={`Post thumbnail ${currentImageIndex + 1}`} 
            className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
            loading="lazy"
            onError={() => setImageError(true)}
          />
        )}

        {post.type === 'VIDEO' && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/20">
            <PlayCircle className="w-12 h-12 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]" strokeWidth={1.5} />
          </div>
        )}

        {/* REACH & ER METRICS PILL - Matches reference styling from user */}
        {displayReach && displayER && (
          <div className="absolute bottom-2.5 left-2.5 z-20 flex items-center px-2.5 py-1 rounded-[8px] bg-[#191b1f]/95 backdrop-blur-md border border-[#2e3337] text-white shadow-md select-none pointer-events-none transition-transform duration-200 group-hover:translate-y-[-1px]">
            <span className="font-bold text-[#eceef0] text-[12px] leading-tight tracking-tight">{displayReach}</span>
            <span className="text-[#a3a9b0] text-[11px] font-normal leading-tight ml-1 mr-3">reach</span>
            <span className="font-bold text-[#eceef0] text-[12px] leading-tight tracking-tight">{displayER}</span>
            <span className="text-[#a3a9b0] text-[11px] font-normal leading-tight ml-1">ER</span>
          </div>
        )}

        {(post.type === 'REEL' || post.type === 'STORY' || post.type === 'COVER_IMAGE') && (
          <div className="absolute inset-x-0 bottom-0 top-auto h-16 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none z-10">
            <div className="absolute bottom-2.5 right-2.5 text-white flex items-center gap-1.5 px-2 py-0.5 rounded-[6px] bg-black/60 backdrop-blur-sm border border-white/10 text-[11px] font-semibold tracking-wide drop-shadow-md select-none">
               {post.type !== 'COVER_IMAGE' && <Play className="w-3.5 h-3.5" fill="currentColor" />}
               <span>
                 {post.type === 'REEL' ? 'Reel' : post.type === 'STORY' ? 'Story' : 'Cover'}
               </span>
            </div>
          </div>
        )}
        
        {hasCarousel && (
          <>
            <button 
              type="button"
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors backdrop-blur-sm opacity-0 group-hover:opacity-100 focus:opacity-100 z-30"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              type="button"
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors backdrop-blur-sm opacity-0 group-hover:opacity-100 focus:opacity-100 z-30"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="absolute bottom-2.5 right-2.5 flex gap-1 z-30 bg-black/60 px-2 py-1 rounded-full backdrop-blur-sm border border-white/10">
              {imagesList.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${idx === currentImageIndex ? 'bg-white scale-110' : 'bg-white/50'}`} 
                />
              ))}
            </div>
          </>
        )}

        {/* Quick action pill on hover */}
        <div className="absolute top-2 right-2 flex items-center gap-0.5 bg-white/95 backdrop-blur-sm p-1 rounded-full border border-border-default/50 opacity-0 group-hover:opacity-100 transition-opacity duration-150 ease-out shadow-sm delay-75 transform translate-y-1 group-hover:translate-y-0 z-30">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onDuplicate?.(post);
            }}
            className="w-8 h-8 flex items-center justify-center rounded-full text-text-secondary hover:bg-bg-surface-secondary hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            title="Duplicate post"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.(post);
            }}
            className="w-8 h-8 flex items-center justify-center rounded-full text-text-secondary hover:bg-bg-surface-secondary hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            title="Edit post"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.(post);
            }}
            className="w-8 h-8 flex items-center justify-center rounded-full text-text-secondary hover:bg-red-50 hover:text-red-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            title="Delete post"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* BODY ZONE */}
      <div className="flex flex-col gap-3 p-3 select-none">
        <p className="text-[12px] leading-relaxed text-text-secondary line-clamp-2">
          {post.caption}
        </p>

        <div className="flex gap-2">
          <div className="flex items-center gap-1.5 rounded-[6px] border border-border-default px-2 py-1 text-[11px] text-text-tertiary">
            <Send className="w-3.5 h-3.5" />
            <span>{post.outletsCount} Outlets</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-[6px] border border-border-default px-2 py-1 text-[11px] text-text-tertiary">
            <Tag className="w-3.5 h-3.5" />
            <span>{post.category}</span>
          </div>
        </div>

        {/* METRICS ROW OUTSIDE IMAGE / ON CARD - Matches reference */}
        {(displayReach || displayER) && (
          <div className="grid grid-cols-2 gap-3 pt-2.5 border-t border-border-default/60 select-none">
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-text-tertiary">Post Reach</span>
              <span className="text-[13.5px] font-bold text-text-primary leading-tight">{displayReach || '15.1K'}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-text-tertiary">Engagement Rate (ER)</span>
              <span className="text-[13.5px] font-bold text-emerald-600 leading-tight">{displayER || '3.6%'}</span>
            </div>
          </div>
        )}
      </div>

      {/* FOOTER ZONE */}
      <div className="flex items-center justify-between border-t border-border-default px-3 py-2.5 bg-white shrink-0 mt-auto select-none">
        <div className="flex items-center gap-1.5 text-[11px] text-text-tertiary">
          <User className="w-3 h-3" />
          <span className="font-medium truncate max-w-[100px]">{post.postedBy}</span>
        </div>
        
        <div className="flex items-center">
          {post.postedBy === 'Editor' && post.status === 'Pending' && currentUserRole === 'publisher' ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onApprove?.(post);
                }}
                className="px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800 border border-emerald-200 text-[10px] font-bold transition-all cursor-pointer shadow-xs active:scale-95"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onReject?.(post);
                }}
                className="px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 hover:bg-rose-100 hover:text-rose-800 border border-rose-200 text-[10px] font-bold transition-all cursor-pointer shadow-xs active:scale-95"
              >
                Reject
              </button>
            </div>
          ) : (
            <>
              {hasMixedStatuses ? (
                <div className="flex items-center gap-1.5 bg-[#E3F0FC] border border-[#BAE0FF]/45 rounded-full p-0.5 pr-2.5 shadow-xs text-[#1976D2]">
                  <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden flex shrink-0 ml-1.5">
                    {cardApproved > 0 && (
                      <div style={{ width: `${(cardApproved / postOutlets.length) * 100}%` }} className="bg-emerald-500 h-full" />
                    )}
                    {cardPending > 0 && (
                      <div style={{ width: `${(cardPending / postOutlets.length) * 100}%` }} className="bg-amber-400 h-full" />
                    )}
                    {cardRejected > 0 && (
                      <div style={{ width: `${(cardRejected / postOutlets.length) * 100}%` }} className="bg-rose-500 h-full" />
                    )}
                  </div>
                  <span className="text-[10px] font-bold leading-none shrink-0 ml-0.5 select-none whitespace-nowrap">
                    Publishing ({cardApproved}/{postOutlets.length})
                  </span>
                </div>
              ) : (
                <>
                  {post.status === 'Published' && (
                    post.publishedCount === post.totalCount ? (
                      <div className="rounded-full bg-success-container px-2.5 py-1 text-[11px] font-medium text-on-success-container flex items-center gap-1.5">
                        Published ({post.publishedCount}/{post.totalCount})
                      </div>
                    ) : (
                      <div className="rounded-full bg-[#E3F0FC] px-2.5 py-1 text-[11px] font-medium text-[#1976D2] border border-[#BAE0FF]/45 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1976D2] animate-pulse" />
                        Publishing ({post.publishedCount}/{post.totalCount})
                      </div>
                    )
                  )}
                  {post.postedBy === 'Editor' && post.status === 'Pending' && (
                    <div className="rounded-full bg-warning-container px-2.5 py-1 text-[11px] font-medium text-on-warning-container flex items-center gap-1.5">
                      Pending Approval ({post.totalCount})
                    </div>
                  )}
                  {!(post.postedBy === 'Editor') && post.status === 'Pending' && (
                    <div className="rounded-full bg-warning-container px-2.5 py-1 text-[11px] font-medium text-on-warning-container flex items-center gap-1.5">
                      Pending ({post.totalCount})
                    </div>
                  )}
                  {post.status === 'Failed' && (
                    <div className="rounded-full bg-error-container px-2.5 py-1 text-[11px] font-medium text-on-error-container flex items-center gap-1.5">
                      Failed ({post.totalCount})
                    </div>
                  )}
                  {post.status === 'Draft' && (
                    <div className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-medium text-amber-700 flex items-center gap-1.5">
                      Draft — unsaved
                    </div>
                  )}
                  {post.status === 'Rejected' && (
                    <div className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700 flex items-center gap-1.5 border border-slate-200/50">
                      Rejected ({post.totalCount})
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
