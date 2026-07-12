import { useEffect, useState } from "react";

const KEY = "mo_recently_viewed_v1";
const MAX = 8;

export function pushRecentlyViewed(id: string) {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(KEY);
    const list: string[] = raw ? JSON.parse(raw) : [];
    const next = [id, ...list.filter((x) => x !== id)].slice(0, MAX);
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("mo:recently-viewed"));
  } catch {}
}

export function useRecentlyViewed() {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    const read = () => {
      try {
        const raw = localStorage.getItem(KEY);
        setIds(raw ? JSON.parse(raw) : []);
      } catch {}
    };
    read();
    window.addEventListener("mo:recently-viewed", read);
    return () => window.removeEventListener("mo:recently-viewed", read);
  }, []);
  return ids;
}
