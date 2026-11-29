import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {
  DEFAULT_SHOWROOM_SETTINGS,
  DEFAULT_WHY_CHOOSE,
} from '../config/showroomConfig';
import {DEMO_BIKES} from '../data/demoBikes';
import {INITIAL_DEMO_ENQUIRIES} from '../data/demoContent';
import type {
  AvailabilityStatus,
  Bike,
  Enquiry,
  EnquiryStatus,
  ShowroomSettings,
  WhyChooseItem,
} from '../types/showroom';

const STORAGE_KEYS = {
  bikes: 'rl_consultancy_demo_bikes_v1',
  enquiries: 'rl_consultancy_demo_enquiries_v1',
  settings: 'rl_consultancy_demo_settings_v1',
  whyChoose: 'rl_consultancy_demo_why_choose_v1',
  adminAuth: 'rl_consultancy_demo_admin_auth_v1',
};

interface NewEnquiryInput {
  customerName: string;
  mobileNumber: string;
  interestedBikeId: string;
  interestedBikeName: string;
  preferredContactTime: string;
  message: string;
}

interface ShowroomContextValue {
  bikes: Bike[];
  enquiries: Enquiry[];
  settings: ShowroomSettings;
  whyChooseItems: WhyChooseItem[];
  isAdminAuthenticated: boolean;
  loginDemoAdmin: () => void;
  logoutDemoAdmin: () => void;
  addBike: (bike: Omit<Bike, 'id' | 'isDemo'>) => Bike;
  updateBike: (id: string, patch: Partial<Bike>) => void;
  deleteBike: (id: string) => void;
  setBikeStatus: (id: string, status: AvailabilityStatus) => void;
  addEnquiry: (input: NewEnquiryInput) => Enquiry;
  updateEnquiryStatus: (id: string, status: EnquiryStatus) => void;
  updateSettings: (patch: Partial<ShowroomSettings>) => void;
  updateWhyChooseItems: (items: WhyChooseItem[]) => void;
  resetDemoData: () => void;
}

const ShowroomContext = createContext<ShowroomContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function ShowroomProvider({children}: {children: React.ReactNode}) {
  const [bikes, setBikes] = useState<Bike[]>(() =>
    readStorage<Bike[]>(STORAGE_KEYS.bikes, DEMO_BIKES)
  );
  const [enquiries, setEnquiries] = useState<Enquiry[]>(() =>
    readStorage<Enquiry[]>(STORAGE_KEYS.enquiries, INITIAL_DEMO_ENQUIRIES)
  );
  const [settings, setSettings] = useState<ShowroomSettings>(() =>
    readStorage<ShowroomSettings>(STORAGE_KEYS.settings, DEFAULT_SHOWROOM_SETTINGS)
  );
  const [whyChooseItems, setWhyChooseItems] = useState<WhyChooseItem[]>(() =>
    readStorage<WhyChooseItem[]>(STORAGE_KEYS.whyChoose, DEFAULT_WHY_CHOOSE)
  );
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.adminAuth, false)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bikes, JSON.stringify(bikes));
    } catch {
      // Ignore quota errors in restricted storage modes
    }
  }, [bikes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.enquiries, JSON.stringify(enquiries));
    } catch {
      // Ignore quota errors
    }
  }, [enquiries]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {
      // Ignore quota errors
    }
  }, [settings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.whyChoose,
        JSON.stringify(whyChooseItems)
      );
    } catch {
      // Ignore quota errors
    }
  }, [whyChooseItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.adminAuth,
        JSON.stringify(isAdminAuthenticated)
      );
    } catch {
      // Ignore quota errors
    }
  }, [isAdminAuthenticated]);

  const loginDemoAdmin = () => setIsAdminAuthenticated(true);
  const logoutDemoAdmin = () => setIsAdminAuthenticated(false);

  const addBike = (input: Omit<Bike, 'id' | 'isDemo'>): Bike => {
    const code = input.brand.slice(0, 2).toUpperCase();
    const randomNum = Math.floor(100 + Math.random() * 899);
    const created: Bike = {
      ...input,
      id: `RL-${code}-${randomNum}`,
      isDemo: true,
    };
    setBikes((prev) => [created, ...prev]);
    return created;
  };

  const updateBike = (id: string, patch: Partial<Bike>) => {
    setBikes((prev) =>
      prev.map((bike) => (bike.id === id ? {...bike, ...patch} : bike))
    );
  };

  const deleteBike = (id: string) => {
    setBikes((prev) => prev.filter((bike) => bike.id !== id));
  };

  const setBikeStatus = (id: string, status: AvailabilityStatus) => {
    updateBike(id, {status});
  };

  const addEnquiry = (input: NewEnquiryInput): Enquiry => {
    const newEnquiry: Enquiry = {
      id: `ENQ-${Math.floor(1050 + Math.random() * 8900)}`,
      ...input,
      createdAt: new Date().toISOString(),
      status: 'New',
    };
    setEnquiries((prev) => [newEnquiry, ...prev]);
    return newEnquiry;
  };

  const updateEnquiryStatus = (id: string, status: EnquiryStatus) => {
    setEnquiries((prev) =>
      prev.map((enq) => (enq.id === id ? {...enq, status} : enq))
    );
  };

  const updateSettings = (patch: Partial<ShowroomSettings>) => {
    setSettings((prev) => ({...prev, ...patch}));
  };

  const updateWhyChooseItems = (items: WhyChooseItem[]) => {
    setWhyChooseItems(items);
  };

  const resetDemoData = () => {
    setBikes(DEMO_BIKES);
    setEnquiries(INITIAL_DEMO_ENQUIRIES);
    setSettings(DEFAULT_SHOWROOM_SETTINGS);
    setWhyChooseItems(DEFAULT_WHY_CHOOSE);
  };

  const value = useMemo<ShowroomContextValue>(
    () => ({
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
      addEnquiry,
      updateEnquiryStatus,
      updateSettings,
      updateWhyChooseItems,
      resetDemoData,
    }),
    [bikes, enquiries, settings, whyChooseItems, isAdminAuthenticated]
  );

  return (
    <ShowroomContext.Provider value={value}>{children}</ShowroomContext.Provider>
  );
}

export function useShowroom(): ShowroomContextValue {
  const ctx = useContext(ShowroomContext);
  if (!ctx) {
    throw new Error('useShowroom must be used inside ShowroomProvider');
  }
  return ctx;
}
