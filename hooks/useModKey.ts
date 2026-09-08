"use client";

import { useSyncExternalStore } from "react";

/** The platform never changes mid-session, so there is nothing to subscribe to. */
const subscribe = () => () => {};

function getSnapshot() {
  return /Mac|iPhone|iPad|iPod/.test(navigator.userAgent) ? "⌘" : "ctrl";
}

/** Label for the palette's modifier key. Renders as "ctrl" until hydrated. */
export function useModKey() {
  return useSyncExternalStore(subscribe, getSnapshot, () => "ctrl");
}
