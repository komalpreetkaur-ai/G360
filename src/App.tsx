import React, { useState, useEffect } from 'react';
import { Sidebar, PlatformBrandLogo } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { UtilityRow, Filters, getDealerGroupName } from './components/UtilityRow';
import { StatsStrip } from './components/StatsStrip';
import { TabBar } from './components/TabBar';
import { PostCard } from './components/PostCard';
import { PostCardSkeleton } from './components/PostCardSkeleton';
import { DetailPanel } from './components/DetailPanel';
import { CreateImagePost } from './components/CreateImagePost';
import { ApprovalsView } from './components/ApprovalsView';
import { CalendarView } from './components/CalendarView';
import { AccountsView } from './components/AccountsView';
import { ActivityLogView } from './components/ActivityLogView';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { ReportsView } from './components/ReportsView';
import { CompetitorsView } from './components/CompetitorsView';
import { LearningView } from './components/LearningView';
import { DuplicateConfirmModal } from './components/DuplicateConfirmModal';
import { RejectReasonModal } from './components/RejectReasonModal';
import { Toast } from './components/Toast';
import { mockPosts } from './data';
import { Post } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { FileHeart, Calendar as CalendarIcon, Users as UsersIcon, FileBarChart2 as ReportsIcon, ClipboardList as LogsIcon, Lightbulb, Languages, Image as ImageIcon, Menu } from 'lucide-react';
import BamRepositoryView from './components/BamRepositoryView';
import { BAM_INITIAL_CREATIVES, BamCreative } from './data/bamAssets';
import { CreativeApprovalView } from './components/CreativeApprovalView';
import { TrendVizorView } from './components/TrendVizorView';
import { GeoBizView } from './components/GeoBizView';
import { Mint360View } from './components/Mint360View';
import { CampnexView } from './components/CampnexView';
import { GlocalHomeView, GlocalNavTab } from './components/GlocalHomeView';
import { WorkspaceAccountBar } from './components/WorkspaceAccountBar';
import { G360AssistantChatbot, ChatNavigationTarget } from './components/G360AssistantChatbot';

const ACCOUNTS_LIST = ['NADA', 'Bajaj', 'Suzuki', 'Triumph India', 'Chetak EV'] as const;
const BamTabPlaceholder = ({ title, description, icon: Icon }: { title: string, description: string, icon: any }) => (
  <div className="flex-1 flex flex-col items-center justify-center p-8 bg-bg-page text-center font-sans">
    <div className="w-20 h-20 bg-bg-surface border border-border-default rounded-xl flex items-center justify-center shadow-md mb-6 hover:scale-105 transition-transform duration-300">
      <Icon className="w-10 h-10 text-primary" />
    </div>
    <h2 className="text-[20px] font-normal text-text-primary tracking-tight mb-2">{title}</h2>
    <p className="text-[14px] text-text-secondary max-w-md leading-relaxed">{description}</p>
    <button className="h-10 px-6 bg-primary hover:bg-primary-dark text-white text-[13px] font-normal rounded-lg transition-colors shadow-md mt-6 active:scale-[0.98] cursor-pointer">
      Get Started
    </button>
  </div>
);

export default function App() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [bamCreatives, setBamCreatives] = useState<BamCreative[]>(BAM_INITIAL_CREATIVES);
  const [isLoading, setIsLoading] = useState(true);
  const [currentView, setCurrentView] = useState<'dashboard' | 'create-image-post'>('dashboard');
  const [activeTab, setActiveTab] = useState<'recent' | 'calendar' | 'accounts' | 'reports' | 'competitors' | 'approvals' | 'activity-logs' | 'learning'>('recent');
  const [selectedWorkspace, setSelectedWorkspace] = useState<string>('Glocal Home');
  const [selectedAccount, setSelectedAccount] = useState<string>('NADA');
  const [activeGlocalTab, setActiveGlocalTab] = useState<GlocalNavTab>('my-applications');
  const [activeBamTab, setActiveBamTab] = useState<'repository' | 'creative-approval' | 'translation' | 'image-editor'>('repository');
  const [activeMint360Tab, setActiveMint360Tab] = useState<'dashboard' | 'leads' | 'followups' | 'settings' | 'lead-listing' | 'open-leads'>('dashboard');
  const [dashboardTab, setDashboardTab] = useState<string>('recent');
  const [userProfile, setUserProfile] = useState<'publisher' | 'editor' | 'superadmin'>('superadmin');
  const [filters, setFilters] = useState<Filters>({
    postedBy: [],
    platform: [],
    postType: [],
    dateRange: 'Last 30 Days',
    zone: 'All',
    region: 'All',
    dealerGroup: 'All',
    dealer: 'All'
  });

  // Modal & Toast States
  const [postToEdit, setPostToEdit] = useState<Post | null>(null);
  const [postToDelete, setPostToDelete] = useState<Post | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [postToDuplicate, setPostToDuplicate] = useState<Post | null>(null);
  const [isDuplicateModalOpen, setIsDuplicateModalOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [geoBizNavTick, setGeoBizNavTick] = useState(0);
  const [campnexRequestedSearch, setCampnexRequestedSearch] = useState<{ query: string; nonce: number } | null>(null);

  const handleChatNavigate = (target: ChatNavigationTarget) => {
    setSelectedPost(null);
    if (target.account) {
      setSelectedAccount(target.account);
    }
    setSelectedWorkspace(target.workspace);

    const wsLower = target.workspace.toLowerCase();
    if (wsLower === 'glocal home') {
      setActiveGlocalTab(target.glocalTab || 'my-applications');
      setCurrentView('dashboard');
    } else if (wsLower === 'geobiz') {
      setActiveTab((target.geoBizTab || 'recent') as any);
      setGeoBizNavTick((n) => n + 1);
      setCurrentView('dashboard');
    } else if (wsLower === 'socionix') {
      setCurrentView(target.socionixView || 'dashboard');
      setActiveTab(target.socionixTab || 'recent');
    } else if (wsLower === 'bam') {
      setActiveBamTab(target.bamTab || 'repository');
      setCurrentView('dashboard');
    } else if (wsLower === 'mint360' || wsLower === 'mint-360') {
      setActiveMint360Tab(target.mint360Tab || 'dashboard');
      setCurrentView('dashboard');
    } else if (wsLower === 'campnex') {
      if (target.campnexQuery) {
        setCampnexRequestedSearch({ query: target.campnexQuery, nonce: Date.now() });
      }
      setCurrentView('dashboard');
    } else {
      setActiveTab('recent');
      setCurrentView('dashboard');
    }

    setToast({ message: `Opened ${target.label}`, type: 'info' });
  };

  // Rejection Modal States
  const [postForRejection, setPostForRejection] = useState<Post | null>(null);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [rejectionReasonText, setRejectionReasonText] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setPosts(mockPosts);
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Reset view to dashboard when user profile changes
  useEffect(() => {
    setCurrentView('dashboard');
    setActiveTab('recent');
    setActiveBamTab('repository');
    setSelectedPost(null);
    setPostToEdit(null);
  }, [userProfile]);


  const filteredPosts = posts.filter(post => {
    let match = true;
    
    if (filters.postType.length > 0) {
      if (!filters.postType.includes(post.type === 'COVER_IMAGE' ? 'Cover Image' : post.type.charAt(0) + post.type.slice(1).toLowerCase())) {
        match = false;
      }
    }
    
    if (filters.platform.length > 0) {
      if (!filters.platform.map(p => p.toLowerCase()).includes(post.platform)) {
        match = false;
      }
    }

    if (filters.postedBy.length > 0) {
      const postedByMap: Record<string, string> = { 'admin': 'AGL', 'user': 'Brands', 'sarah': 'Dealer' };
      const mappedRole = postedByMap[post.postedBy] || post.postedBy;
      if (!filters.postedBy.includes(mappedRole)) {
        match = false;
      }
    }

    if (filters.zone !== 'All') {
      const targetZone = filters.zone.toLowerCase();
      if (!post.outlets.some(o => o.zone.toLowerCase() === targetZone)) {
        match = false;
      }
    }

    if (filters.region !== 'All') {
      const targetRegion = filters.region.toLowerCase();
      if (!post.outlets.some(o => o.region.toLowerCase() === targetRegion)) {
        match = false;
      }
    }

    if (filters.dealerGroup !== 'All') {
      const targetGroup = filters.dealerGroup.toLowerCase();
      if (!post.outlets.some(o => getDealerGroupName(o.name).toLowerCase() === targetGroup)) {
        match = false;
      }
    }

    if (filters.dealer !== 'All') {
      const targetDealer = filters.dealer.toLowerCase();
      if (!post.outlets.some(o => o.name.toLowerCase() === targetDealer)) {
        match = false;
      }
    }

    if (filters.dateRange && filters.dateRange !== 'All Time') {
      const postDate = new Date(post.date);
      const now = new Date();
      const timeDiff = now.getTime() - postDate.getTime();
      const daysDiff = timeDiff / (1000 * 3600 * 24);
      
      if (filters.dateRange === 'Today' && (postDate.getDate() !== now.getDate() || postDate.getMonth() !== now.getMonth() || postDate.getFullYear() !== now.getFullYear())) {
        match = false;
      } else if (filters.dateRange === 'Last 7 Days' && daysDiff > 7) {
        match = false;
      } else if (filters.dateRange === 'Last 30 Days' && daysDiff > 30) {
        match = false;
      } else if (filters.dateRange === 'Last 90 Days' && daysDiff > 90) {
        match = false;
      } else if (filters.dateRange.startsWith('Custom:')) {
        const datesStr = filters.dateRange.replace('Custom: ', '');
        const [startStr, endStr] = datesStr.split(' to ');
        if (startStr && endStr) {
          const startDate = new Date(startStr);
          const endDate = new Date(endStr);
          endDate.setHours(23, 59, 59, 999);
          if (postDate < startDate || postDate > endDate) {
            match = false;
          }
        }
      }
    }

    if (dashboardTab === 'published' && post.status !== 'Published') {
      match = false;
    }
    if (dashboardTab === 'scheduled' && !(post.status === 'Pending' && post.postedBy !== 'Editor')) {
      match = false;
    }
    if (dashboardTab === 'pending' && !(post.status === 'Pending' && post.postedBy === 'Editor')) {
      match = false;
    }
    if (dashboardTab === 'drafts' && post.status !== 'Draft') {
      match = false;
    }
    if (dashboardTab === 'meta-post' && !post.isMetaPost) {
      match = false;
    }
    // In "All Posts" (recent) tab, hide drafts from the main feed
    if (dashboardTab === 'recent' && post.status === 'Draft') {
      match = false;
    }

    return match;
  });

  // Action Handlers
  const handleEditPost = (post: Post) => {
    setPostToEdit(post);
    setCurrentView('create-image-post');
  };

  const handleUpdatePost = (updatedPost: Post) => {
    const outletsCountBefore = selectedPost?.outlets.length ?? 0;
    setPosts(prev => prev.map(p => p.id === updatedPost.id ? updatedPost : p));
    if (selectedPost && selectedPost.id === updatedPost.id) {
      setSelectedPost(updatedPost);
      if (updatedPost.outlets.length < outletsCountBefore) {
        setToast({ message: 'Outlet deleted from post successfully', type: 'success' });
      }
    }
  };

  const handleDuplicatePost = (post: Post) => {
    setPostToDuplicate(post);
    setIsDuplicateModalOpen(true);
  };

  const handleConfirmDuplicate = () => {
    if (!postToDuplicate) return;
    
    const duplicated: Post = {
      ...postToDuplicate,
      id: `dup-${Date.now()}`,
      accountName: postToDuplicate.accountName + ' (Copy)',
      caption: postToDuplicate.caption + ' (Copy)',
      isClone: true, // Mark it as duplicate/clone
      status: 'Draft',
      publishedCount: 0,
      reach: undefined,
      er: undefined,
      date: new Date().toLocaleString('en-US', { 
        month: '2-digit', 
        day: '2-digit', 
        year: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        hour12: true 
      })
    };
    
    setPosts(prev => [duplicated, ...prev]);
    setActiveTab('recent');
    setDashboardTab('drafts');
    setToast({ message: 'Post duplicated to drafts successfully', type: 'success' });
    setPostToDuplicate(null);
    setIsDuplicateModalOpen(false);
  };

  const handleDeletePostClick = (post: Post) => {
    setPostToDelete(post);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!postToDelete) return;
    setPosts(prev => prev.filter(p => p.id !== postToDelete.id));
    if (selectedPost && selectedPost.id === postToDelete.id) {
      setSelectedPost(null);
    }
    setToast({ message: 'Post deleted successfully', type: 'success' });
    setPostToDelete(null);
    setIsDeleteModalOpen(false);
  };

  const handleApprovePost = (postToApprove: Post) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postToApprove.id) {
        return {
          ...p,
          status: 'Published',
          publishedCount: p.totalCount,
          outlets: p.outlets.map(o => ({ ...o, status: 'Published' }))
        };
      }
      return p;
    }));
    
    if (selectedPost && selectedPost.id === postToApprove.id) {
      setSelectedPost({
        ...selectedPost,
        status: 'Published',
        publishedCount: selectedPost.totalCount,
        outlets: selectedPost.outlets.map(o => ({ ...o, status: 'Published' }))
      });
    }
    
    setToast({ message: 'Post approved and published successfully!', type: 'success' });
  };

  const handleRejectPostClick = (postToReject: Post) => {
    setPostForRejection(postToReject);
    setIsRejectModalOpen(true);
  };

  const handleConfirmReject = (reason: string) => {
    if (!postForRejection) return;
    
    setPosts(prev => prev.map(p => {
      if (p.id === postForRejection.id) {
        return {
          ...p,
          status: 'Rejected',
          rejectionReason: reason,
          outlets: p.outlets.map(o => ({ ...o, status: 'Rejected' }))
        };
      }
      return p;
    }));
    
    if (selectedPost && selectedPost.id === postForRejection.id) {
      setSelectedPost({
        ...selectedPost,
        status: 'Rejected',
        rejectionReason: reason,
        outlets: selectedPost.outlets.map(o => ({ ...o, status: 'Rejected' }))
      });
    }
    
    setToast({ message: 'Post rejected successfully', type: 'info' });
    setPostForRejection(null);
    setIsRejectModalOpen(false);
  };

  const handlePublishPost = (newPost: Post) => {
    // When a post is edited, clear its duplicate status
    const savedPost = { ...newPost, isClone: false };
    setPosts(prev => {
      const exists = prev.some(p => p.id === savedPost.id);
      if (exists) {
        return prev.map(p => p.id === savedPost.id ? savedPost : p);
      }
      return [savedPost, ...prev];
    });
    if (selectedPost && selectedPost.id === savedPost.id) {
      setSelectedPost(savedPost);
    }
  };

  // Draft handling
  const draftsCount = posts.filter(p => p.status === 'Draft').length;
  const pendingCount = posts.filter(p => p.status === 'Pending' && p.postedBy === 'Editor').length;

  const handleSaveDraft = (draft: import('./types').Post) => {
    setPosts(prev => {
      const exists = prev.some(p => p.id === draft.id);
      if (exists) {
        return prev.map(p => p.id === draft.id ? draft : p);
      }
      return [draft, ...prev];
    });
    if (selectedPost && selectedPost.id === draft.id) {
      setSelectedPost(draft);
    }
  };

  const mainScale = selectedPost ? 0.98 : 1;

  return (
    <div className="flex flex-col lg:flex-row h-dvh bg-bg-page text-text-primary overflow-hidden">
      {currentView !== 'create-image-post' && (
        <Sidebar 
          activeId={activeTab} 
          setActiveId={(tab) => {
            setActiveTab(tab);
            setCurrentView('dashboard');
          }} 
          selectedWorkspace={selectedWorkspace}
          setSelectedWorkspace={setSelectedWorkspace}
          activeBamTab={activeBamTab}
          setActiveBamTab={setActiveBamTab}
          activeMint360Tab={activeMint360Tab}
          setActiveMint360Tab={setActiveMint360Tab}
          activeGlocalTab={activeGlocalTab}
          setActiveGlocalTab={setActiveGlocalTab}
          userProfile={userProfile}
          setUserProfile={setUserProfile}
          mobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />
      )}

      {currentView !== 'create-image-post' && (
        <div className="lg:hidden h-14 px-4 bg-bg-surface border-b border-border-default flex items-center justify-between shrink-0 z-30">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="app-nav-drawer"
              onClick={() => setIsMobileMenuOpen(true)}
              className="w-11 h-11 -ml-2 flex items-center justify-center rounded-xl text-text-secondary hover:bg-bg-surface-secondary active:scale-95 transition-all cursor-pointer shrink-0"
            >
              <Menu size={22} />
            </button>
            <PlatformBrandLogo workspace={selectedWorkspace} />
          </div>
          <span className="px-2.5 py-1 rounded-full bg-bg-surface-secondary border border-border-default/80 text-[11px] font-normal text-text-secondary uppercase tracking-wider shrink-0">
            {selectedWorkspace.toLowerCase() === 'socionix' ? userProfile : selectedWorkspace}
          </span>
        </div>
      )}
      
      <motion.main 
        className="relative flex-1 flex flex-col min-w-0 min-h-0 h-full overflow-hidden bg-bg-page origin-right transition-transform"
        animate={{ scale: mainScale }}
        transition={{ type: 'tween', ease: [0.34, 1.56, 0.64, 1], duration: 0.3 }}
      >
        {selectedPost && (
          <div className="absolute inset-0 z-30 bg-black/10 pointer-events-none transition-opacity duration-300" />
        )}
        {selectedWorkspace !== 'Glocal Home' && currentView !== 'create-image-post' && (
          <WorkspaceAccountBar
            selectedAccount={selectedAccount}
            accountsList={ACCOUNTS_LIST}
            onSelectAccount={(acc) => {
              setSelectedAccount(acc);
              setToast({ message: `Active account switched to ${acc}`, type: 'success' });
            }}
            onGoMainDashboard={() => {
              setSelectedWorkspace('Glocal Home');
              setActiveGlocalTab('my-applications');
              setCurrentView('dashboard');
            }}
          />
        )}
        {selectedWorkspace === 'Glocal Home' ? (
          <GlocalHomeView
            activeNav={activeGlocalTab}
            selectedAccount={selectedAccount}
            onSelectAccount={setSelectedAccount}
            availableAccounts={ACCOUNTS_LIST}
            onSelectNav={setActiveGlocalTab}
            onSelectWorkspace={(ws) => {
              setSelectedWorkspace(ws);
              setActiveTab('recent');
              setCurrentView('dashboard');
            }}
            onShowToast={(message, type = 'info') => setToast({ message, type })}
          />
        ) : selectedWorkspace === 'BAM' ? (
          activeBamTab === 'repository' ? (
            <BamRepositoryView
              creatives={bamCreatives}
              setCreatives={setBamCreatives}
              selectedAccount={selectedAccount}
            />
          ) : activeBamTab === 'creative-approval' ? (
            <CreativeApprovalView />
          ) : activeBamTab === 'translation' ? (
            <BamTabPlaceholder 
              title="Translation & Localization" 
              description="Translate asset copy, descriptions, and taglines dynamically across multiple regions and localized dialects." 
              icon={Languages} 
            />
          ) : (
            <BamTabPlaceholder 
              title="AI Image Editor" 
              description="Edit asset dimensions, apply filters, and upscale creatives automatically using built-in AI graphic tooling." 
              icon={ImageIcon} 
            />
          )
        ) : selectedWorkspace === 'TrendVizor' ? (
          <TrendVizorView />
        ) : selectedWorkspace === 'GeoBiz' ? (
          <GeoBizView activeTab={activeTab} navigationTick={geoBizNavTick} />
        ) : selectedWorkspace === 'Mint360' || selectedWorkspace === 'mint-360' ? (
          <Mint360View 
            onSwitchWorkspace={setSelectedWorkspace} 
            activeNav={activeMint360Tab}
            setActiveNav={setActiveMint360Tab}
          />
        ) : selectedWorkspace.toLowerCase() === 'campnex' ? (
          <CampnexView
            selectedAccount={selectedAccount}
            requestedSearch={campnexRequestedSearch}
            onShowToast={(message, type = 'info') => setToast({ message, type })}
          />
        ) : currentView === 'create-image-post' ? (
          <CreateImagePost 
            onBack={() => {
              setCurrentView('dashboard');
              setPostToEdit(null);
            }}             onSaveDraft={(draft) => {
              handleSaveDraft(draft);
              setPostToEdit(null);
            }} 
            onPublish={(newPost) => {
              handlePublishPost(newPost);
              setPostToEdit(null);
            }}
            onPublishToBam={(creative) => {
              setBamCreatives(prev => [creative, ...prev]);
            }}
            bamCreatives={bamCreatives}
            userProfile={userProfile}
            postToEdit={postToEdit}
          />
        ) : activeTab === 'approvals' ? (
          <ApprovalsView onCreatePost={setCurrentView} />
        ) : activeTab === 'calendar' ? (
          <CalendarView 
            posts={posts} 
            onCreatePost={setCurrentView}
            onSelectPost={setSelectedPost}
            onEditPost={handleEditPost}
            onDeletePost={handleDeletePostClick}
          />
        ) : activeTab === 'accounts' ? (
          <AccountsView setToast={setToast} />
        ) : activeTab === 'reports' ? (
          <ReportsView />
        ) : activeTab === 'competitors' && selectedWorkspace.toLowerCase() === 'socionix' ? (
          <CompetitorsView setToast={setToast} />
        ) : activeTab === 'learning' && selectedWorkspace.toLowerCase() === 'socionix' ? (
          <LearningView setToast={setToast} />
        ) : activeTab === 'activity-logs' ? (
          <ActivityLogView setToast={setToast} />
        ) : (
          <>
            <Topbar onCreatePost={setCurrentView} />
            <div className="flex-1 overflow-y-auto bg-bg-page">
              <UtilityRow filters={filters} onFilterChange={setFilters} posts={posts} />
              <StatsStrip posts={posts} />
              <TabBar activeTab={dashboardTab} onTabChange={setDashboardTab} draftsCount={draftsCount} pendingCount={pendingCount} />
              
              <div className="p-4 sm:p-6 lg:p-8 relative z-10">
                {isLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 items-start">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <PostCardSkeleton key={`skeleton-${i}`} />
                    ))}
                  </div>
                ) : filteredPosts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 items-start">
                    {filteredPosts.map(post => (
                      <PostCard 
                        key={post.id} 
                        post={post} 
                        onClick={() => setSelectedPost(post)} 
                        onEdit={handleEditPost}
                        onDuplicate={handleDuplicatePost}
                        onDelete={handleDeletePostClick}
                        onApprove={handleApprovePost}
                        onReject={handleRejectPostClick}
                        currentUserRole={userProfile}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-24 text-center">
                    <div className="w-20 h-20 bg-bg-surface-secondary rounded-full flex items-center justify-center mb-5 outline outline-[8px] outline-slate-50">
                      <FileHeart className="w-10 h-10 text-text-tertiary" />
                    </div>
                    <h3 className="text-[20px] font-normal text-text-primary mb-1.5">No posts yet</h3>
                    <p className="text-[13px] text-text-secondary mb-6 max-w-sm">
                      You haven't created any posts. Why not start now and engage your audience?
                    </p>
                    <button 
                      onClick={() => setCurrentView('create-image-post')}
                      className="h-10 px-8 bg-primary text-white text-[14px] font-normal rounded-full hover:brightness-110 active:scale-[0.97] transition-all shadow-sm cursor-pointer"
                    >
                      Create First Post
                    </button>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </motion.main>

      <DetailPanel 
        post={selectedPost} 
        isOpen={!!selectedPost} 
        onClose={() => setSelectedPost(null)} 
        onEdit={handleEditPost}
        onDuplicate={handleDuplicatePost}
        onDelete={handleDeletePostClick}
        onApprove={handleApprovePost}
        onReject={handleRejectPostClick}
        onUpdatePost={handleUpdatePost}
        currentUserRole={userProfile}
      />



      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        post={postToDelete}
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setPostToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
      />

      {/* Duplicate Confirmation Modal */}
      <DuplicateConfirmModal
        post={postToDuplicate}
        isOpen={isDuplicateModalOpen}
        onClose={() => {
          setIsDuplicateModalOpen(false);
          setPostToDuplicate(null);
        }}
        onConfirm={handleConfirmDuplicate}
      />


      {/* Reject Reason Modal */}
      <RejectReasonModal
        post={postForRejection}
        isOpen={isRejectModalOpen}
        onClose={() => {
          setIsRejectModalOpen(false);
          setPostForRejection(null);
        }}
        onConfirm={handleConfirmReject}
      />

      {/* Global & Platform-Aware Interactive Assistant Chatbot */}
      <G360AssistantChatbot
        selectedWorkspace={selectedWorkspace}
        selectedAccount={selectedAccount}
        activeGlocalTab={activeGlocalTab}
        activeSocionixTab={activeTab}
        activeBamTab={activeBamTab}
        activeMint360Tab={activeMint360Tab}
        postsCount={posts.length}
        pendingApprovalCount={pendingCount}
        bamCreativesCount={bamCreatives.length}
        availableAccounts={ACCOUNTS_LIST}
        onNavigate={handleChatNavigate}
      />

      {/* Toast Notifications */}
      <AnimatePresence>
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
