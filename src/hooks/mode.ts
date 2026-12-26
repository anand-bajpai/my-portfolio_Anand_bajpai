"use client";
import { useSyncExternalStore } from "react";
const subscribe = (fn: () => void) => {
  window.addEventListener("portfolio-mode", fn);
  return () => window.removeEventListener("portfolio-mode", fn);
};
export function useRecruiter() {
  return useSyncExternalStore(subscribe, () => document.documentElement.dataset.mode === "recruiter", () => false);
}
export function setMode(recruiter: boolean) {
  const mode = recruiter ? "recruiter" : "creative";
  document.documentElement.dataset.mode = mode;
  try { localStorage.setItem("ab-mode", mode); } catch { /* Storage can be disabled. */ }
  window.dispatchEvent(new Event("portfolio-mode"));
}
