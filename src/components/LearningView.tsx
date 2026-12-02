import React, { useState, useMemo, useRef } from 'react';
import { 
  GraduationCap, 
  Plus, 
  Search, 
  BookOpen, 
  Sparkles, 
  Clock, 
  Heart, 
  CheckCircle2, 
  X, 
  ChevronRight, 
  Image as ImageIcon, 
  Filter, 
  Layers, 
  Tag, 
  Share2, 
  Bookmark, 
  Lightbulb, 
  Check, 
  Upload, 
  UploadCloud,
  Trash2,
  Eye, 
  TrendingUp, 
  Smartphone, 
  Flame, 
  Award,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { SocionixSingleFilter } from './SocionixFilterDropdown';

export interface Lesson {
  id: string;
  title: string;
  category: string;
  platform: 'Instagram' | 'Facebook' | 'Both';
  image: string;
  description: string;
  readTime: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  date: string;
  likes: number;
  views: number;
  isBookmarked?: boolean;
  isCompleted?: boolean;
  takeaways?: string[];
  actionChecklist?: string[];
  proTip?: string;
}

interface LearningViewProps {
  setToast?: (toast: { message: string; type: 'success' | 'info' | 'error' } | null) => void;
}

const PRESET_IMAGES = [
  { label: 'Reels Creator', url: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop&q=80' },
  { label: 'Carousel Studio', url: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&auto=format&fit=crop&q=80' },
  { label: 'Dealership Showroom', url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80' },
  { label: 'Analytics & Growth', url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80' },
  { label: 'Mobile Photography', url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80' },
  { label: 'Social Strategy', url: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800&auto=format&fit=crop&q=80' },
];

const INITIAL_LESSONS: Lesson[] = [
  {
    id: 'lesson-1',
    title: 'The 3-Second Hook Rule: Skyrocketing Instagram & Facebook Reel Retention',
    category: 'Reels & Short Video',
    platform: 'Both',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop&q=80',
    description: 'Master the art of stopping the endless scroll. Learn visual curiosity hooks, on-screen text framing, and audio sync methods that compel viewers to watch your car showcase or dealership highlight through the 15-second completion mark.',
    readTime: '4 min read',
    level: 'Intermediate',
    date: 'Nov 2026',
    likes: 142,
    views: 1250,
    takeaways: [
      'Hook the audience within 1.5 seconds using unexpected motion or text overlays',
      'Keep cuts brisk (every 1.5 - 2.5 seconds) to maintain elevated watch velocity',
      'Use high-contrast closed captions placed in the middle third of the vertical frame'
    ],
    actionChecklist: [
      'Record 3 alternate 2-second intros for your next inventory walkthrough',
      'Add animated auto-captions with highlighted keywords',
      'Test trending commercial-licensed background audio at 10-15% volume'
    ],
    proTip: 'Never start a Reel with a slow logo animation or a boring "Hey guys" greeting. Jump immediately into the payoff or an intriguing question!'
  },
  {
    id: 'lesson-2',
    title: 'High-Converting Instagram Carousels: The 7-Slide Storyboard Blueprint',
    category: 'Carousel Strategies',
    platform: 'Instagram',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&auto=format&fit=crop&q=80',
    description: 'Instagram carousels generate 3.1x higher engagement and bookmark rates than single image posts. Explore the proven 7-slide layout: Hook Slide, Problem Identification, Feature Deep Dives, Real-Life Proof, and the Final Action CTA.',
    readTime: '5 min read',
    level: 'Advanced',
    date: 'Nov 2026',
    likes: 189,
    views: 1820,
    takeaways: [
      'Slide 1 is strictly for click-through; keep design bold, clean, and uncluttered',
      'Use visual bridge lines or arrows connecting slides to trigger natural swiping',
      'Slide 7 must feature a specific prompt: "Save for later" or "DM us for pricing"'
    ],
    actionChecklist: [
      'Design a 5 to 7 slide walkthrough of a featured new arrival model',
      'Ensure every slide maintains consistent font hierarchy and branded colors',
      'Include a swipe indicator badge on the bottom-right of slide 1'
    ],
    proTip: 'If a user scrolls past your carousel without swiping, Instagram often shows them the 2nd slide on their next feed refresh! Make Slide 2 just as visually magnetic as Slide 1.'
  },
  {
    id: 'lesson-3',
    title: 'Facebook Local Community Engagement: Turning Page Fans into Foot Traffic',
    category: 'Community & Audience',
    platform: 'Facebook',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80',
    description: 'Facebook users strongly favor local community discussions, customer happy-handover photos, and authentic service advice over sterile corporate ads. Discover how to build authentic local dealership loyalty that converts.',
    readTime: '6 min read',
    level: 'Beginner',
    date: 'Nov 2026',
    likes: 95,
    views: 940,
    takeaways: [
      'Customer delivery milestone photos receive 4.5x more comments from local friends',
      'Tag local town locations, landmarks, and relevant partner businesses',
      'Ask conversational questions at the end of each post to prompt comment discussions'
    ],
    actionChecklist: [
      'Publish a "Customer of the Week" spotlight photo with customer permission',
      'Pin your top promotional campaign or warranty guarantee to the top of your Facebook Page',
      'Respond to all comments within 30 minutes to boost feed algorithm velocity'
    ],
    proTip: 'Facebook prioritizes posts that spark back-and-forth comment conversations between users. Ask polarizing but fun questions like "Automatic or Manual: Which do you prefer for weekend road trips?"'
  },
  {
    id: 'lesson-4',
    title: 'Cracking the 2026 Instagram Algorithm: The "Sends & Shares" Ranking Factor',
    category: 'Algorithm & Growth',
    platform: 'Instagram',
    image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800&auto=format&fit=crop&q=80',
    description: 'Head of Instagram Adam Mosseri revealed that "Sends per Reach" (sharing via DM) is the single heaviest ranking factor for viral reach. Learn how to craft content so relatable or valuable that users instinctively send it to their group chats.',
    readTime: '5 min read',
    level: 'Advanced',
    date: 'Nov 2026',
    likes: 245,
    views: 2410,
    takeaways: [
      'Content that solves a problem or is highly humorous generates the highest DM share rate',
      'Educational checklists and comparison infographics earn the highest bookmark rates',
      'Aim for a Send-to-Reach ratio above 3% for algorithmic Explore Page promotion'
    ],
    actionChecklist: [
      'Create a "5 Things to Inspect Before Buying a Used Vehicle" shareable graphic',
      'Include an explicit prompt: "Send this to a friend who is shopping for a car!"',
      'Review your Insights tab weekly to sort posts by "Shares"'
    ],
    proTip: 'Testimonial posts rarely get sent in DMs. Utility posts (tips, maintenance guides, price drops, secret vehicle features) get shared constantly.'
  },
  {
    id: 'lesson-5',
    title: 'Optimal Posting Times & Frequency: Maximum Dealership Reach & Impressions',
    category: 'Posting Times & Schedule',
    platform: 'Both',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    description: 'Timing matters more than ever. Across 500,000+ retail automotive posts, discover prime morning commute windows, midday lunch breaks, and weekend leisure browsing patterns to maximize initial organic velocity.',
    readTime: '3 min read',
    level: 'Beginner',
    date: 'Nov 2026',
    likes: 112,
    views: 870,
    takeaways: [
      'Peak Instagram engagement windows: 11:30 AM - 1:30 PM and 7:00 PM - 9:30 PM',
      'Peak Facebook engagement windows: 8:00 AM - 10:00 AM and 1:00 PM - 3:00 PM',
      'Consistency trumps volume: 3 to 4 premium posts per week outperform 2 low-effort daily posts'
    ],
    actionChecklist: [
      'Schedule your top weekly inventory video for Wednesday lunch hour',
      'Reserve Friday evening for weekend promotional event announcements',
      'Check your Socionix Analytics tab to identify your specific followers’ active hours'
    ],
    proTip: 'Schedule posts 15 minutes before the peak hour (e.g. 11:45 AM instead of 12:00 PM) so initial indexing occurs right as audiences open their apps.'
  },
  {
    id: 'lesson-6',
    title: 'Hashtags vs Keyword SEO: How Users Actually Find Your Content on Meta',
    category: 'Captions & SEO',
    platform: 'Instagram',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&auto=format&fit=crop&q=80',
    description: 'The era of pasting 30 generic hashtags is officially over. Meta’s AI now indexes audio transcriptions, caption keywords, and visual computer vision tags. Master semantic keyword copywriting that appears in top search results.',
    readTime: '4 min read',
    level: 'Intermediate',
    date: 'Nov 2026',
    likes: 134,
    views: 1140,
    takeaways: [
      'Limit hashtags to 3-5 hyper-specific terms (e.g. #ChicagoCarDealer #PreOwnedSUVs)',
      'Include search intent keywords naturally in the first two lines of your caption',
      'Say key terms aloud in your Reels so automated audio captioning registers them'
    ],
    actionChecklist: [
      'Audit your recent 5 post captions and remove spammy block hashtags',
      'Incorporate location keywords ("Austin Texas car detailing") into your bio and captions',
      'Search your top keywords in Instagram Explore to see what current ranking posts look like'
    ],
    proTip: 'Avoid banned or flagged generic hashtags like #cars or #followme. They trigger spam filters and can shadow-restrict your distribution.'
  },
  {
    id: 'lesson-7',
    title: 'Instagram Stories: Interactive Polls, Quizzes, and Lead Nurturing',
    category: 'Stories & Interactive',
    platform: 'Instagram',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
    description: 'Feed posts attract new followers, but Stories convert existing followers into paying customers. Learn the 3-part daily story arc: Behind-the-scenes teaser, interactive poll sticker, and direct message enquiry link.',
    readTime: '4 min read',
    level: 'Intermediate',
    date: 'Nov 2026',
    likes: 156,
    views: 1390,
    takeaways: [
      'Interactive stickers (Polls, Emoji sliders, Quizzes) increase story completion by 40%',
      'Keep stories raw, vertical, and personal rather than overly polished graphic ads',
      'Use the Link sticker with high-intent CTA copy ("Book Test Drive", "View Window Sticker")'
    ],
    actionChecklist: [
      'Post a daily morning Story featuring new stock arrival prep in the service bay',
      'Add a 2-option poll: "Would you take this in Midnight Black or Glacier White?"',
      'Follow up via DM with users who interact with your purchase intent polls'
    ],
    proTip: 'Never post 20 stories at once. Space 3 to 4 stories across morning, afternoon, and evening to keep your red story ring at the front of followers’ top trays.'
  },
  {
    id: 'lesson-8',
    title: 'Winning Facebook Ad Creatives & Thumbnails: Maximizing Click-Through Rates',
    category: 'Creative & Copywriting',
    platform: 'Facebook',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&auto=format&fit=crop&q=80',
    description: 'Design Facebook visual assets that break through feed fatigue. Understand how framing, color temperature, authentic dealership faces, and clear benefit callouts drive down Cost-Per-Lead (CPL) by up to 48%.',
    readTime: '5 min read',
    level: 'Advanced',
    date: 'Nov 2026',
    likes: 121,
    views: 1030,
    takeaways: [
      'Images with real human staff members outperform generic stock photography by 2.8x',
      'Maintain 4:5 or 1:1 aspect ratio for optimal desktop and mobile feed screen real estate',
      'Place compelling warranty or pricing offers in high-contrast corner badge stickers'
    ],
    actionChecklist: [
      'Photograph your real sales or technician team in clean uniform next to featured vehicles',
      'A/B test a bright natural daylight shot against an indoor studio shot',
      'Ensure primary headline text is concise (under 8 words) for instant readability'
    ],
    proTip: 'Avoid using manufacturer press photos alone. Local customers immediately recognise and trust real photos taken on your actual dealership lot.'
  }
];

const CATEGORIES = [
  'All Categories',
  'Reels & Short Video',
  'Carousel Strategies',
  'Community & Audience',
  'Algorithm & Growth',
  'Posting Times & Schedule',
  'Captions & SEO',
  'Stories & Interactive',
  'Creative & Copywriting'
];

export const LearningView: React.FC<LearningViewProps> = ({ setToast }) => {
  const [lessons, setLessons] = useState<Lesson[]>(INITIAL_LESSONS);
  const [selectedPlatform, setSelectedPlatform] = useState<'All' | 'Instagram' | 'Facebook' | 'Both'>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [selectedLevel, setSelectedLevel] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [showCompletionScreen, setShowCompletionScreen] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'hub' | 'create-lesson'>('hub');

  // New Lesson Form State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Reels & Short Video');
  const [newCustomCategory, setNewCustomCategory] = useState('');
  const [newPlatform, setNewPlatform] = useState<'Instagram' | 'Facebook' | 'Both'>('Both');
  const [newImageUrl, setNewImageUrl] = useState(PRESET_IMAGES[0].url);
  const [newDescription, setNewDescription] = useState('');
  const [newTakeaways, setNewTakeaways] = useState<string[]>(['']);
  const [newProTip, setNewProTip] = useState('');
  const [newLevel, setNewLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [newReadTime, setNewReadTime] = useState('4 min read');
  const [imagePreview, setImagePreview] = useState<string>(PRESET_IMAGES[0].url);
  const [uploadedFileName, setUploadedFileName] = useState<string>('cover-image.jpg');
  const [uploadedFileSize, setUploadedFileSize] = useState<string>('1.24 MB');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const availableCategories = useMemo(() => {
    const extra = lessons
      .map(l => l.category)
      .filter(cat => !CATEGORIES.includes(cat));
    return [...CATEGORIES, ...Array.from(new Set(extra))];
  }, [lessons]);

  const handleResetFilters = () => {
    setSelectedPlatform('All');
    setSelectedCategory('All Categories');
    setSelectedLevel('All');
    setSearchQuery('');
  };

  // Filter lessons
  const filteredLessons = useMemo(() => {
    return lessons.filter(lesson => {
      // Platform filter
      if (selectedPlatform === 'Instagram' && lesson.platform !== 'Instagram' && lesson.platform !== 'Both') {
        return false;
      }
      if (selectedPlatform === 'Facebook' && lesson.platform !== 'Facebook' && lesson.platform !== 'Both') {
        return false;
      }
      if (selectedPlatform === 'Both' && lesson.platform !== 'Both') {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'All Categories' && lesson.category !== selectedCategory) {
        return false;
      }

      // Level filter
      if (selectedLevel !== 'All' && lesson.level !== selectedLevel) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = lesson.title.toLowerCase().includes(query);
        const matchesDesc = lesson.description.toLowerCase().includes(query);
        const matchesCat = lesson.category.toLowerCase().includes(query);
        const matchesPlatform = lesson.platform.toLowerCase().includes(query);
        const matchesLevel = lesson.level.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc && !matchesCat && !matchesPlatform && !matchesLevel) {
          return false;
        }
      }

      return true;
    });
  }, [lessons, selectedPlatform, selectedCategory, selectedLevel, searchQuery]);

  // Handle Like
  const handleLikeLesson = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLessons(prev => prev.map(l => {
      if (l.id === id) {
        const isCurrentlyLiked = (l as any)._userLiked;
        return {
          ...l,
          likes: isCurrentlyLiked ? l.likes - 1 : l.likes + 1,
          _userLiked: !isCurrentlyLiked
        };
      }
      return l;
    }));

    if (activeLesson && activeLesson.id === id) {
      setActiveLesson(prev => prev ? {
        ...prev,
        likes: (prev as any)._userLiked ? prev.likes - 1 : prev.likes + 1,
        _userLiked: !(prev as any)._userLiked
      } : null);
    }
  };

  // Handle Bookmark
  const handleBookmark = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLessons(prev => prev.map(l => {
      if (l.id === id) {
        const nextState = !l.isBookmarked;
        if (setToast) {
          setToast({
            message: nextState ? 'Lesson bookmarked to your saved guides!' : 'Lesson removed from bookmarks',
            type: 'info'
          });
        }
        return { ...l, isBookmarked: nextState };
      }
      return l;
    }));

    if (activeLesson && activeLesson.id === id) {
      setActiveLesson(prev => prev ? { ...prev, isBookmarked: !prev.isBookmarked } : null);
    }
  };

  // Completion progress & next-lesson helpers
  const completedCount = useMemo(() => lessons.filter(l => l.isCompleted).length, [lessons]);
  const progressPercent = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;

  const nextRecommendedLesson = useMemo(() => {
    if (!activeLesson) return null;
    const incomplete = lessons.filter(l => !l.isCompleted && l.id !== activeLesson.id);
    if (incomplete.length === 0) return null;
    return incomplete.find(l => l.platform === activeLesson.platform) || incomplete[0];
  }, [lessons, activeLesson]);

  const handleCompleteLesson = (id: string) => {
    setLessons(prev => prev.map(l => (l.id === id ? { ...l, isCompleted: true } : l)));
    setActiveLesson(prev => (prev && prev.id === id ? { ...prev, isCompleted: true } : prev));
    setShowCompletionScreen(true);
    if (setToast) {
      setToast({
        message: 'Great job! You have completed this lesson.',
        type: 'success'
      });
    }
  };

  const handleToggleCompleted = (id: string) => {
    let nextCompleted = false;
    setLessons(prev => prev.map(l => {
      if (l.id === id) {
        nextCompleted = !l.isCompleted;
        return { ...l, isCompleted: nextCompleted };
      }
      return l;
    }));
    setActiveLesson(prev => (prev && prev.id === id ? { ...prev, isCompleted: nextCompleted } : prev));
    if (!nextCompleted) {
      setShowCompletionScreen(false);
    }
  };

  // Image uploader handlers
  const processFile = (file: File) => {
    setUploadedFileName(file.name);
    setUploadedFileSize((file.size / (1024 * 1024)).toFixed(2) + ' MB');
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setNewImageUrl(result);
      setImagePreview(result);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      processFile(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview('');
    setNewImageUrl('');
    setUploadedFileName('');
    setUploadedFileSize('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Handle Image Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  // Handle Add Lesson Submit
  const handleCreateLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      alert('Please enter a lesson title.');
      return;
    }
    if (!newDescription.trim()) {
      alert('Please enter a lesson description.');
      return;
    }

    const finalCategory = newCategory === 'Other' && newCustomCategory.trim() 
      ? newCustomCategory.trim() 
      : newCategory;

    const cleanedTakeaways = newTakeaways.map(t => t.trim()).filter(Boolean);
    const cleanedProTip = newProTip.trim();

    const createdLesson: Lesson = {
      id: `lesson-${Date.now()}`,
      title: newTitle.trim(),
      category: finalCategory,
      platform: newPlatform,
      image: newImageUrl.trim() || PRESET_IMAGES[0].url,
      description: newDescription.trim(),
      readTime: newReadTime || '5 min read',
      level: newLevel,
      date: 'Just now',
      likes: 1,
      views: 1,
      takeaways: cleanedTakeaways.length > 0 ? cleanedTakeaways : undefined,
      proTip: cleanedProTip || undefined
    };

    setLessons(prev => [createdLesson, ...prev]);
    setCurrentScreen('hub');

    // Reset Form
    setNewTitle('');
    setNewCategory('Reels & Short Video');
    setNewCustomCategory('');
    setNewPlatform('Both');
    setNewImageUrl(PRESET_IMAGES[0].url);
    setImagePreview(PRESET_IMAGES[0].url);
    setNewDescription('');
    setNewTakeaways(['']);
    setNewProTip('');

    if (setToast) {
      setToast({
        message: 'New lesson added successfully to Socionix Learning Hub!',
        type: 'success'
      });
    }
  };

  if (currentScreen === 'create-lesson') {
    return (
      <div className="flex-1 h-full overflow-y-auto custom-scrollbar bg-[#F8FAFC] p-6 md:p-8 font-sans">
        <div className="max-w-4xl mx-auto space-y-6 pb-24">
          {/* Top Bar with Back and Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setCurrentScreen('hub')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#0F172A] hover:bg-slate-50 text-xs font-bold transition-all shadow-xs cursor-pointer group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                <span>Back to Learning Hub</span>
              </button>
              <div className="h-4 w-[1px] bg-[#CBD5E1] hidden sm:block" />
              <div className="text-xs font-semibold text-[#64748B] hidden sm:flex items-center gap-1.5">
                <span>Socionix</span>
                <span>/</span>
                <span>Learning Hub</span>
                <span>/</span>
                <span className="text-[#0F172A] font-bold">Add New Lesson</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setCurrentScreen('hub')}
                className="px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#0F172A] text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreateLesson}
                className="px-6 py-2.5 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all active:scale-[0.98] cursor-pointer inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Publish Lesson</span>
              </button>
            </div>
          </div>

          {/* Screen Title Banner */}
          <div className="bg-white border border-[#E2E8F0] rounded-[22px] p-6 md:p-8 shadow-xs relative overflow-hidden">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#1867FF] text-xs font-bold tracking-wide uppercase">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Create Education Content</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black text-[#0F172A] tracking-tight">
                Add New Learning Lesson
              </h1>
              <p className="text-xs md:text-sm text-[#64748B] leading-relaxed">
                Design and publish actionable strategies, hook formulas, carousel storyboards, and algorithm insights for Instagram & Facebook dealership workflows.
              </p>
            </div>
          </div>

          {/* Form Container */}
          <form onSubmit={handleCreateLesson} className="bg-white border border-[#E2E8F0] rounded-[22px] p-6 md:p-8 shadow-xs space-y-6">
            {/* Title */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                  Lesson Title *
                </label>
                <span className="text-[11px] text-[#94A3B8]">{newTitle.length}/100</span>
              </div>
              <input
                type="text"
                required
                maxLength={100}
                placeholder="e.g. The 3-Second Hook Rule for Automotive Video Walkthroughs"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full bg-[#F8FAFC] border border-[#E2E8F0] focus:border-[#1867FF] focus:bg-white text-sm md:text-[15px] px-4 py-3 rounded-xl outline-hidden transition-all text-[#0F172A] font-semibold placeholder:text-[#94A3B8]"
              />
            </div>

            {/* Dedicated Image Uploader */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                  Lesson Cover Image *
                </label>
                <span className="text-[11px] text-[#94A3B8]">PNG, JPG, WEBP (max 10MB)</span>
              </div>

              {imagePreview ? (
                /* Uploaded Image State */
                <div className="space-y-3">
                  <div 
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className="relative w-full h-56 rounded-2xl bg-slate-100 border border-[#E2E8F0] overflow-hidden group shadow-inner"
                  >
                    <img
                      src={imagePreview}
                      alt="Cover Preview"
                      className="w-full h-full object-cover transition-transform group-hover:scale-102 duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-4 py-2 bg-white text-[#0F172A] rounded-xl text-xs font-bold shadow-md hover:bg-slate-50 transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5 text-[#1867FF]" />
                        Change Image
                      </button>
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="px-4 py-2 bg-red-600 text-white rounded-xl text-xs font-bold shadow-md hover:bg-red-700 transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1867FF] flex items-center justify-center shrink-0">
                        <ImageIcon className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <p className="text-xs font-bold text-[#0F172A] truncate">
                          {uploadedFileName || 'lesson-cover.jpg'}
                        </p>
                        <p className="text-[10.5px] text-[#94A3B8] font-medium">
                          {uploadedFileSize || 'Image ready to publish'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-xs font-bold text-[#0F172A] hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        Change
                      </button>
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                        title="Remove image"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* Empty Dropzone State */
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`group relative flex h-48 w-full cursor-pointer flex-col items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed transition-all overflow-hidden ${
                    isDragging 
                      ? 'border-[#1867FF] bg-blue-50/60 scale-[1.01]' 
                      : 'border-[#CBD5E1] hover:border-[#1867FF] hover:bg-blue-50/20 bg-[#F8FAFC]'
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm flex items-center justify-center text-[#1867FF] group-hover:scale-110 transition-transform">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <div className="text-center space-y-0.5">
                    <p className="text-xs md:text-sm font-bold text-[#0F172A]">
                      Click to upload image or drag & drop
                    </p>
                    <p className="text-[11px] text-[#64748B]">
                      PNG, JPG, WEBP, GIF or SVG (max 10MB)
                    </p>
                  </div>
                  <span className="text-[10px] font-semibold text-[#1867FF] bg-blue-50 border border-blue-200 px-3 py-1 rounded-full mt-1">
                    Upload Cover Image
                  </span>
                </div>
              )}

              {/* Hidden File Input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileUpload}
              />
            </div>

            {/* Platform & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Platform */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                  Platform Type *
                </label>
                <select
                  value={newPlatform}
                  onChange={(e) => setNewPlatform(e.target.value as 'Instagram' | 'Facebook' | 'Both')}
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] focus:border-[#1867FF] focus:bg-white text-xs md:text-sm px-3.5 py-2.5 rounded-xl outline-hidden transition-all text-[#0F172A] font-medium cursor-pointer"
                >
                  <option value="Both">Both (Instagram & Facebook)</option>
                  <option value="Instagram">Instagram</option>
                  <option value="Facebook">Facebook</option>
                </select>
              </div>

              {/* Category */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                  Category *
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] focus:border-[#1867FF] focus:bg-white text-xs md:text-sm px-3.5 py-2.5 rounded-xl outline-hidden transition-all text-[#0F172A] font-medium"
                >
                  {CATEGORIES.filter(c => c !== 'All Categories').map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                  <option value="Other">Other (Custom Category)</option>
                </select>
              </div>
            </div>

            {/* Custom Category if "Other" */}
            {newCategory === 'Other' && (
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                  Custom Category Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter custom category name"
                  value={newCustomCategory}
                  onChange={(e) => setNewCustomCategory(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] focus:border-[#1867FF] focus:bg-white text-xs md:text-sm px-3.5 py-2.5 rounded-xl outline-hidden text-[#0F172A]"
                />
              </div>
            )}

            {/* Description */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                  Lesson Description & Instructions *
                </label>
                <span className="text-[11px] text-[#94A3B8]">Explain what users will learn and actionable steps</span>
              </div>
              <textarea
                required
                rows={6}
                placeholder="Detail the posting strategy, why it works, recommended dimensions, text hooks, audio pairings, and guidelines for dealership marketing teams..."
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                className="w-full bg-[#F8FAFC] border border-[#E2E8F0] focus:border-[#1867FF] focus:bg-white text-xs md:text-sm p-4 rounded-xl outline-hidden transition-all text-[#0F172A] leading-relaxed resize-y font-normal"
              />
            </div>

            {/* Key Takeaways & Formulas */}
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                  <label className="text-xs font-bold uppercase tracking-wider text-[#1867FF]">
                    Key Takeaways & Formulas
                  </label>
                </div>
                <button
                  type="button"
                  onClick={() => setNewTakeaways(prev => [...prev, ''])}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#1867FF] text-[#1867FF] text-[11.5px] font-bold transition-colors cursor-pointer shadow-2xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Takeaway</span>
                </button>
              </div>
              <p className="text-[11px] text-[#64748B]">
                Add concise bullet points highlighting the key takeaways readers should remember.
              </p>
              <div className="space-y-2.5">
                {newTakeaways.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
                    </div>
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => {
                        const updated = [...newTakeaways];
                        updated[idx] = e.target.value;
                        setNewTakeaways(updated);
                      }}
                      placeholder={`Key takeaway #${idx + 1} (e.g. Hook viewers within 1.5 seconds using motion)`}
                      className="flex-1 bg-white border border-[#E2E8F0] focus:border-[#1867FF] text-xs md:text-sm px-3.5 py-2.5 rounded-xl outline-hidden transition-all text-[#0F172A] placeholder:text-[#94A3B8]"
                    />
                    {newTakeaways.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setNewTakeaways(prev => prev.filter((_, i) => i !== idx))}
                        className="p-2 rounded-xl border border-[#E2E8F0] bg-white text-[#64748B] hover:text-red-600 hover:border-red-200 transition-colors cursor-pointer shrink-0"
                        title="Remove takeaway"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Expert Pro Tip */}
            <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                  <label className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                    Expert Pro Tip
                  </label>
                </div>
                <span className="text-[11px] text-amber-700/80 font-medium">Highlighted callout at bottom of lesson</span>
              </div>
              <textarea
                rows={3}
                value={newProTip}
                onChange={(e) => setNewProTip(e.target.value)}
                placeholder="e.g. Never start a Reel with a slow logo animation. Jump straight into the visual hook in the first frame..."
                className="w-full bg-white border border-amber-200/90 focus:border-amber-500 text-xs md:text-sm p-3.5 rounded-xl outline-hidden transition-all text-[#0F172A] leading-relaxed resize-y placeholder:text-amber-700/45"
              />
            </div>

            {/* Level & Read Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                  Experience Level
                </label>
                <select
                  value={newLevel}
                  onChange={(e) => setNewLevel(e.target.value as any)}
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] focus:border-[#1867FF] focus:bg-white text-xs md:text-sm px-3.5 py-2.5 rounded-xl outline-hidden text-[#0F172A]"
                >
                  <option value="Beginner">Beginner (Foundational)</option>
                  <option value="Intermediate">Intermediate (Practitioner)</option>
                  <option value="Advanced">Advanced (Growth Hacker)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                  Estimated Read Time
                </label>
                <input
                  type="text"
                  value={newReadTime}
                  onChange={(e) => setNewReadTime(e.target.value)}
                  placeholder="e.g. 4 min read"
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] focus:border-[#1867FF] focus:bg-white text-xs md:text-sm px-3.5 py-2.5 rounded-xl outline-hidden text-[#0F172A]"
                />
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-end gap-3 pt-6 border-t border-[#F1F5F9]">
              <button
                type="button"
                onClick={() => setCurrentScreen('hub')}
                className="px-5 py-2.5 rounded-xl border border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A] text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all active:scale-[0.98] cursor-pointer inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Publish Lesson</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 h-full overflow-y-auto custom-scrollbar bg-[#F8FAFC] p-6 md:p-8 font-sans">
      {/* Top Banner / Header */}
      <div className="max-w-7xl mx-auto space-y-6 pb-20">
        <div className="bg-white border border-[#E2E8F0] rounded-[22px] p-6 md:p-8 shadow-xs relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-linear-to-br from-blue-50 to-indigo-50/50 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-linear-to-tr from-pink-50/40 to-blue-50/30 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#1867FF] text-xs font-bold tracking-wide uppercase">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Socionix Academy</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200/80 text-slate-700 text-xs font-bold">
                  <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                  <span>{lessons.length} {lessons.length === 1 ? 'Lesson' : 'Lessons'}</span>
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black text-[#0F172A] tracking-tight">
                Instagram & Facebook Learning Hub
              </h1>
              <p className="text-sm md:text-[14.5px] text-[#64748B] leading-relaxed">
                Empower your dealership and marketing teams with actionable strategies, hook formulas, carousel frameworks, and algorithm insights for maximum reach and conversion.
              </p>
            </div>

            {/* Quick Actions & Academy Progress */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
              {completedCount > 0 && (
                <div className="h-[46px] flex items-center gap-3 px-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 whitespace-nowrap shrink-0">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500 text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col min-w-[105px]">
                    <span className="text-[11px] font-extrabold text-emerald-900 leading-tight">
                      {completedCount} of {lessons.length} Finished
                    </span>
                    <div className="w-full h-1.5 bg-emerald-200/80 rounded-full overflow-hidden mt-1">
                      <div
                        className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={() => setCurrentScreen('create-lesson')}
                className="h-[46px] inline-flex items-center gap-2 bg-[#1867FF] hover:bg-[#0E57E8] text-white px-5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Add Lesson</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Controls Bar (Canonical Socionix Design) */}
        <div className="bg-white border border-slate-200/90 rounded-[22px] p-3 px-4 shadow-2xs">
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 w-full">
            {/* Search Input (First) */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search strategies, reels, levels..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-[40px] bg-white border border-slate-200/80 hover:border-slate-300 focus:border-[#1867FF] text-[#0F172A] text-[12.5px] font-medium pl-10 pr-9 rounded-xl outline-hidden transition-all placeholder:text-[#94A3B8]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#0F172A] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <SocionixSingleFilter
              label="Platform"
              value={selectedPlatform}
              defaultValue="All"
              onChange={(val) => setSelectedPlatform(val as 'All' | 'Instagram' | 'Facebook' | 'Both')}
              options={[
                { value: 'All', label: `All Platforms (${lessons.length})` },
                { value: 'Instagram', label: `Instagram (${lessons.filter(l => l.platform === 'Instagram' || l.platform === 'Both').length})`, dotColor: '#E1306C' },
                { value: 'Facebook', label: `Facebook (${lessons.filter(l => l.platform === 'Facebook' || l.platform === 'Both').length})`, dotColor: '#1877F2' },
                { value: 'Both', label: `IG & FB (${lessons.filter(l => l.platform === 'Both').length})`, dotColor: '#F59E0B' }
              ]}
              className="flex-1 min-w-[155px] lg:max-w-[190px]"
            />

            <SocionixSingleFilter
              label="Category"
              value={selectedCategory}
              defaultValue="All Categories"
              onChange={(val) => setSelectedCategory(val)}
              options={availableCategories.map((cat) => {
                const count = cat === 'All Categories'
                  ? lessons.length
                  : lessons.filter(l => l.category === cat).length;
                return {
                  value: cat,
                  label: `${cat} (${count})`
                };
              })}
              className="flex-1 min-w-[170px] lg:max-w-[230px]"
            />

            <SocionixSingleFilter
              label="Level"
              value={selectedLevel}
              defaultValue="All"
              onChange={(val) => setSelectedLevel(val as 'All' | 'Beginner' | 'Intermediate' | 'Advanced')}
              options={[
                { value: 'All', label: `All Levels (${lessons.length})` },
                { value: 'Beginner', label: `Beginner (${lessons.filter(l => l.level === 'Beginner').length})`, dotColor: '#10B981' },
                { value: 'Intermediate', label: `Intermediate (${lessons.filter(l => l.level === 'Intermediate').length})`, dotColor: '#F59E0B' },
                { value: 'Advanced', label: `Advanced (${lessons.filter(l => l.level === 'Advanced').length})`, dotColor: '#6366F1' }
              ]}
              className="flex-1 min-w-[150px] lg:max-w-[190px]"
            />

            <span className="hidden xl:inline-flex items-center px-3 h-[40px] rounded-xl bg-slate-50 border border-slate-200/80 text-[12px] font-bold text-slate-600 whitespace-nowrap shrink-0">
              {filteredLessons.length === lessons.length
                ? `${lessons.length} Lessons`
                : `${filteredLessons.length} of ${lessons.length} Lessons`}
            </span>

            {(selectedPlatform !== 'All' || selectedCategory !== 'All Categories' || selectedLevel !== 'All' || searchQuery !== '') && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="h-[40px] px-3.5 rounded-xl border border-rose-200 bg-rose-50/70 socionix-filter-font text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer shrink-0"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Lesson Cards Grid */}
        {filteredLessons.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-[22px] p-12 text-center shadow-xs space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#1867FF] mx-auto flex items-center justify-center">
              <BookOpen className="w-8 h-8" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h3 className="text-lg font-bold text-[#0F172A]">No matching lessons found</h3>
              <p className="text-xs md:text-sm text-[#64748B]">
                We couldn't find any lessons matching your search query or filters. Try adjusting your search or add a new lesson!
              </p>
            </div>
            <div className="pt-2">
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 text-xs font-bold text-[#1867FF] bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer mr-3"
              >
                Reset Filters
              </button>
              <button
                onClick={() => setCurrentScreen('create-lesson')}
                className="px-4 py-2 text-xs font-bold text-white bg-[#1867FF] hover:bg-[#0E57E8] rounded-lg transition-colors cursor-pointer"
              >
                + Add Lesson
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLessons.map((lesson) => (
              <div
                key={lesson.id}
                onClick={() => {
                  setActiveLesson(lesson);
                  setShowCompletionScreen(false);
                }}
                className={`bg-white border rounded-[22px] overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col group cursor-pointer ${
                  lesson.isCompleted
                    ? 'border-emerald-200/90 hover:border-emerald-300'
                    : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
                }`}
              >
                {/* Lesson Thumbnail */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={lesson.image}
                    alt={lesson.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = PRESET_IMAGES[0].url;
                    }}
                  />
                  {/* Platform Tag Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    {lesson.platform === 'Instagram' && (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-[#E1306C] shadow-sm backdrop-blur-xs flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E1306C]" />
                        Instagram
                      </span>
                    )}
                    {lesson.platform === 'Facebook' && (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-[#1877F2] shadow-sm backdrop-blur-xs flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1877F2]" />
                        Facebook
                      </span>
                    )}
                    {lesson.platform === 'Both' && (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-[#0F172A] shadow-sm backdrop-blur-xs flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        IG & FB
                      </span>
                    )}
                  </div>

                  {/* Level & Read Time */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/60 text-white backdrop-blur-xs">
                      {lesson.readTime}
                    </span>
                  </div>

                  {/* Category Pill Over Image Bottom */}
                  <div className="absolute bottom-3 left-3">
                    <span className="px-2.5 py-1 rounded-md text-[10.5px] font-bold tracking-wide uppercase bg-slate-900/80 text-white backdrop-blur-xs">
                      {lesson.category}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#1867FF] transition-colors leading-snug line-clamp-2">
                      {lesson.title}
                    </h3>
                    <p className="text-xs text-[#64748B] line-clamp-3 leading-relaxed">
                      {lesson.description}
                    </p>
                  </div>

                  {/* Footer Meta */}
                  <div className={`pt-3 border-t border-[#F1F5F9] flex items-center ${lesson.isCompleted ? 'justify-between' : 'justify-end'}`}>
                    {lesson.isCompleted && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Finished
                      </span>
                    )}
                    <div className="inline-flex items-center gap-1 text-xs font-bold text-[#1867FF] group-hover:translate-x-0.5 transition-transform">
                      <span>{lesson.isCompleted ? 'Review' : 'Read'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>



      {/* ===================== LESSON READER MODAL ===================== */}
      {activeLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-[24px] max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E2E8F0] p-6 md:p-8 space-y-6">
            {showCompletionScreen ? (
              /* ---------- POST-COMPLETION FLOW SCREEN ---------- */
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase tracking-wider">
                        Lesson Finished
                      </span>
                      <h3 className="text-lg md:text-xl font-black text-[#0F172A] tracking-tight mt-1">
                        {activeLesson.title}
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCompletionScreen(false);
                      setActiveLesson(null);
                    }}
                    className="w-9 h-9 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:text-[#0F172A] transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Academy Progress Card */}
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#0F172A] uppercase tracking-wider">Your Learning Progress</span>
                    <span className="text-emerald-700">
                      {completedCount} / {lessons.length} Lessons Completed ({progressPercent}%)
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-[#1867FF] to-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Up Next Recommendation OR Track Completed */}
                {nextRecommendedLesson ? (
                  <div className="border border-slate-200/90 rounded-2xl p-4 md:p-5 bg-white shadow-2xs space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1867FF]">
                        Recommended Next Lesson
                      </span>
                      <span className="text-[11px] font-semibold text-[#64748B]">
                        {nextRecommendedLesson.readTime}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                      <img
                        src={nextRecommendedLesson.image}
                        alt={nextRecommendedLesson.title}
                        className="w-full sm:w-28 h-24 sm:h-20 rounded-xl object-cover bg-slate-100 shrink-0"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = PRESET_IMAGES[0].url;
                        }}
                      />
                      <div className="flex-1 min-w-0 space-y-1">
                        <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide bg-slate-100 text-slate-700">
                          {nextRecommendedLesson.category}
                        </span>
                        <h4 className="text-sm md:text-[15px] font-bold text-[#0F172A] leading-snug line-clamp-1">
                          {nextRecommendedLesson.title}
                        </h4>
                        <p className="text-xs text-[#64748B] line-clamp-2 leading-relaxed">
                          {nextRecommendedLesson.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveLesson(nextRecommendedLesson);
                          setShowCompletionScreen(false);
                        }}
                        className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-xs font-bold shadow-sm transition-all active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-1.5 shrink-0"
                      >
                        <span>Start Next</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-emerald-950">All Academy Lessons Completed!</h4>
                      <p className="text-xs text-emerald-800 mt-0.5">
                        You have completed every lesson in the Socionix Learning Hub. Great work!
                      </p>
                    </div>
                  </div>
                )}

                {/* Completion Flow Footer */}
                <div className="pt-4 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setShowCompletionScreen(false)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Review Lesson</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowCompletionScreen(false);
                      setActiveLesson(null);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
                  >
                    Back to Learning Hub
                  </button>
                </div>
              </div>
            ) : (
              /* ---------- LESSON ARTICLE VIEW ---------- */
              <>
                {/* Header / Nav */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#1867FF] border border-blue-200">
                      {activeLesson.category}
                    </span>
                    <span className="text-xs text-[#94A3B8] font-medium">•</span>
                    <span className="text-xs text-[#64748B] font-semibold">{activeLesson.readTime}</span>
                    {activeLesson.isCompleted && (
                      <>
                        <span className="text-xs text-[#94A3B8] font-medium">•</span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3" />
                          Finished
                        </span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCompletionScreen(false);
                      setActiveLesson(null);
                    }}
                    className="w-9 h-9 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:text-[#0F172A] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Cover Image */}
                <div className="relative h-64 md:h-72 w-full rounded-2xl overflow-hidden bg-slate-100">
                  <img
                    src={activeLesson.image}
                    alt={activeLesson.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      {activeLesson.platform === 'Instagram' && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#E1306C] text-white">
                          Instagram Focused
                        </span>
                      )}
                      {activeLesson.platform === 'Facebook' && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#1877F2] text-white">
                          Facebook Focused
                        </span>
                      )}
                      {activeLesson.platform === 'Both' && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#0F172A] text-white">
                          Meta Cross-Platform
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl md:text-2xl font-black text-white tracking-tight leading-tight">
                      {activeLesson.title}
                    </h2>
                  </div>
                </div>

                {/* Content Body */}
                <div className="space-y-6 text-[#0F172A]">
                  {/* Detailed Description */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-[#64748B]">Strategy Breakdown</h4>
                    <p className="text-sm md:text-[15px] leading-relaxed text-[#334155] font-normal whitespace-pre-line">
                      {activeLesson.description}
                    </p>
                  </div>

                  {/* Key Takeaways */}
                  {activeLesson.takeaways && activeLesson.takeaways.length > 0 && (
                    <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#1867FF] flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        Key Takeaways & Formulas
                      </h4>
                      <ul className="space-y-2">
                        {activeLesson.takeaways.map((takeaway, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-[#334155]">
                            <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                            <span>{takeaway}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Pro Tip Callout */}
                  {activeLesson.proTip && (
                    <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 flex items-start gap-3">
                      <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-amber-900 uppercase tracking-wider">Expert Pro Tip</p>
                        <p className="text-xs md:text-[13px] text-amber-800 leading-relaxed">{activeLesson.proTip}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Reader Footer Actions */}
                <div className="pt-4 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-3">
                  {activeLesson.isCompleted ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleToggleCompleted(activeLesson.id)}
                        className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold transition-colors cursor-pointer"
                      >
                        Mark as Unfinished
                      </button>
                      <div className="flex items-center gap-2.5 ml-auto">
                        {nextRecommendedLesson && (
                          <button
                            type="button"
                            onClick={() => {
                              setActiveLesson(nextRecommendedLesson);
                              setShowCompletionScreen(false);
                            }}
                            className="px-4 py-2.5 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-xs font-bold shadow-sm transition-all cursor-pointer inline-flex items-center gap-1.5"
                          >
                            <span>Next Lesson</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setShowCompletionScreen(false);
                            setActiveLesson(null);
                          }}
                          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all cursor-pointer inline-flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Completed</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleCompleteLesson(activeLesson.id)}
                      className="ml-auto px-5 py-2.5 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-xs font-bold shadow-md transition-all active:scale-[0.98] cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Mark as Finished</span>
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
export default LearningView;
