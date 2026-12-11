import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Inbox,
  MapPin,
  Minus,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';

export interface CreatedBusinessPayload {
  storeCode: string;
  businessName: string;
  categories: string[];
  visitLocation: 'yes' | 'no';
  country: string;
  streetAddress: string;
  landmarkPosition: string;
  landmark: string;
  city: string;
  pincode: string;
  stateName: string;
  lat: number;
  lng: number;
  providesDelivery: 'yes' | 'no';
  serviceAreas: string[];
  phone: string;
  website: string;
  businessHours: Record<string, { enabled: boolean; openTime: string; closeTime: string }>;
  description: string;
  photos: { id: string; name: string; url: string }[];
}

interface CreateBusinessProfileFormProps {
  onClose: () => void;
  onSubmitBusiness: (payload: CreatedBusinessPayload) => void;
  onShowToast?: (message: string) => void;
}

const STEP_DEFINITIONS = [
  { num: 1, shortLabel: 'Build', title: 'Start building your Business Profile' },
  { num: 2, shortLabel: 'Visit Store', title: 'Do you want to add a location customers can visit, like a store or office?' },
  { num: 3, shortLabel: 'Address', title: 'Enter your business address' },
  { num: 4, shortLabel: 'Locate', title: 'Where are you located?' },
  { num: 5, shortLabel: 'Delivery', title: 'Do you provide deliveries or home and office visits?' },
  { num: 6, shortLabel: 'Service Areas', title: 'Add the areas you serve (optional)' },
  { num: 7, shortLabel: 'Contact', title: 'What contact details do you want to show to customers?' },
  { num: 8, shortLabel: 'Business Hours', title: 'Add business hours' },
  { num: 9, shortLabel: 'Description', title: 'Add business description' },
  { num: 10, shortLabel: 'Photos', title: 'Add photos of your business' },
];

const BUSINESS_CATEGORIES = [
  'Two Wheeler Dealer',
  'Motorcycle Dealer',
  'Motor Scooter Dealer',
  'Auto Repair Shop',
  'EV Experience Center',
  'Vehicle Showroom',
  'Motorcycle Repair and Maintenance Service',
  'Tire Shop',
];

const COUNTRIES = [
  'India',
  'United States',
  'United Kingdom',
  'United Arab Emirates',
  'Singapore',
  'Australia',
  'Canada',
];

const LANDMARK_POSITIONS = [
  'Near',
  'Opposite',
  'Behind',
  'Beside',
  'Next to',
  'Inside',
];

const SUGGESTED_AREAS = [
  'Pune, Maharashtra',
  'Wakdewadi, Pune',
  'Baner, Pune',
  'Hinjewadi, Pune',
  'Mumbai, Maharashtra',
  'Andheri West, Mumbai',
  'Bengaluru, Karnataka',
  'Indiranagar, Bengaluru',
  'Whitefield, Bengaluru',
  'Gurugram, Haryana',
  'Sector 14, Gurugram',
  'New Delhi, Delhi',
  'Imphal, Manipur',
  'Bangaon, West Bengal',
];

const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const createInitialHours = (): Record<string, { enabled: boolean; openTime: string; closeTime: string }> => ({
  Monday: { enabled: true, openTime: '09:00', closeTime: '17:00' },
  Tuesday: { enabled: false, openTime: '', closeTime: '' },
  Wednesday: { enabled: false, openTime: '', closeTime: '' },
  Thursday: { enabled: false, openTime: '', closeTime: '' },
  Friday: { enabled: false, openTime: '', closeTime: '' },
  Saturday: { enabled: false, openTime: '', closeTime: '' },
  Sunday: { enabled: false, openTime: '', closeTime: '' },
});

function BusinessProfilePhoneIllustration() {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs px-5 py-8 flex flex-col items-center justify-center sticky top-4">
      <div className="relative w-[196px] h-[356px] rounded-[28px] border-[5px] border-[#2C323F] bg-white shadow-sm flex flex-col items-center pt-4 pb-5 px-4">
        {/* Top bar inside phone */}
        <div className="w-full flex items-center justify-between mb-10">
          <div className="flex flex-col gap-1">
            <span className="w-3.5 h-[1.5px] bg-slate-500 rounded-full" />
            <span className="w-3.5 h-[1.5px] bg-slate-500 rounded-full" />
            <span className="w-3.5 h-[1.5px] bg-slate-500 rounded-full" />
          </div>
          <div className="w-10 h-4 rounded-full bg-[#0B74FF]" />
        </div>

        {/* Floating search card overlapping the phone sides */}
        <div className="w-[244px] -mx-10 rounded-lg bg-[#E4EFFE] border border-[#D4E4FC] px-4 py-4 shadow-sm flex items-center gap-3.5 mb-8">
          <div className="relative w-12 h-12 rounded-full bg-[#0B74FF] shrink-0 flex items-center justify-center shadow-xs">
            <div className="w-5 h-5 rounded-full border-2 border-[#0B74FF]/20" />
            <span className="absolute -bottom-1 right-0 w-3.5 h-[3px] bg-slate-900 rounded-full rotate-45 origin-left" />
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <div className="h-2.5 w-24 rounded-full bg-white" />
            <div className="h-2.5 w-24 rounded-full bg-white" />
            <div className="h-[1px] w-full bg-white/80 my-0.5" />
            <div className="h-1.5 w-full rounded-full bg-white/90" />
            <div className="h-1.5 w-full rounded-full bg-white/90" />
          </div>
        </div>

        {/* Middle skeleton lines */}
        <div className="w-24 h-4 rounded-full bg-[#BBD8FF] mb-6" />
        <div className="w-32 h-1.5 rounded-full bg-[#D9E6FA] mb-2" />
        <div className="w-32 h-1.5 rounded-full bg-[#D9E6FA] mb-2" />
        <div className="w-16 h-1.5 rounded-full bg-[#D9E6FA]" />

        {/* Carousel dots */}
        <div className="mt-auto flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#64748B]" />
          <span className="w-1.5 h-1.5 rounded-full border border-slate-400 bg-white" />
          <span className="w-1.5 h-1.5 rounded-full border border-slate-400 bg-white" />
        </div>
      </div>

      <p className="mt-5 text-center text-[13.5px] font-bold text-[#262B36] leading-snug max-w-[200px]">
        Start building your Business Profile
      </p>
    </div>
  );
}

export function CreateBusinessProfileForm({
  onClose,
  onSubmitBusiness,
  onShowToast,
}: CreateBusinessProfileFormProps) {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  // Step 1
  const [storeCode, setStoreCode] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [categories, setCategories] = useState<string[]>([]);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  // Step 2
  const [visitLocation, setVisitLocation] = useState<'yes' | 'no'>('yes');

  // Step 3
  const [country, setCountry] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [landmarkPosition, setLandmarkPosition] = useState('');
  const [landmark, setLandmark] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [stateName, setStateName] = useState('');

  // Step 4 (Map pin)
  const [mapPin, setMapPin] = useState<{ xPct: number; yPct: number; lat: number; lng: number }>({
    xPct: 50,
    yPct: 48,
    lat: 18.5204,
    lng: 73.8567,
  });
  const [mapZoom, setMapZoom] = useState<number>(15);
  const mapRef = useRef<HTMLDivElement>(null);

  // Step 5
  const [providesDelivery, setProvidesDelivery] = useState<'yes' | 'no'>('yes');

  // Step 6
  const [serviceAreas, setServiceAreas] = useState<string[]>([]);
  const [areaSearch, setAreaSearch] = useState('');
  const [showAreaDropdown, setShowAreaDropdown] = useState(false);

  // Step 7
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');

  // Step 8
  const [businessHours, setBusinessHours] = useState(createInitialHours);

  // Step 9
  const [description, setDescription] = useState('');

  // Step 10
  const [photos, setPhotos] = useState<{ id: string; name: string; url: string }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isStep1Valid =
    storeCode.trim().length > 0 && businessName.trim().length > 0 && categories.length > 0;
  const isStep3Valid =
    country.trim().length > 0 &&
    streetAddress.trim().length > 0 &&
    city.trim().length > 0 &&
    pincode.trim().length > 0;

  const canSubmit = isStep1Valid;

  const markCompletedAndAdvance = (current: number, next: number) => {
    setCompletedSteps((prev) => (prev.includes(current) ? prev : [...prev, current]));
    setActiveStep(next);
  };

  const handleToggleCategory = (cat: string) => {
    setCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const handleAddArea = (area: string) => {
    const trimmed = area.trim();
    if (!trimmed) return;
    if (!serviceAreas.includes(trimmed)) {
      setServiceAreas((prev) => [...prev, trimmed]);
    }
    setAreaSearch('');
    setShowAreaDropdown(false);
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mapRef.current) return;
    const rect = mapRef.current.getBoundingClientRect();
    const xPct = Math.max(6, Math.min(94, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(8, Math.min(92, ((e.clientY - rect.top) / rect.height) * 100));
    const lat = Number((18.5204 + (50 - yPct) * 0.0012).toFixed(4));
    const lng = Number((73.8567 + (xPct - 50) * 0.0014).toFixed(4));
    setMapPin({ xPct, yPct, lat, lng });
  };

  const handleFilesSelected = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const added = Array.from(fileList).map((file, idx) => ({
      id: `photo-${Date.now()}-${idx}`,
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    setPhotos((prev) => [...prev, ...added]);
  };

  const handleReset = () => {
    setActiveStep(1);
    setCompletedSteps([]);
    setStoreCode('');
    setBusinessName('');
    setCategories([]);
    setVisitLocation('yes');
    setCountry('');
    setStreetAddress('');
    setLandmarkPosition('');
    setLandmark('');
    setCity('');
    setPincode('');
    setStateName('');
    setMapPin({ xPct: 50, yPct: 48, lat: 18.5204, lng: 73.8567 });
    setMapZoom(15);
    setProvidesDelivery('yes');
    setServiceAreas([]);
    setAreaSearch('');
    setPhone('');
    setWebsite('');
    setBusinessHours(createInitialHours());
    setDescription('');
    setPhotos([]);
    onShowToast?.('Form reset to default.');
  };

  const handleSubmit = () => {
    if (!isStep1Valid) {
      setActiveStep(1);
      onShowToast?.('Please fill Store Code, Business Name, and Business Category in Step 1.');
      return;
    }
    onSubmitBusiness({
      storeCode: storeCode.trim(),
      businessName: businessName.trim(),
      categories,
      visitLocation,
      country: country || 'India',
      streetAddress: streetAddress.trim(),
      landmarkPosition,
      landmark: landmark.trim(),
      city: city.trim(),
      pincode: pincode.trim(),
      stateName: stateName.trim(),
      lat: mapPin.lat,
      lng: mapPin.lng,
      providesDelivery,
      serviceAreas,
      phone: phone.trim(),
      website: website.trim(),
      businessHours,
      description: description.trim(),
      photos,
    });
  };

  const filteredAreas = SUGGESTED_AREAS.filter(
    (a) =>
      a.toLowerCase().includes(areaSearch.toLowerCase().trim()) &&
      !serviceAreas.includes(a)
  );

  const renderStepHeader = (stepNum: number, label: string) => {
    const isActive = activeStep === stepNum;
    const isDone = completedSteps.includes(stepNum) && !isActive;

    return (
      <button
        type="button"
        onClick={() => setActiveStep(isActive ? 0 : stepNum)}
        className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50/60 transition-colors"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 transition-colors ${
              isActive || isDone
                ? 'bg-[#0B74FF] text-white'
                : 'bg-[#8C939D] text-white'
            }`}
          >
            {isDone ? <Check size={12} strokeWidth={3} /> : stepNum}
          </span>
          <span className="text-[14px] font-semibold text-[#262B36] truncate">
            {label}
          </span>
        </div>
        {isActive ? (
          <ChevronUp size={15} className="text-slate-500 shrink-0" />
        ) : (
          <ChevronDown size={15} className="text-slate-500 shrink-0" />
        )}
      </button>
    );
  };

  const inputClass =
    'w-full h-[38px] px-3 rounded-[4px] border border-slate-300 bg-white text-[13px] font-normal text-slate-800 outline-none focus:border-[#0B74FF] focus:ring-2 focus:ring-[#0B74FF]/15 transition-all placeholder:text-slate-400';

  const selectClass =
    'w-full h-[38px] px-3 rounded-[4px] border border-slate-300 bg-white text-[13px] font-normal text-slate-700 outline-none focus:border-[#0B74FF] focus:ring-2 focus:ring-[#0B74FF]/15 transition-all cursor-pointer';

  const nextBtnClass = (enabled: boolean) =>
    `px-4 py-1.5 rounded-[3px] text-[11.5px] font-bold uppercase tracking-wide transition-colors ${
      enabled
        ? 'bg-[#0B74FF] text-white hover:bg-[#085FD4] cursor-pointer shadow-xs'
        : 'bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
    }`;

  const prevBtnClass =
    'px-4 py-1.5 rounded-[3px] border border-slate-300 bg-white text-[11.5px] font-bold uppercase tracking-wide text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer';

  return (
    <div className="fixed inset-0 z-50 bg-[#F4F6FA] flex flex-col overflow-hidden animate-fade-in">
      {/* Top Header Bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
            title="Back to GeoBiz Status"
          >
            <ArrowLeft size={18} />
          </button>
          <h1 className="text-[16px] font-bold text-[#1E232E] tracking-tight">
            Create Business Profile
          </h1>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 transition-colors cursor-pointer"
          title="Close"
        >
          <X size={18} />
        </button>
      </div>

      {/* Main Scrollable Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-[1280px] mx-auto px-6 py-5 flex flex-col lg:flex-row gap-5 items-start">
          {/* Left Phone Wireframe Panel */}
          <div className="w-full lg:w-[310px] shrink-0">
            <BusinessProfilePhoneIllustration />
          </div>

          {/* Right Top Stepper + Accordion Form */}
          <div className="flex-1 min-w-0 w-full flex flex-col gap-4">
            {/* Horizontal 10-Step Progress Strip */}
            <div className="bg-white rounded-lg border border-slate-200/80 px-4 py-3.5 shadow-2xs overflow-x-auto custom-scrollbar">
              <div className="flex items-center min-w-[820px] justify-between gap-1">
                {STEP_DEFINITIONS.map((step, idx) => {
                  const isCurrent = activeStep === step.num;
                  const isDone = completedSteps.includes(step.num) && !isCurrent;
                  return (
                    <React.Fragment key={step.num}>
                      <button
                        type="button"
                        onClick={() => setActiveStep(step.num)}
                        className="flex flex-col items-center gap-1.5 group cursor-pointer shrink-0 px-1"
                      >
                        <span
                          className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center transition-all ${
                            isCurrent || isDone
                              ? 'bg-[#0B74FF] text-white shadow-xs'
                              : 'bg-[#8C939D] text-white group-hover:bg-slate-600'
                          }`}
                        >
                          {isDone ? <Check size={11} strokeWidth={3} /> : step.num}
                        </span>
                        <span
                          className={`text-[12px] whitespace-nowrap transition-colors ${
                            isCurrent
                              ? 'font-bold text-[#1E232E]'
                              : 'font-medium text-slate-500 group-hover:text-slate-800'
                          }`}
                        >
                          {step.shortLabel}
                        </span>
                      </button>
                      {idx < STEP_DEFINITIONS.length - 1 && (
                        <div className="flex-1 h-[1px] bg-slate-200 min-w-[16px] -mt-5" />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Vertical Accordion Steps */}
            <div className="flex flex-col gap-0 relative">
              {/* STEP 1 */}
              <div className="bg-white rounded-t-lg border border-slate-200/80 shadow-2xs">
                {renderStepHeader(1, 'Start building your Business Profile')}
                {activeStep === 1 && (
                  <div className="px-6 pb-6 pt-1">
                    <div className="pl-4 ml-2.5 border-l border-slate-200 flex flex-col gap-4">
                      <p className="text-[13px] font-bold text-[#262B36]">
                        This will help you get discovered by customers on Google Search and Maps
                      </p>

                      <div>
                        <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                          Store Code <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={storeCode}
                          onChange={(e) => setStoreCode(e.target.value)}
                          placeholder="Type  store code ABC-123"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                          Business Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="Title"
                          className={inputClass}
                        />
                      </div>

                      <div className="relative">
                        <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                          Business Category <span className="text-rose-500">*</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => setShowCategoryDropdown((v) => !v)}
                          className="w-full min-h-[38px] px-3 py-1.5 rounded-[4px] border border-slate-300 bg-white text-left text-[13px] flex items-center justify-between gap-2 cursor-pointer focus:border-[#0B74FF]"
                        >
                          {categories.length === 0 ? (
                            <span className="text-slate-400">Select Your categories</span>
                          ) : (
                            <div className="flex flex-wrap gap-1.5">
                              {categories.map((cat) => (
                                <span
                                  key={cat}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 text-[#0B74FF] text-[11.5px] font-semibold border border-blue-200"
                                >
                                  {cat}
                                  <X
                                    size={11}
                                    className="cursor-pointer hover:text-blue-800"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleToggleCategory(cat);
                                    }}
                                  />
                                </span>
                              ))}
                            </div>
                          )}
                          <ChevronDown size={14} className="text-slate-400 shrink-0" />
                        </button>

                        {showCategoryDropdown && (
                          <>
                            <div
                              className="fixed inset-0 z-10"
                              onClick={() => setShowCategoryDropdown(false)}
                            />
                            <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-md shadow-lg z-20 max-h-48 overflow-y-auto py-1">
                              {BUSINESS_CATEGORIES.map((cat) => {
                                const selected = categories.includes(cat);
                                return (
                                  <button
                                    key={cat}
                                    type="button"
                                    onClick={() => handleToggleCategory(cat)}
                                    className={`w-full px-3 py-2 text-left text-[12.5px] flex items-center justify-between hover:bg-slate-50 cursor-pointer ${
                                      selected ? 'font-bold text-[#0B74FF] bg-blue-50/40' : 'text-slate-700'
                                    }`}
                                  >
                                    <span>{cat}</span>
                                    {selected && <Check size={14} className="text-[#0B74FF]" />}
                                  </button>
                                );
                              })}
                            </div>
                          </>
                        )}
                      </div>

                      <p className="text-[12.5px] font-medium text-slate-700">
                        By requesting access, you are agreeing to the{' '}
                        <button
                          type="button"
                          onClick={() => onShowToast?.('Google Business Profile Terms of Services opened.')}
                          className="text-[#0B74FF] hover:underline cursor-pointer font-medium"
                        >
                          Terms of services
                        </button>{' '}
                        and{' '}
                        <button
                          type="button"
                          onClick={() => onShowToast?.('Google Privacy Policy opened.')}
                          className="text-[#0B74FF] hover:underline cursor-pointer font-medium"
                        >
                          Privacy policy.
                        </button>
                      </p>

                      <div className="flex justify-end pt-1">
                        <button
                          type="button"
                          disabled={!isStep1Valid}
                          onClick={() => isStep1Valid && markCompletedAndAdvance(1, 2)}
                          className={nextBtnClass(isStep1Valid)}
                        >
                          NEXT
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="ml-[34px] h-4 border-l border-slate-300" />

              {/* STEP 2 */}
              <div className="bg-white border border-slate-200/80 shadow-2xs rounded-md">
                {renderStepHeader(
                  2,
                  'Do you want to add a location customers can visit, like a store or office?'
                )}
                {activeStep === 2 && (
                  <div className="px-6 pb-6 pt-1">
                    <div className="pl-4 ml-2.5 border-l border-slate-200 flex flex-col gap-3">
                      <p className="text-[13px] font-bold text-[#262B36]">
                        This location will show up on Google Maps and Search when customers are looking for your business
                      </p>
                      <div className="flex flex-col gap-2.5 pt-1">
                        <label className="inline-flex items-center gap-2.5 text-[13px] font-medium text-slate-700 cursor-pointer w-fit">
                          <input
                            type="radio"
                            name="visitLocation"
                            checked={visitLocation === 'yes'}
                            onChange={() => setVisitLocation('yes')}
                            className="w-3.5 h-3.5 accent-[#0B74FF] cursor-pointer"
                          />
                          <span>Yes</span>
                        </label>
                        <label className="inline-flex items-center gap-2.5 text-[13px] font-medium text-slate-700 cursor-pointer w-fit">
                          <input
                            type="radio"
                            name="visitLocation"
                            checked={visitLocation === 'no'}
                            onChange={() => setVisitLocation('no')}
                            className="w-3.5 h-3.5 accent-[#0B74FF] cursor-pointer"
                          />
                          <span>No</span>
                        </label>
                      </div>
                      <div className="flex justify-end gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => setActiveStep(1)}
                          className={prevBtnClass}
                        >
                          PREVIOUS
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            markCompletedAndAdvance(2, visitLocation === 'yes' ? 3 : 5)
                          }
                          className={nextBtnClass(true)}
                        >
                          NEXT
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="ml-[34px] h-4 border-l border-slate-300" />

              {/* STEP 3 */}
              <div className="bg-white border border-slate-200/80 shadow-2xs rounded-md">
                {renderStepHeader(3, 'Enter your business address')}
                {activeStep === 3 && (
                  <div className="px-6 pb-6 pt-1">
                    <div className="pl-4 ml-2.5 border-l border-slate-200 flex flex-col gap-4">
                      <p className="text-[13px] font-bold text-[#262B36]">
                        Add a location where customers can visit your business in person
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                            Country/Region <span className="text-rose-500">*</span>
                          </label>
                          <select
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            className={selectClass}
                          >
                            <option value="">Select Your Country</option>
                            {COUNTRIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                            Street Address <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={streetAddress}
                            onChange={(e) => setStreetAddress(e.target.value)}
                            placeholder="Type your business street address"
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                            Landmark Position
                          </label>
                          <select
                            value={landmarkPosition}
                            onChange={(e) => setLandmarkPosition(e.target.value)}
                            className={selectClass}
                          >
                            <option value="">Select your landmark position</option>
                            {LANDMARK_POSITIONS.map((lp) => (
                              <option key={lp} value={lp}>
                                {lp}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                            Landmark
                          </label>
                          <input
                            type="text"
                            value={landmark}
                            onChange={(e) => setLandmark(e.target.value)}
                            placeholder="Type your business Landmark"
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                            City <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Type your business City"
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                            Pincode <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={pincode}
                            onChange={(e) => setPincode(e.target.value)}
                            placeholder="Type your business Pincode"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                          State
                        </label>
                        <input
                          type="text"
                          value={stateName}
                          onChange={(e) => setStateName(e.target.value)}
                          placeholder="state"
                          className={inputClass}
                        />
                      </div>

                      <div className="flex justify-end gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => setActiveStep(2)}
                          className={prevBtnClass}
                        >
                          PREVIOUS
                        </button>
                        <button
                          type="button"
                          disabled={!isStep3Valid}
                          onClick={() => isStep3Valid && markCompletedAndAdvance(3, 4)}
                          className={nextBtnClass(isStep3Valid)}
                        >
                          NEXT
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="ml-[34px] h-4 border-l border-slate-300" />

              {/* STEP 4 */}
              <div className="bg-white border border-slate-200/80 shadow-2xs rounded-md">
                {renderStepHeader(4, 'Where are you located?')}
                {activeStep === 4 && (
                  <div className="px-6 pb-6 pt-1">
                    <div className="pl-4 ml-2.5 border-l border-slate-200 flex flex-col gap-3">
                      <p className="text-[13px] font-bold text-[#262B36]">
                        Drag and zoom the map and position the marker on the exact spot where your business is located.
                      </p>

                      {/* Interactive Map Canvas */}
                      <div
                        ref={mapRef}
                        onClick={handleMapClick}
                        className="relative w-full h-[320px] rounded-md border border-slate-200 bg-[#EEF2F6] overflow-hidden cursor-crosshair select-none"
                      >
                        {/* Subtle SVG street & park grid */}
                        <svg
                          className="absolute inset-0 w-full h-full pointer-events-none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect width="100%" height="100%" fill="#EFECE6" />
                          <path
                            d="M-20 70 L900 130 M-20 190 L900 165 M-20 280 L900 260"
                            stroke="#FFFFFF"
                            strokeWidth="12"
                            fill="none"
                          />
                          <path
                            d="M140 -10 L185 360 M420 -10 L390 360 M680 -10 L710 360"
                            stroke="#FFFFFF"
                            strokeWidth="10"
                            fill="none"
                          />
                          <path
                            d="M0 130 Q 250 110 480 180 T 900 200"
                            stroke="#FDE68A"
                            strokeWidth="6"
                            fill="none"
                          />
                          <rect x="210" y="30" width="140" height="75" rx="8" fill="#D5ECCD" />
                          <rect x="460" y="195" width="170" height="80" rx="8" fill="#D5ECCD" />
                          <text x="235" y="72" fill="#4B7A47" fontSize="11" fontWeight="600">
                            {city || 'City Center Park'}
                          </text>
                        </svg>

                        {/* Pin Coordinate HUD */}
                        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-md px-3 py-1.5 shadow-xs text-[11.5px] font-semibold text-slate-700 flex items-center gap-2">
                          <MapPin size={13} className="text-[#0B74FF]" />
                          <span>
                            {businessName || 'Business Location'} ({mapPin.lat}, {mapPin.lng}) • Zoom {mapZoom}x
                          </span>
                        </div>

                        {/* Interactive Map Marker */}
                        <div
                          style={{ left: `${mapPin.xPct}%`, top: `${mapPin.yPct}%` }}
                          className="absolute -translate-x-1/2 -translate-y-full pointer-events-none flex flex-col items-center transition-all duration-150"
                        >
                          <div className="w-8 h-8 rounded-full bg-rose-600 text-white shadow-md border-2 border-white flex items-center justify-center">
                            <MapPin size={16} />
                          </div>
                          <span className="mt-0.5 px-2 py-0.5 rounded bg-slate-900/80 text-white text-[10px] font-semibold whitespace-nowrap">
                            Click map to move pin
                          </span>
                        </div>

                        {/* Zoom Controls */}
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute bottom-3 right-3 flex flex-col bg-white border border-slate-200 rounded-md shadow-xs overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() => setMapZoom((z) => Math.min(20, z + 1))}
                            className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-50 border-b border-slate-200 cursor-pointer"
                            title="Zoom In"
                          >
                            <Plus size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setMapZoom((z) => Math.max(8, z - 1))}
                            className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
                            title="Zoom Out"
                          >
                            <Minus size={14} />
                          </button>
                        </div>
                      </div>

                      <div className="flex justify-end gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => setActiveStep(3)}
                          className={prevBtnClass}
                        >
                          PREVIOUS
                        </button>
                        <button
                          type="button"
                          onClick={() => markCompletedAndAdvance(4, 5)}
                          className={nextBtnClass(true)}
                        >
                          NEXT
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="ml-[34px] h-4 border-l border-slate-300" />

              {/* STEP 5 */}
              <div className="bg-white border border-slate-200/80 shadow-2xs rounded-md">
                {renderStepHeader(5, 'Do you provide deliveries or home and office visits?')}
                {activeStep === 5 && (
                  <div className="px-6 pb-6 pt-1">
                    <div className="pl-4 ml-2.5 border-l border-slate-200 flex flex-col gap-3">
                      <p className="text-[13px] font-bold text-[#262B36]">
                        For example, if you visit or deliver to your customers, you can let them know where you are willing to go
                      </p>
                      <div className="flex flex-col gap-2.5 pt-1">
                        <label className="inline-flex items-center gap-2.5 text-[13px] font-medium text-slate-700 cursor-pointer w-fit">
                          <input
                            type="radio"
                            name="providesDelivery"
                            checked={providesDelivery === 'yes'}
                            onChange={() => setProvidesDelivery('yes')}
                            className="w-3.5 h-3.5 accent-[#0B74FF] cursor-pointer"
                          />
                          <span>Yes</span>
                        </label>
                        <label className="inline-flex items-center gap-2.5 text-[13px] font-medium text-slate-700 cursor-pointer w-fit">
                          <input
                            type="radio"
                            name="providesDelivery"
                            checked={providesDelivery === 'no'}
                            onChange={() => setProvidesDelivery('no')}
                            className="w-3.5 h-3.5 accent-[#0B74FF] cursor-pointer"
                          />
                          <span>No</span>
                        </label>
                      </div>
                      <div className="flex justify-end gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => setActiveStep(visitLocation === 'yes' ? 4 : 2)}
                          className={prevBtnClass}
                        >
                          PREVIOUS
                        </button>
                        <button
                          type="button"
                          onClick={() => markCompletedAndAdvance(5, 6)}
                          className={nextBtnClass(true)}
                        >
                          NEXT
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="ml-[34px] h-4 border-l border-slate-300" />

              {/* STEP 6 */}
              <div className="bg-white border border-slate-200/80 shadow-2xs rounded-md">
                {renderStepHeader(6, 'Add the areas you serve (optional)')}
                {activeStep === 6 && (
                  <div className="px-6 pb-6 pt-1">
                    <div className="pl-4 ml-2.5 border-l border-slate-200 flex flex-col gap-3">
                      <p className="text-[13px] font-bold text-[#262B36]">
                        Add areas where your business provides deliveries or home and office visits. This will appear on your Business Profile.
                      </p>

                      <div className="relative">
                        <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                          Areas
                        </label>
                        <div className="w-full min-h-[38px] px-3 py-1.5 rounded-[4px] border border-slate-300 bg-white flex flex-wrap items-center gap-1.5 focus-within:border-[#0B74FF]">
                          {serviceAreas.map((area) => (
                            <span
                              key={area}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 text-slate-800 text-[12px] font-medium border border-slate-200"
                            >
                              {area}
                              <button
                                type="button"
                                onClick={() =>
                                  setServiceAreas((prev) => prev.filter((a) => a !== area))
                                }
                                className="text-slate-400 hover:text-slate-700 cursor-pointer"
                              >
                                <X size={11} />
                              </button>
                            </span>
                          ))}
                          <input
                            type="text"
                            value={areaSearch}
                            onFocus={() => setShowAreaDropdown(true)}
                            onChange={(e) => {
                              setAreaSearch(e.target.value);
                              setShowAreaDropdown(true);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && areaSearch.trim()) {
                                e.preventDefault();
                                handleAddArea(areaSearch);
                              }
                            }}
                            placeholder="Search and select areas"
                            className="flex-1 min-w-[160px] text-[13px] text-slate-800 outline-none placeholder:text-slate-400 bg-transparent"
                          />
                          <Search size={14} className="text-slate-400 shrink-0" />
                        </div>

                        {showAreaDropdown && filteredAreas.length > 0 && (
                          <>
                            <div
                              className="fixed inset-0 z-10"
                              onClick={() => setShowAreaDropdown(false)}
                            />
                            <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-md shadow-lg z-20 max-h-44 overflow-y-auto py-1">
                              {filteredAreas.map((area) => (
                                <button
                                  key={area}
                                  type="button"
                                  onClick={() => handleAddArea(area)}
                                  className="w-full px-3 py-2 text-left text-[12.5px] text-slate-700 hover:bg-slate-50 cursor-pointer"
                                >
                                  {area}
                                </button>
                              ))}
                            </div>
                          </>
                        )}
                      </div>

                      <p className="text-[12.5px] font-semibold text-slate-700">
                        You can change and add more later.
                      </p>

                      <div className="flex justify-end gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => setActiveStep(5)}
                          className={prevBtnClass}
                        >
                          PREVIOUS
                        </button>
                        <button
                          type="button"
                          onClick={() => markCompletedAndAdvance(6, 7)}
                          className={nextBtnClass(true)}
                        >
                          NEXT
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="ml-[34px] h-4 border-l border-slate-300" />

              {/* STEP 7 */}
              <div className="bg-white border border-slate-200/80 shadow-2xs rounded-md">
                {renderStepHeader(7, 'What contact details do you want to show to customers?')}
                {activeStep === 7 && (
                  <div className="px-6 pb-6 pt-1">
                    <div className="pl-4 ml-2.5 border-l border-slate-200 flex flex-col gap-4">
                      <p className="text-[13px] font-bold text-[#262B36]">
                        Help customers get in touch by including this info on your listing
                      </p>

                      <div>
                        <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Phone Number"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                          Website
                        </label>
                        <input
                          type="text"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                          placeholder="Website (optional)"
                          className={inputClass}
                        />
                      </div>

                      <div className="flex justify-end gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => setActiveStep(6)}
                          className={prevBtnClass}
                        >
                          PREVIOUS
                        </button>
                        <button
                          type="button"
                          onClick={() => markCompletedAndAdvance(7, 8)}
                          className={prevBtnClass}
                        >
                          SKIP
                        </button>
                        <button
                          type="button"
                          onClick={() => markCompletedAndAdvance(7, 8)}
                          className={nextBtnClass(true)}
                        >
                          NEXT
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="ml-[34px] h-4 border-l border-slate-300" />

              {/* STEP 8 */}
              <div className="bg-white border border-slate-200/80 shadow-2xs rounded-md">
                {renderStepHeader(8, 'Add business hours')}
                {activeStep === 8 && (
                  <div className="px-6 pb-6 pt-1">
                    <div className="pl-4 ml-2.5 border-l border-slate-200 flex flex-col gap-4">
                      <p className="text-[13px] font-bold text-[#262B36]">
                        Let customers know when you are open for business{' '}
                        <button
                          type="button"
                          onClick={() => onShowToast?.('Business Hours help customers plan visits accurately.')}
                          className="text-[#0B74FF] hover:underline font-semibold cursor-pointer"
                        >
                          Learn more
                        </button>
                      </p>

                      <div className="flex flex-col gap-3.5 max-w-[740px]">
                        {DAYS_OF_WEEK.map((day) => {
                          const row = businessHours[day];
                          return (
                            <div
                              key={day}
                              className="grid grid-cols-1 sm:grid-cols-[120px_70px_1fr_1fr] items-center gap-3"
                            >
                              <span className="text-[13px] font-medium text-slate-700">
                                {day}
                              </span>

                              {/* Toggle switch */}
                              <button
                                type="button"
                                role="switch"
                                aria-checked={row.enabled}
                                aria-label={`Toggle ${day}`}
                                onClick={() =>
                                  setBusinessHours((prev) => ({
                                    ...prev,
                                    [day]: {
                                      enabled: !prev[day].enabled,
                                      openTime: !prev[day].enabled ? prev[day].openTime || '09:00' : '',
                                      closeTime: !prev[day].enabled ? prev[day].closeTime || '17:00' : '',
                                    },
                                  }))
                                }
                                className={`w-9 h-5 rounded-full transition-colors p-0.5 cursor-pointer flex items-center ${
                                  row.enabled ? 'bg-[#0B74FF]' : 'bg-slate-300'
                                }`}
                              >
                                <span
                                  className={`w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                                    row.enabled ? 'translate-x-4' : 'translate-x-0'
                                  }`}
                                />
                              </button>

                              {/* Open Time */}
                              <div className="relative pt-1">
                                <span className="absolute left-2.5 -top-0.5 px-1 bg-white text-[10.5px] text-slate-500 z-10">
                                  Open Time
                                </span>
                                <input
                                  type="time"
                                  disabled={!row.enabled}
                                  value={row.openTime}
                                  onChange={(e) =>
                                    setBusinessHours((prev) => ({
                                      ...prev,
                                      [day]: { ...prev[day], openTime: e.target.value },
                                    }))
                                  }
                                  className={`w-full h-[38px] px-3 rounded-[4px] border text-[13px] outline-none transition-all ${
                                    row.enabled
                                      ? 'border-slate-400 text-slate-800 bg-white focus:border-[#0B74FF]'
                                      : 'border-slate-200 text-slate-300 bg-white cursor-not-allowed'
                                  }`}
                                />
                              </div>

                              {/* Close Time */}
                              <div className="relative pt-1">
                                <span className="absolute left-2.5 -top-0.5 px-1 bg-white text-[10.5px] text-slate-500 z-10">
                                  Close Time
                                </span>
                                <input
                                  type="time"
                                  disabled={!row.enabled}
                                  value={row.closeTime}
                                  onChange={(e) =>
                                    setBusinessHours((prev) => ({
                                      ...prev,
                                      [day]: { ...prev[day], closeTime: e.target.value },
                                    }))
                                  }
                                  className={`w-full h-[38px] px-3 rounded-[4px] border text-[13px] outline-none transition-all ${
                                    row.enabled
                                      ? 'border-slate-400 text-slate-800 bg-white focus:border-[#0B74FF]'
                                      : 'border-slate-200 text-slate-300 bg-white cursor-not-allowed'
                                  }`}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex justify-end gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => setActiveStep(7)}
                          className={prevBtnClass}
                        >
                          PREVIOUS
                        </button>
                        <button
                          type="button"
                          onClick={() => markCompletedAndAdvance(8, 9)}
                          className={prevBtnClass}
                        >
                          SKIP
                        </button>
                        <button
                          type="button"
                          onClick={() => markCompletedAndAdvance(8, 9)}
                          className={nextBtnClass(true)}
                        >
                          NEXT
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="ml-[34px] h-4 border-l border-slate-300" />

              {/* STEP 9 */}
              <div className="bg-white border border-slate-200/80 shadow-2xs rounded-md">
                {renderStepHeader(9, 'Add business description')}
                {activeStep === 9 && (
                  <div className="px-6 pb-6 pt-1">
                    <div className="pl-4 ml-2.5 border-l border-slate-200 flex flex-col gap-3">
                      <p className="text-[13px] font-bold text-[#262B36]">
                        Let customers learn more about your business by adding a description to your Business Profile on Search, Maps, and other Google services.{' '}
                        <button
                          type="button"
                          onClick={() => onShowToast?.('Google Business Profile description guidelines.')}
                          className="text-[#0B74FF] hover:underline font-semibold cursor-pointer"
                        >
                          Learn more
                        </button>
                      </p>

                      <div>
                        <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                          Description
                        </label>
                        <textarea
                          rows={2}
                          maxLength={750}
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder="Enter Description"
                          className="w-full px-3 py-2.5 rounded-[4px] border border-slate-300 bg-white text-[13px] text-slate-800 outline-none focus:border-[#0B74FF] focus:ring-2 focus:ring-[#0B74FF]/15 placeholder:text-slate-400 resize-y"
                        />
                        <div className="text-right text-[12px] text-slate-600 mt-1 font-medium">
                          {description.length}/750
                        </div>
                      </div>

                      <div className="flex justify-end gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => setActiveStep(8)}
                          className={prevBtnClass}
                        >
                          PREVIOUS
                        </button>
                        <button
                          type="button"
                          onClick={() => markCompletedAndAdvance(9, 10)}
                          className={nextBtnClass(true)}
                        >
                          NEXT
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="ml-[34px] h-4 border-l border-slate-300" />

              {/* STEP 10 */}
              <div className="bg-white border border-slate-200/80 shadow-2xs rounded-md">
                {renderStepHeader(10, 'Add photos of your business')}
                {activeStep === 10 && (
                  <div className="px-6 pb-6 pt-1">
                    <div className="pl-4 ml-2.5 border-l border-slate-200 flex flex-col gap-4">
                      <p className="text-[13px] font-bold text-[#262B36]">
                        Show off your products or services and let customers peek inside your business.{' '}
                        <button
                          type="button"
                          onClick={() => onShowToast?.('Add storefront, interior, and product photos.')}
                          className="text-[#0B74FF] hover:underline font-semibold cursor-pointer"
                        >
                          Learn more
                        </button>
                      </p>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => handleFilesSelected(e.target.files)}
                      />

                      <div
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          handleFilesSelected(e.dataTransfer.files);
                        }}
                        className="border border-slate-300 hover:border-[#0B74FF] bg-[#FAFAFA] hover:bg-blue-50/30 rounded-[4px] py-8 px-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors"
                      >
                        <Inbox size={32} className="text-[#0B74FF] mb-2" strokeWidth={1.6} />
                        <p className="text-[13px] font-bold text-slate-800">
                          Click or drag file to this area to upload
                        </p>
                        <p className="text-[12.5px] font-medium text-slate-600 mt-0.5">
                          Support for a single or bulk upload
                        </p>
                      </div>

                      {photos.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {photos.map((photo) => (
                            <div
                              key={photo.id}
                              className="relative group rounded-md overflow-hidden border border-slate-200 aspect-square bg-slate-100"
                            >
                              <img
                                src={photo.url}
                                alt={photo.name}
                                className="w-full h-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setPhotos((prev) => prev.filter((p) => p.id !== photo.id))
                                }
                                className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-slate-900/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                                title="Remove"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex justify-end gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => setActiveStep(9)}
                          className={prevBtnClass}
                        >
                          PREVIOUS
                        </button>
                        <button
                          type="button"
                          onClick={() => markCompletedAndAdvance(10, 0)}
                          className={prevBtnClass}
                        >
                          SKIP
                        </button>
                        <button
                          type="button"
                          onClick={() => markCompletedAndAdvance(10, 0)}
                          className={nextBtnClass(true)}
                        >
                          NEXT
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Footer: All steps completed - you're finished + SUBMIT / RESET */}
              <div className="bg-white border-x border-b border-slate-200/80 rounded-b-lg px-6 py-5 shadow-2xs mt-0">
                <p className="text-[13px] font-bold text-[#262B36] mb-3.5">
                  All steps completed - you&apos;re finished
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={!canSubmit}
                    onClick={handleSubmit}
                    className={`px-5 py-1.5 rounded-[3px] text-[12px] font-bold uppercase tracking-wide transition-colors ${
                      canSubmit
                        ? 'bg-[#0B74FF] text-white hover:bg-[#085FD4] cursor-pointer shadow-xs'
                        : 'bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                    }`}
                  >
                    SUBMIT
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-1.5 rounded-[3px] border border-slate-300 bg-white text-[12px] font-bold uppercase tracking-wide text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    RESET
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
