"use client";

import { useMemo, useState } from "react";
import { JobCard } from "@/components/job-card";
import { getFilteredJobs, getOptions, type JobFilters } from "@/lib/data";

export function JobBoard() {
  const options = getOptions();
  const [q, setQ] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [company, setCompany] = useState("");
  const [date, setDate] = useState("");
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");
  const [stacks, setStacks] = useState<string[]>([]);
  const [modalities, setModalities] = useState<string[]>([]);

  const filteredJobs = useMemo(() => {
    const filters: JobFilters = {
      q,
      city,
      area,
      company,
      date,
      salaryMin,
      salaryMax,
      stack: stacks,
      modality: modalities,
    };

    return getFilteredJobs(filters);
  }, [area, city, company, date, modalities, q, salaryMax, salaryMin, stacks]);

  function toggle(value: string, values: string[], setValues: (next: string[]) => void) {
    setValues(
      values.includes(value)
        ? values.filter((item) => item !== value)
        : [...values, value],
    );
  }

  return (
    <section id="vagas" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-5 grid gap-3 rounded-lg border border-[var(--line)] bg-white p-3 md:grid-cols-[1.5fr_1fr_1fr]">
        <input
          value={q}
          onChange={(event) => setQ(event.target.value)}
          placeholder="Java, marketing, remoto..."
          className="h-12 rounded-md border border-[var(--line)] bg-white px-4 text-base outline-none focus:border-[var(--blue)]"
        />
        <select
          value={city}
          onChange={(event) => setCity(event.target.value)}
          className="h-12 rounded-md border border-[var(--line)] bg-white px-4 outline-none focus:border-[var(--blue)]"
          aria-label="Cidade"
        >
          <option value="">Todas cidades</option>
          {options.cities.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select
          value={area}
          onChange={(event) => setArea(event.target.value)}
          className="h-12 rounded-md border border-[var(--line)] bg-white px-4 outline-none focus:border-[var(--blue)]"
          aria-label="Area"
        >
          <option value="">Todas areas</option>
          {options.areas.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="grid gap-4">
            <div>
              <p className="text-sm font-black">Modalidade</p>
              <div className="mt-2 grid gap-2 rounded-lg border border-[var(--line)] bg-white p-3">
                {options.modalities.map((modality) => (
                  <label key={modality} className="flex items-center gap-3 text-sm font-bold">
                    <input
                      type="checkbox"
                      checked={modalities.includes(modality)}
                      onChange={() => toggle(modality, modalities, setModalities)}
                      className="size-4"
                    />
                    {modality}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-black">Tecnologia</p>
              <div className="mt-2 grid max-h-56 gap-2 overflow-auto rounded-lg border border-[var(--line)] bg-white p-3">
                {options.stacks.map((stack) => (
                  <label key={stack} className="flex items-center gap-3 text-sm font-bold">
                    <input
                      type="checkbox"
                      checked={stacks.includes(stack)}
                      onChange={() => toggle(stack, stacks, setStacks)}
                      className="size-4"
                    />
                    {stack}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-black" htmlFor="company">
                Empresa
              </label>
              <select
                id="company"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                className="mt-2 h-11 w-full rounded-md border border-[var(--line)] bg-white px-3"
              >
                <option value="">Todas</option>
                {options.companies.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <p className="text-sm font-black">Bolsa</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <label className="grid gap-1 text-xs font-bold text-[var(--muted)]">
                  De
                  <input
                    value={salaryMin}
                    onChange={(event) => setSalaryMin(event.target.value)}
                    type="number"
                    min="0"
                    step="100"
                    placeholder="1500"
                    className="h-11 rounded-md border border-[var(--line)] bg-white px-3 text-sm text-[var(--foreground)]"
                  />
                </label>
                <label className="grid gap-1 text-xs font-bold text-[var(--muted)]">
                  Ate
                  <input
                    value={salaryMax}
                    onChange={(event) => setSalaryMax(event.target.value)}
                    type="number"
                    min="0"
                    step="100"
                    placeholder="2500"
                    className="h-11 rounded-md border border-[var(--line)] bg-white px-3 text-sm text-[var(--foreground)]"
                  />
                </label>
              </div>
            </div>
            <div>
              <label className="text-sm font-black" htmlFor="date">
                Data
              </label>
              <select
                id="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="mt-2 h-11 w-full rounded-md border border-[var(--line)] bg-white px-3"
              >
                <option value="">Todas</option>
                <option value="today">Hoje</option>
                <option value="week">Ultimos 7 dias</option>
              </select>
            </div>
          </div>
        </aside>

        <div>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-black uppercase tracking-normal text-[var(--green)]">
                {filteredJobs.length} vagas encontradas
              </p>
              <h2 className="mt-1 text-3xl font-black">Vagas para agora</h2>
            </div>
          </div>
          <div className="grid gap-4">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
