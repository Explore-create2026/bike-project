import {
  Bike as BikeIcon,
  Edit3,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageSquare,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Sliders,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import React, {useEffect, useMemo, useState} from 'react';
import {CATEGORY_STUDIO_IMAGES, formatINR, formatKM} from '../config/showroomConfig';
import {useShowroom} from '../context/ShowroomContext';
import {BRANDS_LIST} from '../data/demoContent';
import type {
  AvailabilityStatus,
  Bike,
  BikeCategory,
  BrandName,
  EnquiryStatus,
  FuelType,
} from '../types/showroom';

type AdminTab = 'overview' | 'bikes' | 'enquiries' | 'settings';

const CATEGORIES: BikeCategory[] = [
  'Cruiser',
  'Sport',
  'Naked',
  'Adventure',
  'Commuter',
  'Scooter',
];

const EMPTY_BIKE_FORM: Omit<Bike, 'id' | 'isDemo'> = {
  brand: 'Royal Enfield',
  model: '',
  year: 2023,
  registrationYear: 2023,
  price: 125000,
  kmDriven: 8500,
  engineCc: 349,
  transmission: '5-Speed Manual',
  fuelType: 'Petrol',
  ownership: '1st Owner',
  registrationCity: 'Demo City (RTO-01)',
  location: 'Auto Hub Road, Demo City',
  condition: 'Excellent — Demo Inspection Passed',
  category: 'Cruiser',
  color: 'Matte Black',
  image: CATEGORY_STUDIO_IMAGES.Cruiser,
  galleryImages: [],
  featured: false,
  status: 'Available',
  overview:
    'Well-maintained pre-owned motorcycle displayed in the Bike World demo showcase.',
  highlights: ['Demo Inspection Done', 'Clear RC Record'],
};

export function AdminDashboardPage() {
  const {
    bikes,
    enquiries,
    settings,
    whyChooseItems,
    isAdminAuthenticated,
    loginDemoAdmin,
    logoutDemoAdmin,
    addBike,
    updateBike,
    deleteBike,
    setBikeStatus,
    updateEnquiryStatus,
    updateSettings,
    updateWhyChooseItems,
    resetDemoData,
  } = useShowroom();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [loginName, setLoginName] = useState('Showroom Demo Owner');
  const [loginPasscode, setLoginPasscode] = useState('DEMO-SHOWROOM');

  // Bike Management filters & modal state
  const [bikeSearch, setBikeSearch] = useState('');
  const [bikeBrandFilter, setBikeBrandFilter] = useState('');
  const [bikeStatusFilter, setBikeStatusFilter] = useState('');
  const [editingBikeId, setEditingBikeId] = useState<string | null>(null);
  const [isBikeModalOpen, setIsBikeModalOpen] = useState(false);
  const [bikeForm, setBikeForm] = useState<Omit<Bike, 'id' | 'isDemo'>>(EMPTY_BIKE_FORM);
  const [bikeFormError, setBikeFormError] = useState('');

  // Enquiry Management filters
  const [enquirySearch, setEnquirySearch] = useState('');
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState('');

  // Settings & Editable Why Choose Copy
  const [settingsDraft, setSettingsDraft] = useState(settings);
  const [whyDraft, setWhyDraft] = useState(whyChooseItems);
  const [saveBanner, setSaveBanner] = useState('');

  useEffect(() => {
    setSettingsDraft(settings);
  }, [settings]);

  useEffect(() => {
    setWhyDraft(whyChooseItems);
  }, [whyChooseItems]);

  const metrics = useMemo(() => {
    const total = bikes.length;
    const available = bikes.filter((b) => b.status === 'Available').length;
    const sold = bikes.filter((b) => b.status === 'Sold').length;
    const reserved = bikes.filter((b) => b.status === 'Reserved').length;
    return {total, available, sold, reserved, totalEnquiries: enquiries.length};
  }, [bikes, enquiries]);

  const filteredBikes = useMemo(() => {
    const q = bikeSearch.trim().toLowerCase();
    return bikes.filter((b) => {
      if (q && !`${b.brand} ${b.model} ${b.id}`.toLowerCase().includes(q)) {
        return false;
      }
      if (bikeBrandFilter && b.brand !== bikeBrandFilter) return false;
      if (bikeStatusFilter && b.status !== bikeStatusFilter) return false;
      return true;
    });
  }, [bikes, bikeSearch, bikeBrandFilter, bikeStatusFilter]);

  const filteredEnquiries = useMemo(() => {
    const q = enquirySearch.trim().toLowerCase();
    return enquiries.filter((e) => {
      if (
        q &&
        !`${e.customerName} ${e.mobileNumber} ${e.interestedBikeName} ${e.id}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      if (enquiryStatusFilter && e.status !== enquiryStatusFilter) return false;
      return true;
    });
  }, [enquiries, enquirySearch, enquiryStatusFilter]);

  const openAddBikeModal = () => {
    setEditingBikeId(null);
    setBikeForm(EMPTY_BIKE_FORM);
    setBikeFormError('');
    setIsBikeModalOpen(true);
  };

  const openEditBikeModal = (bike: Bike) => {
    setEditingBikeId(bike.id);
    const {id: _id, isDemo: _isDemo, ...rest} = bike;
    setBikeForm(rest);
    setBikeFormError('');
    setIsBikeModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setBikeFormError('Please select a valid image file (PNG, JPG, WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setBikeForm((prev) => ({
          ...prev,
          image: reader.result as string,
        }));
        setBikeFormError('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveBike = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bikeForm.model.trim()) {
      setBikeFormError('Please enter the motorcycle model name.');
      return;
    }
    if (bikeForm.price <= 0) {
      setBikeFormError('Selling price must be greater than zero.');
      return;
    }

    if (editingBikeId) {
      updateBike(editingBikeId, bikeForm);
    } else {
      addBike(bikeForm);
    }
    setIsBikeModalOpen(false);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(settingsDraft);
    updateWhyChooseItems(whyDraft);
    setSaveBanner('Settings and homepage marketing statements saved locally.');
    window.setTimeout(() => setSaveBanner(''), 3000);
  };

  const handleResetAll = () => {
    resetDemoData();
    setSaveBanner('Demo inventory, enquiries, and settings restored to defaults.');
    window.setTimeout(() => setSaveBanner(''), 3000);
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="bg-[#080808] min-h-[80vh] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md bg-[#111111] border border-white/10 rounded-lg p-7 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#FF6B22]">
              <Lock className="w-4 h-4" />
              <span>Frontend Prototype Portal</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-white">
              Demo Admin Login
            </h1>
            <p className="text-xs text-[#A1A1AA] leading-relaxed">
              This is a client-presentation admin prototype backed by browser <span className="font-mono text-white">localStorage</span>. No live server or private credentials are used.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              loginDemoAdmin();
            }}
            className="space-y-4"
          >
            <div>
              <label
                htmlFor="demo-admin-user"
                className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
              >
                Demo Profile Name
              </label>
              <input
                id="demo-admin-user"
                type="text"
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#080808] border border-white/15 rounded-md text-sm text-white outline-none focus:border-[#FF6B22]"
              />
            </div>

            <div>
              <label
                htmlFor="demo-admin-pass"
                className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
              >
                Prototype Access Label
              </label>
              <input
                id="demo-admin-pass"
                type="password"
                value={loginPasscode}
                onChange={(e) => setLoginPasscode(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#080808] border border-white/15 rounded-md text-sm text-white outline-none focus:border-[#FF6B22]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
            >
              Enter Demo Admin Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const navItems: {id: AdminTab; label: string; icon: React.ReactNode}[] = [
    {
      id: 'overview',
      label: 'Overview',
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: 'bikes',
      label: 'Bike Management',
      icon: <BikeIcon className="w-4 h-4" />,
    },
    {
      id: 'enquiries',
      label: 'Enquiry Management',
      icon: <MessageSquare className="w-4 h-4" />,
    },
    {
      id: 'settings',
      label: 'Showroom Content',
      icon: <Settings className="w-4 h-4" />,
    },
  ];

  return (
    <div className="bg-[#080808] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Prototype Notice */}
        <div className="mb-6 bg-[#111111] border border-[#FF6B22]/30 rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-[#D4D4D8]">
            <span className="text-[#FF6B22] font-semibold">
              Demo Admin Prototype:
            </span>{' '}
            Changes save to your browser&apos;s localStorage only. Not a production-secured backend.
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo Data</span>
            </button>
            <button
              type="button"
              onClick={logoutDemoAdmin}
              className="inline-flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Responsive Sidebar */}
          <aside className="lg:col-span-3 bg-[#111111] border border-white/10 rounded-lg p-3 lg:p-4 lg:sticky lg:top-24">
            <div className="hidden lg:block px-3 pb-3 mb-3 border-b border-white/10">
              <p className="font-display text-xl font-bold text-white">
                Showroom Console
              </p>
              <p className="text-xs text-[#71717A]">
                {settings.businessName} · Demo Mode
              </p>
            </div>
            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    activeTab === item.id
                      ? 'bg-[#FF6B22] text-white'
                      : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </aside>

          {/* Main Workspace */}
          <main className="lg:col-span-9 space-y-6">
            {saveBanner && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs px-4 py-3 rounded-md">
                {saveBanner}
              </div>
            )}

            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-[#111111] border border-white/10 rounded-lg p-5">
                    <p className="text-xs text-[#A1A1AA]">Total Bikes</p>
                    <p className="font-mono text-3xl font-bold text-white tabular-nums mt-1">
                      {metrics.total}
                    </p>
                  </div>
                  <div className="bg-[#111111] border border-white/10 rounded-lg p-5">
                    <p className="text-xs text-[#A1A1AA]">Available Bikes</p>
                    <p className="font-mono text-3xl font-bold text-emerald-400 tabular-nums mt-1">
                      {metrics.available}
                    </p>
                  </div>
                  <div className="bg-[#111111] border border-white/10 rounded-lg p-5">
                    <p className="text-xs text-[#A1A1AA]">Sold Bikes</p>
                    <p className="font-mono text-3xl font-bold text-rose-400 tabular-nums mt-1">
                      {metrics.sold}
                    </p>
                  </div>
                  <div className="bg-[#111111] border border-white/10 rounded-lg p-5">
                    <p className="text-xs text-[#A1A1AA]">Total Enquiries</p>
                    <p className="font-mono text-3xl font-bold text-[#FF6B22] tabular-nums mt-1">
                      {metrics.totalEnquiries}
                    </p>
                  </div>
                </div>

                <div className="bg-[#111111] border border-white/10 rounded-lg p-6">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <h2 className="font-display text-2xl font-bold text-white">
                      Recent Enquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('enquiries')}
                      className="text-xs font-semibold text-[#FF6B22] hover:text-[#ff8345]"
                    >
                      Manage All →
                    </button>
                  </div>

                  {enquiries.length === 0 ? (
                    <p className="text-sm text-[#A1A1AA]">
                      No enquiries recorded yet.
                    </p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="border-b border-white/10 text-xs text-[#71717A]">
                            <th className="py-2.5 pr-4 font-medium">Customer</th>
                            <th className="py-2.5 pr-4 font-medium">Mobile</th>
                            <th className="py-2.5 pr-4 font-medium">Interested Bike</th>
                            <th className="py-2.5 pr-4 font-medium">Date</th>
                            <th className="py-2.5 font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                          {enquiries.slice(0, 5).map((enq) => (
                            <tr key={enq.id} className="hover:bg-white/[0.02]">
                              <td className="py-3 pr-4 text-white font-medium">
                                {enq.customerName}
                              </td>
                              <td className="py-3 pr-4 font-mono text-xs text-[#A1A1AA] tabular-nums">
                                {enq.mobileNumber}
                              </td>
                              <td className="py-3 pr-4 text-[#D4D4D8]">
                                {enq.interestedBikeName}
                              </td>
                              <td className="py-3 pr-4 font-mono text-xs text-[#71717A] tabular-nums">
                                {new Date(enq.createdAt).toLocaleDateString('en-IN')}
                              </td>
                              <td className="py-3 text-xs font-medium text-[#FF6B22]">
                                {enq.status}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: BIKE MANAGEMENT */}
            {activeTab === 'bikes' && (
              <div className="bg-[#111111] border border-white/10 rounded-lg p-5 sm:p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-white">
                      Bike Inventory Management
                    </h2>
                    <p className="text-xs text-[#A1A1AA]">
                      Add, edit prices, upload images, toggle status, or remove demo listings.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={openAddBikeModal}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Bike</span>
                  </button>
                </div>

                {/* Search & Filters */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={bikeSearch}
                      onChange={(e) => setBikeSearch(e.target.value)}
                      placeholder="Search model or ID..."
                      className="w-full pl-9 pr-3 py-2 bg-[#080808] border border-white/15 rounded-md text-xs text-white outline-none focus:border-[#FF6B22]"
                    />
                  </div>
                  <select
                    value={bikeBrandFilter}
                    onChange={(e) => setBikeBrandFilter(e.target.value)}
                    className="px-3 py-2 bg-[#080808] border border-white/15 rounded-md text-xs text-white outline-none focus:border-[#FF6B22]"
                  >
                    <option value="">All Brands</option>
                    {BRANDS_LIST.map((b) => (
                      <option key={b.name} value={b.name}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={bikeStatusFilter}
                    onChange={(e) => setBikeStatusFilter(e.target.value)}
                    className="px-3 py-2 bg-[#080808] border border-white/15 rounded-md text-xs text-white outline-none focus:border-[#FF6B22]"
                  >
                    <option value="">All Statuses</option>
                    <option value="Available">Available</option>
                    <option value="Reserved">Reserved</option>
                    <option value="Sold">Sold</option>
                  </select>
                </div>

                {/* Responsive Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-xs text-[#71717A]">
                        <th className="py-2.5 pr-4 font-medium">Motorcycle</th>
                        <th className="py-2.5 pr-4 font-medium">Year / KM</th>
                        <th className="py-2.5 pr-4 font-medium">Selling Price</th>
                        <th className="py-2.5 pr-4 font-medium">Status</th>
                        <th className="py-2.5 text-right font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {filteredBikes.map((bike) => (
                        <tr key={bike.id} className="hover:bg-white/[0.02]">
                          <td className="py-3 pr-4">
                            <p className="font-semibold text-white">
                              {bike.brand} {bike.model}
                            </p>
                            <p className="font-mono text-[11px] text-[#71717A]">
                              {bike.id} · {bike.category}
                            </p>
                          </td>
                          <td className="py-3 pr-4 font-mono text-xs text-[#A1A1AA] tabular-nums whitespace-nowrap">
                            {bike.year} · {formatKM(bike.kmDriven)}
                          </td>
                          <td className="py-3 pr-4 font-mono font-semibold text-white tabular-nums whitespace-nowrap">
                            {formatINR(bike.price)}
                          </td>
                          <td className="py-3 pr-4">
                            <select
                              aria-label={`Change status for ${bike.model}`}
                              value={bike.status}
                              onChange={(e) =>
                                setBikeStatus(
                                  bike.id,
                                  e.target.value as AvailabilityStatus
                                )
                              }
                              className="px-2.5 py-1.5 bg-[#080808] border border-white/15 rounded text-xs text-white outline-none focus:border-[#FF6B22]"
                            >
                              <option value="Available">Available</option>
                              <option value="Reserved">Reserved</option>
                              <option value="Sold">Sold</option>
                            </select>
                          </td>
                          <td className="py-3 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => openEditBikeModal(bike)}
                                className="p-2 text-[#A1A1AA] hover:text-white bg-white/5 hover:bg-white/10 rounded transition-colors"
                                aria-label={`Edit ${bike.model}`}
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteBike(bike.id)}
                                className="p-2 text-rose-400 hover:text-rose-300 bg-white/5 hover:bg-rose-500/15 rounded transition-colors"
                                aria-label={`Delete ${bike.model}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 3: ENQUIRY MANAGEMENT */}
            {activeTab === 'enquiries' && (
              <div className="bg-[#111111] border border-white/10 rounded-lg p-5 sm:p-6 space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    Enquiry Management
                  </h2>
                  <p className="text-xs text-[#A1A1AA]">
                    Review customer enquiries submitted through bike pages and the contact form.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={enquirySearch}
                      onChange={(e) => setEnquirySearch(e.target.value)}
                      placeholder="Search customer, mobile, or bike..."
                      className="w-full pl-9 pr-3 py-2 bg-[#080808] border border-white/15 rounded-md text-xs text-white outline-none focus:border-[#FF6B22]"
                    />
                  </div>
                  <select
                    value={enquiryStatusFilter}
                    onChange={(e) => setEnquiryStatusFilter(e.target.value)}
                    className="px-3 py-2 bg-[#080808] border border-white/15 rounded-md text-xs text-white outline-none focus:border-[#FF6B22]"
                  >
                    <option value="">All Enquiry Statuses</option>
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Test Ride Scheduled">Test Ride Scheduled</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>

                {filteredEnquiries.length === 0 ? (
                  <p className="text-sm text-[#A1A1AA] py-6 text-center">
                    No matching enquiries found.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-white/10 text-xs text-[#71717A]">
                          <th className="py-2.5 pr-4 font-medium">Customer</th>
                          <th className="py-2.5 pr-4 font-medium">Mobile</th>
                          <th className="py-2.5 pr-4 font-medium">Interested Bike</th>
                          <th className="py-2.5 pr-4 font-medium">Date</th>
                          <th className="py-2.5 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {filteredEnquiries.map((enq) => (
                          <tr key={enq.id} className="hover:bg-white/[0.02]">
                            <td className="py-3 pr-4">
                              <p className="font-medium text-white">
                                {enq.customerName}
                              </p>
                              <p className="text-[11px] text-[#71717A]">
                                {enq.preferredContactTime}
                              </p>
                            </td>
                            <td className="py-3 pr-4 font-mono text-xs text-[#A1A1AA] tabular-nums">
                              {enq.mobileNumber}
                            </td>
                            <td className="py-3 pr-4">
                              <p className="text-white">{enq.interestedBikeName}</p>
                              <p className="text-[11px] text-[#71717A] max-w-xs truncate">
                                {enq.message}
                              </p>
                            </td>
                            <td className="py-3 pr-4 font-mono text-xs text-[#71717A] tabular-nums whitespace-nowrap">
                              {new Date(enq.createdAt).toLocaleDateString('en-IN')}
                            </td>
                            <td className="py-3">
                              <select
                                aria-label={`Status for ${enq.customerName}`}
                                value={enq.status}
                                onChange={(e) =>
                                  updateEnquiryStatus(
                                    enq.id,
                                    e.target.value as EnquiryStatus
                                  )
                                }
                                className="px-2.5 py-1.5 bg-[#080808] border border-white/15 rounded text-xs text-white outline-none focus:border-[#FF6B22]"
                              >
                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Test Ride Scheduled">
                                  Test Ride Scheduled
                                </option>
                                <option value="Closed">Closed</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: SHOWROOM SETTINGS & EDITABLE MARKETING COPY */}
            {activeTab === 'settings' && (
              <form
                onSubmit={handleSaveSettings}
                className="bg-[#111111] border border-white/10 rounded-lg p-6 space-y-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#FF6B22] font-medium mb-1">
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Configurable Business Details</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    Showroom Identity, Address &amp; Editable Marketing Copy
                  </h2>
                  <p className="text-xs text-[#A1A1AA] mt-1">
                    Update showroom name, demo address, contact placeholders, and customize the 4 &ldquo;Why Choose {settings.businessName}?&rdquo; statements displayed on the homepage.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                      Company / Showroom Name
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.businessName}
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          businessName: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#080808] border border-white/15 rounded-md text-sm text-white outline-none focus:border-[#FF6B22]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                      Short Address / Area
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.locationShort}
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          locationShort: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#080808] border border-white/15 rounded-md text-sm text-white outline-none focus:border-[#FF6B22]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                      Full Showroom Address
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.locationFull}
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          locationFull: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#080808] border border-white/15 rounded-md text-sm text-white outline-none focus:border-[#FF6B22]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                      WhatsApp Number (with country code, digits only)
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.whatsappNumber}
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          whatsappNumber: e.target.value.replace(/\D/g, ''),
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#080808] border border-white/15 rounded-md text-sm font-mono text-white outline-none focus:border-[#FF6B22]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                      Display Phone Number
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.phoneDisplay}
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          phoneDisplay: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#080808] border border-white/15 rounded-md text-sm text-white outline-none focus:border-[#FF6B22]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                      Showroom Email
                    </label>
                    <input
                      type="email"
                      value={settingsDraft.emailDisplay}
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          emailDisplay: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#080808] border border-white/15 rounded-md text-sm text-white outline-none focus:border-[#FF6B22]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                      Business Hours
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.businessHours}
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          businessHours: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#080808] border border-white/15 rounded-md text-sm text-white outline-none focus:border-[#FF6B22]"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-4">
                  <h3 className="font-display text-xl font-bold text-white">
                    Editable &ldquo;Why Choose {settings.businessName}?&rdquo; Cards
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {whyDraft.map((item, idx) => (
                      <div
                        key={item.id}
                        className="bg-[#080808] border border-white/10 rounded-md p-4 space-y-3"
                      >
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => {
                            const next = [...whyDraft];
                            next[idx] = {...item, title: e.target.value};
                            setWhyDraft(next);
                          }}
                          className="w-full px-3 py-2 bg-[#111111] border border-white/15 rounded text-sm font-semibold text-white outline-none focus:border-[#FF6B22]"
                        />
                        <textarea
                          rows={2}
                          value={item.description}
                          onChange={(e) => {
                            const next = [...whyDraft];
                            next[idx] = {...item, description: e.target.value};
                            setWhyDraft(next);
                          }}
                          className="w-full px-3 py-2 bg-[#111111] border border-white/15 rounded text-xs text-[#D4D4D8] outline-none focus:border-[#FF6B22]"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Save Changes Locally
                </button>
              </form>
            )}
          </main>
        </div>
      </div>

      {/* ADD / EDIT BIKE MODAL */}
      {isBikeModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#111111] border border-white/15 rounded-lg max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h2 className="font-display text-2xl font-bold text-white">
                {editingBikeId ? `Edit Bike (${editingBikeId})` : 'Add New Demo Bike'}
              </h2>
              <button
                type="button"
                onClick={() => setIsBikeModalOpen(false)}
                className="p-2 text-[#A1A1AA] hover:text-white rounded"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {bikeFormError && (
              <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded px-3 py-2">
                {bikeFormError}
              </p>
            )}

            <form onSubmit={handleSaveBike} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1">Brand</label>
                  <select
                    value={bikeForm.brand}
                    onChange={(e) =>
                      setBikeForm((prev) => ({
                        ...prev,
                        brand: e.target.value as BrandName,
                      }))
                    }
                    className="w-full px-3 py-2 bg-[#080808] border border-white/15 rounded text-sm text-white"
                  >
                    {BRANDS_LIST.map((b) => (
                      <option key={b.name} value={b.name}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1">
                    Model Name *
                  </label>
                  <input
                    type="text"
                    value={bikeForm.model}
                    onChange={(e) =>
                      setBikeForm((prev) => ({...prev, model: e.target.value}))
                    }
                    placeholder="e.g. Classic 350 Signals"
                    className="w-full px-3 py-2 bg-[#080808] border border-white/15 rounded text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1">
                    Selling Price (₹) *
                  </label>
                  <input
                    type="number"
                    min={10000}
                    value={bikeForm.price}
                    onChange={(e) =>
                      setBikeForm((prev) => ({
                        ...prev,
                        price: Number(e.target.value) || 0,
                      }))
                    }
                    className="w-full px-3 py-2 bg-[#080808] border border-white/15 rounded text-sm font-mono text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1">
                    Manufacturing Year
                  </label>
                  <input
                    type="number"
                    min={2010}
                    max={2027}
                    value={bikeForm.year}
                    onChange={(e) => {
                      const yr = Number(e.target.value) || 2022;
                      setBikeForm((prev) => ({
                        ...prev,
                        year: yr,
                        registrationYear: yr,
                      }));
                    }}
                    className="w-full px-3 py-2 bg-[#080808] border border-white/15 rounded text-sm font-mono text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1">
                    KM Driven
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={bikeForm.kmDriven}
                    onChange={(e) =>
                      setBikeForm((prev) => ({
                        ...prev,
                        kmDriven: Number(e.target.value) || 0,
                      }))
                    }
                    className="w-full px-3 py-2 bg-[#080808] border border-white/15 rounded text-sm font-mono text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1">
                    Engine CC
                  </label>
                  <input
                    type="number"
                    min={50}
                    value={bikeForm.engineCc}
                    onChange={(e) =>
                      setBikeForm((prev) => ({
                        ...prev,
                        engineCc: Number(e.target.value) || 125,
                      }))
                    }
                    className="w-full px-3 py-2 bg-[#080808] border border-white/15 rounded text-sm font-mono text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1">
                    Category
                  </label>
                  <select
                    value={bikeForm.category}
                    onChange={(e) => {
                      const cat = e.target.value as BikeCategory;
                      setBikeForm((prev) => ({
                        ...prev,
                        category: cat,
                        image: CATEGORY_STUDIO_IMAGES[cat],
                      }));
                    }}
                    className="w-full px-3 py-2 bg-[#080808] border border-white/15 rounded text-sm text-white"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1">
                    Availability Status
                  </label>
                  <select
                    value={bikeForm.status}
                    onChange={(e) =>
                      setBikeForm((prev) => ({
                        ...prev,
                        status: e.target.value as AvailabilityStatus,
                      }))
                    }
                    className="w-full px-3 py-2 bg-[#080808] border border-white/15 rounded text-sm text-white"
                  >
                    <option value="Available">Available</option>
                    <option value="Reserved">Reserved</option>
                    <option value="Sold">Sold</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1">
                    Fuel Type
                  </label>
                  <select
                    value={bikeForm.fuelType}
                    onChange={(e) =>
                      setBikeForm((prev) => ({
                        ...prev,
                        fuelType: e.target.value as FuelType,
                      }))
                    }
                    className="w-full px-3 py-2 bg-[#080808] border border-white/15 rounded text-sm text-white"
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Electric">Electric</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1">
                    Registration City
                  </label>
                  <input
                    type="text"
                    value={bikeForm.registrationCity}
                    onChange={(e) =>
                      setBikeForm((prev) => ({
                        ...prev,
                        registrationCity: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 bg-[#080808] border border-white/15 rounded text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1.5">
                  Upload Bike Photo (Local Browser Preview)
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#080808] border border-white/15 hover:border-[#FF6B22] rounded text-xs text-white cursor-pointer">
                    <Upload className="w-3.5 h-3.5 text-[#FF6B22]" />
                    <span>Choose Image File</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="sr-only"
                    />
                  </label>
                  <span className="text-xs text-[#71717A] truncate max-w-xs">
                    Or keep studio category photo
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">
                  Overview
                </label>
                <textarea
                  rows={2}
                  value={bikeForm.overview}
                  onChange={(e) =>
                    setBikeForm((prev) => ({...prev, overview: e.target.value}))
                  }
                  className="w-full px-3 py-2 bg-[#080808] border border-white/15 rounded text-sm text-white"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsBikeModalOpen(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-[#A1A1AA] hover:text-white border border-white/15 rounded-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-xs font-semibold rounded-md"
                >
                  {editingBikeId ? 'Save Changes' : 'Add Demo Bike'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
