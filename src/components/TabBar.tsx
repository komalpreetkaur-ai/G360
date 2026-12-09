import { motion } from 'motion/react';

interface TabBarProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  draftsCount?: number;
  pendingCount?: number;
}

export function TabBar({ activeTab, onTabChange, draftsCount = 0, pendingCount = 0 }: TabBarProps) {
  const tabs = [
    { id: 'recent', label: 'All Posts' },
    { id: 'published', label: 'Published' },
    { id: 'scheduled', label: 'Scheduled' },
    { id: 'pending', label: 'Pending Approval', count: pendingCount },
    { id: 'drafts', label: 'Drafts', count: draftsCount },
    { id: 'meta-post', label: 'Meta Post' },
  ];

  return (
    <div className="flex border-t border-b border-[#E2E8F0] bg-white px-4 sm:px-6 lg:px-8 shrink-0 overflow-x-auto no-scrollbar">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onTabChange(tab.id)}
          className={`relative cursor-pointer py-3 px-1 mr-5 text-[13.5px] sm:text-[14px] font-medium whitespace-nowrap shrink-0 focus:outline-none transition-colors ${
            activeTab === tab.id ? 'text-primary' : 'text-text-secondary hover:text-primary'
          }`}
        >
          {tab.label}
          {'count' in tab && tab.count > 0 && (
            <span className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-amber-100 text-amber-700 text-[9px] font-bold">
              {tab.count}
            </span>
          )}
          {activeTab === tab.id && (
            <motion.div
              layoutId="tab-indicator"
              className="absolute bottom-0 left-0 h-[3px] w-full rounded-t-[3px] bg-primary"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
        </button>
      ))}
    </div>
  );
}

