"use client";

import { useEffect, useState } from "react";

type SaveButtonProps = {
  jobId: string;
};

export function SaveButton({ jobId }: SaveButtonProps) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const handle = window.setTimeout(() => {
      setSaved(readFavorites().includes(jobId));
    }, 0);

    return () => window.clearTimeout(handle);
  }, [jobId]);

  function toggle() {
    const favorites = readFavorites();
    const next = saved
      ? favorites.filter((item) => item !== jobId)
      : Array.from(new Set([...favorites, jobId]));

    window.localStorage.setItem("stagefinder:favorites", JSON.stringify(next));
    setSaved(!saved);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`h-10 rounded-md border px-4 text-sm font-bold transition ${
        saved
          ? "border-[var(--green)] bg-[var(--green)] text-white"
          : "border-[var(--line)] bg-white text-[var(--foreground)] hover:border-[var(--blue)]"
      }`}
      aria-pressed={saved}
    >
      {saved ? "Salva" : "Salvar"}
    </button>
  );
}

function readFavorites() {
  try {
    const stored = window.localStorage.getItem("stagefinder:favorites");
    return stored ? (JSON.parse(stored) as string[]) : [];
  } catch {
    return [];
  }
}
