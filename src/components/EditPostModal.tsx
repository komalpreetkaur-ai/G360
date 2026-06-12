import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronDown, Check, Image as ImageIcon } from 'lucide-react';
import { Post, PostType, Platform } from '../types';

interface EditPostModalProps {
  post: Post | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedPost: Post) => void;
}

const CATEGORIES = ['Brands', 'Products', 'Promotions', 'Corporate'];
const PLATFORMS: { id: Platform; label: string; color: string }[] = [
  { id: 'instagram', label: 'Instagram', color: 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500' },
  { id: 'facebook', label: 'Facebook', color: 'bg-[#1877F2]' }
];
const POST_TYPES: { id: PostType; label: string }[] = [
  { id: 'IMAGE', label: 'Image' },
  { id: 'CAROUSEL', label: 'Carousel' },
  { id: 'VIDEO', label: 'Video' },
  { id: 'REEL', label: 'Reel' },
  { id: 'STORY', label: 'Story' },
  { id: 'COVER_IMAGE', label: 'Cover Image' }
];

// Helper to parse date string like "05/15/2026, 04:32 PM" to "2026-05-15T16:32"
function formatForInput(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) {
      return new Date().toISOString().slice(0, 16);
    }
    const tzoffset = d.getTimezoneOffset() * 60000;
    const localISOTime = (new Date(d.getTime() - tzoffset)).toISOString().slice(0, 16);
    return localISOTime;
  } catch (e) {
    return new Date().toISOString().slice(0, 16);
  }
}

// Helper to format "2026-05-15T16:32" back to "05/15/2026, 04:32 PM"
function formatForPost(inputStr: string): string {
  try {
    const d = new Date(inputStr);
    if (isNaN(d.getTime())) {
      return new Date().toLocaleString('en-US', {
        month: '2-digit', day: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit', hour12: true
      });
    }
    return d.toLocaleString('en-US', {
      month: '2-digit', day: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit', hour12: true
    });
  } catch (e) {
    return new Date().toLocaleString('en-US', {
      month: '2-digit', day: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit', hour12: true
    });
  }
}

export function EditPostModal({ post, isOpen, onClose, onSave }: EditPostModalProps) {
  const [accountName, setAccountName] = useState('');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState('');
  const [platform, setPlatform] = useState<Platform>('instagram');
  const [type, setType] = useState<PostType>('IMAGE');
  const [image, setImage] = useState('');
  const [publishAction, setPublishAction] = useState<'publish-now' | 'schedule'>('publish-now');
  const [scheduledDate, setScheduledDate] = useState('');

  // Dropdown states
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isTypeDropdownOpen, setIsTypeDropdownOpen] = useState(false);

  // Ref for auto-scrolling
  const formScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (post) {
      setAccountName(post.accountName);
      setCaption(post.caption);
      setCategory(post.category);
      setPlatform(post.platform);
      setType(post.type);
      setImage(post.image);
      setPublishAction(post.status === 'Published' ? 'publish-now' : 'schedule');
      setScheduledDate(formatForInput(post.date));
    }
  }, [post, isOpen]);

  // Effect to automatically scroll to the bottom when "Schedule for Later" is clicked
  useEffect(() => {
    if (publishAction === 'schedule' && formScrollRef.current) {
      const timer = setTimeout(() => {
        formScrollRef.current?.scrollTo({
          top: formScrollRef.current.scrollHeight,
          behavior: 'smooth'
        });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [publishAction]);

  if (!post) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...post,
      accountName,
      caption,
      category,
      platform,
      type,
      image,
      status: publishAction === 'publish-now' ? 'Published' : 'Pending',
      date: publishAction === 'publish-now' 
        ? new Date().toLocaleString('en-US', { 
            month: '2-digit', 
            day: '2-digit', 
            year: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit', 
            hour12: true 
          }) 
        : formatForPost(scheduledDate),
      images: type === 'CAROUSEL' && post.images ? [image, ...post.images.slice(1)] : post.images
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative bg-white rounded-[24px] shadow-2xl max-w-4xl w-full overflow-hidden border border-border-default flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-border-default flex items-center justify-between shrink-0">
              <div>
                <h3 className="text-[18px] font-semibold text-text-primary">Edit Post</h3>
                <p className="text-xs text-text-secondary mt-0.5">Modify the details of your social media post.</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center text-text-tertiary hover:bg-bg-surface-secondary hover:text-text-secondary transition-all focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form + Preview Area */}
            <div ref={formScrollRef} className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col md:flex-row gap-8">
              {/* Form Section */}
              <div className="flex-1 space-y-6">
                {/* Account Name */}
                <div className="space-y-1.5">
                  <label className="text-[12px] font-bold uppercase tracking-wider text-text-secondary">Account / Title <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={accountName}
                    onChange={(e) => setAccountName(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-[12px] border border-border-default focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-[13px] transition-all font-medium text-text-primary"
                    placeholder="Enter account or company name"
                  />
                </div>

                {/* Platform Selection */}
                <div className="space-y-1.5">
                  <label className="text-[12px] font-bold uppercase tracking-wider text-text-secondary">Platform</label>
                  <div className="grid grid-cols-2 gap-2">
                    {PLATFORMS.map((plat) => {
                      const isSelected = platform === plat.id;
                      return (
                        <button
                          key={plat.id}
                          type="button"
                          onClick={() => setPlatform(plat.id)}
                          className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-[12px] border text-xs font-semibold transition-all ${
                            isSelected 
                              ? 'border-primary bg-primary/5 text-primary shadow-sm'
                              : 'border-border-default bg-white text-text-secondary hover:bg-bg-surface-secondary'
                          }`}
                        >
                          <span className={`w-2 h-2 rounded-full ${plat.color}`} />
                          {plat.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Category & Post Type (Row) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Category Dropdown */}
                  <div className="space-y-1.5 relative">
                    <label className="text-[12px] font-bold uppercase tracking-wider text-text-secondary">Category</label>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCategoryDropdownOpen(!isCategoryDropdownOpen);
                        setIsTypeDropdownOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-[12px] border border-border-default bg-white text-left text-[13px] font-medium text-text-primary focus:border-primary outline-none"
                    >
                      <span>{category || 'Select category'}</span>
                      <ChevronDown className={`w-4 h-4 text-text-tertiary transition-transform ${isCategoryDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isCategoryDropdownOpen && (
                      <div className="absolute top-[calc(100%+4px)] left-0 right-0 bg-white rounded-[12px] border border-border-default shadow-xl py-1 z-25">
                        {CATEGORIES.map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => {
                              setCategory(cat);
                              setIsCategoryDropdownOpen(false);
                            }}
                            className="w-full flex items-center justify-between px-4 py-2.5 text-left text-[13px] text-text-secondary hover:bg-bg-surface-secondary font-medium"
                          >
                            <span>{cat}</span>
                            {category === cat && <Check className="w-4 h-4 text-primary" />}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Post Type Dropdown */}
                  <div className="space-y-1.5 relative">
                    <label className="text-[12px] font-bold uppercase tracking-wider text-text-secondary">Post Type</label>
                    <button
                      type="button"
                      onClick={() => {
                        setIsTypeDropdownOpen(!isTypeDropdownOpen);
                        setIsCategoryDropdownOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-[12px] border border-border-default bg-white text-left text-[13px] font-medium text-text-primary focus:border-primary outline-none"
                    >
                      <span>{POST_TYPES.find(t => t.id === type)?.label || 'Select type'}</span>
                      <ChevronDown className={`w-4 h-4 text-text-tertiary transition-transform ${isTypeDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isTypeDropdownOpen && (
                      <div className="absolute top-[calc(100%+4px)] left-0 right-0 bg-white rounded-[12px] border border-border-default shadow-xl py-1 z-25">
                        {POST_TYPES.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => {
                              setType(t.id);
                              setIsTypeDropdownOpen(false);
                            }}
                            className="w-full flex items-center justify-between px-4 py-2.5 text-left text-[13px] text-text-secondary hover:bg-bg-surface-secondary font-medium"
                          >
                            <span>{t.label}</span>
                            {type === t.id && <Check className="w-4 h-4 text-primary" />}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Media URL */}
                <div className="space-y-1.5">
                  <label className="text-[12px] font-bold uppercase tracking-wider text-text-secondary">Image / Media URL <span className="text-red-500">*</span></label>
                  <input
                    type="url"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-[12px] border border-border-default focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-[13px] transition-all font-medium text-text-primary"
                    placeholder="Paste image URL"
                  />
                </div>

                {/* Caption */}
                <div className="space-y-1.5">
                  <label className="text-[12px] font-bold uppercase tracking-wider text-text-secondary">Caption <span className="text-red-500">*</span></label>
                  <textarea
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    rows={4}
                    required
                    className="w-full px-4 py-3 rounded-[12px] border border-border-default focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-[13px] transition-all font-medium text-text-primary resize-none leading-relaxed"
                    placeholder="Write your post caption..."
                  />
                </div>

                {/* Publishing Options */}
                <div className="space-y-3 pt-4 border-t border-border-default pb-4">
                  <label className="text-[12px] font-bold uppercase tracking-wider text-text-secondary">Publishing Options</label>
                  <div className="flex gap-6">
                    <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-text-secondary select-none">
                      <input
                        type="radio"
                        name="publishAction"
                        checked={publishAction === 'publish-now'}
                        onChange={() => setPublishAction('publish-now')}
                        className="w-4 h-4 text-primary focus:ring-primary"
                      />
                      <span>Publish Now</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-text-secondary select-none">
                      <input
                        type="radio"
                        name="publishAction"
                        checked={publishAction === 'schedule'}
                        onChange={() => setPublishAction('schedule')}
                        className="w-4 h-4 text-primary focus:ring-primary"
                      />
                      <span>Schedule for Later</span>
                    </label>
                  </div>

                  {publishAction === 'schedule' && (
                    <div className="space-y-1.5 pt-1 pb-4">
                      <label className="text-[11px] font-bold text-text-tertiary uppercase tracking-wider">Schedule Date & Time <span className="text-red-500">*</span></label>
                      <input
                        type="datetime-local"
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-[12px] border border-border-default focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-[13px] transition-all font-medium text-text-primary"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Preview Section */}
              <div className="w-full md:w-[320px] shrink-0 border-t md:border-t-0 md:border-l border-border-default pt-6 md:pt-0 md:pl-8 flex flex-col justify-start">
                <span className="text-[12px] font-bold uppercase tracking-wider text-text-secondary mb-3 block">Live Preview</span>
                
                <div className="border border-border-default/80 rounded-[16px] overflow-hidden bg-white shadow-md flex flex-col pointer-events-none select-none">
                  {/* Header */}
                  <div className="flex items-center justify-between p-3 border-b border-border-default bg-bg-surface-secondary/50">
                    <div className="flex items-center gap-2">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] text-white font-bold uppercase ${
                        platform === 'instagram' ? 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500' :
                        platform === 'facebook' ? 'bg-[#1877F2]' :
                        platform === 'twitter' ? 'bg-[#1DA1F2]' : 'bg-[#0A66C2]'
                      }`}>
                        {platform.substring(0, 2)}
                      </div>
                      <div>
                        <div className="text-[12px] font-semibold text-text-primary leading-tight truncate max-w-[120px]">{accountName || 'Account Name'}</div>
                        <div className="text-[10px] text-text-tertiary">
                          {publishAction === 'publish-now' ? 'Publishing Now' : formatForPost(scheduledDate) || 'Scheduled Date'}
                        </div>
                      </div>
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-wider bg-bg-surface-secondary px-1.5 py-0.5 rounded text-text-secondary">
                      {type.replace('_', ' ')}
                    </span>
                  </div>
                  
                  {/* Media */}
                  <div className="h-[160px] bg-bg-surface-secondary relative overflow-hidden flex items-center justify-center text-text-tertiary">
                    {image ? (
                      <img src={image} alt="Preview" className="w-full h-full object-cover" onError={(e) => {
                        (e.target as HTMLImageElement).src = '';
                      }} />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-1">
                        <ImageIcon className="w-6 h-6 text-slate-300" />
                        <span className="text-[10px]">No image URL</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Caption */}
                  <div className="p-3 space-y-2">
                    <p className="text-[11px] text-text-secondary line-clamp-2 leading-relaxed">
                      {caption || 'No caption entered yet.'}
                    </p>
                    <div className="flex gap-2">
                      <span className="text-[10px] bg-warning-container border border-[#FFFBEB] text-on-warning-container px-1.5 py-0.5 rounded font-medium">
                        {category || 'Uncategorized'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-border-default bg-bg-surface-secondary/50 flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full text-xs font-semibold text-text-secondary hover:bg-bg-surface-secondary transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                onClick={handleSubmit}
                className="px-6 py-2.5 rounded-full text-xs font-semibold text-white bg-primary hover:bg-primary/90 transition-all shadow-sm"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
