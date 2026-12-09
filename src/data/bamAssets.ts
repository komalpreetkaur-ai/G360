export interface BamFolder {
  id: string;
  name: string;
  parentId: string | null;
  createdAt: string;
  color: 'blue' | 'emerald' | 'purple' | 'orange' | 'rose';
}

export interface BamCreative {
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

export const BAM_IMAGE_PRESETS = [
  { name: 'Chevrolet Silverado (Truck)', url: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800' },
  { name: 'Grey Honda Sedan (Car)', url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800' },
  { name: 'Red/Black Sport Bike (Motorcycle)', url: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800' },
  { name: 'Modern Interior Cabin (Steering Wheel)', url: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800' },
  { name: 'Red Off-Road SUV', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800' },
  { name: 'Blue Electric Sedan', url: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800' },
];

export const BAM_INITIAL_FOLDERS: BamFolder[] = [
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
];

export const BAM_INITIAL_CREATIVES: BamCreative[] = [
  {
    id: 'c1',
    name: 'Cheverolet image',
    folderId: null,
    imageUrl: BAM_IMAGE_PRESETS[0].url,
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
    imageUrl: BAM_IMAGE_PRESETS[1].url,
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
    imageUrl: BAM_IMAGE_PRESETS[2].url,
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
    imageUrl: BAM_IMAGE_PRESETS[3].url,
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
];
