import { Search } from 'lucide-react';

interface TopbarProps {
  onCreatePost?: (view: 'create-image-post') => void;
}

export function Topbar({ onCreatePost }: TopbarProps) {
  return (
    <header className="min-h-[64px] lg:h-[72px] px-4 sm:px-6 lg:px-8 py-3 lg:py-0 flex flex-wrap items-center justify-between gap-3 bg-bg-surface shrink-0 border-b border-border-default z-20 relative">
      <h1 className="text-[24px] leading-[30px] font-normal tracking-[-0.01em] text-text-primary shrink-0">Dashboard</h1>
      
      <div className="flex items-center gap-2.5 sm:gap-4 w-full sm:w-auto">
        <div className="relative group flex-1 sm:flex-initial min-w-0">
          <Search className="w-4 h-4 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by caption or account..."
            className="w-full sm:w-[240px] md:w-[280px] h-10 pl-9 pr-3 rounded-xl border border-border-emphasis bg-bg-surface text-[13px] font-normal text-text-primary placeholder:text-text-tertiary outline-none focus:border-primary focus:ring-3 focus:ring-primary/15 transition-colors"
          />
        </div>
        
        <button 
          type="button"
          className="flex h-10 items-center gap-1.5 rounded-full bg-primary px-4 sm:px-5 text-[14px] font-normal text-on-primary transition-all hover:bg-primary-dark active:scale-95 cursor-pointer shadow-xs hover:shadow-md shrink-0 whitespace-nowrap"
          onClick={() => onCreatePost && onCreatePost('create-image-post')}
        >
          <span>+ New post</span>
        </button>
      </div>
    </header>
  );
}
