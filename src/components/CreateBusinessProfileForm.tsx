import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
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

  const getStepSummary = (stepNum: number): string => {
    switch (stepNum) {
      case 1:
        return businessName.trim()
          ? `${storeCode.trim() || 'No Code'} • ${businessName.trim()}${categories[0] ? ` • ${categories[0]}` : ''}`
          : 'Store code, business name & primary categories';
      case 2:
        return visitLocation === 'yes'
          ? 'Yes — customers can visit this physical location'
          : 'No — service-area business without storefront';
      case 3:
        return city.trim()
          ? [streetAddress.trim(), city.trim(), pincode.trim()].filter(Boolean).join(', ')
          : 'Country, street address, landmark, city & pincode';
      case 4:
        return `Pinned at ${mapPin.lat}° N, ${mapPin.lng}° E (Zoom ${mapZoom}x)`;
      case 5:
        return providesDelivery === 'yes'
          ? 'Yes — provides deliveries or home/office visits'
          : 'No deliveries or off-site visits';
      case 6:
        return serviceAreas.length > 0
          ? `${serviceAreas.length} service area${serviceAreas.length > 1 ? 's' : ''} selected`
          : 'Optional service coverage areas';
      case 7:
        return phone.trim() || website.trim()
          ? [phone.trim(), website.trim()].filter(Boolean).join(' • ')
          : 'Customer-facing phone number & website';
      case 8: {
        const openDays = DAYS_OF_WEEK.filter((d) => businessHours[d].enabled).length;
        return `${openDays} day${openDays === 1 ? '' : 's'} configured as open`;
      }
      case 9:
        return description.trim()
          ? `${description.length}/750 characters entered`
          : 'Short overview displayed on Google Search & Maps';
      case 10:
        return photos.length > 0
          ? `${photos.length} photo${photos.length > 1 ? 's' : ''} uploaded`
          : 'Storefront, interior, and product photos';
      default:
        return '';
    }
  };

  const renderStepCardHeader = (stepNum: number, title: string) => {
    const isActive = activeStep === stepNum;
    const isDone = completedSteps.includes(stepNum) && !isActive;

    return (
      <button
        type="button"
        onClick={() => setActiveStep(isActive ? 0 : stepNum)}
        className={`w-full px-6 py-4.5 flex items-center justify-between gap-4 bg-bg-surface hover:bg-bg-surface-secondary/70 transition-colors text-left cursor-pointer ${
          isActive ? 'rounded-t-3xl' : 'rounded-xl'
        }`}
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <span
            className={`px-2.5 py-1 rounded-lg text-[11px] font-normal uppercase tracking-wider shrink-0 flex items-center gap-1.5 ${
              isDone
                ? 'bg-success-container text-on-success-container border border-success/80'
                : isActive
                  ? 'bg-primary-container text-primary border border-primary/80'
                  : 'bg-bg-surface-secondary text-text-secondary border border-border-default/80'
            }`}
          >
            {isDone && <Check size={11} strokeWidth={3} />}
            Step {stepNum}
          </span>
          <div className="min-w-0">
            <h3 className="text-[14px] font-normal text-text-primary truncate">{title}</h3>
            <p className="text-[12px] font-normal text-text-secondary mt-0.5 truncate">
              {getStepSummary(stepNum)}
            </p>
          </div>
        </div>
        <span
          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
            isActive ? 'bg-primary-container text-primary' : 'bg-bg-page text-text-tertiary'
          }`}
        >
          <ChevronDown
            size={17}
            className={`transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`}
          />
        </span>
      </button>
    );
  };

  const inputClass =
    'w-full h-[42px] px-4 rounded-xl border border-border-default bg-bg-surface text-[14px] font-normal text-text-primary shadow-2xs outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all placeholder:text-text-tertiary';

  const selectClass =
    'w-full h-[42px] px-3.5 rounded-xl border border-border-default bg-bg-surface text-[14px] font-normal text-text-primary shadow-2xs outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all cursor-pointer';

  const nextBtnClass = (enabled: boolean) =>
    `px-5 py-2 rounded-xl text-[12px] font-normal uppercase tracking-wide transition-all ${
      enabled
        ? 'bg-primary text-white hover:bg-primary-dark active:scale-95 cursor-pointer shadow-xs'
        : 'bg-bg-surface-secondary text-text-tertiary border border-border-default cursor-not-allowed'
    }`;

  const prevBtnClass =
    'px-4 py-2 rounded-xl border border-border-default bg-bg-surface text-[12px] font-normal uppercase tracking-wide text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer';

  const cardShellClass = (stepNum: number) =>
    `bg-bg-surface rounded-xl border transition-all duration-200 overflow-visible ${
      activeStep === stepNum
        ? 'border-primary/90 shadow-md ring-2 ring-primary/10 relative z-20'
        : 'border-border-default/80 shadow-xs hover:border-border-emphasis relative z-10'
    }`;

  return (
    <div className="fixed inset-0 z-50 bg-bg-page flex flex-col overflow-hidden font-sans animate-fade-in">
      {/* Product Header matching CreateImagePost */}
      <header className="bg-bg-surface border-b border-border-default px-6 py-4 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3.5 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-bg-surface-secondary/80 hover:bg-border-default/70 flex items-center justify-center text-text-secondary transition-colors cursor-pointer shrink-0"
            title="Back to GeoBiz Status"
          >
            <ArrowLeft size={17} />
          </button>
          <div className="w-9 h-9 rounded-xl bg-primary-container text-primary border border-primary-container flex items-center justify-center shrink-0">
            <Building2 size={18} />
          </div>
          <div className="min-w-0">
            <h1 className="text-[16px] font-normal text-text-primary tracking-tight truncate">
              Create Business Profile
            </h1>
            <p className="text-[12px] font-normal text-text-secondary truncate">
              Add and configure a new location for Google Search &amp; Maps
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border-default bg-bg-surface text-[13px] font-normal text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
          >
            <RotateCcw size={14} />
            Reset
          </button>
          <button
            type="button"
            disabled={!canSubmit}
            onClick={handleSubmit}
            className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-[13px] font-normal transition-all ${
              canSubmit
                ? 'bg-primary text-white shadow-sm shadow-blue-500/20 hover:bg-primary-dark active:scale-95 cursor-pointer'
                : 'bg-bg-surface-secondary text-text-tertiary border border-border-default cursor-not-allowed'
            }`}
          >
            <CheckCircle2 size={15} />
            Submit Profile
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-bg-surface-secondary flex items-center justify-center text-text-secondary transition-colors cursor-pointer"
            title="Close"
          >
            <X size={18} />
          </button>
        </div>
      </header>

      {/* Main Scrollable Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-[1080px] mx-auto px-6 py-6 flex flex-col gap-5">
          {/* Horizontal 10-Step Pill Bar */}
          <div className="bg-bg-surface rounded-xl border border-border-default/80 px-5 py-4 shadow-xs overflow-x-auto custom-scrollbar">
            <div className="flex items-center min-w-[840px] justify-between gap-1">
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
                        className={`w-7 h-7 rounded-full text-[12px] font-normal flex items-center justify-center transition-all ${
                          isDone
                            ? 'bg-success text-white shadow-xs'
                            : isCurrent
                              ? 'bg-primary text-white shadow-sm ring-4 ring-blue-100'
                              : 'bg-bg-surface-secondary text-text-secondary border border-border-default group-hover:border-primary group-hover:text-primary'
                        }`}
                      >
                        {isDone ? <Check size={13} strokeWidth={3} /> : step.num}
                      </span>
                      <span
                        className={`text-[12px] whitespace-nowrap transition-colors ${
                          isCurrent
                            ? 'font-normal text-primary'
                            : isDone
                              ? 'font-normal text-text-secondary'
                              : 'font-normal text-text-secondary group-hover:text-text-primary'
                        }`}
                      >
                        {step.shortLabel}
                      </span>
                    </button>
                    {idx < STEP_DEFINITIONS.length - 1 && (
                      <div
                        className={`flex-1 h-[2px] min-w-[14px] -mt-5 rounded-full transition-colors ${
                          isDone ? 'bg-emerald-400' : 'bg-border-default'
                        }`}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Stepper Accordion Cards */}
          <div className="flex flex-col gap-3.5">
            {/* STEP 1 */}
            <div className={cardShellClass(1)}>
              {renderStepCardHeader(1, 'Start building your Business Profile')}
              <AnimatePresence initial={false}>
                {activeStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-border-default overflow-visible"
                  >
                    <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-3xl">
                      <p className="text-[13px] font-normal text-text-secondary">
                        This will help you get discovered by customers on Google Search and Maps
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[13px] font-normal text-text-secondary mb-1.5">
                            Store Code <span className="text-error">*</span>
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
                          <label className="block text-[13px] font-normal text-text-secondary mb-1.5">
                            Business Name <span className="text-error">*</span>
                          </label>
                          <input
                            type="text"
                            value={businessName}
                            onChange={(e) => setBusinessName(e.target.value)}
                            placeholder="Title"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="relative">
                        <label className="block text-[13px] font-normal text-text-secondary mb-1.5">
                          Business Category <span className="text-error">*</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => setShowCategoryDropdown((v) => !v)}
                          className="w-full min-h-[44px] px-4 py-2 rounded-xl border border-border-default bg-bg-surface text-left text-[14px] flex items-center justify-between gap-2 shadow-2xs cursor-pointer focus:border-primary focus:ring-2 focus:ring-primary/15"
                        >
                          {categories.length === 0 ? (
                            <span className="text-text-tertiary font-normal">Select Your categories</span>
                          ) : (
                            <div className="flex flex-wrap gap-1.5">
                              {categories.map((cat) => (
                                <span
                                  key={cat}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-container text-primary text-[12px] font-normal border border-primary/80"
                                >
                                  {cat}
                                  <X
                                    size={12}
                                    className="cursor-pointer hover:text-blue-900"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleToggleCategory(cat);
                                    }}
                                  />
                                </span>
                              ))}
                            </div>
                          )}
                          <ChevronDown
                            size={16}
                            className={`text-text-tertiary shrink-0 transition-transform ${
                              showCategoryDropdown ? 'rotate-180 text-primary' : ''
                            }`}
                          />
                        </button>

                        {showCategoryDropdown && (
                          <>
                            <div
                              className="fixed inset-0 z-10"
                              onClick={() => setShowCategoryDropdown(false)}
                            />
                            <div className="absolute left-0 right-0 top-full mt-1.5 bg-bg-surface border border-border-default rounded-xl shadow-xl z-20 max-h-52 overflow-y-auto p-1.5">
                              {BUSINESS_CATEGORIES.map((cat) => {
                                const selected = categories.includes(cat);
                                return (
                                  <button
                                    key={cat}
                                    type="button"
                                    onClick={() => handleToggleCategory(cat)}
                                    className={`w-full px-3.5 py-2.5 rounded-xl text-left text-[13px] flex items-center justify-between hover:bg-bg-surface-secondary cursor-pointer transition-colors ${
                                      selected
                                        ? 'font-normal text-primary bg-primary-container/60'
                                        : 'font-normal text-text-secondary'
                                    }`}
                                  >
                                    <span>{cat}</span>
                                    {selected && <Check size={15} className="text-primary" />}
                                  </button>
                                );
                              })}
                            </div>
                          </>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-border-default">
                        <p className="text-[12px] font-normal text-text-secondary">
                          By requesting access, you are agreeing to the{' '}
                          <button
                            type="button"
                            onClick={() =>
                              onShowToast?.('Google Business Profile Terms of Services opened.')
                            }
                            className="text-primary hover:underline cursor-pointer font-normal"
                          >
                            Terms of services
                          </button>{' '}
                          and{' '}
                          <button
                            type="button"
                            onClick={() => onShowToast?.('Google Privacy Policy opened.')}
                            className="text-primary hover:underline cursor-pointer font-normal"
                          >
                            Privacy policy.
                          </button>
                        </p>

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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* STEP 2 */}
            <div className={cardShellClass(2)}>
              {renderStepCardHeader(
                2,
                'Do you want to add a location customers can visit, like a store or office?'
              )}
              <AnimatePresence initial={false}>
                {activeStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-border-default overflow-hidden"
                  >
                    <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-3xl">
                      <p className="text-[13px] font-normal text-text-secondary">
                        This location will show up on Google Maps and Search when customers are looking for your business
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                          {
                            value: 'yes' as const,
                            label: 'Yes',
                            desc: 'Show physical showroom or office on Google Maps',
                          },
                          {
                            value: 'no' as const,
                            label: 'No',
                            desc: 'Service-area business only without walk-in storefront',
                          },
                        ].map((opt) => {
                          const selected = visitLocation === opt.value;
                          return (
                            <label
                              key={opt.value}
                              className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                                selected
                                  ? 'border-primary bg-primary-container/40 ring-2 ring-primary/10'
                                  : 'border-border-default bg-bg-surface hover:border-border-emphasis'
                              }`}
                            >
                              <input
                                type="radio"
                                name="visitLocation"
                                checked={selected}
                                onChange={() => setVisitLocation(opt.value)}
                                className="mt-0.5 w-4 h-4 accent-[#1867FF] cursor-pointer"
                              />
                              <div>
                                <div className="text-[14px] font-normal text-text-primary">
                                  {opt.label}
                                </div>
                                <div className="text-[12px] font-normal text-text-secondary mt-0.5">
                                  {opt.desc}
                                </div>
                              </div>
                            </label>
                          );
                        })}
                      </div>

                      <div className="flex justify-end gap-2.5 pt-2 border-t border-border-default">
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* STEP 3 */}
            <div className={cardShellClass(3)}>
              {renderStepCardHeader(3, 'Enter your business address')}
              <AnimatePresence initial={false}>
                {activeStep === 3 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-border-default overflow-hidden"
                  >
                    <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-3xl">
                      <p className="text-[13px] font-normal text-text-secondary">
                        Add a location where customers can visit your business in person
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[13px] font-normal text-text-secondary mb-1.5">
                            Country/Region <span className="text-error">*</span>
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
                          <label className="block text-[13px] font-normal text-text-secondary mb-1.5">
                            Street Address <span className="text-error">*</span>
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
                          <label className="block text-[13px] font-normal text-text-secondary mb-1.5">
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
                          <label className="block text-[13px] font-normal text-text-secondary mb-1.5">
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
                          <label className="block text-[13px] font-normal text-text-secondary mb-1.5">
                            City <span className="text-error">*</span>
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
                          <label className="block text-[13px] font-normal text-text-secondary mb-1.5">
                            Pincode <span className="text-error">*</span>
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
                        <label className="block text-[13px] font-normal text-text-secondary mb-1.5">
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

                      <div className="flex justify-end gap-2.5 pt-2 border-t border-border-default">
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* STEP 4 */}
            <div className={cardShellClass(4)}>
              {renderStepCardHeader(4, 'Where are you located?')}
              <AnimatePresence initial={false}>
                {activeStep === 4 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-border-default overflow-hidden"
                  >
                    <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-3xl">
                      <p className="text-[13px] font-normal text-text-secondary">
                        Drag and zoom the map and position the marker on the exact spot where your business is located.
                      </p>

                      <div
                        ref={mapRef}
                        onClick={handleMapClick}
                        className="relative w-full h-[320px] rounded-xl border border-border-default bg-[#EEF2F6] overflow-hidden cursor-crosshair select-none shadow-inner"
                      >
                        <svg
                          className="absolute inset-0 w-full h-full pointer-events-none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect width="100%" height="100%" fill="#EFECE6" />
                          <path
                            d="M-20 70 L1100 130 M-20 190 L1100 165 M-20 280 L1100 260"
                            stroke="#FFFFFF"
                            strokeWidth="12"
                            fill="none"
                          />
                          <path
                            d="M140 -10 L185 360 M420 -10 L390 360 M720 -10 L750 360"
                            stroke="#FFFFFF"
                            strokeWidth="10"
                            fill="none"
                          />
                          <path
                            d="M0 130 Q 280 110 540 180 T 1100 200"
                            stroke="#FDE68A"
                            strokeWidth="6"
                            fill="none"
                          />
                          <rect x="210" y="30" width="160" height="75" rx="10" fill="#D5ECCD" />
                          <rect x="520" y="195" width="190" height="80" rx="10" fill="#D5ECCD" />
                          <text x="235" y="72" fill="#4B7A47" fontSize="11" fontWeight="400">
                            {city || 'City Center Park'}
                          </text>
                        </svg>

                        <div className="absolute top-3 left-3 bg-bg-surface/95 backdrop-blur-xs border border-border-default rounded-xl px-3.5 py-2 shadow-xs text-[12px] font-normal text-text-secondary flex items-center gap-2">
                          <MapPin size={14} className="text-primary" />
                          <span>
                            {businessName || 'Business Location'} ({mapPin.lat}, {mapPin.lng}) • Zoom{' '}
                            {mapZoom}x
                          </span>
                        </div>

                        <div
                          style={{ left: `${mapPin.xPct}%`, top: `${mapPin.yPct}%` }}
                          className="absolute -translate-x-1/2 -translate-y-full pointer-events-none flex flex-col items-center transition-all duration-150"
                        >
                          <div className="w-9 h-9 rounded-full bg-error-strong text-white shadow-lg border-2 border-white flex items-center justify-center">
                            <MapPin size={17} />
                          </div>
                          <span className="mt-1 px-2.5 py-0.5 rounded-full bg-slate-900/85 text-white text-[10px] font-normal whitespace-nowrap shadow-xs">
                            Click map to move pin
                          </span>
                        </div>

                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute bottom-3 right-3 flex flex-col bg-bg-surface border border-border-default rounded-xl shadow-sm overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() => setMapZoom((z) => Math.min(20, z + 1))}
                            className="w-9 h-9 flex items-center justify-center text-text-secondary hover:bg-bg-surface-secondary border-b border-border-default cursor-pointer"
                            title="Zoom In"
                          >
                            <Plus size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setMapZoom((z) => Math.max(8, z - 1))}
                            className="w-9 h-9 flex items-center justify-center text-text-secondary hover:bg-bg-surface-secondary cursor-pointer"
                            title="Zoom Out"
                          >
                            <Minus size={15} />
                          </button>
                        </div>
                      </div>

                      <div className="flex justify-end gap-2.5 pt-2 border-t border-border-default">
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* STEP 5 */}
            <div className={cardShellClass(5)}>
              {renderStepCardHeader(5, 'Do you provide deliveries or home and office visits?')}
              <AnimatePresence initial={false}>
                {activeStep === 5 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-border-default overflow-hidden"
                  >
                    <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-3xl">
                      <p className="text-[13px] font-normal text-text-secondary">
                        For example, if you visit or deliver to your customers, you can let them know where you are willing to go
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                          {
                            value: 'yes' as const,
                            label: 'Yes',
                            desc: 'Specify delivery zones or home/office visit areas next',
                          },
                          {
                            value: 'no' as const,
                            label: 'No',
                            desc: 'Customers visit our store location directly',
                          },
                        ].map((opt) => {
                          const selected = providesDelivery === opt.value;
                          return (
                            <label
                              key={opt.value}
                              className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                                selected
                                  ? 'border-primary bg-primary-container/40 ring-2 ring-primary/10'
                                  : 'border-border-default bg-bg-surface hover:border-border-emphasis'
                              }`}
                            >
                              <input
                                type="radio"
                                name="providesDelivery"
                                checked={selected}
                                onChange={() => setProvidesDelivery(opt.value)}
                                className="mt-0.5 w-4 h-4 accent-[#1867FF] cursor-pointer"
                              />
                              <div>
                                <div className="text-[14px] font-normal text-text-primary">
                                  {opt.label}
                                </div>
                                <div className="text-[12px] font-normal text-text-secondary mt-0.5">
                                  {opt.desc}
                                </div>
                              </div>
                            </label>
                          );
                        })}
                      </div>

                      <div className="flex justify-end gap-2.5 pt-2 border-t border-border-default">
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* STEP 6 */}
            <div className={cardShellClass(6)}>
              {renderStepCardHeader(6, 'Add the areas you serve (optional)')}
              <AnimatePresence initial={false}>
                {activeStep === 6 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-border-default overflow-visible"
                  >
                    <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-3xl">
                      <p className="text-[13px] font-normal text-text-secondary">
                        Add areas where your business provides deliveries or home and office visits. This will appear on your Business Profile.
                      </p>

                      <div className="relative">
                        <label className="block text-[13px] font-normal text-text-secondary mb-1.5">
                          Areas
                        </label>
                        <div className="w-full min-h-[44px] px-4 py-2 rounded-xl border border-border-default bg-bg-surface flex flex-wrap items-center gap-1.5 shadow-2xs focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
                          {serviceAreas.map((area) => (
                            <span
                              key={area}
                              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-container text-primary text-[12px] font-normal border border-primary/80"
                            >
                              {area}
                              <button
                                type="button"
                                onClick={() =>
                                  setServiceAreas((prev) => prev.filter((a) => a !== area))
                                }
                                className="text-blue-400 hover:text-primary-dark cursor-pointer"
                              >
                                <X size={12} />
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
                            className="flex-1 min-w-[180px] text-[14px] font-normal text-text-primary outline-none placeholder:text-text-tertiary bg-transparent"
                          />
                          <Search size={15} className="text-text-tertiary shrink-0" />
                        </div>

                        {showAreaDropdown && filteredAreas.length > 0 && (
                          <>
                            <div
                              className="fixed inset-0 z-10"
                              onClick={() => setShowAreaDropdown(false)}
                            />
                            <div className="absolute left-0 right-0 top-full mt-1.5 bg-bg-surface border border-border-default rounded-xl shadow-xl z-20 max-h-48 overflow-y-auto p-1.5">
                              {filteredAreas.map((area) => (
                                <button
                                  key={area}
                                  type="button"
                                  onClick={() => handleAddArea(area)}
                                  className="w-full px-3.5 py-2.5 rounded-xl text-left text-[13px] font-normal text-text-secondary hover:bg-bg-surface-secondary hover:text-primary cursor-pointer transition-colors"
                                >
                                  {area}
                                </button>
                              ))}
                            </div>
                          </>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-border-default">
                        <p className="text-[12px] font-normal text-text-secondary">
                          You can change and add more later.
                        </p>
                        <div className="flex gap-2.5">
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* STEP 7 */}
            <div className={cardShellClass(7)}>
              {renderStepCardHeader(7, 'What contact details do you want to show to customers?')}
              <AnimatePresence initial={false}>
                {activeStep === 7 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-border-default overflow-hidden"
                  >
                    <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-3xl">
                      <p className="text-[13px] font-normal text-text-secondary">
                        Help customers get in touch by including this info on your listing
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[13px] font-normal text-text-secondary mb-1.5">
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
                          <label className="block text-[13px] font-normal text-text-secondary mb-1.5">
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
                      </div>

                      <div className="flex justify-end gap-2.5 pt-2 border-t border-border-default">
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* STEP 8 */}
            <div className={cardShellClass(8)}>
              {renderStepCardHeader(8, 'Add business hours')}
              <AnimatePresence initial={false}>
                {activeStep === 8 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-border-default overflow-hidden"
                  >
                    <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-3xl">
                      <p className="text-[13px] font-normal text-text-secondary">
                        Let customers know when you are open for business{' '}
                        <button
                          type="button"
                          onClick={() =>
                            onShowToast?.('Business Hours help customers plan visits accurately.')
                          }
                          className="text-primary hover:underline font-normal cursor-pointer"
                        >
                          Learn more
                        </button>
                      </p>

                      <div className="flex flex-col gap-2.5">
                        {DAYS_OF_WEEK.map((day) => {
                          const row = businessHours[day];
                          return (
                            <div
                              key={day}
                              className={`grid grid-cols-1 sm:grid-cols-[140px_90px_1fr_1fr] items-center gap-3 px-4 py-3 rounded-xl border transition-colors ${
                                row.enabled
                                  ? 'bg-bg-surface border-primary/80 shadow-2xs'
                                  : 'bg-bg-page/70 border-border-default/70'
                              }`}
                            >
                              <span className="text-[14px] font-normal text-text-primary">{day}</span>

                              <div className="flex items-center gap-2.5">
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
                                        openTime: !prev[day].enabled
                                          ? prev[day].openTime || '09:00'
                                          : '',
                                        closeTime: !prev[day].enabled
                                          ? prev[day].closeTime || '17:00'
                                          : '',
                                      },
                                    }))
                                  }
                                  className={`w-10 h-5 rounded-full p-0.5 transition-colors flex items-center cursor-pointer ${
                                    row.enabled ? 'bg-primary' : 'bg-border-emphasis'
                                  }`}
                                >
                                  <span
                                    className={`w-4 h-4 rounded-full bg-bg-surface shadow-xs transition-transform ${
                                      row.enabled ? 'translate-x-5' : 'translate-x-0'
                                    }`}
                                  />
                                </button>
                                <span
                                  className={`text-[11px] font-normal uppercase tracking-wide ${
                                    row.enabled ? 'text-success-dark' : 'text-text-tertiary'
                                  }`}
                                >
                                  {row.enabled ? 'Open' : 'Closed'}
                                </span>
                              </div>

                              <div className="relative">
                                <label className="block text-[11px] font-normal uppercase tracking-wider text-text-tertiary mb-1">
                                  Open Time
                                </label>
                                <div className="relative">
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
                                    className={`w-full h-[38px] px-3 rounded-xl border text-[13px] font-normal outline-none transition-all ${
                                      row.enabled
                                        ? 'border-border-default text-text-primary bg-bg-surface focus:border-primary focus:ring-2 focus:ring-primary/15'
                                        : 'border-border-default/70 text-text-tertiary bg-bg-surface-secondary/60 cursor-not-allowed'
                                    }`}
                                  />
                                </div>
                              </div>

                              <div className="relative">
                                <label className="block text-[11px] font-normal uppercase tracking-wider text-text-tertiary mb-1">
                                  Close Time
                                </label>
                                <div className="relative">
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
                                    className={`w-full h-[38px] px-3 rounded-xl border text-[13px] font-normal outline-none transition-all ${
                                      row.enabled
                                        ? 'border-border-default text-text-primary bg-bg-surface focus:border-primary focus:ring-2 focus:ring-primary/15'
                                        : 'border-border-default/70 text-text-tertiary bg-bg-surface-secondary/60 cursor-not-allowed'
                                    }`}
                                  />
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex justify-end gap-2.5 pt-2 border-t border-border-default">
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* STEP 9 */}
            <div className={cardShellClass(9)}>
              {renderStepCardHeader(9, 'Add business description')}
              <AnimatePresence initial={false}>
                {activeStep === 9 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-border-default overflow-hidden"
                  >
                    <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-3xl">
                      <p className="text-[13px] font-normal text-text-secondary">
                        Let customers learn more about your business by adding a description to your Business Profile on Search, Maps, and other Google services.{' '}
                        <button
                          type="button"
                          onClick={() =>
                            onShowToast?.('Google Business Profile description guidelines.')
                          }
                          className="text-primary hover:underline font-normal cursor-pointer"
                        >
                          Learn more
                        </button>
                      </p>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-[13px] font-normal text-text-secondary">
                            Description
                          </label>
                          <span className="px-2.5 py-0.5 rounded-full bg-bg-surface-secondary text-text-secondary text-[11px] font-normal tabular-nums">
                            {description.length}/750
                          </span>
                        </div>
                        <textarea
                          rows={4}
                          maxLength={750}
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder="Enter Description"
                          className="w-full px-4 py-3 rounded-xl border border-border-default bg-bg-surface text-[14px] font-normal text-text-primary shadow-2xs outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 placeholder:text-text-tertiary resize-y"
                        />
                      </div>

                      <div className="flex justify-end gap-2.5 pt-2 border-t border-border-default">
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* STEP 10 */}
            <div className={cardShellClass(10)}>
              {renderStepCardHeader(10, 'Add photos of your business')}
              <AnimatePresence initial={false}>
                {activeStep === 10 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-border-default overflow-hidden"
                  >
                    <div className="p-6 bg-bg-surface flex flex-col gap-4 rounded-b-3xl">
                      <p className="text-[13px] font-normal text-text-secondary">
                        Show off your products or services and let customers peek inside your business.{' '}
                        <button
                          type="button"
                          onClick={() =>
                            onShowToast?.('Add storefront, interior, and product photos.')
                          }
                          className="text-primary hover:underline font-normal cursor-pointer"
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
                        className="border-2 border-dashed border-primary/25 hover:border-primary bg-primary-container/35 hover:bg-primary-container/70 rounded-xl py-9 px-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all group"
                      >
                        <div className="w-12 h-12 rounded-xl bg-bg-surface text-primary shadow-sm border border-primary-container flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                          <Upload size={22} />
                        </div>
                        <p className="text-[14px] font-normal text-text-primary">
                          Click or drag file to this area to upload
                        </p>
                        <p className="text-[12px] font-normal text-text-secondary mt-1">
                          Support for a single or bulk upload
                        </p>
                      </div>

                      {photos.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {photos.map((photo) => (
                            <div
                              key={photo.id}
                              className="relative group rounded-xl overflow-hidden border border-border-default aspect-square bg-bg-surface-secondary shadow-xs"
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
                                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-slate-900/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                                title="Remove"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex justify-end gap-2.5 pt-2 border-t border-border-default">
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Completion & Submit Card */}
          <div className="bg-bg-surface rounded-xl border border-border-default/80 shadow-xs px-6 py-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center border ${
                  canSubmit
                    ? 'bg-success-container text-success-dark border-success/25'
                    : 'bg-bg-surface-secondary text-text-tertiary border-border-default'
                }`}
              >
                <Clock size={17} />
              </div>
              <div>
                <p className="text-[14px] font-normal text-text-primary">
                  All steps completed - you&apos;re finished
                </p>
                <p className="text-[12px] font-normal text-text-secondary">
                  {canSubmit
                    ? 'Ready to create this business profile and add it to GeoBiz Status.'
                    : 'Fill in Store Code, Business Name, and Category in Step 1 to enable submission.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2 rounded-xl border border-border-default bg-bg-surface text-[13px] font-normal uppercase tracking-wide text-text-secondary hover:bg-bg-surface-secondary transition-colors cursor-pointer"
              >
                RESET
              </button>
              <button
                type="button"
                disabled={!canSubmit}
                onClick={handleSubmit}
                className={`px-6 py-2 rounded-xl text-[13px] font-normal uppercase tracking-wide transition-all ${
                  canSubmit
                    ? 'bg-primary text-white hover:bg-primary-dark active:scale-95 cursor-pointer shadow-sm'
                    : 'bg-bg-surface-secondary text-text-tertiary border border-border-default cursor-not-allowed'
                }`}
              >
                SUBMIT
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
