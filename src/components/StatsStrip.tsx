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
    <div className="bg-white px-8 py-3.5 shrink-0 border-b border-border-default/50 select-none">
      <div className="bg-bg-surface-secondary/40 border border-border-default rounded-[18px] p-3 flex flex-wrap items-center justify-between gap-y-3">
        
        {/* Total Posts */}
        <div className="flex items-center gap-3 px-4 py-1 flex-1 min-w-[130px] justify-center sm:justify-start">
          <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-primary shrink-0">
            <BarChart3 size={15} strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="text-[9.5px] font-extrabold text-text-tertiary uppercase tracking-wider">Total Posts</span>
            <span className="text-[17px] font-black text-text-primary leading-tight">{total}</span>
          </div>
        </div>

        <div className="hidden lg:block w-px h-6 bg-border-default" />

        {/* Published */}
        <div className="flex items-center gap-3 px-4 py-1 flex-1 min-w-[130px] justify-center sm:justify-start">
          <div className="w-8 h-8 rounded-full bg-[#E8F5E9] text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100/50">
            <CheckCircle2 size={15} strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="text-[9.5px] font-extrabold text-emerald-700 uppercase tracking-wider">Published</span>
            <span className="text-[17px] font-black text-emerald-700 leading-tight">{published}</span>
          </div>
        </div>

        <div className="hidden lg:block w-px h-6 bg-border-default" />

        {/* Scheduled */}
        <div className="flex items-center gap-3 px-4 py-1 flex-1 min-w-[130px] justify-center sm:justify-start">
          <div className="w-8 h-8 rounded-full bg-warning-container text-on-warning-container flex items-center justify-center shrink-0 border border-warning/15">
            <Clock size={15} strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="text-[9.5px] font-extrabold text-on-warning-container uppercase tracking-wider">Scheduled</span>
            <span className="text-[17px] font-black text-on-warning-container leading-tight">{scheduled}</span>
          </div>
        </div>

        <div className="hidden lg:block w-px h-6 bg-border-default" />

        {/* Pending Approval */}
        <div className="flex items-center gap-3 px-4 py-1 flex-1 min-w-[140px] justify-center sm:justify-start">
          <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 border border-indigo-200/50">
            <ShieldAlert size={15} strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="text-[9.5px] font-extrabold text-indigo-700 uppercase tracking-wider">Pending Approval</span>
            <span className="text-[17px] font-black text-indigo-700 leading-tight">{pendingApproval}</span>
          </div>
        </div>

        <div className="hidden lg:block w-px h-6 bg-border-default" />

        {/* Drafts */}
        <div className="flex items-center gap-3 px-4 py-1 flex-1 min-w-[130px] justify-center sm:justify-start">
          <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200/50">
            <FileEdit size={15} strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="text-[9.5px] font-extrabold text-amber-700 uppercase tracking-wider">Drafts</span>
            <span className="text-[17px] font-black text-amber-700 leading-tight">{drafts}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
