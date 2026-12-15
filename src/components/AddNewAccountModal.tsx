import React, { useState } from 'react';
import { Info, X } from 'lucide-react';
import type { AccountServiceSubscription } from './AccountDetailView';

export interface NewAccountSubmitPayload {
  name: string;
  activeService: number;
  usersCount: number;
  services: AccountServiceSubscription[];
  owner: string;
  email: string;
  companyAddress: string;
  country: string;
  state: string;
  city: string;
  industry: string;
  zipCode: string;
  contactNumber: string;
  productMaster: 'Yes' | 'No';
  languages: string[];
  clientType: 'Brand' | 'Hyperlocal';
  domainAbbr: string;
  billingType: string;
}

interface AddNewAccountModalProps {
  onClose: () => void;
  onConfirm: (payload: NewAccountSubmitPayload) => void;
}

const SERVICE_ITEMS = [
  'GeoBiz',
  'ContentX',
  'BAM',
  'Socionix',
  'Campnex',
  'TrendVizor',
  'Vizorex',
  'SalesConnect',
  'Mint360',
] as const;

const OWNER_OPTIONS = [
  'Giriraj Vyas',
  'Puja Mishra',
  'Komalpreet Kaur',
  'Rohan Mehta',
  'AccountManager',
];

const COUNTRY_OPTIONS = ['India', 'United States', 'United Arab Emirates', 'United Kingdom', 'Singapore'];

const STATES_BY_COUNTRY: Record<string, string[]> = {
  India: ['Maharashtra', 'Delhi NCR', 'Karnataka', 'Haryana', 'Manipur', 'West Bengal', 'Assam', 'Tamil Nadu'],
  'United States': ['California', 'Florida', 'Michigan', 'Arizona', 'North Carolina', 'Nevada', 'Pennsylvania'],
  'United Arab Emirates': ['Dubai', 'Abu Dhabi', 'Sharjah'],
  'United Kingdom': ['England', 'Scotland', 'Wales'],
  Singapore: ['Central Region', 'East Region', 'West Region'],
};

const CITIES_BY_STATE: Record<string, string[]> = {
  Maharashtra: ['Pune', 'Mumbai', 'Sangamner', 'Satana', 'Nagpur'],
  'Delhi NCR': ['New Delhi', 'Gurugram', 'Noida'],
  Karnataka: ['Bengaluru', 'Devanahalli', 'Mysuru'],
  Haryana: ['Gurugram', 'Faridabad'],
  Manipur: ['Imphal'],
  'West Bengal': ['Kolkata', 'Bangaon'],
  Assam: ['Guwahati', 'Nagaon'],
  'Tamil Nadu': ['Chennai', 'Coimbatore'],
  California: ['Los Angeles', 'San Jose', 'San Francisco'],
  Florida: ['Miami', 'Orlando', 'Tampa'],
  Michigan: ['Lincoln Park', 'Detroit'],
  Arizona: ['Mesa', 'Phoenix'],
  'North Carolina': ['Ballantyne', 'Charlotte'],
  Nevada: ['Las Vegas', 'Midtown'],
  Pennsylvania: ['Allentown', 'Philadelphia'],
};

const INDUSTRY_OPTIONS = [
  'Automotive & EV',
  'Insurance & FinTech',
  'Building Materials',
  'Retail & Ecommerce',
  'Consumer Durables',
  'Agri & Lifesciences',
];

const LANGUAGE_OPTIONS = ['English', 'Hindi', 'Marathi', 'Bengali', 'Tamil', 'Spanish'];
const USER_LIMIT_OPTIONS = ['10', '20', '50', '100', '200', '500', '1000', '1500', '2000', '3000'];
const BILLING_OPTIONS = ['Monthly Retainer', 'Quarterly Billing', 'Annual Contract', 'Enterprise Custom'];

export function AddNewAccountModal({ onClose, onConfirm }: AddNewAccountModalProps) {
  const [activeTab, setActiveTab] = useState<'basic' | 'services'>('basic');

  // Basic Information state
  const [accountName, setAccountName] = useState('');
  const [accountOwner, setAccountOwner] = useState('');
  const [email, setEmail] = useState('');
  const [companyAddress, setCompanyAddress] = useState('');
  const [country, setCountry] = useState('');
  const [stateName, setStateName] = useState('');
  const [city, setCity] = useState('');
  const [industry, setIndustry] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [productMaster, setProductMaster] = useState<'Yes' | 'No'>('Yes');
  const [languages, setLanguages] = useState<string[]>(['English']);
  const [languagePickerVal, setLanguagePickerVal] = useState('');
  const [clientType, setClientType] = useState<'Brand' | 'Hyperlocal'>('Brand');
  const [domainAbbr, setDomainAbbr] = useState('');
  const [billingType, setBillingType] = useState('');
  const [showDomainTip, setShowDomainTip] = useState(false);

  // Add Services state
  const [serviceConfigs, setServiceConfigs] = useState<
    Record<string, { enabled: boolean; userLimit: string }>
  >(() =>
    Object.fromEntries(SERVICE_ITEMS.map((name) => [name, { enabled: false, userLimit: '' }]))
  );

  const availableStates = country ? STATES_BY_COUNTRY[country] || [] : [];
  const availableCities = stateName ? CITIES_BY_STATE[stateName] || [stateName] : [];

  const handleToggleService = (name: string) => {
    setServiceConfigs((prev) => ({
      ...prev,
      [name]: {
        ...prev[name],
        enabled: !prev[name].enabled,
      },
    }));
  };

  const handleChangeLimit = (name: string, userLimit: string) => {
    setServiceConfigs((prev) => ({
      ...prev,
      [name]: {
        ...prev[name],
        userLimit,
      },
    }));
  };

  const handleAddLanguage = (lang: string) => {
    if (!lang || languages.includes(lang)) return;
    setLanguages((prev) => [...prev, lang]);
    setLanguagePickerVal('');
  };

  const handleConfirm = () => {
    const trimmedName = accountName.trim() || 'New Account';
    const enabledEntries = Object.entries(serviceConfigs)
      .filter(([, cfg]) => (cfg as { enabled: boolean; userLimit: string }).enabled)
      .map(([name, cfg]) => ({
        name,
        endDate: '31/12/2026',
        userLimit: (cfg as { enabled: boolean; userLimit: string }).userLimit || '100',
      }));
    const activeServiceCount = enabledEntries.length;
    const totalUserLimit = enabledEntries.reduce<number>(
      (sum, item) => sum + (Number(item.userLimit) || 0),
      0
    );

    onConfirm({
      name: trimmedName,
      activeService: activeServiceCount,
      usersCount: totalUserLimit,
      services: enabledEntries,
      owner: accountOwner,
      email,
      companyAddress,
      country,
      state: stateName,
      city,
      industry,
      zipCode,
      contactNumber,
      productMaster,
      languages,
      clientType,
      domainAbbr,
      billingType,
    });
  };

  const inputBaseClass =
    'w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 transition-all';
  const selectClass = (val: string) =>
    `w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 transition-all cursor-pointer ${
      val ? 'text-slate-800' : 'text-slate-400'
    }`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
      <div
        className="fixed inset-0 bg-black/35 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Add New Account"
        className="relative z-10 w-full max-w-[920px] max-h-[88dvh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-slate-100/80 border-b border-slate-200 flex items-center justify-between shrink-0">
          <h3 className="text-[16px] font-extrabold text-slate-900">Add New Account</h3>
          <button
            type="button"
            aria-label="Close Add New Account"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-200/70 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Folder-style Tabs */}
        <div className="px-6 pt-4 border-b border-slate-200 bg-white flex items-end gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('basic')}
            className={`px-4 py-2.5 text-[13px] font-bold rounded-t-xl border border-b-0 transition-colors cursor-pointer -mb-px ${
              activeTab === 'basic'
                ? 'bg-white text-[#1867FF] border-slate-200'
                : 'bg-slate-50/70 text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            Basic Information
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('services')}
            className={`px-4 py-2.5 text-[13px] font-bold rounded-t-xl border border-b-0 transition-colors cursor-pointer -mb-px ${
              activeTab === 'services'
                ? 'bg-white text-[#1867FF] border-slate-200'
                : 'bg-slate-50/70 text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            Add Services
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 bg-white">
          {activeTab === 'basic' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-3">
              {/* Row 1: Account Name | Account Owner */}
              <div>
                <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                  Account Name
                </label>
                <input
                  type="text"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  placeholder="Enter Account's Name"
                  className={inputBaseClass}
                />
              </div>
              <div>
                <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                  Account Owner
                </label>
                <select
                  value={accountOwner}
                  onChange={(e) => setAccountOwner(e.target.value)}
                  className={selectClass(accountOwner)}
                >
                  <option value="">Select Account Owner</option>
                  {OWNER_OPTIONS.map((owner) => (
                    <option key={owner} value={owner}>
                      {owner}
                    </option>
                  ))}
                </select>
              </div>

              {/* Row 2: Email Address + Company Address */}
              <div>
                <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Client's Email Address"
                  className={inputBaseClass}
                />
              </div>
              <div>
                <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                  Company Address
                </label>
                <textarea
                  rows={2}
                  value={companyAddress}
                  onChange={(e) => setCompanyAddress(e.target.value)}
                  placeholder="Enter Address"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#1867FF] focus:ring-2 focus:ring-[#1867FF]/15 transition-all resize-y"
                />
              </div>

              {/* Row 3: Country | State */}
              <div>
                <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                  Country
                </label>
                <select
                  value={country}
                  onChange={(e) => {
                    setCountry(e.target.value);
                    setStateName('');
                    setCity('');
                  }}
                  className={selectClass(country)}
                >
                  <option value="">Select Country</option>
                  {COUNTRY_OPTIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                  State
                </label>
                <select
                  value={stateName}
                  onChange={(e) => {
                    setStateName(e.target.value);
                    setCity('');
                  }}
                  className={selectClass(stateName)}
                >
                  <option value="">Select State</option>
                  {(availableStates.length > 0 ? availableStates : ['Maharashtra', 'Delhi NCR', 'Karnataka']).map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              {/* Row 4: City | Industry */}
              <div>
                <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                  City
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className={selectClass(city)}
                >
                  <option value="">Select City</option>
                  {(availableCities.length > 0 ? availableCities : ['Pune', 'Gurugram', 'Bengaluru', 'Mumbai']).map((ct) => (
                    <option key={ct} value={ct}>
                      {ct}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                  Industry
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className={selectClass(industry)}
                >
                  <option value="">Enter Industry</option>
                  {INDUSTRY_OPTIONS.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
              </div>

              {/* Row 5: Postal / Zip Code | Contact Number (+91) */}
              <div>
                <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                  Postal / Zip Code
                </label>
                <input
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder="Enter Zip Code"
                  className={inputBaseClass}
                />
              </div>
              <div>
                <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                  Contact Number
                </label>
                <div className="flex h-10 rounded-xl border border-slate-200 overflow-hidden focus-within:border-[#1867FF] focus-within:ring-2 focus-within:ring-[#1867FF]/15 transition-all">
                  <span className="px-3.5 bg-slate-50 border-r border-slate-200 text-[13px] font-semibold text-slate-700 flex items-center shrink-0">
                    +91
                  </span>
                  <input
                    type="tel"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="Enter Account's Contact Number"
                    className="flex-1 px-3.5 bg-white text-[13px] font-medium text-slate-800 placeholder:text-slate-400 outline-none"
                  />
                </div>
              </div>

              {/* Row 6: Product Master | Preferred Language */}
              <div>
                <label className="block text-[12.5px] font-bold text-slate-800 mb-2">
                  Product Master
                </label>
                <div className="flex items-center gap-6 pt-1">
                  {(['Yes', 'No'] as const).map((val) => (
                    <label
                      key={val}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-800 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="productMaster"
                        checked={productMaster === val}
                        onChange={() => setProductMaster(val)}
                        className="w-4 h-4 accent-[#1867FF] cursor-pointer"
                      />
                      <span>{val}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                  Preferred Language
                </label>
                <div className="min-h-10 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 focus-within:border-[#1867FF] focus-within:ring-2 focus-within:ring-[#1867FF]/15">
                  <div className="flex flex-wrap items-center gap-1.5 flex-1">
                    {languages.map((lang) => (
                      <span
                        key={lang}
                        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#1867FF] text-white text-[12px] font-semibold"
                      >
                        <span>{lang}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setLanguages((prev) => prev.filter((item) => item !== lang))
                          }
                          className="hover:text-blue-100 cursor-pointer"
                          aria-label={`Remove ${lang}`}
                        >
                          <X size={11} />
                        </button>
                      </span>
                    ))}
                    <select
                      value={languagePickerVal}
                      onChange={(e) => handleAddLanguage(e.target.value)}
                      className="text-[12px] text-slate-500 bg-transparent outline-none cursor-pointer"
                      aria-label="Add preferred language"
                    >
                      <option value="">{languages.length === 0 ? 'Select Language' : '+ Add'}</option>
                      {LANGUAGE_OPTIONS.filter((l) => !languages.includes(l)).map((lang) => (
                        <option key={lang} value={lang}>
                          {lang}
                        </option>
                      ))}
                    </select>
                  </div>
                  {languages.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setLanguages([])}
                      className="text-slate-400 hover:text-slate-600 px-1 cursor-pointer"
                      aria-label="Clear all languages"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>

              {/* Row 7: Client Type | Preferred Domain Abbreviation */}
              <div>
                <label className="block text-[12.5px] font-bold text-slate-800 mb-2">
                  Client Type
                </label>
                <div className="flex items-center gap-6 pt-1">
                  {(['Brand', 'Hyperlocal'] as const).map((type) => (
                    <label
                      key={type}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-800 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="clientType"
                        checked={clientType === type}
                        onChange={() => setClientType(type)}
                        className="w-4 h-4 accent-[#1867FF] cursor-pointer"
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <label className="text-[12.5px] font-bold text-slate-800">
                    Preferred Domain Abbreviation
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowDomainTip((v) => !v)}
                    onMouseEnter={() => setShowDomainTip(true)}
                    onMouseLeave={() => setShowDomainTip(false)}
                    className="text-[#1867FF] hover:text-[#0E57E8] cursor-pointer"
                    aria-label="Preferred Domain Abbreviation info"
                  >
                    <Info size={14} />
                  </button>
                </div>
                {showDomainTip && (
                  <div className="absolute right-0 -top-8 bg-slate-900 text-white text-[11px] font-medium px-2.5 py-1 rounded-lg shadow-md z-20 whitespace-nowrap">
                    Short prefix used for client portal & microsite URLs (e.g. bajaj, nada)
                  </div>
                )}
                <input
                  type="text"
                  value={domainAbbr}
                  onChange={(e) => setDomainAbbr(e.target.value)}
                  placeholder="Enter Preferred Domain Abbreviation"
                  className={inputBaseClass}
                />
              </div>

              {/* Row 8: Billing Type */}
              <div>
                <label className="block text-[12.5px] font-bold text-slate-800 mb-1.5">
                  Billing Type
                </label>
                <select
                  value={billingType}
                  onChange={(e) => setBillingType(e.target.value)}
                  className={selectClass(billingType)}
                >
                  <option value="">Select Billing Type</option>
                  {BILLING_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
              {SERVICE_ITEMS.map((service) => {
                const cfg = serviceConfigs[service];
                return (
                  <div
                    key={service}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <button
                        type="button"
                        role="switch"
                        aria-checked={cfg.enabled}
                        aria-label={`Enable ${service}`}
                        onClick={() => handleToggleService(service)}
                        className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center cursor-pointer shrink-0 ${
                          cfg.enabled ? 'bg-[#1867FF]' : 'bg-slate-300'
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                            cfg.enabled ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                      <span className="text-[13.5px] font-bold text-slate-800">
                        {service}
                      </span>
                    </div>

                    <select
                      value={cfg.userLimit}
                      disabled={!cfg.enabled}
                      onChange={(e) => handleChangeLimit(service, e.target.value)}
                      className={`h-9 w-44 px-3 rounded-xl border text-[12.5px] font-medium outline-none transition-all ${
                        cfg.enabled
                          ? `border-slate-300 bg-white focus:border-[#1867FF] cursor-pointer ${
                              cfg.userLimit ? 'text-slate-800' : 'text-slate-400'
                            }`
                          : 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <option value="">User Limit...</option>
                      {USER_LIMIT_OPTIONS.map((limit) => (
                        <option key={limit} value={limit}>
                          {limit}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="px-6 py-4 border-t border-slate-200 bg-white flex items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[12.5px] font-bold text-slate-700 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          {activeTab === 'basic' ? (
            <button
              type="button"
              onClick={() => setActiveTab('services')}
              className="px-5 py-2 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-[12.5px] font-extrabold shadow-xs active:scale-95 transition-all cursor-pointer"
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              onClick={handleConfirm}
              className="px-5 py-2 rounded-xl bg-[#1867FF] hover:bg-[#0E57E8] text-white text-[12.5px] font-extrabold shadow-xs active:scale-95 transition-all cursor-pointer"
            >
              Confirm
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
