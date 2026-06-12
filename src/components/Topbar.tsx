import { Search } from 'lucide-react';

interface TopbarProps {
  onCreatePost?: (view: 'create-image-post') => void;
}

export function Topbar({ onCreatePost }: TopbarProps) {
  return (
    <header className="h-[72px] px-8 flex items-center justify-between bg-white shrink-0 border-b border-border-default z-20 relative">
      <h1 className="text-[20px] font-medium tracking-tight">Recent Posts</h1>
      
      <div className="flex items-center gap-4">
        <div className="relative group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search by caption or account..."
            className="w-[280px] h-[40px] pl-10 pr-4 rounded-lg border border-border-default bg-white text-[13px] outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        
        <button 
          className="flex h-[40px] items-center gap-1.5 rounded-full bg-primary px-5 text-[14px] font-medium text-white transition-all hover:bg-primary-dark active:scale-95 cursor-pointer shadow-sm shadow-primary/10 hover:shadow-md"
          onClick={() => onCreatePost && onCreatePost('create-image-post')}
        >
          <span>+ New Post</span>
        </button>
      </div>
    </header>
  );
}
