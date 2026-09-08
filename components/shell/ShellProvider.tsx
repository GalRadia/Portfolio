"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { sections, scrollToSection } from "@/lib/sections";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { StatusBar } from "@/components/shell/StatusBar";
import { CommandPalette } from "@/components/shell/CommandPalette";
import { ShortcutsOverlay } from "@/components/shell/ShortcutsOverlay";

const sectionIds = sections.map((section) => section.id);

type ShellValue = {
  activeId: string;
  paletteOpen: boolean;
  shortcutsOpen: boolean;
  notice: string | null;
  openPalette: () => void;
  closePalette: () => void;
  openShortcuts: () => void;
  closeShortcuts: () => void;
  announce: (message: string) => void;
};

const ShellContext = createContext<ShellValue | null>(null);

export function useShell() {
  const value = useContext(ShellContext);
  if (!value) throw new Error("useShell must be used inside ShellProvider");
  return value;
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  return ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}

export function ShellProvider({ children }: { children: ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const activeId = useScrollSpy(sectionIds);

  const pendingChord = useRef<number | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const announce = useCallback((message: string) => {
    setNotice(message);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 2200);
  }, []);

  useEffect(() => () => {
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      const current = Math.max(0, sectionIds.indexOf(activeId));
      const next = Math.min(sectionIds.length - 1, Math.max(0, current + direction));
      scrollToSection(sectionIds[next]);
    },
    [activeId]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const mod = event.metaKey || event.ctrlKey;

      // Cmd/Ctrl+K works everywhere, including from inside the hero terminal.
      if (mod && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
        return;
      }

      // Open dialogs handle their own Escape and Tab via useDialog.
      if (paletteOpen || shortcutsOpen) return;
      if (mod || event.altKey) return;
      if (isTypingTarget(event.target)) return;

      if (event.key === "/") {
        event.preventDefault();
        setPaletteOpen(true);
        return;
      }
      if (event.key === "?") {
        event.preventDefault();
        setShortcutsOpen(true);
        return;
      }

      const now = Date.now();
      const chordStarted = pendingChord.current;
      if (chordStarted !== null && now - chordStarted < 1200) {
        pendingChord.current = null;
        const match = sections.find((section) => section.key === event.key.toLowerCase());
        if (match) {
          event.preventDefault();
          scrollToSection(match.id);
        }
        return;
      }

      if (event.key.toLowerCase() === "g") {
        pendingChord.current = now;
        return;
      }
      if (event.key === "j" || event.key === "k") {
        event.preventDefault();
        step(event.key === "j" ? 1 : -1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen, shortcutsOpen, step]);

  const value = useMemo<ShellValue>(
    () => ({
      activeId,
      paletteOpen,
      shortcutsOpen,
      notice,
      openPalette: () => setPaletteOpen(true),
      closePalette: () => setPaletteOpen(false),
      openShortcuts: () => setShortcutsOpen(true),
      closeShortcuts: () => setShortcutsOpen(false),
      announce,
    }),
    [activeId, paletteOpen, shortcutsOpen, notice, announce]
  );

  return (
    <ShellContext.Provider value={value}>
      <StatusBar />
      {children}
      {paletteOpen && <CommandPalette />}
      {shortcutsOpen && <ShortcutsOverlay />}
    </ShellContext.Provider>
  );
}
