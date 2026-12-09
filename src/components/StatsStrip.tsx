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
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#F8FAFC] px-4 sm:px-6 lg:px-8 pt-2 pb-5 shrink-0 select-none">
      
      {/* Total Posts */}
      <div className="bg-white border border-[#E2E8F0] rounded-[20px] p-5 shadow-xs hover:shadow-md hover:border-blue-200 transition-all flex flex-col justify-between group">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[12px] font-bold text-slate-500 tracking-wider uppercase leading-tight">Total Posts</span>
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-50 text-[#1867FF] border border-blue-100 shrink-0 group-hover:scale-105 transition-transform">
            <BarChart3 size={17} strokeWidth={2.2} />
          </div>
        </div>
        <div className="flex items-baseline flex-wrap gap-x-2.5 gap-y-1.5">
          <span className="text-[28px] font-bold text-[#0F172A] leading-none tracking-tight tabular-nums">{total}</span>
          <span className="text-[11px] font-semibold text-[#1867FF] bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full select-none whitespace-nowrap">All posts</span>
        </div>
      </div>
      
      {/* Published */}
      <div className="bg-white border border-[#E2E8F0] rounded-[20px] p-5 shadow-xs hover:shadow-md hover:border-emerald-200 transition-all flex flex-col justify-between group">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[12px] font-bold text-slate-500 tracking-wider uppercase leading-tight">Published</span>
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 shrink-0 group-hover:scale-105 transition-transform">
            <CheckCircle2 size={17} strokeWidth={2.2} />
          </div>
        </div>
        <div className="flex items-baseline flex-wrap gap-x-2.5 gap-y-1.5">
          <span className="text-[28px] font-bold text-[#0F172A] leading-none tracking-tight tabular-nums">{published}</span>
          <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full select-none whitespace-nowrap">All clear</span>
        </div>
      </div>
      
      {/* Scheduled */}
      <div className="bg-white border border-[#E2E8F0] rounded-[20px] p-5 shadow-xs hover:shadow-md hover:border-amber-200 transition-all flex flex-col justify-between group">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[12px] font-bold text-slate-500 tracking-wider uppercase leading-tight">Scheduled</span>
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 shrink-0 group-hover:scale-105 transition-transform">
            <Clock size={17} strokeWidth={2.2} />
          </div>
        </div>
        <div className="flex items-baseline flex-wrap gap-x-2.5 gap-y-1.5">
          <span className="text-[28px] font-bold text-[#0F172A] leading-none tracking-tight tabular-nums">{scheduled}</span>
          <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full select-none whitespace-nowrap">In queue</span>
        </div>
      </div>

    </div>
  );
}
