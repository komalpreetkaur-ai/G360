import { Post } from './types';

// Helper to generate a date relative to today to prevent mock posts from expiring
const getRelativeDateString = (daysAgo: number, timeStr: string) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${mm}/${dd}/${yyyy}, ${timeStr}`;
};

export const mockPosts: Post[] = [
  {
    id: 'draft-saved-post',
    accountName: 'Draft Campaign',
    date: getRelativeDateString(0, '10:30 AM'),
    type: 'IMAGE',
    platform: 'instagram',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800',
    caption: 'This is a sample post saved as a draft. It shows the DRAFT tag exclusively.',
    hashtags: ['#Campaign', '#Draft'],
    outletsCount: 1,
    category: 'Brands',
    postedBy: 'Super Admin',
    status: 'Draft',
    publishedCount: 0,
    totalCount: 1,
    reach: '11.4K',
    er: '2.9%',
    isClone: false,
    outlets: [
      {
        id: 'do-1',
        name: 'Kin Automotive Wynwood',
        time: getRelativeDateString(0, '10:31 AM'),
        code: 'U12382',
        zone: 'SOUTH',
        region: 'FLORIDA',
        city: 'MIAMI',
        status: 'Pending',
        platform: 'instagram'
      }
    ]
  },
  {
    id: 'draft-duplicated-post',
    accountName: 'Publishing Progress (Copy)',
    date: getRelativeDateString(0, '10:15 AM'),
    type: 'IMAGE',
    platform: 'instagram',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800',
    caption: 'Following the media launch of the ADV 390 in Bangalore, we collaborated with an FMSCI-promoted event. This is a duplicated copy of the campaign.',
    hashtags: ['#KTMAdventure', '#ADV390', '#Duplicate'],
    outletsCount: 10,
    category: 'Brands',
    postedBy: 'Super Admin',
    status: 'Draft',
    publishedCount: 0,
    totalCount: 10,
    reach: '15.1K',
    er: '3.6%',
    isClone: true,
    outlets: [
      {
        id: 'do-2-1',
        name: 'Kin Automotive Wynwood',
        time: getRelativeDateString(0, '10:16 AM'),
        code: 'U12382',
        zone: 'SOUTH',
        region: 'FLORIDA',
        city: 'MIAMI',
        status: 'Pending',
        platform: 'instagram'
      }
    ]
  },
  {
    id: 'new-process-post',
    accountName: 'Publishing Progress',
    date: getRelativeDateString(0, '11:45 AM'),
    type: 'IMAGE',
    platform: 'instagram',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800',
    caption: 'Following the media launch of the ADV 390 in Bangalore, we collaborated with an FMSCI-promoted event. This card highlights the active multi-outlet publishing process (5 Approved, 2 Pending, 3 Rejected).',
    hashtags: ['#KTMAdventure', '#ADV390', '#Publishing'],
    outletsCount: 10,
    category: 'Brands',
    postedBy: 'Super Admin',
    status: 'Published',
    publishedCount: 5,
    totalCount: 10,
    reach: '15.1K',
    er: '3.6%',
    outlets: [
      {
        id: 'new-o1',
        name: 'Kin Automotive Wynwood',
        time: getRelativeDateString(0, '11:46 AM'),
        code: 'U12382',
        zone: 'SOUTH',
        region: 'FLORIDA',
        city: 'MIAMI',
        status: 'Published',
        platform: 'instagram'
      },
      {
        id: 'new-o2',
        name: 'Kin Automotive Allentown',
        time: getRelativeDateString(0, '11:46 AM'),
        code: 'C12382',
        zone: 'NORTH',
        region: 'PENNSYLVANIA',
        city: 'ALLENTOWN',
        status: 'Published',
        platform: 'instagram'
      },
      {
        id: 'new-o3',
        name: 'Highway Motor Lincoln Park',
        time: getRelativeDateString(0, '11:46 AM'),
        code: 'C12426',
        zone: 'WEST',
        region: 'MICHIGAN',
        city: 'LINCOLN PARK',
        status: 'Published',
        platform: 'instagram'
      },
      {
        id: 'new-o4',
        name: 'Highway Motors Mesa',
        time: getRelativeDateString(0, '11:46 AM'),
        code: 'A12426',
        zone: 'SOUTH',
        region: 'ARIZONA',
        city: 'MESA',
        status: 'Published',
        platform: 'instagram'
      },
      {
        id: 'new-o5',
        name: 'North Automotive Ballantyne',
        time: getRelativeDateString(0, '11:46 AM'),
        code: 'J12162',
        zone: 'EAST',
        region: 'NORTH CAROLINA',
        city: 'BALLANTYNE',
        status: 'Published',
        platform: 'instagram'
      },
      {
        id: 'new-o6',
        name: 'Vegas Motor Midtown',
        time: getRelativeDateString(0, '11:46 AM'),
        code: 'C12746',
        zone: 'SOUTH',
        region: 'NEVADA',
        city: 'MIDTOWN',
        status: 'Pending',
        platform: 'instagram'
      },
      {
        id: 'new-o7',
        name: 'Metro Auto Center',
        time: getRelativeDateString(0, '11:46 AM'),
        code: 'M12999',
        zone: 'NORTH',
        region: 'NEW YORK',
        city: 'NEW YORK',
        status: 'Pending',
        platform: 'instagram'
      },
      {
        id: 'new-o8',
        name: 'Bay Area Automotive',
        time: getRelativeDateString(0, '11:46 AM'),
        code: 'B99342',
        zone: 'WEST',
        region: 'CALIFORNIA',
        city: 'SAN FRANCISCO',
        status: 'Rejected',
        platform: 'instagram'
      },
      {
        id: 'new-o9',
        name: 'Dallas Wheels Outlet',
        time: getRelativeDateString(0, '11:46 AM'),
        code: 'D88231',
        zone: 'SOUTH',
        region: 'TEXAS',
        city: 'DALLAS',
        status: 'Rejected',
        platform: 'instagram'
      },
      {
        id: 'new-o10',
        name: 'Pacific Coast Motors',
        time: getRelativeDateString(0, '11:46 AM'),
        code: 'P77341',
        zone: 'WEST',
        region: 'OREGON',
        city: 'PORTLAND',
        status: 'Rejected',
        platform: 'instagram'
      }
    ]
  },
  {
    id: '1',
    accountName: 'Socionix',
    date: getRelativeDateString(2, '04:32 PM'),
    type: 'CAROUSEL',
    platform: 'instagram',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1588698505501-c30f40ced050?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1558980838-8fa19fcb1d28?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800'
    ],
    caption: 'Following the media launch of the ADV 390 in Bangalore, we collaborated with an FMSCI-promoted Enduro cross racing event that brought together biking enthusiasts. The event witnessed 100+ test rides, generating strong awareness. Riders shared highly positive feedback.',
    hashtags: ['#KTMAdventure', '#ADV390', '#ReadyToRace', '#EnduroExperience', '#RideTheExtreme'],
    outletsCount: 10,
    category: 'Brands',
    postedBy: 'Super Admin',
    status: 'Published',
    publishedCount: 5,
    totalCount: 10,
    reach: '24.8K',
    er: '4.2%',
    outlets: [
      {
        id: 'o1',
        name: 'Kin Automotive Wynwood',
        time: getRelativeDateString(2, '04:35 PM'),
        code: 'U12382',
        zone: 'SOUTH',
        region: 'FLORIDA',
        city: 'MIAMI',
        status: 'Published',
        platform: 'instagram'
      },
      {
        id: 'o1-2',
        name: 'Kin Automotive Allentown',
        time: getRelativeDateString(2, '04:35 PM'),
        code: 'C12382',
        zone: 'NORTH',
        region: 'PENNSYLVANIA',
        city: 'ALLENTOWN',
        status: 'Published',
        platform: 'instagram'
      },
      {
        id: 'o1-3',
        name: 'Highway Motor Lincoln Park',
        time: getRelativeDateString(2, '04:35 PM'),
        code: 'C12426',
        zone: 'WEST',
        region: 'MICHIGAN',
        city: 'LINCOLN PARK',
        status: 'Published',
        platform: 'instagram'
      },
      {
        id: 'o1-4',
        name: 'Highway Motors Mesa',
        time: getRelativeDateString(2, '04:35 PM'),
        code: 'A12426',
        zone: 'SOUTH',
        region: 'ARIZONA',
        city: 'MESA',
        status: 'Published',
        platform: 'instagram'
      },
      {
        id: 'o1-5',
        name: 'North Automotive Ballantyne',
        time: getRelativeDateString(2, '04:35 PM'),
        code: 'J12162',
        zone: 'EAST',
        region: 'NORTH CAROLINA',
        city: 'BALLANTYNE',
        status: 'Published',
        platform: 'instagram'
      },
      {
        id: 'o1-6',
        name: 'Vegas Motor Midtown',
        time: getRelativeDateString(2, '04:35 PM'),
        code: 'C12746',
        zone: 'SOUTH',
        region: 'NEVADA',
        city: 'MIDTOWN',
        status: 'Pending',
        platform: 'instagram'
      },
      {
        id: 'o1-7',
        name: 'Metro Auto Center',
        time: getRelativeDateString(2, '04:35 PM'),
        code: 'M12999',
        zone: 'NORTH',
        region: 'NEW YORK',
        city: 'NEW YORK',
        status: 'Pending',
        platform: 'instagram'
      },
      {
        id: 'o1-8',
        name: 'Bay Area Automotive',
        time: getRelativeDateString(2, '04:35 PM'),
        code: 'B99342',
        zone: 'WEST',
        region: 'CALIFORNIA',
        city: 'SAN FRANCISCO',
        status: 'Rejected',
        platform: 'instagram'
      },
      {
        id: 'o1-9',
        name: 'Dallas Wheels Outlet',
        time: getRelativeDateString(2, '04:35 PM'),
        code: 'D88231',
        zone: 'SOUTH',
        region: 'TEXAS',
        city: 'DALLAS',
        status: 'Rejected',
        platform: 'instagram'
      },
      {
        id: 'o1-10',
        name: 'Pacific Coast Motors',
        time: getRelativeDateString(2, '04:35 PM'),
        code: 'P77341',
        zone: 'WEST',
        region: 'OREGON',
        city: 'PORTLAND',
        status: 'Rejected',
        platform: 'instagram'
      }
    ]
  },
  {
    id: '2',
    accountName: 'Meet Socionix',
    date: getRelativeDateString(3, '03:48 PM'),
    type: 'CAROUSEL',
    platform: 'instagram',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1525609004556-c46c7d6cf0a3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800'
    ],
    caption: 'Following the media launch of the ADV 390 in Bangalore, we collaborated with an FMSCI-promoted event.',
    hashtags: ['#KTMAdventure', '#ADV390'],
    outletsCount: 1,
    category: 'Brands',
    postedBy: 'giriraj',
    status: 'Pending',
    publishedCount: 0,
    totalCount: 1,
    reach: '19.2K',
    er: '3.8%',
    outlets: [
      {
        id: 'o2',
        name: 'North Automotive Westwood',
        time: getRelativeDateString(3, '03:50 PM'),
        code: 'N12162',
        zone: 'WEST',
        region: 'CALIFORNIA',
        city: 'LOS ANGELES',
        status: 'Pending',
        platform: 'instagram'
      }
    ]
  },
  {
    id: '3',
    accountName: 'Socionix',
    date: getRelativeDateString(3, '03:35 PM'),
    type: 'IMAGE',
    platform: 'instagram',
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=800',
    caption: 'Following the media launch of the ADV 390 in Bangalore, we collaborated with an FMSCI-promoted event.',
    hashtags: ['#KTMAdventure'],
    outletsCount: 1,
    category: 'Brands',
    postedBy: 'giriraj',
    status: 'Published',
    publishedCount: 1,
    totalCount: 1,
    reach: '18.3K',
    er: '3.1%',
    outlets: []
  },
  {
    id: '4',
    accountName: 'Socionix Motors',
    date: getRelativeDateString(0, '11:20 AM'),
    type: 'VIDEO',
    platform: 'facebook',
    image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=800',
    caption: 'Experience the thrill of the new test track with our latest performance exhaust system. Turn up the volume! 🔊',
    hashtags: ['#Performance', '#TestTrack', '#LoudPipes'],
    outletsCount: 5,
    category: 'AGL',
    postedBy: 'admin',
    status: 'Published',
    publishedCount: 5,
    totalCount: 5,
    reach: '32.5K',
    er: '5.4%',
    outlets: []
  },
  {
    id: '7',
    accountName: 'Socionix Life',
    date: getRelativeDateString(-1, '04:30 PM'),
    type: 'REEL',
    platform: 'instagram',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=800',
    caption: 'Behind the scenes at our latest photoshoot! 🎬✨ Watch the magic unfold as our team creates the perfect summer campaign.',
    hashtags: ['#BehindTheScenes', '#Photoshoot', '#SummerVibes', '#TeamWork'],
    outletsCount: 1,
    category: 'Brands',
    postedBy: 'sarah',
    status: 'Published',
    publishedCount: 1,
    totalCount: 1,
    reach: '41.2K',
    er: '6.8%',
    outlets: []
  },
  {
    id: '8',
    accountName: 'Socionix Daily',
    date: getRelativeDateString(-2, '10:15 AM'),
    type: 'STORY',
    platform: 'instagram',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
    caption: 'Flash sale starting in 1 hour! Swipe up to save 50% on all accessories.',
    hashtags: ['#FlashSale', '#Discounts', '#ShopNow'],
    outletsCount: 1,
    category: 'Dealer',
    postedBy: 'admin',
    status: 'Pending',
    publishedCount: 0,
    totalCount: 1,
    reach: '16.4K',
    er: '3.5%',
    outlets: [
      {
        id: 'o8',
        name: 'Vegas Motor Midtown',
        time: getRelativeDateString(-2, '10:20 AM'),
        code: 'V12746',
        zone: 'WEST',
        region: 'CALIFORNIA',
        city: 'LAS VEGAS',
        status: 'Pending',
        platform: 'instagram'
      }
    ]
  },
  {
    id: '9',
    accountName: 'Socionix Design',
    date: getRelativeDateString(1, '02:00 PM'),
    type: 'COVER_IMAGE',
    platform: 'facebook',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200',
    caption: 'Welcome to our new official Facebook page style.',
    hashtags: ['#NewLook', '#Design', '#Update'],
    outletsCount: 1,
    category: 'AGL',
    postedBy: 'marketing_team',
    status: 'Published',
    publishedCount: 1,
    totalCount: 1,
    reach: '12.0K',
    er: '2.4%',
    outlets: []
  },
  {
    id: 'editor-pending-1',
    accountName: 'Socionix Corporate',
    date: getRelativeDateString(1, '09:30 AM'),
    type: 'IMAGE',
    platform: 'facebook',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800',
    caption: 'We are thrilled to announce our new dealership partnership in Chicago! Read the full press release to see how we are expanding our coverage.',
    hashtags: ['#Partnership', '#Chicago', '#Expansion', '#B2B'],
    outletsCount: 4,
    category: 'AGL',
    postedBy: 'Editor',
    status: 'Pending',
    publishedCount: 0,
    totalCount: 4,
    reach: '21.0K',
    er: '4.0%',
    outlets: [
      {
        id: 'o-editor-1',
        name: 'North Automotive Ballantyne - J12162',
        time: getRelativeDateString(1, '09:30 AM'),
        code: 'J12162',
        zone: 'EAST',
        region: 'NORTH CAROLINA',
        city: 'BALLANTYNE',
        status: 'Pending',
        platform: 'facebook'
      },
      {
        id: 'o-editor-1-2',
        name: 'Kin Automotive Allentown - C12382',
        time: getRelativeDateString(1, '09:30 AM'),
        code: 'C12382',
        zone: 'NORTH',
        region: 'PENNSYLVANIA',
        city: 'ALLENTOWN',
        status: 'Pending',
        platform: 'facebook'
      },
      {
        id: 'o-editor-1-3',
        name: 'Highway Motor Lincoln Park - C12426',
        time: getRelativeDateString(1, '09:30 AM'),
        code: 'C12426',
        zone: 'WEST',
        region: 'MICHIGAN',
        city: 'LINCOLN PARK',
        status: 'Pending',
        platform: 'facebook'
      },
      {
        id: 'o-editor-1-4',
        name: 'Vegas Motor Midtown - C12746',
        time: getRelativeDateString(1, '09:30 AM'),
        code: 'C12746',
        zone: 'SOUTH',
        region: 'NEVADA',
        city: 'MIDTOWN',
        status: 'Pending',
        platform: 'facebook'
      }
    ]
  },
  {
    id: 'editor-rejected-1',
    accountName: 'Socionix Wynwood',
    date: getRelativeDateString(2, '11:15 AM'),
    type: 'IMAGE',
    platform: 'instagram',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    caption: 'Summer is finally here! Drive in style with our newly arrived sports package for premium models.',
    hashtags: ['#SummerDrive', '#SportsPackage', '#PremiumCars'],
    outletsCount: 1,
    category: 'Brands',
    postedBy: 'Editor',
    status: 'Rejected',
    rejectionReason: 'The text copy is missing the pricing details and active promo codes for the summer launch.',
    publishedCount: 0,
    totalCount: 1,
    reach: '14.2K',
    er: '2.8%',
    outlets: [
      {
        id: 'o-editor-2',
        name: 'Kin Automotive Allentown - C12382',
        time: getRelativeDateString(2, '11:15 AM'),
        code: 'C12382',
        zone: 'SOUTH',
        region: 'PENNSYLVANIA',
        city: 'ALLENTOWN',
        status: 'Rejected',
        platform: 'instagram'
      }
    ]
  }
];
