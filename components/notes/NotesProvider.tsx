"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Box from "@mui/material/Box";
import FloatingPill from "./FloatingPill";
import { hasActionBar } from "@/data/offers";
import { earlierIterationHref, isEarlierVersion } from "@/data/earlierVersions";

const STORAGE_KEY = "design-notes";

type NotesValue = {
  on: boolean;
  openId: string | null;
  setOpenId: (id: string | null) => void;
};

const NotesContext = createContext<NotesValue>({ on: false, openId: null, setOpenId: () => {} });

export const useNotes = () => useContext(NotesContext);

function readInitial(): boolean {
  try {
    const param = new URLSearchParams(window.location.search).get("notes");
    if (param === "on") return true;
    if (param === "off") return false;
  } catch {
    // fall through to storage
  }
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "on";
  } catch {
    return false;
  }
}

// The on/off state lives outside React so it survives page changes and is read from the URL or storage on the client only.
let stored: boolean | null = null;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
const getSnapshot = () => {
  if (stored === null) {
    stored = readInitial();
    if (new URLSearchParams(window.location.search).has("notes")) writeStorage(stored);
  }
  return stored;
};
const getServerSnapshot = () => false;

function writeStorage(value: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value ? "on" : "off");
  } catch {
    // storage can be blocked; the state still holds for this visit
  }
}

function setStored(next: boolean) {
  stored = next;
  writeStorage(next);
  listeners.forEach((l) => l());
}

export default function NotesProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const barShowing = hasActionBar(pathname);
  const on = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    if (!openId) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (target?.closest("[data-note-hotspot], [data-note-tooltip]")) return;
      setOpenId(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenId(null);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openId]);

  const toggle = useCallback(() => {
    setStored(!getSnapshot());
    setOpenId(null);
  }, []);

  const value = useMemo(() => ({ on, openId, setOpenId }), [on, openId]);

  return (
    <NotesContext.Provider value={value}>
      {children}
      {!isEarlierVersion(pathname) && (
        <Box
          sx={(t) => ({
            position: "fixed",
            right: 20,
            bottom: 20,
            zIndex: 1250,
            display: "flex",
            gap: 1.5,
            // On narrower windows the offer action bar's buttons reach this corner, so sit above the bar instead
            ...(barShowing && { "@media (max-width: 1099.95px)": { bottom: t.custom.layout.actionBarHeight + 12 } }),
          })}
        >
          <FloatingPill component={Link} href={earlierIterationHref} width={200} compactWidth={barShowing ? 130 : undefined}>
            Earlier iteration
          </FloatingPill>
          <FloatingPill width={240} compactWidth={barShowing ? 160 : undefined} active={on} onClick={toggle} aria-pressed={on}>
            {on ? "Hide design notes" : "Show design notes"}
          </FloatingPill>
        </Box>
      )}
    </NotesContext.Provider>
  );
}
