import Link from "next/link";
import { JobBoard } from "@/components/job-board";
import { ResumeMatcher } from "@/components/resume-matcher";
import { SiteHeader } from "@/components/site-header";
import {
  getOptions,
  getStats,
  getTrendData,
  sourceDirectories,
} from "@/lib/data";

export default function Home() {
  const options = getOptions();
  const stats = getStats();
  const trends = getTrendData();

  return (
    <div>
      <SiteHeader />
      <main>
        <section className="hero-photo">
          <div className="mx-auto grid min-h-[560px] max-w-7xl content-center gap-8 px-4 py-16 sm:px-6 lg:px-8">
            <div className="max-w-3xl text-white fade-in">
              <p className="text-sm font-black uppercase tracking-normal text-[#a7f3d0]">
                Vagas recentes. Filtros fortes.
              </p>
              <h1 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">
                Ache estagios melhores em minutos.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">
                Busque CIEE, Nube, Gupy e Cia de Estagios em um so lugar.
              </p>
            </div>

            <form
              action="/#vagas"
              className="grid gap-3 rounded-lg border border-white/25 bg-white/95 p-3 shadow-2xl shadow-black/20 md:grid-cols-[1.5fr_1fr_1fr_auto]"
            >
              <label className="sr-only" htmlFor="q">
                Buscar
              </label>
              <input
                id="q"
                name="q"
                placeholder="Java, marketing, remoto..."
                className="h-12 rounded-md border border-[var(--line)] bg-white px-4 text-base outline-none focus:border-[var(--blue)]"
              />
              <select
                name="city"
                className="h-12 rounded-md border border-[var(--line)] bg-white px-4 outline-none focus:border-[var(--blue)]"
                aria-label="Cidade"
              >
                <option value="">Todas cidades</option>
                {options.cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <select
                name="area"
                className="h-12 rounded-md border border-[var(--line)] bg-white px-4 outline-none focus:border-[var(--blue)]"
                aria-label="Area"
              >
                <option value="">Todas areas</option>
                {options.areas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
              <button className="h-12 rounded-md bg-[var(--blue)] px-6 font-black text-white transition hover:bg-[#174ec6]">
                Buscar
              </button>
            </form>
          </div>
        </section>

        <section className="border-b border-[var(--line)] bg-white">
          <div className="mx-auto grid max-w-7xl gap-3 px-4 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {[
              ["Vagas ativas", stats.activeJobs],
              ["Novas hoje", stats.newToday],
              ["Remotas", stats.remoteJobs],
              ["Fontes online", stats.sourcesOnline],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-[var(--line)] p-4">
                <p className="text-sm text-[var(--muted)]">{label}</p>
                <p className="mt-1 text-3xl font-black">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-[var(--line)] bg-white">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm font-black uppercase tracking-normal text-[var(--blue)]">
                  Todas as fontes
                </p>
                <h2 className="mt-1 text-2xl font-black">
                  Abra a busca oficial de cada site.
                </h2>
              </div>
              <a
                href="/api/sources"
                className="rounded-md border border-[var(--line)] px-4 py-2 text-sm font-black hover:border-[var(--blue)]"
              >
                API fontes
              </a>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sourceDirectories.map((source) => (
                <a
                  key={source.name}
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-[var(--line)] p-4 transition hover:border-[var(--blue)]"
                >
                  <p className="font-black">{source.name}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {source.note}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <ResumeMatcher />
        </section>

        <JobBoard />

        <section id="alertas" className="border-y border-[var(--line)] bg-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_420px] lg:px-8">
            <div>
              <p className="text-sm font-black uppercase tracking-normal text-[var(--blue)]">
                Alertas personalizados
              </p>
              <h2 className="mt-2 text-3xl font-black">
                Receba vagas antes da fila crescer.
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {["Java remoto", "Dados RJ", "Marketing hibrido"].map((item) => (
                  <div key={item} className="rounded-lg border border-[var(--line)] p-4">
                    <p className="font-black">{item}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      Email, push e painel interno.
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <form
              action="/api/alerts"
              method="post"
              className="grid gap-3 rounded-lg border border-[var(--line)] p-5"
            >
              <label className="text-sm font-black" htmlFor="alert">
                Novo alerta
              </label>
              <input
                id="alert"
                name="keywords"
                placeholder="estagio dados remoto"
                className="h-12 rounded-md border border-[var(--line)] px-4 outline-none focus:border-[var(--blue)]"
              />
              <select
                name="channel"
                className="h-12 rounded-md border border-[var(--line)] px-4"
                aria-label="Canal"
              >
                <option>Email</option>
                <option>Push</option>
                <option>Painel interno</option>
              </select>
              <button className="h-12 rounded-md bg-[var(--green)] font-black text-white">
                Criar alerta
              </button>
            </form>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-sm font-black uppercase tracking-normal text-[var(--coral)]">
              Ranking real de mercado
            </p>
            <h2 className="mt-2 text-3xl font-black">Tendencias de estagio</h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {[
              ["Stacks mais pedidas", trends.stacks],
              ["Cidades com mais vagas", trends.cities],
              ["Empresas contratando", trends.companies],
            ].map(([title, items]) => (
              <div
                key={title as string}
                className="rounded-lg border border-[var(--line)] bg-white p-5"
              >
                <h3 className="font-black">{title as string}</h3>
                <div className="mt-5 grid gap-4">
                  {(items as { name: string; value: number }[]).map((item) => (
                    <div key={item.name}>
                      <div className="flex justify-between text-sm font-bold">
                        <span>{item.name}</span>
                        <span>{item.value}</span>
                      </div>
                      <div className="mt-2 h-2 rounded-full bg-[#edf2ef]">
                        <div
                          className="h-2 rounded-full bg-[var(--blue)]"
                          style={{ width: `${Math.max(22, item.value * 24)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-[var(--line)] bg-white text-center text-xs font-black md:hidden">
        <Link className="py-3" href="/#vagas">
          Vagas
        </Link>
        <Link className="py-3" href="/#alertas">
          Alertas
        </Link>
        <Link className="py-3" href="/login">
          Entrar
        </Link>
      </nav>
    </div>
  );
}
