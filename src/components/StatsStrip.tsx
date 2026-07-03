import { BarChart3, CheckCircle2, Clock, FileEdit, ShieldAlert } from 'lucide-react';
import { Post } from '../types';

interface StatsStripProps {
  posts: Post[];
}

export function StatsStrip({ posts }: StatsStripProps) {
  const total = posts.length;
  const published = posts.filter(p => p.status === 'Published').length;
  const scheduled = posts.filter(p => p.status === 'Pending' && p.postedBy !== 'Editor').length;
  const pendingApproval = posts.filter(p => p.status === 'Pending' && p.postedBy === 'Editor').length;
  const drafts = posts.filter(p => p.status === 'Draft').length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 bg-white px-8 py-5 shrink-0 border-b border-border-default/50">
      
      {/* Total Posts */}
      <div className="relative flex flex-col gap-1.5 rounded-[20px] bg-primary-container p-5 border border-transparent">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[13px] font-semibold text-text-secondary tracking-wide uppercase">Total Posts</span>
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-bg-surface-secondary">
            <BarChart3 size={16} strokeWidth={2.5} className="text-text-secondary" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-[32px] font-bold text-text-primary leading-none tracking-tight">{total}</span>
          <span className="text-[12px] font-medium text-primary bg-white/60 px-2 py-0.5 rounded-full">All posts</span>
        </div>
      </div>
      
      {/* Published */}
      <div className="relative flex flex-col gap-1.5 rounded-[20px] bg-success-container/60 p-5 border border-transparent">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[13px] font-semibold text-on-success-container tracking-wide uppercase">Published</span>
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-success-container/80">
            <CheckCircle2 size={16} strokeWidth={2.5} className="text-on-success-container" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-[32px] font-bold text-on-success-container leading-none tracking-tight">{published}</span>
          <span className="text-[12px] font-medium text-on-success-container bg-success-container/40 px-2 py-0.5 rounded-full">All clear</span>
        </div>
      </div>
      
      {/* Scheduled */}
      <div className="relative flex flex-col gap-1.5 rounded-[20px] bg-warning-container/60 p-5 border border-transparent">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[13px] font-semibold text-on-warning-container tracking-wide uppercase">Scheduled</span>
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-warning-container/80">
            <Clock size={16} strokeWidth={2.5} className="text-on-warning-container" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-[32px] font-bold text-on-warning-container leading-none tracking-tight">{scheduled}</span>
          <span className="text-[12px] font-medium text-on-warning-container bg-warning-container/40 px-2 py-0.5 rounded-full">In queue</span>
        </div>
      </div>

      {/* Pending Approval */}
      <div className="relative flex flex-col gap-1.5 rounded-[20px] bg-indigo-50 p-5 border border-transparent">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[13px] font-semibold text-indigo-700 tracking-wide uppercase">Pending Approval</span>
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100">
            <ShieldAlert size={16} strokeWidth={2.5} className="text-indigo-600" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-[32px] font-bold text-indigo-700 leading-none tracking-tight">{pendingApproval}</span>
          <span className="text-[12px] font-medium text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-full">Awaiting check</span>
        </div>
      </div>

      {/* Drafts */}
      <div className="relative flex flex-col gap-1.5 rounded-[20px] bg-amber-50 p-5 border border-transparent">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[13px] font-semibold text-amber-700 tracking-wide uppercase">Drafts</span>
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-100">
            <FileEdit size={16} strokeWidth={2.5} className="text-amber-600" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-[32px] font-bold text-amber-700 leading-none tracking-tight">{drafts}</span>
          <span className="text-[12px] font-medium text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full">Unsaved</span>
        </div>
      </div>

    </div>
  );
}
