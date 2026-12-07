import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  FolderPlus, 
  Upload, 
  Folder, 
  MoreVertical, 
  Tag, 
  Info, 
  ArrowLeft, 
  X, 
  Trash2, 
  Plus, 
  Bell, 
  Loader2,
  CheckCircle2,
  Layers,
  LayoutGrid,
  List,
  HardDrive,
  CheckSquare,
  Square,
  FileText,
  Sliders,
  ChevronRight,
  ChevronDown,
  Check,
  Sparkles,
  Image as ImageIcon,
  Video
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Interfaces for Folder and Creative state
interface BamFolder {
  id: string;
  name: string;
  parentId: string | null;
  createdAt: string;
  color: 'blue' | 'emerald' | 'purple' | 'orange' | 'rose';
}

interface BamCreative {
  id: string;
  name: string;
  folderId: string | null;
  imageUrl: string;
  tags: string[];
  description: string;
  createdAt: string;
  fileSize: string;
  category: 'image' | 'document' | 'template' | 'guideline' | 'video';
  fileExtension: string;
  fileFormat: string;
  dimension: string;
  monthlyYearly: string;
  uploadedByEmail: string;
}

// Pre-defined high-quality Unsplash image options for Upload Creative Modal
const imagePresets = [
  { name: 'Chevrolet Silverado (Truck)', url: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800' },
  { name: 'Grey Honda Sedan (Car)', url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800' },
  { name: 'Red/Black Sport Bike (Motorcycle)', url: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800' },
  { name: 'Modern Interior Cabin (Steering Wheel)', url: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800' },
  { name: 'Red Off-Road SUV', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800' },
  { name: 'Blue Electric Sedan', url: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800' },
];

const folderColorClasses = {
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-500',
    badge: 'bg-blue-500'
  },
  emerald: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-500',
    badge: 'bg-emerald-500'
  },
  purple: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-500',
    badge: 'bg-purple-500'
  },
  orange: {
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-500',
    badge: 'bg-orange-500'
  },
  rose: {
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-500',
    badge: 'bg-rose-500'
  }
};

// Customizable folder renderer
const ColorFolderIcon = ({ color }: { color: keyof typeof folderColorClasses }) => {
  const config = folderColorClasses[color] || folderColorClasses.blue;
  return (
    <div className="relative w-12 h-12 flex-shrink-0">
      <svg viewBox="0 0 48 48" fill="none" className={`w-full h-full ${config.text}`}>
        <path d="M4 10C4 7.79086 5.79086 6 8 6H18L24 12H40C42.2091 12 44 13.7909 44 16V38C44 40.2091 41.7909 42 39.5 42H8.5C6.29086 42 4 40.2091 4 38V10Z" fill={color === 'blue' ? '#EFF6FF' : color === 'emerald' ? '#ECFDF5' : color === 'purple' ? '#F5F3FF' : color === 'orange' ? '#FFF7ED' : '#FFF1F2'} stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
        <path d="M4 16H44" stroke="currentColor" strokeWidth="2.5"/>
      </svg>
      <div className={`absolute right-1 bottom-1 w-4.5 h-4.5 ${config.badge} rounded-full flex items-center justify-center text-white border-2 border-white shadow-sm`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" className="w-2.5 h-2.5">
          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
};

interface SelectOption {
  value: string;
  label: string;
}

interface CustomSingleSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
  size?: 'sm' | 'md';
}

function CustomSingleSelect({ value, onChange, options, placeholder = 'Select Option...', error, size = 'md' }: CustomSingleSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = options.find(opt => opt.value === value);

  return (
    <div className="relative w-full font-sans text-left" ref={containerRef}>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-white flex items-center justify-between cursor-pointer transition-all border ${
          size === 'sm' 
            ? 'px-3 py-1.5 min-h-[34px] rounded-xl text-[12.5px] font-bold text-gray-750 shadow-sm border-gray-200'
            : 'px-4 py-3 min-h-[48px] rounded-xl shadow-xs border-[#E2E8F0] hover:border-gray-300'
        } ${
          isOpen 
            ? 'border-primary ring-2 ring-primary/20' 
            : error 
              ? 'border-red-500 ring-2 ring-red-500/20' 
              : ''
        }`}
      >
        <span className={`truncate ${
          size === 'sm'
            ? 'text-[12.5px] font-bold ' + (selectedOption ? 'text-gray-750' : 'text-gray-400')
            : 'text-[14px] font-semibold ' + (selectedOption ? 'text-gray-800' : 'text-gray-400')
        }`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown 
          className={`text-gray-400 transition-transform duration-200 ${
            size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'
          } ${isOpen ? 'rotate-180 text-primary' : ''}`} 
        />
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-[#E2E8F0] rounded-2xl shadow-xl z-50 overflow-hidden max-h-[250px] overflow-y-auto animate-fadeIn">
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <div
                key={opt.value}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`cursor-pointer transition-colors flex items-center justify-between ${
                  size === 'sm'
                    ? 'px-3 py-2 text-[12.5px] font-bold'
                    : 'px-4 py-3 text-[14px] font-semibold'
                } ${
                  isSelected 
                    ? 'bg-[#e9f2ff]/60 text-primary hover:bg-[#e9f2ff]' 
                    : 'bg-white hover:bg-slate-50 text-gray-800'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && (
                  <Check className={`text-primary ${size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'}`} strokeWidth={2.5} />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function BamRepositoryView() {
  // Folders state
  const [folders, setFolders] = useState<BamFolder[]>([
    { id: 'brand-creatives', name: 'Brand Creatives', parentId: null, createdAt: '29 Jan 2026', color: 'blue' },
    { id: 'repo-approvals', name: 'Repository, Approvals & Library', parentId: null, createdAt: '29 Jan 2026', color: 'emerald' },
    { id: 'nada-folder-brand', name: 'NADA', parentId: 'brand-creatives', createdAt: '29 Jan 2026', color: 'blue' },
    { id: 'chev-equinox', name: 'Chevrolet Equinox LT', parentId: 'nada-folder-brand', createdAt: '29 Jan 2026', color: 'blue' },
    { id: 'chev-impala', name: 'Chevrolet Impala Premier', parentId: 'nada-folder-brand', createdAt: '29 Jan 2026', color: 'blue' },
    { id: 'chev-malibu', name: 'Chevrolet Malibu LT', parentId: 'nada-folder-brand', createdAt: '29 Jan 2026', color: 'blue' },
    { id: 'chev-silverado-wt', name: 'Chevrolet Silverado WT', parentId: 'nada-folder-brand', createdAt: '29 Jan 2026', color: 'blue' },
    { id: 'chev-traverse', name: 'Chevrolet Traverse LS', parentId: 'nada-folder-brand', createdAt: '29 Jan 2026', color: 'blue' },
    { id: 'ford-bronco', name: 'Ford Bronco Base', parentId: 'nada-folder-brand', createdAt: '29 Jan 2026', color: 'blue' },
    { id: 'ford-escape', name: 'Ford Escape SE', parentId: 'nada-folder-brand', createdAt: '29 Jan 2026', color: 'blue' },
    { id: 'ford-explorer', name: 'Ford Explorer Limited', parentId: 'nada-folder-brand', createdAt: '29 Jan 2026', color: 'blue' },
    { id: 'ford-f150-xl', name: 'Ford F-150 XL', parentId: 'nada-folder-brand', createdAt: '29 Jan 2026', color: 'blue' },
    { id: 'honda-accord', name: 'Honda Accord EX', parentId: 'nada-folder-brand', createdAt: '29 Jan 2026', color: 'blue' },
    { id: 'honda-crv', name: 'Honda CR-V Touring', parentId: 'nada-folder-brand', createdAt: '29 Jan 2026', color: 'blue' },
    { id: 'honda-hrv', name: 'Honda HR-V Select', parentId: 'nada-folder-brand', createdAt: '29 Jan 2026', color: 'blue' }
  ]);

  // Creatives state matching the screenshot's 4 items initially
  const [creatives, setCreatives] = useState<BamCreative[]>([
    {
      id: 'c1',
      name: 'Cheverolet image',
      folderId: null,
      imageUrl: imagePresets[0].url,
      tags: ['Pickup truck', 'Logo', 'Commercial vehicle', 'Truck', 'Advertising', 'General Motors', 'Chevrolet', 'Light commercial vehicle'],
      description: 'new Cheverolet image',
      createdAt: '01 Jun 2026',
      fileSize: '44.87 KB',
      category: 'image',
      fileExtension: '.jpg',
      fileFormat: 'image/jpeg',
      dimension: '624 × 416',
      monthlyYearly: 'August/2026',
      uploadedByEmail: 'giriraj.vyas@adglobal360.com'
    },
    {
      id: 'c2',
      name: 'New Image',
      folderId: null,
      imageUrl: imagePresets[1].url,
      tags: ['Honda', 'Sedan', 'Grey'],
      description: 'Honda Civic Sedan grey metallic color studio shot.',
      createdAt: '01 Jun 2026',
      fileSize: '32.14 KB',
      category: 'image',
      fileExtension: '.jpg',
      fileFormat: 'image/jpeg',
      dimension: '800 × 533',
      monthlyYearly: 'August/2026',
      uploadedByEmail: 'giriraj.vyas@adglobal360.com'
    },
    {
      id: 'c3',
      name: 'Motorcycle Image',
      folderId: null,
      imageUrl: imagePresets[2].url,
      tags: ['Sport', 'Motorcycle', 'KTM'],
      description: 'Red and black high performance sport motorcycle.',
      createdAt: '01 Jun 2026',
      fileSize: '51.36 KB',
      category: 'image',
      fileExtension: '.jpg',
      fileFormat: 'image/jpeg',
      dimension: '960 × 640',
      monthlyYearly: 'August/2026',
      uploadedByEmail: 'giriraj.vyas@adglobal360.com'
    },
    {
      id: 'c4',
      name: 'Car Image',
      folderId: null,
      imageUrl: imagePresets[3].url,
      tags: ['Interior', 'Steering Wheel', 'Dashboard'],
      description: 'Modern premium vehicle interior detail with luxury dashboard.',
      createdAt: '01 Jun 2026',
      fileSize: '29.82 KB',
      category: 'image',
      fileExtension: '.jpg',
      fileFormat: 'image/jpeg',
      dimension: '720 × 480',
      monthlyYearly: 'August/2026',
      uploadedByEmail: 'giriraj.vyas@adglobal360.com'
    },
    {
      id: 'c5',
      name: 'scv',
      folderId: 'nada-folder-brand',
      imageUrl: 'https://assets.mixkit.co/videos/preview/mixkit-cargo-truck-driving-on-a-highway-41162-large.mp4',
      tags: ['SCV', 'Eicher', 'Commercial'],
      description: 'Eicher commercial truck video.',
      createdAt: '15 Apr 2026',
      fileSize: '12.4 MB',
      category: 'video',
      fileExtension: '.mp4',
      fileFormat: 'video/mp4',
      dimension: '1920 × 1080',
      monthlyYearly: 'April/2026',
      uploadedByEmail: 'giriraj.vyas@adglobal360.com'
    },
    {
      id: 'c6',
      name: 'Digital',
      folderId: 'nada-folder-brand',
      imageUrl: 'https://assets.mixkit.co/videos/preview/mixkit-drone-view-of-a-modern-office-building-42777-large.mp4',
      tags: ['Digital', 'Office', 'Drone'],
      description: 'Drone view of modern Eicher office campus.',
      createdAt: '18 Apr 2026',
      fileSize: '8.9 MB',
      category: 'video',
      fileExtension: '.mp4',
      fileFormat: 'video/mp4',
      dimension: '1920 × 1080',
      monthlyYearly: 'April/2026',
      uploadedByEmail: 'giriraj.vyas@adglobal360.com'
    },
    {
      id: 'c7',
      name: 'Highway Motor Lincoln Pa',
      folderId: 'nada-folder-brand',
      imageUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800',
      tags: ['Tesla', 'Model 3', 'Highway', 'Promo'],
      description: 'Highway Motor Tesla Model 3 promo card.',
      createdAt: '20 Apr 2026',
      fileSize: '44.87 KB',
      category: 'image',
      fileExtension: '.jpg',
      fileFormat: 'image/jpeg',
      dimension: '624 × 416',
      monthlyYearly: 'April/2026',
      uploadedByEmail: 'giriraj.vyas@adglobal360.com'
    }
  ]);

  // UX Redesign States
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeFilter, setActiveFilter] = useState<'all' | 'image' | 'document' | 'template' | 'guideline' | 'video'>('all');
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);
  const [selectedCalendarMonth, setSelectedCalendarMonth] = useState<string>('April');
  const [selectedCalendarYear, setSelectedCalendarYear] = useState<string>('2026');
  
  // Navigation & Search state
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [selectedCreative, setSelectedCreative] = useState<BamCreative | null>(null);
  
  // Inline edit states for Asset details panel
  const [isEditingName, setIsEditingName] = useState(false);
  const [editNameValue, setEditNameValue] = useState('');
  const [isEditingTags, setIsEditingTags] = useState(false);
  const [editTagsValue, setEditTagsValue] = useState('');
  const [isFullscreenPreview, setIsFullscreenPreview] = useState(false);

  // New Deep Nesting Navigation & Explorer States
  const [isExplorerOpen, setIsExplorerOpen] = useState(false);
  const [expandedFolderIds, setExpandedFolderIds] = useState<string[]>([]);
  const [activeBreadcrumbDropdown, setActiveBreadcrumbDropdown] = useState<string | null>(null);
  
  // Move item modal states
  const [moveTargetItem, setMoveTargetItem] = useState<{ id: string; type: 'folder' | 'creative'; name: string } | null>(null);
  const [moveTargetSelectedId, setMoveTargetSelectedId] = useState<string | null>(null);

  // Helper check for descendants to prevent folder loops
  const isDescendant = (folderId: string, potentialChildId: string): boolean => {
    let currentId: string | null = potentialChildId;
    while (currentId) {
      const parent = folders.find(f => f.id === currentId);
      if (!parent) break;
      if (parent.parentId === folderId) return true;
      currentId = parent.parentId;
    }
    return false;
  };

  // Move item handler
  const moveItem = (itemId: string, itemType: 'folder' | 'creative', targetFolderId: string | null) => {
    if (itemType === 'folder') {
      if (itemId === targetFolderId) return;
      if (targetFolderId && isDescendant(itemId, targetFolderId)) {
        setSyncToast("Error: Cannot move a folder inside its subfolder.");
        setTimeout(() => setSyncToast(null), 2500);
        return;
      }
      setFolders(prev => prev.map(f => f.id === itemId ? { ...f, parentId: targetFolderId } : f));
      setSyncToast(`Moved folder successfully.`);
    } else {
      setCreatives(prev => prev.map(c => c.id === itemId ? { ...c, folderId: targetFolderId } : c));
      setSyncToast(`Moved creative file successfully.`);
    }
    setTimeout(() => setSyncToast(null), 2500);
  };

  // Sidebar Folder Explorer Tree Renderer
  const renderTreeNodes = (parentId: string | null) => {
    const levelFolders = folders.filter(f => f.parentId === parentId);
    if (levelFolders.length === 0) return null;

    return (
      <div className="flex flex-col gap-0.5 mt-0.5">
        {levelFolders.map(folder => {
          const hasChildren = folders.some(f => f.parentId === folder.id);
          const isExpanded = expandedFolderIds.includes(folder.id);
          const isActive = currentFolderId === folder.id;
          
          const toggleExpand = (e: React.MouseEvent) => {
            e.stopPropagation();
            setExpandedFolderIds(prev => 
              isExpanded ? prev.filter(id => id !== folder.id) : [...prev, folder.id]
            );
          };

          return (
            <div key={folder.id} className="flex flex-col">
              <div 
                onClick={() => {
                  setCurrentFolderId(folder.id);
                  setActiveSearch('');
                  setSearchQuery('');
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.currentTarget.classList.add('bg-primary-container', 'text-primary');
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  e.currentTarget.classList.remove('bg-primary-container', 'text-primary');
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.currentTarget.classList.remove('bg-primary-container', 'text-primary');
                  const itemId = e.dataTransfer.getData('text/plain');
                  const itemType = e.dataTransfer.getData('item-type') as 'folder' | 'creative';
                  if (itemId && itemType) {
                    moveItem(itemId, itemType, folder.id);
                  }
                }}
                className={`flex items-center gap-1.5 px-2 py-1 rounded-lg transition-colors cursor-pointer group ${
                  isActive 
                    ? 'bg-primary-container text-primary font-bold' 
                    : 'hover:bg-gray-50 text-gray-750'
                }`}
              >
                {/* Chevron expand trigger */}
                <button 
                  onClick={toggleExpand}
                  className={`p-0.5 rounded hover:bg-gray-200/50 text-gray-400 hover:text-gray-600 cursor-pointer shrink-0 transition-transform ${
                    hasChildren ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  } ${isExpanded ? 'rotate-90' : ''}`}
                >
                  <ChevronRight size={13} />
                </button>
                
                {/* Folder icon */}
                <Folder 
                  size={14} 
                  className={isActive ? 'text-primary' : 'text-gray-400 group-hover:text-gray-600'} 
                  fill="currentColor" 
                  fillOpacity={0.15} 
                />
                
                {/* Folder name */}
                <span className="truncate flex-1 text-left">{folder.name}</span>
              </div>
              
              {/* Render child subfolders */}
              {isExpanded && (
                <div className="pl-3.5 border-l border-gray-100 ml-3">
                  {renderTreeNodes(folder.id)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  // Move target nodes tree selector for Move Dialog Modal
  const renderMoveTargetNodes = (parentId: string | null) => {
    if (!moveTargetItem) return null;
    
    const levelFolders = folders.filter(f => 
      f.parentId === parentId && 
      f.id !== moveTargetItem.id && 
      !isDescendant(moveTargetItem.id, f.id)
    );

    if (levelFolders.length === 0) return null;

    return (
      <div className="flex flex-col gap-1">
        {levelFolders.map(folder => {
          const isSelected = moveTargetSelectedId === folder.id;
          return (
            <div key={folder.id} className="flex flex-col">
              <div 
                onClick={() => setMoveTargetSelectedId(folder.id)}
                className={`flex items-center justify-between px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                  isSelected 
                    ? 'bg-primary-container text-primary font-bold' 
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Folder size={14} className={isSelected ? 'text-primary' : 'text-gray-400'} fill="currentColor" fillOpacity={0.1} />
                  <span>{folder.name}</span>
                </div>
                {isSelected && (
                  <CheckCircle2 size={15} className="text-primary" />
                )}
              </div>
              <div className="pl-3.5 border-l border-gray-100 ml-3.5 mt-0.5">
                {renderMoveTargetNodes(folder.id)}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const handleSelectCreative = (creative: BamCreative) => {
    setSelectedCreative(creative);
    setEditNameValue(creative.name);
    setEditTagsValue(creative.tags.join(', '));
    setIsEditingName(false);
    setIsEditingTags(false);
  };

  const handleSaveName = () => {
    if (!selectedCreative || !editNameValue.trim()) return;
    const updatedName = editNameValue.trim();
    setCreatives(prev => prev.map(c => c.id === selectedCreative.id ? { ...c, name: updatedName } : c));
    setSelectedCreative(prev => prev ? { ...prev, name: updatedName } : null);
    setIsEditingName(false);
  };

  const handleSaveTags = () => {
    if (!selectedCreative) return;
    const updatedTags = editTagsValue.split(',').map(t => t.trim()).filter(t => t !== '');
    setCreatives(prev => prev.map(c => c.id === selectedCreative.id ? { ...c, tags: updatedTags } : c));
    setSelectedCreative(prev => prev ? { ...prev, tags: updatedTags } : null);
    setIsEditingTags(false);
  };

  const handleDownloadFile = (creative: BamCreative) => {
    setSyncToast(`Downloading ${creative.name}${creative.fileExtension}...`);
    setTimeout(() => setSyncToast(null), 2500);

    const link = document.createElement('a');
    link.href = creative.imageUrl;
    link.target = '_blank';
    link.download = creative.name + creative.fileExtension;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Syncing simulation state
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncToast, setSyncToast] = useState<string | null>(null);

  // Modal Open states
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isUploadDropdownOpen, setIsUploadDropdownOpen] = useState(false);
  const [isUploadMultipleModalOpen, setIsUploadMultipleModalOpen] = useState(false);
  const [selectedUploadFile, setSelectedUploadFile] = useState<{ name: string; url: string } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string; type: 'folder' | 'creative' | 'bulk' } | null>(null);
  
  // Drag and Drop files from desktop states
  const [isDraggingWindowFiles, setIsDraggingWindowFiles] = useState(false);
  const [draggedFiles, setDraggedFiles] = useState<{ name: string; size: string; url: string; file: File }[]>([]);
  const [isDragUploadModalOpen, setIsDragUploadModalOpen] = useState(false);
  const [dragUploadTargetFolderId, setDragUploadTargetFolderId] = useState<string | null>(null);
  const [dragUploadMode, setDragUploadMode] = useState<'existing' | 'new'>('existing');
  const [dragUploadNewFolderName, setDragUploadNewFolderName] = useState('');
  const [dragUploadNewFolderColor, setDragUploadNewFolderColor] = useState<'blue' | 'emerald' | 'purple' | 'orange' | 'rose'>('blue');
  const [selectedMultipleFiles, setSelectedMultipleFiles] = useState<{ name: string; url: string }[]>([]);
  const [uploadYear, setUploadYear] = useState('2026');
  const [uploadMonth, setUploadMonth] = useState('June');
  const [activeFolderMenuId, setActiveFolderMenuId] = useState<string | null>(null);
  const [activeCreativeMenuId, setActiveCreativeMenuId] = useState<string | null>(null);
  const [activeListFolderMenuId, setActiveListFolderMenuId] = useState<string | null>(null);
  const [activeListCreativeMenuId, setActiveListCreativeMenuId] = useState<string | null>(null);

  // Form states
  const [newFolderName, setNewFolderName] = useState('');
  const [newFolderColor, setNewFolderColor] = useState<'blue' | 'emerald' | 'purple' | 'orange' | 'rose'>('blue');
  const [newCreativeName, setNewCreativeName] = useState('');
  const [newCreativeDesc, setNewCreativeDesc] = useState('');
  const [newCreativeTags, setNewCreativeTags] = useState('');
  const [newCreativeType, setNewCreativeType] = useState<'image' | 'document' | 'template' | 'guideline'>('image');
  const [selectedPresetUrl, setSelectedPresetUrl] = useState(imagePresets[0].url);
  const [customImageUrl, setCustomImageUrl] = useState('');

  // Handle Sync simulation
  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setSyncToast('Repositories synced successfully!');
      setTimeout(() => setSyncToast(null), 3000);
    }, 1500);
  };

  // Window drag-and-drop handlers
  const handleWindowDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.types.includes('Files')) {
      setIsDraggingWindowFiles(true);
    }
  };

  const handleWindowDragLeave = (e: React.DragEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX >= rect.right ||
      e.clientY < rect.top ||
      e.clientY >= rect.bottom
    ) {
      setIsDraggingWindowFiles(false);
    }
  };

  const processFiles = (files: File[]) => {
    return files.map(file => {
      let url = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800'; // Default abstract background
      if (file.type.startsWith('image/')) {
        url = URL.createObjectURL(file);
      } else if (file.type.startsWith('video/')) {
        url = URL.createObjectURL(file);
      }
      
      const sizeKb = file.size / 1024;
      const sizeStr = sizeKb > 1024 
        ? (sizeKb / 1024).toFixed(1) + ' MB' 
        : sizeKb.toFixed(0) + ' KB';

      const extIndex = file.name.lastIndexOf('.');
      const nameWithoutExt = extIndex !== -1 ? file.name.substring(0, extIndex) : file.name;

      return {
        name: nameWithoutExt,
        size: sizeStr,
        url: url,
        file: file
      };
    });
  };

  const handleWindowDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingWindowFiles(false);
    
    if (!e.dataTransfer.types.includes('Files')) return;
    
    const files = Array.from(e.dataTransfer.files) as File[];
    if (files.length > 0) {
      const processed = processFiles(files);
      setDraggedFiles(processed);
      setDragUploadTargetFolderId(currentFolderId);
      setDragUploadNewFolderName('');
      setDragUploadMode('existing');
      setIsDragUploadModalOpen(true);
    }
  };

  const handleDragUploadSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    if (draggedFiles.length === 0) return;

    let targetFolderId = dragUploadTargetFolderId;

    if (dragUploadMode === 'new') {
      if (!dragUploadNewFolderName.trim()) return;
      const newFolderId = `folder-${Date.now()}`;
      const newFolder: BamFolder = {
        id: newFolderId,
        name: dragUploadNewFolderName.trim(),
        parentId: currentFolderId,
        createdAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        color: dragUploadNewFolderColor
      };
      setFolders(prev => [...prev, newFolder]);
      targetFolderId = newFolderId;
    }

    const newCreativesToAdd: BamCreative[] = draggedFiles.map(file => {
      const originalExtIndex = file.file.name.lastIndexOf('.');
      const ext = originalExtIndex !== -1 ? file.file.name.substring(originalExtIndex).toLowerCase() : '.jpg';
      
      const category: BamCreative['category'] = file.file.type.startsWith('image/')
        ? 'image'
        : file.file.type.startsWith('video/')
          ? 'video'
          : 'document';

      return {
        id: `creative-${Math.random().toString(36).substr(2, 9)}`,
        name: file.name.trim() || 'Untitled Asset',
        folderId: targetFolderId,
        imageUrl: file.url,
        tags: ['Uploaded', 'DragDrop'],
        description: `Asset uploaded via drag-and-drop. Size: ${file.size}.`,
        createdAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        fileSize: file.size,
        category: category,
        fileExtension: ext,
        fileFormat: file.file.type || 'image/jpeg',
        dimension: '1920x1080',
        monthlyYearly: `${uploadMonth} ${uploadYear}`,
        uploadedByEmail: 'giriraj.vyas@adglobal360.com'
      };
    });

    setCreatives(prev => [...prev, ...newCreativesToAdd]);
    
    setSelectedCalendarMonth(uploadMonth);
    setSelectedCalendarYear(uploadYear);

    if (dragUploadMode === 'new') {
      setCurrentFolderId(targetFolderId);
    }

    const targetName = dragUploadMode === 'new' 
      ? dragUploadNewFolderName 
      : (folders.find(f => f.id === targetFolderId)?.name || 'NADA (Root)');
    setSyncToast(`Successfully uploaded ${draggedFiles.length} file(s) to "${targetName}"!`);
    setTimeout(() => setSyncToast(null), 3000);

    setIsDragUploadModalOpen(false);
  };

  // Create Folder handler
  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;

    const newFolder: BamFolder = {
      id: `folder-${Date.now()}`,
      name: newFolderName.trim(),
      parentId: currentFolderId,
      createdAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      color: newFolderColor
    };

    setFolders(prev => [...prev, newFolder]);
    setNewFolderName('');
    setNewFolderColor('blue');
    setIsFolderModalOpen(false);
  };

  // Upload Creative handler
  const handleUploadCreative = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCreativeName.trim()) return;

    const randomSize = (Math.random() * 5 + 1).toFixed(1) + ' MB';
    const d = new Date();
    const day = String(d.getDate()).padStart(2, '0');
    const monthStr = d.toLocaleDateString('en-US', { month: 'short' });
    const yearNum = d.getFullYear();
    const formattedDate = `${day} ${monthStr} ${yearNum}`;

    const assetUrl = selectedUploadFile?.url || imagePresets[0].url;

    const newCreative: BamCreative = {
      id: `creative-${Date.now()}`,
      name: newCreativeName.trim(),
      folderId: currentFolderId,
      imageUrl: assetUrl,
      tags: newCreativeTags.split(',').map(t => t.trim()).filter(t => t !== ''),
      description: newCreativeDesc.trim() || `new ${newCreativeName}`,
      createdAt: formattedDate,
      fileSize: randomSize,
      category: 'image',
      fileExtension: '.jpg',
      fileFormat: 'image/jpeg',
      dimension: '1920 × 1080',
      monthlyYearly: `${uploadMonth}/${uploadYear}`,
      uploadedByEmail: 'giriraj.vyas@adglobal360.com'
    };

    setCreatives(prev => [...prev, newCreative]);
    setSelectedCalendarMonth(uploadMonth);
    setSelectedCalendarYear(uploadYear);
    setNewCreativeName('');
    setNewCreativeDesc('');
    setNewCreativeTags('');
    setSelectedUploadFile(null);
    setIsUploadModalOpen(false);
    setSyncToast('File uploaded successfully!');
    setTimeout(() => setSyncToast(null), 2500);
  };

  // Upload Multiple Creatives handler
  const handleUploadMultipleCreatives = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMultipleFiles || selectedMultipleFiles.length === 0) {
      setSyncToast('Please add at least one file.');
      setTimeout(() => setSyncToast(null), 2500);
      return;
    }

    const d = new Date();
    const day = String(d.getDate()).padStart(2, '0');
    const monthStr = d.toLocaleDateString('en-US', { month: 'short' });
    const yearNum = d.getFullYear();
    const formattedDate = `${day} ${monthStr} ${yearNum}`;

    const newItems: BamCreative[] = selectedMultipleFiles.map((file, idx) => {
      const randomSize = (Math.random() * 5 + 1).toFixed(1) + ' MB';
      return {
        id: `creative-mult-${Date.now()}-${idx}`,
        name: file.name.replace('.jpg', ''),
        folderId: currentFolderId,
        imageUrl: file.url,
        tags: [uploadMonth, uploadYear],
        description: `Uploaded via bulk upload`,
        createdAt: formattedDate,
        fileSize: randomSize,
        category: 'image',
        fileExtension: '.jpg',
        fileFormat: 'image/jpeg',
        dimension: '1920 × 1080',
        monthlyYearly: `${uploadMonth}/${uploadYear}`,
        uploadedByEmail: 'giriraj.vyas@adglobal360.com'
      };
    });

    setCreatives(prev => [...prev, ...newItems]);
    setSelectedCalendarMonth(uploadMonth);
    setSelectedCalendarYear(uploadYear);
    setSelectedMultipleFiles([]);
    setIsUploadMultipleModalOpen(false);
    setSyncToast(`${newItems.length} files uploaded successfully!`);
    setTimeout(() => setSyncToast(null), 2500);
  };

  // Download folder handler
  const handleDownloadFolder = (folder: BamFolder) => {
    setSyncToast(`Preparing ZIP archive for folder "${folder.name}"...`);
    setTimeout(() => {
      setSyncToast(`Downloading folder "${folder.name}" as ZIP...`);
      setTimeout(() => {
        setSyncToast(null);
        // Trigger a mock file download of an empty zip file
        const link = document.createElement('a');
        link.href = 'data:application/zip;base64,UEsFBgAAAAAAAAAAAAAAAAAAAAAAAA=='; // Empty zip dummy content
        link.target = '_blank';
        link.download = `${folder.name.toLowerCase().replace(/\s+/g, '-')}-archive.zip`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }, 1200);
    }, 800);
  };

  // Delete single creative
  const handleDeleteCreative = (id: string) => {
    setCreatives(prev => prev.filter(c => c.id !== id));
    setSelectedItemIds(prev => prev.filter(item => item !== id));
    if (selectedCreative?.id === id) {
      setSelectedCreative(null);
    }
  };

  // Delete single folder
  const handleDeleteFolder = (id: string) => {
    const deleteRecursive = (folderId: string): string[] => {
      let idsToDelete = [folderId];
      const children = folders.filter(f => f.parentId === folderId);
      children.forEach(child => {
        idsToDelete = [...idsToDelete, ...deleteRecursive(child.id)];
      });
      return idsToDelete;
    };

    const targetIds = deleteRecursive(id);
    setFolders(prev => prev.filter(f => !targetIds.includes(f.id)));
    setCreatives(prev => prev.filter(c => !c.folderId || !targetIds.includes(c.folderId)));
    setSelectedItemIds(prev => prev.filter(item => !targetIds.includes(item)));
  };

  // Bulk deletion handler
  const handleBulkDelete = () => {
    if (selectedItemIds.length === 0) return;

    // Filter out creatives
    setCreatives(prev => prev.filter(c => !selectedItemIds.includes(c.id)));

    // Filter out folders (and recursive children)
    const foldersToDelete = selectedItemIds.filter(id => id.startsWith('folder-') || id === 'brand-creatives' || id === 'repo-approvals');
    const deleteRecursive = (folderId: string): string[] => {
      let idsToDelete = [folderId];
      const children = folders.filter(f => f.parentId === folderId);
      children.forEach(child => {
        idsToDelete = [...idsToDelete, ...deleteRecursive(child.id)];
      });
      return idsToDelete;
    };

    let allFolderIdsToDelete: string[] = [];
    foldersToDelete.forEach(fId => {
      allFolderIdsToDelete = [...allFolderIdsToDelete, ...deleteRecursive(fId)];
    });

    setFolders(prev => prev.filter(f => !allFolderIdsToDelete.includes(f.id)));
    setCreatives(prev => prev.filter(c => !c.folderId || !allFolderIdsToDelete.includes(c.folderId)));
    setSelectedItemIds([]);
  };

  // Toggle selection check
  const toggleSelectItem = (id: string) => {
    setSelectedItemIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Set Folder color
  const setFolderColor = (folderId: string, color: 'blue' | 'emerald' | 'purple' | 'orange' | 'rose') => {
    setFolders(prev => prev.map(f => f.id === folderId ? { ...f, color } : f));
  };

  // Breadcrumbs calculation
  const getBreadcrumbs = () => {
    const crumbs: { id: string | null; name: string }[] = [{ id: null, name: 'NADA' }];
    if (!currentFolderId) return crumbs;

    const path: { id: string; name: string }[] = [];
    let current = folders.find(f => f.id === currentFolderId);
    while (current) {
      path.unshift({ id: current.id, name: current.name });
      const parentId = current.parentId;
      current = parentId ? folders.find(f => f.id === parentId) : undefined;
    }

    return [...crumbs, ...path];
  };

  // Folder path string calculation (e.g. "Parent > Child")
  const getFolderPath = (folderId: string): string => {
    const path: string[] = [];
    let current = folders.find(f => f.id === folderId);
    while (current) {
      path.unshift(current.name);
      const parentId = current.parentId;
      current = parentId ? folders.find(f => f.id === parentId) : undefined;
    }
    return path.join(' ❯ ');
  };

  // Filtering current folder contents
  const currentFolders = folders.filter(f => f.parentId === currentFolderId);
  const currentCreatives = creatives.filter(c => {
    if (c.folderId !== currentFolderId) return false;
    if (currentFolderId !== null) {
      if (!c.monthlyYearly) return false;
      const [cMonth, cYear] = c.monthlyYearly.split('/');
      return (
        cMonth?.toLowerCase() === selectedCalendarMonth.toLowerCase() &&
        cYear === selectedCalendarYear
      );
    }
    return true;
  });

  // Apply quick file filters
  const filteredByTypeCreatives = activeFilter === 'all' 
    ? currentCreatives 
    : currentCreatives.filter(c => c.category === activeFilter);

  // Apply search filtering
  const filteredFolders = currentFolders.filter(f => 
    f.name.toLowerCase().includes(activeSearch.toLowerCase())
  );
  const filteredCreatives = filteredByTypeCreatives.filter(c => 
    c.name.toLowerCase().includes(activeSearch.toLowerCase()) ||
    c.tags.some(tag => tag.toLowerCase().includes(activeSearch.toLowerCase()))
  );

  // Total statistics calculations
  const totalAssetsCount = folders.length + creatives.length;
  const storageUsedGB = (creatives.reduce((sum, c) => sum + parseFloat(c.fileSize), 0) / 10).toFixed(2); // Mock sum
  const storagePercent = Math.min(Math.round((parseFloat(storageUsedGB) / 15) * 100), 100);

  return (
    <div 
      onDragOver={handleWindowDragOver}
      onDragEnter={handleWindowDragOver}
      onDragLeave={handleWindowDragLeave}
      onDrop={handleWindowDrop}
      className="flex-1 flex flex-col min-w-0 bg-[#F3F4F6] h-full overflow-hidden font-sans relative"
    >
      
      {/* 1. Header Toolbar */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-3 shadow-sm shrink-0">
        
        {/* Search and sync action */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 flex-1 min-w-[220px] max-w-xl">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              setActiveSearch(searchQuery);
            }}
            className="flex items-center bg-[#F9FAFB] border border-gray-300 rounded-xl overflow-hidden flex-1 focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all shadow-inner h-10"
          >
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (!e.target.value) setActiveSearch('');
              }}
              placeholder="Search assets, folders, tags..."
              className="bg-transparent px-4 py-2 text-[13.5px] text-gray-800 placeholder-gray-400 focus:outline-none flex-1"
            />
            <button 
              type="submit" 
              className="bg-primary hover:bg-primary-dark text-white w-10 h-10 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Search size={16} />
            </button>
          </form>

          <button
            onClick={handleSync}
            disabled={isSyncing}
            className="h-10 px-4.5 bg-primary hover:bg-primary-dark disabled:bg-primary-light text-white text-[13px] font-bold rounded-xl flex items-center gap-2 transition-all shadow-sm active:scale-[0.98] cursor-pointer"
          >
            {isSyncing ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Layers size={15} />
            )}
            Sync
          </button>
        </div>

        {/* Right tools: Actions, notification, profile */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 w-full sm:w-auto justify-end">
          <button className="relative w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-500 hover:text-gray-755 transition-all cursor-pointer">
            <Bell size={18} />
            <span className="absolute top-2.5 right-2.5 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 p-1 rounded-xl">
            <button 
              onClick={() => setIsFolderModalOpen(true)}
              className="h-8.5 px-3 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 text-[12.5px] font-bold rounded-lg flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
            >
              <FolderPlus size={14} className="text-primary" />
              New Folder
            </button>
            
            <div className="relative inline-block text-left select-none">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsUploadDropdownOpen(!isUploadDropdownOpen);
                }}
                className="h-8.5 px-3 bg-primary hover:bg-primary-dark text-white text-[12.5px] font-bold rounded-lg flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
              >
                <Upload size={14} />
                Upload
              </button>

              <AnimatePresence>
                {isUploadDropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-20 cursor-default" 
                      onClick={() => setIsUploadDropdownOpen(false)} 
                    />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 5 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 5 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-1.5 bg-white border border-gray-200 rounded-xl shadow-xl py-1.5 z-30 w-48 text-left font-sans text-[13px] font-medium text-gray-700"
                    >
                      <button
                        onClick={() => {
                          setIsUploadDropdownOpen(false);
                          setIsUploadModalOpen(true);
                          setSelectedUploadFile(null);
                        }}
                        className="flex items-center gap-2.5 px-4 py-2 hover:bg-gray-50 w-full text-left cursor-pointer transition-colors"
                      >
                        <Upload size={14} className="text-primary shrink-0" />
                        <span>Upload File</span>
                      </button>
                      <button
                        onClick={() => {
                          setIsUploadDropdownOpen(false);
                          setIsUploadMultipleModalOpen(true);
                          setSelectedMultipleFiles([]);
                        }}
                        className="flex items-center gap-2.5 px-4 py-2 hover:bg-gray-50 w-full text-left cursor-pointer transition-colors"
                      >
                        <Upload size={14} className="text-primary shrink-0" />
                        <span>Upload Multiple File</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="h-8 w-[1px] bg-gray-250 mx-1" />
          
          <div className="flex items-center gap-2.5 select-none">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 text-white font-extrabold text-[14px] flex items-center justify-center shadow-md">
              S
            </div>
          </div>
        </div>
      </div>

      {/* Sync toast notification */}
      <AnimatePresence>
        {syncToast && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2.5 text-[13px] font-semibold"
          >
            <CheckCircle2 size={16} className="text-emerald-400" />
            {syncToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Main Viewport */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Collapsible Folder Explorer Sidebar */}
        <AnimatePresence>
          {isExplorerOpen && (
            <>
              {/* Backdrop Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 bg-black/15 backdrop-blur-[1px] z-20"
                onClick={() => setIsExplorerOpen(false)}
              />

              {/* Drawer Slider Panel */}
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ 
                  type: 'tween', 
                  ease: [0.34, 1.56, 0.64, 1], 
                  duration: 0.32 
                }}
                className="absolute top-0 bottom-0 left-0 w-80 border-r border-gray-200 bg-white flex flex-col shrink-0 text-left select-none z-30 shadow-2xl"
              >
                {/* Explorer Header */}
                <div className="h-[64px] px-6 flex items-center justify-between border-b border-gray-200 bg-white shrink-0">
                  <h2 className="text-[15px] font-semibold text-text-primary">Folder Explorer</h2>
                  <button 
                    onClick={() => setIsExplorerOpen(false)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-all focus:outline-none cursor-pointer text-text-secondary"
                    aria-label="Close explorer"
                    title="Hide Explorer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                {/* Explorer Scroll Area */}
                <div className="flex-1 overflow-y-auto px-6 py-4 custom-scrollbar text-[12.5px] font-semibold text-gray-700 space-y-1 bg-white">
                  {/* Root Directory Node */}
                  <div 
                    onClick={() => {
                      setCurrentFolderId(null);
                      setActiveSearch('');
                      setSearchQuery('');
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.currentTarget.classList.add('bg-primary-container', 'text-primary');
                    }}
                    onDragLeave={(e) => {
                      e.preventDefault();
                      e.currentTarget.classList.remove('bg-primary-container', 'text-primary');
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      e.currentTarget.classList.remove('bg-primary-container', 'text-primary');
                      const itemId = e.dataTransfer.getData('text/plain');
                      const itemType = e.dataTransfer.getData('item-type') as 'folder' | 'creative';
                      if (itemId && itemType) {
                        moveItem(itemId, itemType, null);
                      }
                    }}
                    className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      currentFolderId === null 
                        ? 'bg-primary-container text-primary font-extrabold' 
                        : 'hover:bg-gray-50 text-gray-750'
                    }`}
                  >
                    <Folder size={14} fill="currentColor" fillOpacity={0.1} />
                    <span>NADA (Root)</span>
                  </div>
                  
                  {/* Recursively Render Folders */}
                  <div className="pl-1.5">
                    {renderTreeNodes(null)}
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <div className="flex-1 flex flex-col overflow-y-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 custom-scrollbar">

          {/* 3. New UX: Overview Stats Panel */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

            {/* Quick folder stats */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm flex items-center justify-between gap-5 text-left">
              <div>
                <span className="text-[11.5px] font-extrabold text-gray-400 uppercase tracking-wider block mb-1">Total Folders</span>
                <h3 className="text-[24px] font-black text-gray-800 tracking-tight leading-none">{folders.length}</h3>
                <p className="text-[11.5px] text-gray-400 font-semibold mt-2.5">Organized campaigns directories</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                <Folder size={22} />
              </div>
            </div>

            {/* Total assets counter */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm flex items-center justify-between gap-5 text-left">
              <div>
                <span className="text-[11.5px] font-extrabold text-gray-400 uppercase tracking-wider block mb-1">Total Assets</span>
                <h3 className="text-[24px] font-black text-gray-800 tracking-tight leading-none">{totalAssetsCount}</h3>
                <p className="text-[11.5px] text-gray-400 font-semibold mt-2.5">Creatives, Guidelines, & Resources</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                <Sparkles size={22} />
              </div>
            </div>
          </div>

          {/* Breadcrumbs path navigation card */}
          <div className="bg-white border border-gray-200 rounded-xl px-5 py-3 mb-6 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3 overflow-x-auto text-[13px] font-bold text-gray-400 no-scrollbar">
              {/* Explorer Sidebar Toggle trigger */}
              <button
                onClick={() => setIsExplorerOpen(!isExplorerOpen)}
                className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                  isExplorerOpen 
                    ? 'bg-primary-container border-primary/20 text-primary' 
                    : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-55'
                }`}
                title={isExplorerOpen ? 'Hide Folder Explorer' : 'Show Folder Explorer'}
              >
                <Sliders size={14} className={isExplorerOpen ? 'rotate-90 transition-transform' : ''} />
              </button>
              
              <div className="h-4 w-[1px] bg-gray-250 shrink-0" />

              {getBreadcrumbs().map((crumb, idx) => {
                return (
                  <React.Fragment key={crumb.id || 'root'}>
                    {idx > 0 && <ChevronRight size={14} className="text-gray-300 mx-0.5 shrink-0" />}
                    
                    <div className="flex items-center gap-1 shrink-0 relative">
                      <button
                        onClick={() => {
                          setCurrentFolderId(crumb.id);
                          setActiveSearch('');
                          setSearchQuery('');
                        }}
                        onDragOver={(e) => {
                          e.preventDefault();
                          e.currentTarget.classList.add('text-primary', 'underline');
                        }}
                        onDragLeave={(e) => {
                          e.preventDefault();
                          e.currentTarget.classList.remove('text-primary', 'underline');
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          e.currentTarget.classList.remove('text-primary', 'underline');
                          const itemId = e.dataTransfer.getData('text/plain');
                          const itemType = e.dataTransfer.getData('item-type') as 'folder' | 'creative';
                          if (itemId && itemType) {
                            moveItem(itemId, itemType, crumb.id);
                          }
                        }}
                        className={`hover:text-primary transition-colors shrink-0 cursor-pointer ${
                          crumb.id === currentFolderId 
                            ? 'text-gray-800 font-black' 
                            : 'text-gray-500 font-semibold'
                        }`}
                      >
                        {crumb.name}
                      </button>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              {/* Bulk operations indicators */}
              {selectedItemIds.length > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-bold text-gray-500">
                    {selectedItemIds.length} selected
                  </span>
                  <button
                    onClick={() => setDeleteTarget({ id: 'bulk', name: `${selectedItemIds.length} items`, type: 'bulk' })}
                    className="h-8 px-3 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 text-[11px] font-bold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Trash2 size={12} />
                    Delete Selected
                  </button>
                  <button
                    onClick={() => setSelectedItemIds([])}
                    className="h-8 px-2 text-[12px] text-gray-500 hover:text-gray-800 font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <div className="h-5 w-[1px] bg-gray-250 mx-1" />
                </div>
              )}

              {/* Card View / Table View Switcher */}
              <div className="flex items-center bg-gray-100 p-0.5 rounded-lg shrink-0 select-none">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`w-8 h-8 rounded-md flex items-center justify-center transition-all cursor-pointer ${
                    viewMode === 'grid' 
                      ? 'bg-white text-primary shadow-sm border border-gray-200/50' 
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                  title="Card View"
                >
                  <LayoutGrid size={14} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`w-8 h-8 rounded-md flex items-center justify-center transition-all cursor-pointer ${
                    viewMode === 'list' 
                      ? 'bg-white text-primary shadow-sm border border-gray-200/50' 
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                  title="Table View"
                >
                  <List size={14} />
                </button>
              </div>

              {currentFolderId && (
                <button
                  onClick={() => {
                    const parent = folders.find(f => f.id === currentFolderId)?.parentId ?? null;
                    setCurrentFolderId(parent);
                    setActiveSearch('');
                    setSearchQuery('');
                  }}
                  className="h-8 px-3 text-[12px] font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-50 border border-gray-200 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
                >
                  <ArrowLeft size={13} />
                  Back
                </button>
              )}
            </div>
          </div>



          {/* Active Search indicators */}
          {activeSearch && (
            <div className="mb-6 flex items-center justify-between bg-primary-container border border-primary/20 rounded-xl px-5 py-3 text-[13.5px] text-primary-dark">
              <div className="flex items-center gap-2">
                <Search size={16} />
                <span>Showing search results for "<strong>{activeSearch}</strong>" in current folder</span>
              </div>
              <button 
                onClick={() => {
                  setActiveSearch('');
                  setSearchQuery('');
                }}
                className="text-primary hover:text-primary-dark font-bold"
              >
                Clear Search
              </button>
            </div>
          )}

          {/* Render layouts */}
          {viewMode === 'grid' ? (
            
            /* --- GRID VIEW MODE --- */
            <div className="space-y-8 text-left">
              
              {/* Folders block */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-[15px] font-black text-gray-850 tracking-tight uppercase">Folders</h2>
                  <span className="text-[11px] text-gray-400 font-extrabold bg-white border border-gray-200 px-2.5 py-0.5 rounded-full shadow-sm">
                    {filteredFolders.length} items
                  </span>
                </div>

                {filteredFolders.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {filteredFolders.map(folder => {
                      const isSelected = selectedItemIds.includes(folder.id);
                      const colorConfig = folderColorClasses[folder.color] || folderColorClasses.blue;
                      return (
                        <div
                          key={folder.id}
                          onDoubleClick={() => setCurrentFolderId(folder.id)}
                          draggable={true}
                          onDragStart={(e) => {
                            e.dataTransfer.setData('text/plain', folder.id);
                            e.dataTransfer.setData('item-type', 'folder');
                          }}
                          onDragOver={(e) => {
                            e.preventDefault();
                            e.currentTarget.classList.add('bg-primary-container', 'border-primary-light');
                          }}
                          onDragLeave={(e) => {
                            e.preventDefault();
                            e.currentTarget.classList.remove('bg-primary-container', 'border-primary-light');
                          }}
                          onDrop={(e) => {
                            e.preventDefault();
                            e.currentTarget.classList.remove('bg-primary-container', 'border-primary-light');
                            const itemId = e.dataTransfer.getData('text/plain');
                            const itemType = e.dataTransfer.getData('item-type') as 'folder' | 'creative';
                            if (itemId && itemType) {
                              moveItem(itemId, itemType, folder.id);
                            }
                          }}
                          className={`bg-white border rounded-xl p-4 flex items-center justify-between transition-all cursor-pointer shadow-sm relative group/folder-card ${
                            isSelected ? 'border-primary ring-2 ring-primary/20' : colorConfig.border
                          }`}
                        >
                          <div className="flex items-center gap-3.5 min-w-0 pl-1">
                            <div 
                              onDoubleClick={(e) => {
                                e.stopPropagation();
                                setCurrentFolderId(folder.id);
                              }}
                              className="cursor-pointer"
                            >
                              <ColorFolderIcon color={folder.color} />
                            </div>
                            
                            <div className="text-left min-w-0">
                              <h3 
                                onClick={() => setCurrentFolderId(folder.id)}
                                className="text-[13.5px] font-extrabold text-gray-800 leading-snug truncate pr-1"
                                title={folder.name}
                              >
                                {folder.name}
                              </h3>
                              <p className="text-[11px] text-gray-400 font-semibold mt-1">
                                {folder.createdAt}
                              </p>
                            </div>
                          </div>
                                                    {/* Options dropdown button - visible all the time and opens on click */}
                          <div className="relative inline-block shrink-0" onClick={(e) => e.stopPropagation()}>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveFolderMenuId(activeFolderMenuId === folder.id ? null : folder.id);
                                setActiveCreativeMenuId(null);
                                setActiveListFolderMenuId(null);
                                setActiveListCreativeMenuId(null);
                              }}
                              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                                activeFolderMenuId === folder.id ? 'bg-gray-205 text-gray-800' : 'hover:bg-gray-100 text-gray-455'
                              }`}
                              title="Folder Actions"
                            >
                              <MoreVertical size={14} />
                            </button>
                            {activeFolderMenuId === folder.id && (
                              <>
                                {/* Click-away blocker */}
                                <div 
                                  className="fixed inset-0 z-10 cursor-default" 
                                  onClick={() => setActiveFolderMenuId(null)} 
                                />
                                <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-xl py-1.5 z-20 w-36 text-left animate-scaleIn">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setActiveFolderMenuId(null);
                                      setMoveTargetItem({ id: folder.id, type: 'folder', name: folder.name });
                                      setMoveTargetSelectedId(folder.parentId);
                                    }}
                                    className="flex items-center gap-2 px-3.5 py-1.5 text-[12px] font-bold text-gray-700 hover:bg-gray-50 w-full text-left cursor-pointer transition-colors"
                                  >
                                    <ChevronRight size={13} />
                                    Move Folder
                                  </button>
                                  
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setActiveFolderMenuId(null);
                                      handleDownloadFolder(folder);
                                    }}
                                    className="flex items-center gap-2 px-3.5 py-1.5 text-[12px] font-bold text-primary hover:bg-primary-container w-full text-left cursor-pointer transition-colors"
                                  >
                                    <Upload size={13} className="rotate-180" />
                                    Download
                                  </button>

                                  <div className="border-t border-gray-100 my-1" />

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setActiveFolderMenuId(null);
                                      setDeleteTarget({ id: folder.id, name: folder.name, type: 'folder' });
                                    }}
                                    className="flex items-center gap-2 px-3.5 py-1.5 text-[12px] font-bold text-red-655 hover:bg-red-50 w-full text-left cursor-pointer transition-colors"
                                  >
                                    <Trash2 size={13} />
                                    Delete
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white border border-gray-100 rounded-xl p-8 text-center text-gray-400 text-[13px] shadow-sm">
                    No folders found. Click "New Folder" to add one.
                  </div>
                )}
              </div>

              {/* Files block */}
              <div>
                {currentFolderId !== null ? (
                  <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-5 text-left shadow-sm">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-3.5 mb-3.5">
                      <h3 className="text-[15px] font-black text-gray-855 tracking-tight uppercase">Recent Files</h3>
                      
                      {/* Year Selection Dropdown */}
                      <div className="w-[90px]">
                        <CustomSingleSelect
                          value={selectedCalendarYear}
                          onChange={(val) => setSelectedCalendarYear(val)}
                          options={[
                            { value: '2026', label: '2026' },
                            { value: '2025', label: '2025' },
                            { value: '2024', label: '2024' }
                          ]}
                          size="sm"
                        />
                      </div>
                    </div>

                    {/* Month Tabs */}
                    <div className="flex items-center gap-6 overflow-x-auto no-scrollbar py-1 text-[13px] font-bold select-none">
                      {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(month => {
                        const isActive = selectedCalendarMonth.toLowerCase() === month.toLowerCase();
                        return (
                          <button
                            key={month}
                            type="button"
                            onClick={() => setSelectedCalendarMonth(month)}
                            className={`pb-1 transition-all whitespace-nowrap cursor-pointer ${
                              isActive 
                                ? 'text-primary font-extrabold border-b-2 border-primary' 
                                : 'text-gray-400 hover:text-gray-650 font-semibold'
                            }`}
                          >
                            {month}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between mb-4 border-b border-gray-200 pb-3">
                    <h2 className="text-[15px] font-black text-gray-855 tracking-tight uppercase">Recent Files</h2>
                    <span className="text-[11px] text-gray-400 font-extrabold bg-white border border-gray-200 px-2.5 py-0.5 rounded-full shadow-sm">
                      {filteredCreatives.length} items
                    </span>
                  </div>
                )}
                
                {filteredCreatives.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredCreatives.map(creative => {
                      const isSelected = selectedItemIds.includes(creative.id);
                      return (
                        <div
                          key={creative.id}
                          onClick={() => handleSelectCreative(creative)}
                          draggable={true}
                          onDragStart={(e) => {
                            e.dataTransfer.setData('text/plain', creative.id);
                            e.dataTransfer.setData('item-type', 'creative');
                          }}
                          className={`group relative flex flex-col overflow-hidden rounded-[16px] border bg-white transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer h-fit ${
                            isSelected ? 'border-primary ring-2 ring-primary/20' : 'border-gray-200 hover:border-primary-light'
                          }`}
                        >
                          {/* IMAGE ZONE */}
                          <div className="relative w-full overflow-hidden bg-gray-50 shrink-0 h-[172px] border-b border-gray-100">
                            {/* Card Selection Checkbox */}
                            <div 
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleSelectItem(creative.id);
                              }}
                              className={`absolute top-2.5 left-2.5 transition-opacity z-10 bg-white rounded-md cursor-pointer text-gray-400 hover:text-primary p-0.5 shadow-sm ${
                                isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 focus:opacity-100'
                              }`}
                            >
                              {isSelected ? (
                                <CheckSquare size={16} className="text-primary" />
                              ) : (
                                <Square size={16} />
                              )}
                            </div>

                            {creative.category === 'video' ? (
                              <video
                                src={creative.imageUrl}
                                controls
                                className="w-full h-full object-cover"
                                preload="metadata"
                                onClick={(e) => e.stopPropagation()}
                              />
                            ) : (
                              <img
                                src={creative.imageUrl}
                                alt={creative.name}
                                className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                                loading="lazy"
                              />
                            )}
                            
                            <div 
                              className={`absolute top-2.5 right-2.5 z-20 transition-opacity duration-150 ${
                                activeCreativeMenuId === creative.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                              }`}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveCreativeMenuId(activeCreativeMenuId === creative.id ? null : creative.id);
                                  setActiveFolderMenuId(null);
                                  setActiveListFolderMenuId(null);
                                  setActiveListCreativeMenuId(null);
                                }}
                                className={`w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm border flex items-center justify-center shadow-sm transition-colors ${
                                  activeCreativeMenuId === creative.id 
                                    ? 'border-primary text-primary bg-white' 
                                    : 'border-gray-200 text-gray-655 hover:bg-white'
                                }`}
                                title="Asset Actions"
                              >
                                <MoreVertical size={14} />
                              </button>
                              
                              {activeCreativeMenuId === creative.id && (
                                <>
                                  {/* Click-away blocker */}
                                  <div 
                                    className="fixed inset-0 z-10 cursor-default" 
                                    onClick={() => setActiveCreativeMenuId(null)} 
                                  />
                                  <div className="absolute right-0 top-full mt-1 bg-white border border-gray-250 rounded-xl shadow-xl py-1.5 z-20 w-32 text-left animate-scaleIn">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveCreativeMenuId(null);
                                        setMoveTargetItem({ id: creative.id, type: 'creative', name: creative.name });
                                        setMoveTargetSelectedId(creative.folderId);
                                      }}
                                      className="flex items-center gap-2 px-3 py-1.5 text-[12px] font-bold text-gray-700 hover:bg-gray-50 w-full text-left cursor-pointer transition-colors"
                                    >
                                      <ChevronRight size={13} />
                                      Move Asset
                                    </button>
                                    
                                    <div className="border-t border-gray-100 my-1" />

                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveCreativeMenuId(null);
                                        setDeleteTarget({ id: creative.id, name: creative.name, type: 'creative' });
                                      }}
                                      className="flex items-center gap-2 px-3 py-1.5 text-[12px] font-bold text-red-655 hover:bg-red-50 w-full text-left cursor-pointer transition-colors"
                                    >
                                      <Trash2 size={13} />
                                      Delete
                                    </button>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                                                  {/* BODY ZONE */}
                          <div className="flex flex-col gap-2 p-3 select-none text-left min-w-0">
                            <div className="flex items-start justify-between gap-2 w-full min-w-0">
                              <div className="min-w-0 text-left flex-1">
                                <h4 className="text-[13px] font-bold text-gray-800 leading-tight truncate pr-1 group-hover:text-primary transition-colors" title={creative.name}>
                                  {creative.name}
                                </h4>
                              </div>
                            </div>
                            
                            <div className="flex flex-col gap-0.5 text-[11px] text-gray-500 font-semibold min-w-0">
                              {/* Parent Folder */}
                              <div className="flex items-center gap-1.5 min-w-0">
                                <Folder size={11} className="text-primary shrink-0" fill="currentColor" fillOpacity={0.1} />
                                <span className="truncate flex-1" title={folders.find(f => f.id === creative.folderId)?.name || 'NADA (Root)'}>
                                  {folders.find(f => f.id === creative.folderId)?.name || 'NADA (Root)'}
                                </span>
                              </div>

                              {/* Email ID */}
                              <div className="text-[11px] text-gray-650 truncate font-semibold leading-tight pt-0.5 min-w-0" title={creative.uploadedByEmail}>
                                {creative.uploadedByEmail}
                              </div>

                              {/* Upload Date */}
                              <div className="text-[10px] text-gray-400 font-medium shrink-0 mt-0.5">
                                {creative.createdAt}
                              </div>
                            </div>
                          </div>

                          {/* FOOTER ZONE */}
                          <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3 bg-white shrink-0 mt-auto select-none">
                            <div className="flex flex-nowrap gap-1.5 w-full overflow-hidden">
                              {creative.tags.slice(0, 2).map((tag) => (
                                <span 
                                  key={tag}
                                  className="text-[11px] font-semibold bg-gray-50 text-[#475569] border border-gray-200/80 px-2.5 py-1 rounded-full leading-none shrink-0 truncate max-w-[90px]"
                                >
                                  {tag}
                                </span>
                              ))}
                              {creative.tags.length > 2 && (
                                <span className="text-[11px] font-semibold text-[#475569] bg-gray-50 border border-gray-200/80 px-2 py-1 rounded-full leading-none shrink-0">
                                  +{creative.tags.length - 2}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white border border-gray-100 rounded-xl p-12 text-center text-gray-400 text-[13px] shadow-sm">
                    No asset files found.
                  </div>
                )}
              </div>
            </div>
          ) : (
            
            /* --- LIST VIEW MODE --- */
            <div className="space-y-6">
              {currentFolderId !== null && (
                <div className="bg-white border border-gray-200 rounded-2xl p-5 text-left shadow-sm">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3.5 mb-3.5">
                    <h3 className="text-[15px] font-black text-gray-855 tracking-tight uppercase">Recent Files</h3>
                    
                    {/* Year Selection Dropdown */}
                    <div className="w-[90px]">
                      <CustomSingleSelect
                        value={selectedCalendarYear}
                        onChange={(val) => setSelectedCalendarYear(val)}
                        options={[
                          { value: '2026', label: '2026' },
                          { value: '2025', label: '2025' },
                          { value: '2024', label: '2024' }
                        ]}
                        size="sm"
                      />
                    </div>
                  </div>

                  {/* Month Tabs */}
                  <div className="flex items-center gap-6 overflow-x-auto no-scrollbar py-1 text-[13px] font-bold select-none">
                    {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(month => {
                      const isActive = selectedCalendarMonth.toLowerCase() === month.toLowerCase();
                      return (
                        <button
                          key={month}
                          type="button"
                          onClick={() => setSelectedCalendarMonth(month)}
                          className={`pb-1 transition-all whitespace-nowrap cursor-pointer ${
                            isActive 
                              ? 'text-primary font-extrabold border-b-2 border-primary' 
                              : 'text-gray-400 hover:text-gray-655 font-semibold'
                          }`}
                        >
                          {month}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm text-left">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border-spacing-0 text-[13px]">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-gray-400 font-extrabold uppercase text-[11px] tracking-wider">
                      <th className="py-3 px-4 w-10 text-center">
                        {/* Selector check indicator header */}
                      </th>
                      <th className="py-3 px-4 text-left">Name</th>
                      <th className="py-3 px-4 text-left">File Type</th>
                      <th className="py-3 px-4 text-left">File Size</th>
                      <th className="py-3 px-4 text-left">Created Date</th>
                      <th className="py-3 px-4 w-12 text-center"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Render Folders First */}
                    {filteredFolders.map(folder => {
                      const isSelected = selectedItemIds.includes(folder.id);
                      const colorConfig = folderColorClasses[folder.color] || folderColorClasses.blue;
                      return (
                        <tr 
                          key={folder.id}
                          onDoubleClick={() => setCurrentFolderId(folder.id)}
                          draggable={true}
                          onDragStart={(e) => {
                            e.dataTransfer.setData('text/plain', folder.id);
                            e.dataTransfer.setData('item-type', 'folder');
                          }}
                          onDragOver={(e) => {
                            e.preventDefault();
                            e.currentTarget.classList.add('bg-primary-container/30');
                          }}
                          onDragLeave={(e) => {
                            e.preventDefault();
                            e.currentTarget.classList.remove('bg-primary-container/30');
                          }}
                          onDrop={(e) => {
                            e.preventDefault();
                            e.currentTarget.classList.remove('bg-primary-container/30');
                            const itemId = e.dataTransfer.getData('text/plain');
                            const itemType = e.dataTransfer.getData('item-type') as 'folder' | 'creative';
                            if (itemId && itemType) {
                              moveItem(itemId, itemType, folder.id);
                            }
                          }}
                          className={`border-b border-gray-100 hover:bg-gray-50 transition-colors group cursor-pointer ${
                            isSelected ? 'bg-primary-container/20' : ''
                          }`}
                        >
                          <td className="py-3.5 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => toggleSelectItem(folder.id)}
                              className="text-gray-400 hover:text-primary"
                            >
                              {isSelected ? (
                                <CheckSquare size={16} className="text-primary" />
                              ) : (
                                <Square size={16} />
                              )}
                            </button>
                          </td>
                          <td className="py-3.5 px-4 font-bold text-gray-800">
                            <div className="flex items-center gap-3">
                              <span className={colorConfig.text}><Folder size={18} fill="currentColor" fillOpacity={0.15} /></span>
                              <span 
                                onClick={() => setCurrentFolderId(folder.id)}
                                className="hover:text-primary transition-colors"
                              >
                                {folder.name}
                              </span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-bold text-gray-400">Folder</td>
                          <td className="py-3.5 px-4 font-semibold text-gray-400">—</td>
                          <td className="py-3.5 px-4 font-bold text-gray-500">{folder.createdAt}</td>
                          <td className="py-3.5 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                            <div className="relative inline-block">
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveListFolderMenuId(activeListFolderMenuId === folder.id ? null : folder.id);
                                  setActiveFolderMenuId(null);
                                  setActiveCreativeMenuId(null);
                                  setActiveListCreativeMenuId(null);
                                }}
                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                                  activeListFolderMenuId === folder.id ? 'bg-gray-200 text-gray-800' : 'hover:bg-gray-200 text-gray-400'
                                }`}
                                title="Folder Actions"
                              >
                                <MoreVertical size={14} />
                              </button>
                              {activeListFolderMenuId === folder.id && (
                                <>
                                  {/* Click-away blocker */}
                                  <div 
                                    className="fixed inset-0 z-10 cursor-default" 
                                    onClick={() => setActiveListFolderMenuId(null)} 
                                  />
                                  <div className="absolute right-0 top-full mt-1 bg-white border border-gray-250 rounded-xl shadow-xl py-2 z-20 w-36 text-left animate-scaleIn">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setActiveListFolderMenuId(null);
                                        setMoveTargetItem({ id: folder.id, type: 'folder', name: folder.name });
                                        setMoveTargetSelectedId(folder.parentId);
                                      }}
                                      className="flex items-center gap-2 px-3 py-1.5 text-[12px] font-bold text-gray-700 hover:bg-gray-50 w-full text-left cursor-pointer transition-colors"
                                    >
                                      <ChevronRight size={13} />
                                      Move Folder
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => {
                                        setActiveListFolderMenuId(null);
                                        handleDownloadFolder(folder);
                                      }}
                                      className="flex items-center gap-2 px-3 py-1.5 text-[12px] font-bold text-primary hover:bg-primary-container w-full text-left cursor-pointer transition-colors"
                                    >
                                      <Upload size={13} className="rotate-180 text-primary" />
                                      Download Folder
                                    </button>

                                    <div className="border-t border-gray-100 my-1" />

                                    <button
                                      type="button"
                                      onClick={() => {
                                        setActiveListFolderMenuId(null);
                                        setDeleteTarget({ id: folder.id, name: folder.name, type: 'folder' });
                                      }}
                                      className="flex items-center gap-2 px-3 py-1.5 text-[12px] font-bold text-red-600 hover:bg-red-50 w-full text-left cursor-pointer transition-colors"
                                    >
                                      <Trash2 size={13} />
                                      Delete
                                    </button>
                                  </div>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}

                    {/* Render Files Next */}
                    {filteredCreatives.map(creative => {
                      const isSelected = selectedItemIds.includes(creative.id);
                      return (
                        <tr 
                          key={creative.id}
                          onClick={() => handleSelectCreative(creative)}
                          draggable={true}
                          onDragStart={(e) => {
                            e.dataTransfer.setData('text/plain', creative.id);
                            e.dataTransfer.setData('item-type', 'creative');
                          }}
                          className={`border-b border-gray-100 hover:bg-gray-50 transition-colors group cursor-pointer ${
                            isSelected ? 'bg-primary-container/20' : ''
                          }`}
                        >
                          <td className="py-3.5 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => toggleSelectItem(creative.id)}
                              className="text-gray-400 hover:text-primary"
                            >
                              {isSelected ? (
                                <CheckSquare size={16} className="text-primary" />
                              ) : (
                                <Square size={16} />
                              )}
                            </button>
                          </td>
                          <td className="py-3.5 px-4 font-bold text-gray-800">
                            <div className="flex items-center gap-3">
                              <span className="text-primary">
                                {creative.category === 'video' ? (
                                  <Video size={18} />
                                ) : (
                                  <FileText size={18} />
                                )}
                              </span>
                              <div className="flex flex-col text-left">
                                <span className="truncate max-w-[200px] lg:max-w-xs">{creative.name}</span>
                                <span className="text-[11px] text-gray-400 font-semibold mt-0.5">
                                  in {folders.find(f => f.id === creative.folderId)?.name || 'NADA (Root)'}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-bold text-gray-400 uppercase">{creative.fileExtension}</td>
                          <td className="py-3.5 px-4 font-bold text-gray-650">{creative.fileSize}</td>
                          <td className="py-3.5 px-4 font-bold text-gray-500">{creative.createdAt}</td>
                          <td className="py-3.5 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                            <div className="relative inline-block">
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveListCreativeMenuId(activeListCreativeMenuId === creative.id ? null : creative.id);
                                  setActiveFolderMenuId(null);
                                  setActiveCreativeMenuId(null);
                                  setActiveListFolderMenuId(null);
                                }}
                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                                  activeListCreativeMenuId === creative.id ? 'bg-gray-200 text-gray-800' : 'hover:bg-gray-200 text-gray-400'
                                }`}
                                title="Asset Actions"
                              >
                                <MoreVertical size={14} />
                              </button>
                              {activeListCreativeMenuId === creative.id && (
                                <>
                                  {/* Click-away blocker */}
                                  <div 
                                    className="fixed inset-0 z-10 cursor-default" 
                                    onClick={() => setActiveListCreativeMenuId(null)} 
                                  />
                                  <div className="absolute right-0 top-full mt-1 bg-white border border-gray-250 rounded-xl shadow-xl py-2 z-20 w-36 text-left animate-scaleIn">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveListCreativeMenuId(null);
                                        setMoveTargetItem({ id: creative.id, type: 'creative', name: creative.name });
                                        setMoveTargetSelectedId(creative.folderId);
                                      }}
                                      className="flex items-center gap-2 px-3 py-1.5 text-[12px] font-bold text-gray-700 hover:bg-gray-50 w-full text-left cursor-pointer transition-colors"
                                    >
                                      <ChevronRight size={13} />
                                      Move Asset
                                    </button>

                                    <div className="border-t border-gray-100 my-1" />

                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveListCreativeMenuId(null);
                                        setDeleteTarget({ id: creative.id, name: creative.name, type: 'creative' });
                                      }}
                                      className="flex items-center gap-2 px-3 py-1.5 text-[12px] font-bold text-red-650 hover:bg-red-50 w-full text-left cursor-pointer transition-colors"
                                    >
                                      <Trash2 size={13} />
                                      Delete
                                    </button>
                                  </div>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}

                    {filteredFolders.length === 0 && filteredCreatives.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-12 text-center text-gray-400 italic">
                          No items match the filters or search.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

          {/* 5. New UX: Invite dropzone mockup card at bottom */}
          <div 
            onClick={() => setIsUploadModalOpen(true)}
            className="mt-10 bg-white border-2 border-dashed border-gray-300 hover:border-primary-light rounded-2xl p-8 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-primary-container/10 transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-gray-50 group-hover:bg-primary-container text-gray-400 group-hover:text-primary flex items-center justify-center transition-colors">
              <Upload size={22} />
            </div>
            <h4 className="text-[14px] font-extrabold text-gray-800 group-hover:text-primary transition-colors">
              Drop creative files here or click to browse
            </h4>
            <p className="text-[12px] text-gray-400 font-semibold">
              Supports PNG, JPG, localized templates up to 50MB
            </p>
          </div>

        </div>

        {/* 6. Details Slide Panel Drawer */}
        <AnimatePresence>
          {selectedCreative && (
            <>
              {/* Drawer Backdrop */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => {
                  setSelectedCreative(null);
                  setIsFullscreenPreview(false);
                }}
                className="fixed inset-0 bg-transparent z-40"
              />
              
              {/* Drawer Container - Widened to max-w-[620px] to match Socionix */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ 
                  type: 'tween', 
                  ease: [0.34, 1.56, 0.64, 1], 
                  duration: 0.32 
                }}
                className="fixed top-0 right-0 bottom-0 w-full max-w-[620px] border-l border-border-default bg-white z-50 shadow-2xl flex flex-col font-sans text-left"
                role="dialog"
                aria-modal="true"
              >
                {/* Header - Fixed 64px to match Socionix */}
                <div className="h-[64px] px-6 flex items-center justify-between border-b border-border-default shrink-0 bg-white select-none">
                  <h2 className="text-[15px] font-semibold text-text-primary">Asset Details</h2>
                  <button 
                    onClick={() => {
                      setSelectedCreative(null);
                      setIsFullscreenPreview(false);
                    }}
                    className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-all focus:outline-none cursor-pointer text-text-secondary"
                    aria-label="Close panel"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Content scroll view */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 pb-24 custom-scrollbar">
                  
                  {/* Image container box */}
                  <div 
                    onClick={() => setIsFullscreenPreview(true)}
                    className="w-full rounded-2xl overflow-hidden bg-gray-150 border border-border-default relative group cursor-pointer aspect-[3/2] shadow-sm select-none"
                  >
                    <img 
                      src={selectedCreative.imageUrl} 
                      alt={selectedCreative.name}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                    
                    {/* Top right eye icon badge */}
                    <div className="absolute top-3 right-3 bg-black/30 backdrop-blur-sm hover:bg-black/45 text-white w-7.5 h-7.5 rounded-full flex items-center justify-center transition-colors">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4.5 h-4.5">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </div>

                    {/* Bottom right sparkles icon decoration */}
                    <div className="absolute bottom-3 right-3 text-white/80">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                        <path d="M9 1l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5zM19 12l1.25 3.125L23.375 16.375l-3.125 1.25L19 20.75l-1.25-3.125-3.125-1.25 3.125-1.25L19 12z" />
                      </svg>
                    </div>

                    {/* Full screen hover tooltip overlay */}
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/15 flex items-center justify-center transition-colors">
                      <div className="bg-slate-900/85 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                        View Full Screen
                      </div>
                    </div>
                  </div>

                  {/* File Details Card */}
                  <div className="bg-white border border-border-default rounded-[20px] p-6 shadow-sm space-y-4">
                    <h3 className="text-[13px] font-bold uppercase tracking-wider text-text-primary border-b border-border-default pb-3 flex items-center gap-2 select-none">
                      File Details
                    </h3>

                    {/* Details Table List */}
                    <div className="space-y-0.5 text-[12.5px]">
                      
                      {/* File Name Row */}
                      <div className="flex items-start justify-between py-3 border-b border-border-default">
                        <span className="font-semibold text-text-secondary w-28 shrink-0 pt-1">File Name</span>
                        {isEditingName ? (
                          <div className="flex-1 flex items-center gap-1.5 max-w-[280px]">
                            <input
                              type="text"
                              value={editNameValue}
                              onChange={(e) => setEditNameValue(e.target.value)}
                              className="bg-white border border-border-default rounded-lg px-2.5 py-1.5 text-[12.5px] font-semibold text-text-primary w-full focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary-light"
                              autoFocus
                              onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                            />
                            <button
                              type="button"
                              onClick={handleSaveName}
                              className="w-7 h-7 rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shrink-0 cursor-pointer shadow-sm"
                            >
                              <CheckCircle2 size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => setIsEditingName(false)}
                              className="w-7 h-7 rounded-lg border border-border-default hover:bg-slate-100 text-text-secondary flex items-center justify-center shrink-0 cursor-pointer"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ) : (
                          <div className="flex-1 flex items-center justify-between min-w-0 max-w-[280px]">
                            <span className="font-bold text-text-primary truncate mr-2">{selectedCreative.name}</span>
                            <button
                              onClick={() => {
                                setEditNameValue(selectedCreative.name);
                                setIsEditingName(true);
                              }}
                              className="text-text-tertiary hover:text-text-secondary transition-colors p-0.5 cursor-pointer"
                              title="Edit file name"
                            >
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5">
                                <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                              </svg>
                            </button>
                          </div>
                        )}
                      </div>

                      {/* File Type Row */}
                      <div className="flex items-center justify-between py-3 border-b border-border-default">
                        <span className="font-semibold text-text-secondary w-28 shrink-0">File Type</span>
                        <span className="font-bold text-text-primary text-right">{selectedCreative.fileExtension}</span>
                      </div>

                      {/* File Format Row */}
                      <div className="flex items-center justify-between py-3 border-b border-border-default">
                        <span className="font-semibold text-text-secondary w-28 shrink-0">File Format</span>
                        <span className="font-bold text-text-primary text-right">{selectedCreative.fileFormat}</span>
                      </div>

                      {/* Size Row */}
                      <div className="flex items-center justify-between py-3 border-b border-border-default">
                        <span className="font-semibold text-text-secondary w-28 shrink-0">Size</span>
                        <span className="font-bold text-text-primary text-right">{selectedCreative.fileSize}</span>
                      </div>

                      {/* Dimension Row */}
                      <div className="flex items-center justify-between py-3 border-b border-border-default">
                        <span className="font-semibold text-text-secondary w-28 shrink-0">Dimension</span>
                        <span className="font-bold text-text-primary text-right">{selectedCreative.dimension}</span>
                      </div>

                      {/* Tags Row */}
                      <div className="flex items-start justify-between py-3 border-b border-border-default">
                        <span className="font-semibold text-text-secondary w-28 shrink-0 pt-1.5">Tags</span>
                        {isEditingTags ? (
                          <div className="flex-1 flex items-center gap-1.5 max-w-[280px]">
                            <input
                              type="text"
                              value={editTagsValue}
                              onChange={(e) => setEditTagsValue(e.target.value)}
                              className="bg-white border border-border-default rounded-lg px-2.5 py-1.5 text-[12.5px] font-semibold text-text-primary w-full focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary-light"
                              placeholder="Comma separated tags..."
                              autoFocus
                              onKeyDown={(e) => e.key === 'Enter' && handleSaveTags()}
                            />
                            <button
                              type="button"
                              onClick={handleSaveTags}
                              className="w-7 h-7 rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shrink-0 cursor-pointer shadow-sm"
                            >
                              <CheckCircle2 size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => setIsEditingTags(false)}
                              className="w-7 h-7 rounded-lg border border-border-default hover:bg-slate-100 text-text-secondary flex items-center justify-center shrink-0 cursor-pointer"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ) : (
                          <div className="flex-1 flex items-start justify-between min-w-0 max-w-[280px]">
                            <div className="flex flex-wrap gap-1.5 justify-end pr-2 w-full">
                              {selectedCreative.tags.map(tag => (
                                <span 
                                  key={tag}
                                  className="text-[11px] font-bold bg-primary-container text-primary px-2.5 py-0.5 rounded-full"
                                >
                                  {tag}
                                </span>
                              ))}
                              {selectedCreative.tags.length === 0 && (
                                <span className="text-text-tertiary">No tags</span>
                              )}
                            </div>
                            <button
                              onClick={() => {
                                setEditTagsValue(selectedCreative.tags.join(', '));
                                setIsEditingTags(true);
                              }}
                              className="text-text-tertiary hover:text-text-secondary transition-colors p-0.5 mt-0.5 cursor-pointer shrink-0"
                              title="Edit tags"
                            >
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5">
                                <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                              </svg>
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Description Row */}
                      <div className="flex items-start justify-between py-3 border-b border-border-default">
                        <span className="font-semibold text-text-secondary w-28 shrink-0">Description</span>
                        <span className="font-bold text-text-primary flex-1 text-right break-words max-w-[280px]">
                          {selectedCreative.description || 'No description'}
                        </span>
                      </div>

                      {/* Monthly/Yearly Row */}
                      <div className="flex items-center justify-between py-3 border-b border-border-default">
                        <span className="font-semibold text-text-secondary w-28 shrink-0">Monthly/Yearly</span>
                        <span className="font-bold text-text-primary text-right">{selectedCreative.monthlyYearly}</span>
                      </div>

                      {/* Created At Row */}
                      <div className="flex items-center justify-between py-3 last:border-0">
                        <span className="font-semibold text-text-secondary w-28 shrink-0">Created At</span>
                        <span className="font-bold text-text-primary text-right">{selectedCreative.createdAt}</span>
                      </div>

                    </div>
                  </div>
                </div>

                {/* Sticky Action Bar - Matches Socionix 72px footer and styling */}
                <div className="absolute bottom-0 flex h-[72px] w-full items-center gap-3 border-t border-border-default bg-white px-6 py-3 z-10 shadow-[0_-4px_12px_rgba(0,0,0,0.03)] select-none">
                  <button
                    onClick={() => handleDownloadFile(selectedCreative)}
                    className="flex-1 flex items-center justify-center gap-2 rounded-full bg-primary text-white h-10 text-[13.5px] font-bold transition-all cursor-pointer shadow-sm active:scale-95"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download File
                  </button>
                  <button 
                    onClick={() => {
                      setDeleteTarget({ id: selectedCreative.id, name: selectedCreative.name, type: 'creative' });
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-text-secondary hover:text-red-650 hover:bg-red-50 border border-border-default transition-all cursor-pointer shrink-0"
                    title="Delete asset"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
                  </button>
                </div>
              </motion.div>

              {/* Fullscreen Image Preview Modal */}
              <AnimatePresence>
                {isFullscreenPreview && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md">
                    <button 
                      onClick={() => setIsFullscreenPreview(false)}
                      className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all cursor-pointer shadow-lg z-50"
                      title="Close fullscreen preview"
                    >
                      <X size={24} />
                    </button>
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      transition={{ type: 'spring', damping: 25 }}
                      className="relative max-w-[90%] max-h-[85%] select-none overflow-hidden rounded-xl border border-white/10 shadow-2xl bg-slate-900"
                    >
                      <img 
                        src={selectedCreative.imageUrl} 
                        alt={selectedCreative.name}
                        className="max-w-full max-h-[75vh] object-contain block"
                      />
                      <div className="p-4 bg-slate-950/90 text-left border-t border-white/5 flex items-center justify-between gap-5">
                        <div className="min-w-0">
                          <h4 className="text-white font-extrabold text-[14.5px] truncate">{selectedCreative.name}</h4>
                          <p className="text-[12px] text-gray-400 font-semibold mt-1">
                            {selectedCreative.dimension} • {selectedCreative.fileSize} • {selectedCreative.fileFormat}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDownloadFile(selectedCreative)}
                          className="h-10 px-5 bg-primary hover:bg-primary-dark text-white text-[13px] font-bold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-md"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                          </svg>
                          Download
                        </button>
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* 7. Modals */}

      {/* New Folder Modal */}
      {isFolderModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scaleIn text-left">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-[15.5px] font-extrabold text-gray-800">Create New Folder</h3>
              <button 
                onClick={() => setIsFolderModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={18} />
              </button>
            </div>
            
            <form onSubmit={handleCreateFolder} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="text-[11.5px] font-extrabold text-gray-500 uppercase tracking-wider block mb-1.5">Folder Name</label>
                  <input
                    type="text"
                    required
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    placeholder="e.g. Campaign Graphics"
                    className="w-full h-10 px-3 bg-white border border-gray-300 rounded-lg text-[13.5px] text-gray-850 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary shadow-sm"
                  />
                </div>

                <div>
                  <label className="text-[11.5px] font-extrabold text-gray-500 uppercase tracking-wider block mb-2">Folder Color Accent</label>
                  <div className="flex items-center gap-3">
                    {(['blue', 'emerald', 'purple', 'orange', 'rose'] as const).map(color => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setNewFolderColor(color)}
                        className={`w-8 h-8 rounded-full border border-white ring-2 transition-all cursor-pointer ${
                          newFolderColor === color ? 'ring-primary scale-110 shadow-sm' : 'ring-gray-150 hover:scale-105'
                        }`}
                        style={{ backgroundColor: color === 'blue' ? '#3B82F6' : color === 'emerald' ? '#10B981' : color === 'purple' ? '#8B5CF6' : color === 'orange' ? '#F97316' : '#F43F5E' }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsFolderModalOpen(false)}
                  className="h-10 px-4.5 border border-gray-300 text-gray-700 text-[13px] font-bold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 px-5 bg-primary hover:bg-primary-dark text-white text-[13px] font-bold rounded-lg transition-colors shadow-md animate-scaleIn"
                >
                              Create Folder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Upload Creative Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-gray-100 rounded-[20px] shadow-2xl w-full max-w-[480px] overflow-hidden animate-scaleIn text-left">
            {/* Header - No border-b to match Screenshot 2 */}
            <div className="px-6.5 pt-6 pb-2 flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-[#111827]">Upload File</h3>
              <button 
                onClick={() => setIsUploadModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer p-1"
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleUploadCreative} className="px-6.5 pb-6">
              {/* File selector box */}
              {!selectedUploadFile ? (
                <div 
                  onClick={() => {
                    const randomPreset = imagePresets[Math.floor(Math.random() * imagePresets.length)];
                    setSelectedUploadFile({ name: randomPreset.name + '.jpg', url: randomPreset.url });
                    setNewCreativeName(randomPreset.name);
                    setNewCreativeDesc(`Premium creative visual showcasing ${randomPreset.name}.`);
                    setNewCreativeTags('Automotive, Premium, Design');
                  }}
                  className="border border-primary/20 hover:border-primary-light rounded-lg py-3 flex items-center justify-center text-primary/60 hover:text-primary transition-all cursor-pointer font-medium text-[15px] gap-1.5 mb-4 bg-white"
                >
                  <Plus size={18} className="stroke-[2.5]" />
                  <span className="font-semibold">Add File</span>
                </div>
              ) : (
                <div className="border border-[#E2E8F0] rounded-lg p-3 flex items-center justify-between mb-4 bg-slate-50/50">
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={selectedUploadFile.url} className="w-10 h-10 object-cover rounded border border-gray-100" />
                    <div className="text-left min-w-0">
                      <div className="text-[13px] font-bold text-gray-800 truncate w-60" title={selectedUploadFile.name}>
                        {selectedUploadFile.name}
                      </div>
                      <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded mt-0.5 inline-block">
                        Ready to upload
                      </span>
                    </div>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => {
                      setSelectedUploadFile(null);
                      setNewCreativeName('');
                      setNewCreativeDesc('');
                      setNewCreativeTags('');
                    }} 
                    className="text-gray-400 hover:text-red-500 p-1 cursor-pointer transition-colors"
                  >
                    <X size={15} />
                  </button>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="text-[13px] font-semibold text-[#111827] block mb-1">File Name</label>
                  <input
                    type="text"
                    required
                    value={newCreativeName}
                    onChange={(e) => setNewCreativeName(e.target.value)}
                    placehold                    className="w-full h-[40px] px-3.5 bg-white border border-[#E2E8F0] focus:border-primary rounded-lg text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/10 shadow-sm transition-all"
                  />
                </div>

                <div>
                  <label className="text-[13px] font-semibold text-[#111827] block mb-1">Description</label>
                  <textarea
                    value={newCreativeDesc}
                    onChange={(e) => setNewCreativeDesc(e.target.value)}
                    placeholder="Description"
                    rows={3}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E2E8F0] focus:border-primary rounded-lg text-[14px] text-gray-855 focus:outline-none focus:ring-2 focus:ring-primary/10 shadow-sm transition-all resize-none"
                  />
                </div>

                <div>
                  <label className="text-[13px] font-semibold text-[#111827] block mb-1">Tags</label>
                  <input
                    type="text"
                    value={newCreativeTags}
                    onChange={(e) => setNewCreativeTags(e.target.value)}
                    placeholder="Enter Tags"
                    className="w-full h-[40px] px-3.5 bg-white border border-[#E2E8F0] focus:border-primary rounded-lg text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/10 shadow-sm transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[13px] font-semibold text-[#111827] block mb-1.5">Yearly Tags</label>
                    <CustomSingleSelect
                      value={uploadYear}
                      onChange={(val) => setUploadYear(val)}
                      options={[
                        { value: '2026', label: '2026' },
                        { value: '2025', label: '2025' },
                        { value: '2024', label: '2024' }
                      ]}
                    />
                  </div>
                  <div>
                    <label className="text-[13px] font-semibold text-[#111827] block mb-1.5">Monthly Tags</label>
                    <CustomSingleSelect
                      value={uploadMonth}
                      onChange={(val) => setUploadMonth(val)}
                      options={[
                        'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'
                      ].map(month => ({ value: month, label: month }))}
                    />
                  </div>
                </div>
              </div>

              {/* Action Button - Bottom Right */}
              <div className="flex items-center justify-end mt-6">
                <button
                  type="submit"
                  className="h-10 px-6 bg-primary hover:bg-primary-dark text-white text-[13.5px] font-semibold rounded-lg transition-all shadow-md active:scale-[0.98] cursor-pointer"
                >
                  Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Upload Multiple Files Modal */}
      {isUploadMultipleModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-gray-100 rounded-[20px] shadow-2xl w-full max-w-[480px] overflow-hidden animate-scaleIn text-left">
            {/* Header - No border-b to match Screenshot 3 */}
            <div className="px-6.5 pt-6 pb-2 flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-[#111827]">Upload Multiple Files</h3>
              <button 
                onClick={() => setIsUploadMultipleModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer p-1"
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleUploadMultipleCreatives} className="px-6.5 pb-6">
              {/* Blue container box */}
              <div className="bg-primary-container border border-primary/20 rounded-xl p-4.5 mb-4 text-left">
                <span className="text-[14px] font-bold text-[#111827] block mb-3">Primary Files</span>
                
                {!selectedMultipleFiles || selectedMultipleFiles.length === 0 ? (
                  <div 
                    onClick={() => {
                      setSelectedMultipleFiles([
                        { name: 'chevrolet-silverado.jpg', url: imagePresets[0].url },
                        { name: 'motorcycle-sport.jpg', url: imagePresets[2].url },
                        { name: 'grey-sedan.jpg', url: imagePresets[1].url }
                      ]);
                    }}
                    className="bg-white border-2 border-dashed border-primary/20 rounded-lg py-6 flex items-center justify-center text-primary/60 hover:text-primary hover:border-primary-light hover:bg-primary-container/10 transition-all cursor-pointer font-medium text-[15px] gap-1.5"
                  >
                    <Plus size={18} className="stroke-[2.5]" />
                    <span className="font-semibold">Add File</span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {selectedMultipleFiles.map((file, idx) => (
                      <div key={idx} className="bg-white border border-[#E2E8F0] rounded-lg p-2.5 flex items-center justify-between shadow-xs">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img src={file.url} className="w-8 h-8 object-cover rounded border border-gray-100" />
                          <span className="text-[13px] font-semibold text-gray-800 truncate max-w-[240px]" title={file.name}>
                            {file.name}
                          </span>
                        </div>
                        <button 
                          type="button" 
                          onClick={() => setSelectedMultipleFiles(prev => prev.filter((_, i) => i !== idx))} 
                          className="text-gray-400 hover:text-red-500 p-1 cursor-pointer transition-colors"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                    <button 
                      type="button"
                      onClick={() => setSelectedMultipleFiles([])}
                      className="text-[12px] font-bold text-primary hover:text-primary-dark pt-1.5 cursor-pointer block text-left transition-colors"
                    >
                      Clear All
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[13px] font-semibold text-[#111827] block mb-1.5">Yearly Tags</label>
                    <CustomSingleSelect
                      value={uploadYear}
                      onChange={(val) => setUploadYear(val)}
                      options={[
                        { value: '2026', label: '2026' },
                        { value: '2025', label: '2025' },
                        { value: '2024', label: '2024' }
                      ]}
                    />
                  </div>
                  <div>
                    <label className="text-[13px] font-semibold text-[#111827] block mb-1.5">Monthly Tags</label>
                    <CustomSingleSelect
                      value={uploadMonth}
                      onChange={(val) => setUploadMonth(val)}
                      options={[
                        'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'
                      ].map(month => ({ value: month, label: month }))}
                    />
                  </div>
                </div>
              </div>

              {/* Action Button - Bottom Left */}
              <div className="flex items-center justify-start mt-6">
                <button
                  type="submit"
                  className="h-10 px-6 bg-primary hover:bg-primary-dark text-white text-[13.5px] font-semibold rounded-lg transition-all shadow-md active:scale-[0.98] cursor-pointer"
                >
                  Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* "Move to..." Directory Browser Modal Dialog */}
      {moveTargetItem && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scaleIn text-left">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-[15.5px] font-extrabold text-gray-800">
                Move {moveTargetItem.type === 'folder' ? 'Folder' : 'Asset'}
              </h3>
              <button 
                onClick={() => setMoveTargetItem(null)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            
            <div className="p-6 text-slate-700">
              <p className="text-[12.5px] text-gray-500 mb-4">
                Select target destination folder for <strong className="text-gray-800">"{moveTargetItem.name}"</strong>:
              </p>
              
              <div className="border border-gray-200 rounded-xl p-3 bg-gray-50 max-h-60 overflow-y-auto custom-scrollbar text-[13px] font-semibold space-y-1">
                {/* Root Directory Node Option */}
                <div 
                  onClick={() => setMoveTargetSelectedId(null)}
                  className={`flex items-center justify-between px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                    moveTargetSelectedId === null 
                      ? 'bg-primary-container text-primary font-bold' 
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Folder size={14} className={moveTargetSelectedId === null ? 'text-primary' : 'text-gray-400'} fill="currentColor" fillOpacity={0.1} />
                    <span>NADA (Root)</span>
                  </div>
                  {moveTargetSelectedId === null && (
                    <CheckCircle2 size={15} className="text-primary" />
                  )}
                </div>
                
                {/* Nested Tree Options */}
                <div className="pl-3.5 border-l border-gray-150 ml-3.5 mt-1">
                  {renderMoveTargetNodes(null)}
                </div>
              </div>
              
              <div className="flex items-center justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setMoveTargetItem(null)}
                  className="h-10 px-4.5 border border-gray-300 text-gray-700 text-[13px] font-bold rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    moveItem(moveTargetItem.id, moveTargetItem.type, moveTargetSelectedId);
                    setMoveTargetItem(null);
                  }}
                  className="h-10 px-5 bg-primary hover:bg-primary-dark text-white text-[13px] font-bold rounded-lg transition-colors shadow-md cursor-pointer"
                >
                  Move Here
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full-screen drag-and-drop overlay indicator */}
      {isDraggingWindowFiles && (
        <div className="fixed inset-0 bg-primary/10 backdrop-blur-md border-[4px] border-dashed border-primary z-50 flex flex-col items-center justify-center pointer-events-none animate-fadeIn">
          <div className="bg-white/90 shadow-2xl rounded-2xl p-8 flex flex-col items-center gap-4 border border-primary/20 max-w-sm text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary-container text-primary flex items-center justify-center animate-bounce">
              <Upload size={32} />
            </div>
            <h3 className="text-[18px] font-black text-gray-800 tracking-tight">Drop files to upload to BAM</h3>
            <p className="text-[12.5px] text-gray-500 font-semibold leading-relaxed">
              Drop one or multiple images/files here to select folders and upload immediately.
            </p>
          </div>
        </div>
      )}

      {/* Drag Upload Modal Popup */}
      {isDragUploadModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-gray-100 rounded-[24px] shadow-2xl w-full max-w-[520px] overflow-hidden animate-scaleIn text-left flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="px-6.5 pt-6 pb-2.5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary-container text-primary flex items-center justify-center">
                  <Upload size={16} />
                </div>
                <h3 className="text-[18px] font-bold text-[#111827]">Add Dragged Assets</h3>
              </div>
              <button 
                onClick={() => {
                  // Revoke object URLs
                  draggedFiles.forEach(file => {
                    if (file.url.startsWith('blob:')) {
                      URL.revokeObjectURL(file.url);
                    }
                  });
                  setIsDragUploadModalOpen(false);
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer p-1"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="px-6.5 pb-6 overflow-y-auto custom-scrollbar flex-1 space-y-5">
              
              {/* Files Preview list */}
              <div className="bg-primary-container/20 border border-primary/10 rounded-xl p-4 text-left">
                <span className="text-[12.5px] font-extrabold text-gray-400 uppercase tracking-wider block mb-3">
                  Dropped Files ({draggedFiles.length})
                </span>
                
                <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar pr-1">
                  {draggedFiles.map((file, idx) => (
                    <div key={idx} className="bg-white border border-gray-200/60 rounded-xl p-2.5 flex items-center justify-between shadow-xs animate-slideUp">
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        {file.file.type.startsWith('image/') ? (
                          <img src={file.url} className="w-10 h-10 object-cover rounded-lg border border-gray-100 shrink-0" />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-primary border border-gray-100 shrink-0">
                            <FileText size={18} />
                          </div>
                        )}
                        <div className="text-left min-w-0 flex-1 pr-2">
                          <input
                            type="text"
                            value={file.name}
                            onChange={(e) => {
                              const newName = e.target.value;
                              setDraggedFiles(prev => prev.map((item, i) => i === idx ? { ...item, name: newName } : item));
                            }}
                            className="text-[13px] font-bold text-gray-800 bg-transparent hover:bg-gray-50 focus:bg-white focus:ring-1 focus:ring-primary border border-transparent focus:border-primary rounded px-1 -mx-1 w-full focus:outline-none transition-all"
                            title="Click to rename asset"
                          />
                          <span className="text-[10.5px] text-gray-400 font-semibold block mt-0.5">{file.size}</span>
                        </div>
                      </div>
                      <button 
                        type="button" 
                        onClick={() => {
                          if (file.url.startsWith('blob:')) {
                            URL.revokeObjectURL(file.url);
                          }
                          setDraggedFiles(prev => prev.filter((_, i) => i !== idx));
                          if (draggedFiles.length <= 1) {
                            setIsDragUploadModalOpen(false);
                          }
                        }} 
                        className="text-gray-450 hover:text-red-500 p-1 cursor-pointer transition-colors"
                        title="Remove file"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add more files area */}
                <div className="mt-3.5 border border-dashed border-primary/20 hover:border-primary/50 rounded-xl p-2.5 flex flex-col items-center justify-center bg-white/65 hover:bg-white transition-all cursor-pointer relative shadow-xs">
                  <input
                    type="file"
                    multiple
                    accept="image/*,video/*,application/pdf"
                    onChange={(e) => {
                      if (e.target.files) {
                        const files = Array.from(e.target.files) as File[];
                        const processed = processFiles(files);
                        setDraggedFiles(prev => [...prev, ...processed]);
                      }
                    }}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="flex items-center gap-1.5 text-gray-500 hover:text-primary">
                    <Plus size={15} className="text-primary animate-pulse" />
                    <span className="text-[12px] font-bold">Add more files...</span>
                  </div>
                </div>
              </div>
              
              {/* Add folder options selector */}
              <div className="space-y-3.5">
                <label className="text-[12.5px] font-extrabold text-gray-400 uppercase tracking-wider block mb-1">
                  Destination Directory
                </label>
                
                {/* Mode tabs */}
                <div className="flex border border-gray-200 rounded-xl p-1 bg-gray-50/50">
                  <button
                    type="button"
                    onClick={() => setDragUploadMode('existing')}
                    className={`flex-1 py-2 text-center text-[12.5px] font-extrabold rounded-lg cursor-pointer transition-all ${
                      dragUploadMode === 'existing' 
                        ? 'bg-white text-primary shadow-sm border border-gray-100' 
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    Add to Existing Folder
                  </button>
                  <button
                    type="button"
                    onClick={() => setDragUploadMode('new')}
                    className={`flex-1 py-2 text-center text-[12.5px] font-extrabold rounded-lg cursor-pointer transition-all ${
                      dragUploadMode === 'new' 
                        ? 'bg-white text-primary shadow-sm border border-gray-100' 
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    Create New Folder
                  </button>
                </div>
                
                {dragUploadMode === 'existing' ? (
                  <div>
                    <label className="text-[12px] font-bold text-gray-500 block mb-1.5">Select Folder</label>
                    <CustomSingleSelect
                      value={dragUploadTargetFolderId || ''}
                      onChange={(val) => setDragUploadTargetFolderId(val || null)}
                      options={[
                        { value: '', label: 'NADA (Root Directory)' },
                        ...folders.map(f => ({
                          value: f.id,
                          label: getFolderPath(f.id)
                        }))
                      ]}
                    />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="text-[12px] font-bold text-gray-500 block mb-1.5">New Folder Name</label>
                      <input
                        type="text"
                        required
                        value={dragUploadNewFolderName}
                        onChange={(e) => setDragUploadNewFolderName(e.target.value)}
                        placeholder="e.g. Social Media Assets"
                        className="w-full h-11 px-3.5 bg-white border border-[#E2E8F0] focus:border-primary rounded-xl text-[13.5px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/10 shadow-sm font-semibold"
                      />
                    </div>
                    
                    <div>
                      <label className="text-[12px] font-bold text-gray-505 block mb-2">Folder Color Accent</label>
                      <div className="flex items-center gap-3">
                        {(['blue', 'emerald', 'purple', 'orange', 'rose'] as const).map(color => (
                          <button
                            key={color}
                            type="button"
                            onClick={() => setDragUploadNewFolderColor(color)}
                            className={`w-8.5 h-8.5 rounded-full border border-white ring-2 transition-all cursor-pointer ${
                              dragUploadNewFolderColor === color ? 'ring-primary scale-110 shadow-sm' : 'ring-gray-150 hover:scale-105'
                            }`}
                            style={{ backgroundColor: color === 'blue' ? '#3B82F6' : color === 'emerald' ? '#10B981' : color === 'purple' ? '#8B5CF6' : color === 'orange' ? '#F97316' : '#F43F5E' }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Tag parameters defaults */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[12px] font-bold text-gray-500 block mb-1.5">Yearly Tags</label>
                  <CustomSingleSelect
                    value={uploadYear}
                    onChange={(val) => setUploadYear(val)}
                    options={[
                      { value: '2026', label: '2026' },
                      { value: '2025', label: '2025' },
                      { value: '2024', label: '2024' }
                    ]}
                  />
                </div>
                <div>
                  <label className="text-[12px] font-bold text-gray-500 block mb-1.5">Monthly Tags</label>
                  <CustomSingleSelect
                    value={uploadMonth}
                    onChange={(val) => setUploadMonth(val)}
                    options={[
                      'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'
                    ].map(month => ({ value: month, label: month }))}
                  />
                </div>
              </div>
            </div>
            
            {/* Footer buttons */}
            <div className="px-6.5 py-4.5 bg-gray-50 border-t border-gray-150 flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  draggedFiles.forEach(file => {
                    if (file.url.startsWith('blob:')) {
                      URL.revokeObjectURL(file.url);
                    }
                  });
                  setIsDragUploadModalOpen(false);
                }}
                className="h-10 px-4.5 border border-gray-300 text-gray-700 text-[13px] font-bold rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDragUploadSubmit}
                className="h-10 px-5 bg-primary hover:bg-primary-dark text-white text-[13px] font-bold rounded-lg transition-colors shadow-md cursor-pointer flex items-center gap-1.5"
              >
                <Upload size={14} />
                Upload & Place
              </button>
            </div>
            
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal Popup */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-scaleIn text-left p-6 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-500 mb-4 animate-bounce">
              <Trash2 className="w-6 h-6" />
            </div>

            <h3 className="text-[17px] font-bold text-gray-800 mb-2">Delete {deleteTarget.type === 'folder' ? 'Folder' : deleteTarget.type === 'bulk' ? 'Selected Items' : 'Asset'}?</h3>
            <p className="text-[13px] text-gray-500 mb-6 leading-relaxed">
              Are you sure you want to delete <span className="font-semibold text-gray-700">"{deleteTarget.name}"</span>? 
              {deleteTarget.type === 'folder' && " All nested folders and assets inside it will also be deleted."}
              {deleteTarget.type === 'bulk' && " All selected folders and assets will be permanently removed."} 
              This action cannot be undone.
            </p>

            <div className="flex w-full gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="flex-1 h-10 border border-gray-300 text-gray-700 text-[13px] font-bold rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (deleteTarget.type === 'folder') {
                    handleDeleteFolder(deleteTarget.id);
                  } else if (deleteTarget.type === 'creative') {
                    handleDeleteCreative(deleteTarget.id);
                  } else if (deleteTarget.type === 'bulk') {
                    handleBulkDelete();
                  }
                  setDeleteTarget(null);
                }}
                className="flex-1 h-10 bg-red-500 hover:bg-red-650 text-white text-[13px] font-bold rounded-lg transition-colors shadow-md cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
