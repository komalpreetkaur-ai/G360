import { BarChart3, CheckCircle2, Clock } from 'lucide-react';
import { Post } from '../types';

interface StatsStripProps {
  posts: Post[];
}

export function StatsStrip({ posts }: StatsStripProps) {
  const total = posts.length;
  const published = posts.filter(p => p.status === 'Published').length;
  const scheduled = posts.filter(p => p.status === 'Pending' && p.postedBy !== 'Editor').length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-bg-page px-4 sm:px-6 lg:px-8 pt-2 pb-5 shrink-0 select-none">
      
      {/* Total Posts */}
      <div className="bg-bg-surface border border-border-default rounded-2xl px-4 py-3.5 shadow-2xs hover:shadow-md hover:border-primary/30 transition-all flex items-center justify-between gap-3 group">
        <div className="min-w-0 flex flex-col gap-1.5">
          <span className="text-[12px] font-normal text-text-secondary leading-tight">Total posts</span>
          <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1.5">
            <span className="text-[20px] font-normal text-text-primary leading-none tracking-[-0.02em] tabular-nums">{total}</span>
            <span className="inline-flex items-center gap-1.5 h-[22px] text-[11px] font-normal text-primary bg-primary-container px-2.5 py-0.5 rounded-full select-none whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              All posts
            </span>
          </div>
        </div>
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary-container text-primary shrink-0 group-hover:scale-105 transition-transform">
          <BarChart3 size={18} strokeWidth={2} />
        </div>
      </div>
      
      {/* Published */}
      <div className="bg-bg-surface border border-border-default rounded-2xl px-4 py-3.5 shadow-2xs hover:shadow-md hover:border-success/40 transition-all flex items-center justify-between gap-3 group">
        <div className="min-w-0 flex flex-col gap-1.5">
          <span className="text-[12px] font-normal text-text-secondary leading-tight">Published</span>
          <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1.5">
            <span className="text-[20px] font-normal text-text-primary leading-none tracking-[-0.02em] tabular-nums">{published}</span>
            <span className="inline-flex items-center gap-1.5 h-[22px] text-[11px] font-normal text-on-success-container bg-success-container px-2.5 py-0.5 rounded-full select-none whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
              All clear
            </span>
          </div>
        </div>
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary-container text-primary shrink-0 group-hover:scale-105 transition-transform">
          <CheckCircle2 size={18} strokeWidth={2} />
        </div>
      </div>
      
      {/* Scheduled */}
      <div className="bg-bg-surface border border-border-default rounded-2xl px-4 py-3.5 shadow-2xs hover:shadow-md hover:border-warning/40 transition-all flex items-center justify-between gap-3 group">
        <div className="min-w-0 flex flex-col gap-1.5">
          <span className="text-[12px] font-normal text-text-secondary leading-tight">Scheduled</span>
          <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1.5">
            <span className="text-[20px] font-normal text-text-primary leading-none tracking-[-0.02em] tabular-nums">{scheduled}</span>
            <span className="inline-flex items-center gap-1.5 h-[22px] text-[11px] font-normal text-on-warning-container bg-warning-container px-2.5 py-0.5 rounded-full select-none whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-warning shrink-0" />
              In queue
            </span>
          </div>
        </div>
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary-container text-primary shrink-0 group-hover:scale-105 transition-transform">
          <Clock size={18} strokeWidth={2} />
        </div>
      </div>

    </div>
  );
}
