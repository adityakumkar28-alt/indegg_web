"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import {
  UserLocation,
  getUserLocation,
  saveUserLocation,
  resolveLocationFromGps,
  LOCATION_CHANGED_EVENT,
} from "@/lib/locationService";

interface LocationContextType {
  userLocation: UserLocation | null;
  isInitialized: boolean;
  isModalOpen: boolean;
  modalStage: 1 | 2;
  isGpsResolving: boolean;
  gpsError: string | null;
  openLocationModal: (stage?: 1 | 2) => void;
  closeLocationModal: () => void;
  setManualCity: (city: string, state: string) => void;
  triggerGpsDetection: () => Promise<UserLocation | null>;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalStage, setModalStage] = useState<1 | 2>(1);
  const [isGpsResolving, setIsGpsResolving] = useState<boolean>(false);
  const [gpsError, setGpsError] = useState<string | null>(null);

  // Initialize on mount
  useEffect(() => {
    const stored = getUserLocation();
    if (stored) {
      setUserLocation(stored);
      setIsModalOpen(false);
    } else {
      // If no location locked yet, launch Stage 1 (GPS Request Popup First)
      setModalStage(1);
      setIsModalOpen(true);
    }
    setIsInitialized(true);

    const handleLocationChange = (e: Event) => {
      const customEvent = e as CustomEvent<UserLocation | null>;
      setUserLocation(customEvent.detail || null);
    };

    window.addEventListener(LOCATION_CHANGED_EVENT, handleLocationChange);
    return () => {
      window.removeEventListener(LOCATION_CHANGED_EVENT, handleLocationChange);
    };
  }, []);

  const openLocationModal = useCallback((stage: 1 | 2 = 1) => {
    setGpsError(null);
    setModalStage(stage);
    setIsModalOpen(true);
  }, []);

  const closeLocationModal = useCallback(() => {
    setIsModalOpen(false);
    setGpsError(null);
  }, []);

  const setManualCity = useCallback((city: string, state: string) => {
    const loc: UserLocation = {
      city: city.trim(),
      state: state.trim(),
      method: "manual",
      timestamp: Date.now(),
    };
    saveUserLocation(loc);
    setUserLocation(loc);
    setIsModalOpen(false);
  }, []);

  const triggerGpsDetection = useCallback(async (): Promise<UserLocation | null> => {
    setIsGpsResolving(true);
    setGpsError(null);

    try {
      const loc = await resolveLocationFromGps();
      setUserLocation(loc);
      setIsModalOpen(false);
      setIsGpsResolving(false);
      return loc;
    } catch (err: any) {
      setIsGpsResolving(false);
      let errMsg = "GPS permission was denied or device location is unavailable.";
      if (err?.code === 1) {
        errMsg = "Location permission denied by browser. Please select your city manually.";
      } else if (err?.code === 2) {
        errMsg = "Device GPS is turned off or location is unavailable.";
      } else if (err?.code === 3) {
        errMsg = "GPS request timed out. Please select your city manually or retry.";
      }
      setGpsError(errMsg);
      // Smoothly transition to Stage 2: Manual City Selection
      setModalStage(2);
      return null;
    }
  }, []);

  return (
    <LocationContext.Provider
      value={{
        userLocation,
        isInitialized,
        isModalOpen,
        modalStage,
        isGpsResolving,
        gpsError,
        openLocationModal,
        closeLocationModal,
        setManualCity,
        triggerGpsDetection,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error("useLocation must be used within a LocationProvider");
  }
  return context;
}

