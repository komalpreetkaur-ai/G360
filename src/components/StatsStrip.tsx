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
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 bg-white px-8 py-5 shrink-0 border-b border-border-default/50 select-none">
      
      {/* Total Posts */}
      <div className="relative flex flex-col gap-2.5 rounded-[22px] bg-white p-5 border border-border-default hover:border-primary-light/50 transition-colors shadow-[0_3px_12px_-5px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-widest">Total Posts</span>
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-container text-primary shrink-0 border border-primary/5">
            <BarChart3 size={15} strokeWidth={2.5} />
          </div>
        </div>
        <div className="flex items-baseline gap-1.5 mt-1">
          <span className="text-[26px] font-black text-text-primary leading-none tracking-tight">{total}</span>
          <span className="text-[10px] font-bold text-primary bg-primary-container px-2 py-0.5 rounded-full select-none">All posts</span>
        </div>
      </div>
      
      {/* Published */}
      <div className="relative flex flex-col gap-2.5 rounded-[22px] bg-white p-5 border border-border-default hover:border-emerald-200/60 transition-colors shadow-[0_3px_12px_-5px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-widest">Published</span>
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#E8F5E9] text-emerald-700 shrink-0 border border-emerald-100/50">
            <CheckCircle2 size={15} strokeWidth={2.5} />
          </div>
        </div>
        <div className="flex items-baseline gap-1.5 mt-1">
          <span className="text-[26px] font-black text-emerald-700 leading-none tracking-tight">{published}</span>
          <span className="text-[10px] font-bold text-emerald-700 bg-[#E8F5E9] px-2 py-0.5 rounded-full select-none">All clear</span>
        </div>
      </div>
      
      {/* Scheduled */}
      <div className="relative flex flex-col gap-2.5 rounded-[22px] bg-white p-5 border border-border-default hover:border-amber-200/60 transition-colors shadow-[0_3px_12px_-5px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-extrabold text-text-tertiary uppercase tracking-widest">Scheduled</span>
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-warning-container text-on-warning-container shrink-0 border border-warning/15">
            <Clock size={15} strokeWidth={2.5} />
          </div>
        </div>
        <div className="flex items-baseline gap-1.5 mt-1">
          <span className="text-[26px] font-black text-on-warning-container leading-none tracking-tight">{scheduled}</span>
          <span className="text-[10px] font-bold text-on-warning-container bg-warning-container/40 px-2 py-0.5 rounded-full select-none">In queue</span>
        </div>
      </div>

    </div>
  );
}
