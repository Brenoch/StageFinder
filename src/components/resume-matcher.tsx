"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { jobs } from "@/lib/data";
import type { Job } from "@/lib/types";

export function ResumeMatcher() {
  const [resumeText, setResumeText] = useState("");
  const [fileName, setFileName] = useState("");

  const matches = useMemo(() => {
    if (!resumeText.trim()) return [];

    const location = detectLocation(resumeText);
    const candidateJobs = location
      ? jobs.filter((job) => matchesLocation(job, location))
      : jobs;

    return candidateJobs
      .map((job) => {
        const terms = [
          job.area,
          job.title,
          job.company,
          job.city,
          ...job.stack,
          ...job.tags,
          ...job.requirements,
        ];
        const score = terms.reduce((total, term) => {
          return total + (includesTerm(resumeText, term) ? 1 : 0);
        }, 0);

        return {
          id: job.id,
          title: job.title,
          company: job.company,
          city: job.city,
          state: job.state,
          modality: job.modality,
          score,
          tags: job.stack.slice(0, 3),
        };
      })
      .filter((job) => location || job.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  }, [resumeText]);

  const detectedLocation = useMemo(() => detectLocation(resumeText), [resumeText]);

  async function handleFile(file?: File) {
    if (!file) return;

    setFileName(file.name);
    const text = await file.text().catch(() => file.name);
    setResumeText(`${file.name} ${text}`);
  }

  return (
    <section className="rounded-lg border border-[var(--line)] bg-white p-5">
      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div>
          <p className="text-sm font-black uppercase tracking-normal text-[var(--blue)]">
            Match por curriculo
          </p>
          <h2 className="mt-2 text-2xl font-black">
            Importe seu curriculo e veja vagas compativeis.
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            TXT e PDF textual funcionam melhor. Cidade e estado tambem entram no filtro.
          </p>
        </div>
        <label className="grid gap-2 text-sm font-black">
          Curriculo
          <input
            type="file"
            accept=".txt,.md,.pdf,.doc,.docx"
            onChange={(event) => handleFile(event.target.files?.[0])}
            className="rounded-md border border-[var(--line)] bg-white p-3 text-sm font-normal"
          />
        </label>
      </div>

      {fileName ? (
        <div className="mt-5">
          <p className="text-sm font-bold text-[var(--muted)]">
            Arquivo: {fileName}
          </p>
          {detectedLocation ? (
            <p className="mt-2 rounded-md border border-[#d9e9df] bg-[#f4fbf6] px-3 py-2 text-sm font-bold text-[#176a3a]">
              Local detectado: {detectedLocation.label}
            </p>
          ) : (
            <p className="mt-2 rounded-md border border-[var(--line)] px-3 py-2 text-sm text-[var(--muted)]">
              Local nao detectado. Usando match por habilidades.
            </p>
          )}
          {matches.length > 0 ? (
            <div className="mt-4 grid gap-3">
              {matches.map((job) => (
                <Link
                  key={job.id}
                  href={`/jobs/${job.id}`}
                  className="rounded-lg border border-[var(--line)] p-4 transition hover:border-[var(--blue)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-black">{job.title}</p>
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        {job.company} - {job.city}, {job.state} - {job.modality}
                      </p>
                    </div>
                    <span className="rounded-md bg-[#e8f1ff] px-2 py-1 text-xs font-black text-[var(--blue)]">
                      {job.score} pontos
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#d9e9df] bg-[#f4fbf6] px-2 py-1 text-xs font-bold text-[#176a3a]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-4 rounded-md border border-[var(--line)] p-3 text-sm text-[var(--muted)]">
              Nenhuma vaga bateu. Tente um curriculo com texto selecionavel.
            </p>
          )}
        </div>
      ) : null}
    </section>
  );
}

type DetectedLocation = {
  city?: string;
  state?: string;
  label: string;
};

const knownLocations: DetectedLocation[] = [
  { city: "Sao Paulo", state: "SP", label: "Sao Paulo, SP" },
  { city: "Rio de Janeiro", state: "RJ", label: "Rio de Janeiro, RJ" },
  { city: "Campinas", state: "SP", label: "Campinas, SP" },
  { city: "Curitiba", state: "PR", label: "Curitiba, PR" },
  { city: "Porto Alegre", state: "RS", label: "Porto Alegre, RS" },
  { city: "Recife", state: "PE", label: "Recife, PE" },
  { city: "Florianopolis", state: "SC", label: "Florianopolis, SC" },
  { city: "Belo Horizonte", state: "MG", label: "Belo Horizonte, MG" },
  { city: "Fortaleza", state: "CE", label: "Fortaleza, CE" },
  { city: "Salvador", state: "BA", label: "Salvador, BA" },
  { city: "Manaus", state: "AM", label: "Manaus, AM" },
  { city: "Joinville", state: "SC", label: "Joinville, SC" },
  { state: "SP", label: "Sao Paulo, SP" },
  { state: "RJ", label: "Rio de Janeiro, RJ" },
  { state: "MG", label: "Minas Gerais" },
  { state: "SC", label: "Santa Catarina" },
  { state: "PR", label: "Parana" },
  { state: "RS", label: "Rio Grande do Sul" },
  { state: "PE", label: "Pernambuco" },
  { state: "CE", label: "Ceara" },
  { state: "BA", label: "Bahia" },
  { state: "AM", label: "Amazonas" },
];

function detectLocation(text: string) {
  const normalized = normalize(text);

  return knownLocations.find((location) => {
    const cityMatch = location.city && normalized.includes(normalize(location.city));
    const stateMatch =
      location.state &&
      new RegExp(`\\b${location.state.toLowerCase()}\\b`).test(normalized);

    return cityMatch || stateMatch || normalized.includes(normalize(location.label));
  });
}

function matchesLocation(job: Job, location: DetectedLocation) {
  if (location.city) return normalize(job.city) === normalize(location.city);
  if (location.state) return job.state === location.state;
  return true;
}

function includesTerm(text: string, term: string) {
  const normalizedText = normalize(text);
  return normalize(term)
    .split(/\s+/)
    .some((part) => part.length > 2 && normalizedText.includes(part));
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
