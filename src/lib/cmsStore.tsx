import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { CaseStudy } from "@/src/data/caseStudies";
import type { Certificate, PackageTier, PortfolioBrand, Review } from "@/src/data/siteData";
import {
  CERTIFICATES,
  PACKAGES,
  PORTFOLIO_BRANDS,
  PROFILE,
  REVIEWS,
} from "@/src/data/siteData";
import { ALL_CASE_STUDIES } from "@/src/data/caseStudies";

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  storeUrl: string;
  selectedPackage: string;
  message: string;
  createdAt: string;
}

export interface CmsOverrides {
  caseStudies: CaseStudy[];
  portfolioBrands: PortfolioBrand[];
  certificates: Certificate[];
  reviews: Review[];
  packages: PackageTier[] | null;
  profile: Partial<typeof PROFILE>;
  inquiries: Inquiry[];
  hiddenIds: string[];
}

const DEFAULT_OVERRIDES: CmsOverrides = {
  caseStudies: [],
  portfolioBrands: [],
  certificates: [],
  reviews: [],
  packages: null,
  profile: {},
  inquiries: [],
  hiddenIds: [],
};

const STORAGE_KEY = "faizan_ali_cms_v1";
const AUTH_KEY = "faizan_ali_admin_session_v1";

function loadOverrides(): CmsOverrides {
  if (typeof window === "undefined") return DEFAULT_OVERRIDES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_OVERRIDES;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_OVERRIDES,
      ...parsed,
      caseStudies: Array.isArray(parsed.caseStudies) ? parsed.caseStudies : [],
      portfolioBrands: Array.isArray(parsed.portfolioBrands) ? parsed.portfolioBrands : [],
      certificates: Array.isArray(parsed.certificates) ? parsed.certificates : [],
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
      packages: Array.isArray(parsed.packages) ? parsed.packages : null,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      hiddenIds: Array.isArray(parsed.hiddenIds) ? parsed.hiddenIds : [],
    };
  } catch {
    return DEFAULT_OVERRIDES;
  }
}

interface CmsContextValue {
  profile: typeof PROFILE;
  allCaseStudies: CaseStudy[];
  portfolioBrands: PortfolioBrand[];
  certificates: Certificate[];
  reviews: Review[];
  packages: PackageTier[];
  inquiries: Inquiry[];
  isAdmin: boolean;
  overrides: CmsOverrides;
  addInquiry: (inquiry: Omit<Inquiry, "id" | "createdAt">) => void;
  deleteInquiry: (id: string) => void;
  addCaseStudy: (cs: CaseStudy) => void;
  deleteCaseStudy: (id: string) => void;
  addPortfolioBrand: (brand: PortfolioBrand) => void;
  deletePortfolioBrand: (id: string) => void;
  addCertificate: (cert: Certificate) => void;
  deleteCertificate: (title: string) => void;
  addReview: (review: Review) => void;
  deleteReview: (id: string) => void;
  updatePackages: (pkgs: PackageTier[]) => void;
  updateProfile: (patch: Partial<typeof PROFILE>) => void;
  resetAllOverrides: () => void;
  signInAdmin: (email: string) => void;
  signOutAdmin: () => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [overrides, setOverrides] = useState<CmsOverrides>(loadOverrides);
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem(AUTH_KEY) === "active";
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // Ignore quota errors
    }
  }, [overrides]);

  const addInquiry = useCallback((inquiry: Omit<Inquiry, "id" | "createdAt">) => {
    const entry: Inquiry = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setOverrides((prev) => ({ ...prev, inquiries: [entry, ...prev.inquiries] }));
  }, []);

  const deleteInquiry = useCallback((id: string) => {
    setOverrides((prev) => ({
      ...prev,
      inquiries: prev.inquiries.filter((i) => i.id !== id),
    }));
  }, []);

  const addCaseStudy = useCallback((cs: CaseStudy) => {
    setOverrides((prev) => ({ ...prev, caseStudies: [cs, ...prev.caseStudies] }));
  }, []);

  const deleteCaseStudy = useCallback((id: string) => {
    setOverrides((prev) => ({
      ...prev,
      caseStudies: prev.caseStudies.filter((c) => c.id !== id),
      hiddenIds: prev.hiddenIds.includes(id) ? prev.hiddenIds : [...prev.hiddenIds, id],
    }));
  }, []);

  const addPortfolioBrand = useCallback((brand: PortfolioBrand) => {
    setOverrides((prev) => ({ ...prev, portfolioBrands: [brand, ...prev.portfolioBrands] }));
  }, []);

  const deletePortfolioBrand = useCallback((id: string) => {
    setOverrides((prev) => ({
      ...prev,
      portfolioBrands: prev.portfolioBrands.filter((b) => b.id !== id),
      hiddenIds: prev.hiddenIds.includes(id) ? prev.hiddenIds : [...prev.hiddenIds, id],
    }));
  }, []);

  const addCertificate = useCallback((cert: Certificate) => {
    setOverrides((prev) => ({ ...prev, certificates: [cert, ...prev.certificates] }));
  }, []);

  const deleteCertificate = useCallback((title: string) => {
    setOverrides((prev) => ({
      ...prev,
      certificates: prev.certificates.filter((c) => c.title !== title),
      hiddenIds: prev.hiddenIds.includes(title) ? prev.hiddenIds : [...prev.hiddenIds, title],
    }));
  }, []);

  const addReview = useCallback((review: Review) => {
    setOverrides((prev) => ({ ...prev, reviews: [review, ...prev.reviews] }));
  }, []);

  const deleteReview = useCallback((id: string) => {
    setOverrides((prev) => ({
      ...prev,
      reviews: prev.reviews.filter((r) => r.id !== id),
      hiddenIds: prev.hiddenIds.includes(id) ? prev.hiddenIds : [...prev.hiddenIds, id],
    }));
  }, []);

  const updatePackages = useCallback((pkgs: PackageTier[]) => {
    setOverrides((prev) => ({ ...prev, packages: pkgs }));
  }, []);

  const updateProfile = useCallback((patch: Partial<typeof PROFILE>) => {
    setOverrides((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  }, []);

  const resetAllOverrides = useCallback(() => {
    setOverrides(DEFAULT_OVERRIDES);
  }, []);

  const signInAdmin = useCallback((email: string) => {
    setIsAdmin(true);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(AUTH_KEY, "active");
      window.localStorage.setItem("faizan_ali_admin_email", email);
    }
  }, []);

  const signOutAdmin = useCallback(() => {
    setIsAdmin(false);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(AUTH_KEY);
    }
  }, []);

  const hidden = new Set(overrides.hiddenIds);

  const value: CmsContextValue = {
    profile: { ...PROFILE, ...overrides.profile },
    allCaseStudies: [...overrides.caseStudies, ...ALL_CASE_STUDIES].filter((c) => !hidden.has(c.id)),
    portfolioBrands: [...overrides.portfolioBrands, ...PORTFOLIO_BRANDS].filter((b) => !hidden.has(b.id)),
    certificates: [...overrides.certificates, ...CERTIFICATES].filter((c) => !hidden.has(c.title)),
    reviews: [...overrides.reviews, ...REVIEWS].filter((r) => !hidden.has(r.id)),
    packages: overrides.packages ?? PACKAGES,
    inquiries: overrides.inquiries,
    isAdmin,
    overrides,
    addInquiry,
    deleteInquiry,
    addCaseStudy,
    deleteCaseStudy,
    addPortfolioBrand,
    deletePortfolioBrand,
    addCertificate,
    deleteCertificate,
    addReview,
    deleteReview,
    updatePackages,
    updateProfile,
    resetAllOverrides,
    signInAdmin,
    signOutAdmin,
  };

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error("useCms must be used within CmsProvider");
  return ctx;
}
