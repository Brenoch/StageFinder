import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SaveButton } from "@/components/save-button";
import { SiteHeader } from "@/components/site-header";
import { getJobById, jobs } from "@/lib/data";

type JobPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return jobs.map((job) => ({ id: job.id }));
}

export async function generateMetadata({
  params,
}: JobPageProps): Promise<Metadata> {
  const { id } = await params;
  const job = getJobById(id);

  if (!job) {
    return {
      title: "Vaga nao encontrada",
    };
  }

  return {
    title: `${job.title} na ${job.company}`,
    description: job.description,
  };
}

export default async function JobPage({ params }: JobPageProps) {
  const { id } = await params;
  const job = getJobById(id);

  if (!job) notFound();

  return (
    <div>
      <SiteHeader />
      <main>
        <section className="border-b border-[var(--line)] bg-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <Link href="/#vagas" className="text-sm font-bold text-[var(--blue)]">
              Voltar para vagas
            </Link>
            <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-md bg-[#e8f1ff] px-3 py-1 text-sm font-black text-[var(--blue)]">
                    {job.source}
                  </span>
                  <span className="text-sm font-bold text-[var(--muted)]">
                    Publicado {job.publishedAt}
                  </span>
                </div>
                <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight sm:text-5xl">
                  {job.title}
                </h1>
                <p className="mt-4 text-lg font-bold text-[var(--muted)]">
                  {job.company} - {job.city}, {job.state} - {job.modality}
                </p>
              </div>
              <div className="rounded-lg border border-[var(--line)] p-5">
                <div className="flex items-center gap-4">
                  <div className="flex size-14 items-center justify-center rounded-md bg-[#eaf8ef] text-base font-black text-[var(--green)]">
                    {job.companyInitials}
                  </div>
                  <div>
                    <p className="font-black">{job.company}</p>
                    <p className="text-sm text-[var(--muted)]">{job.area}</p>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <Info label="Bolsa" value={job.salary} />
                  <Info label="Carga" value={job.workload} />
                  <Info label="Semestre" value={job.semester} />
                  <Info label="PcD" value={job.pcd ? "Sim" : "Nao"} />
                </div>
                <div className="mt-5 flex gap-3">
                  <a
                    href={job.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 rounded-md bg-[var(--green)] px-4 py-3 text-center text-sm font-black text-white"
                  >
                    Candidatar
                  </a>
                  <SaveButton jobId={job.id} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
          <div className="grid gap-6">
            <Block title="Descricao">
              <p className="leading-7 text-[var(--muted)]">{job.description}</p>
            </Block>
            <Block title="Requisitos">
              <ul className="grid gap-3 text-[var(--muted)]">
                {job.requirements.map((item) => (
                  <li key={item} className="rounded-md border border-[var(--line)] bg-white p-3">
                    {item}
                  </li>
                ))}
              </ul>
            </Block>
            <Block title="Beneficios">
              <div className="flex flex-wrap gap-2">
                {job.benefits.map((benefit) => (
                  <span
                    key={benefit}
                    className="rounded-md border border-[#d9e9df] bg-[#f4fbf6] px-3 py-2 text-sm font-bold text-[#176a3a]"
                  >
                    {benefit}
                  </span>
                ))}
              </div>
            </Block>
          </div>

          <aside className="grid content-start gap-4">
            <div className="rounded-lg border border-[var(--line)] bg-white p-5">
              <h2 className="font-black">Stack e tags</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {[...job.stack, ...job.tags].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[var(--line)] px-3 py-1 text-sm font-bold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-[var(--line)] bg-white p-5">
              <h2 className="font-black">Fonte original</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {job.source} guarda a candidatura oficial.
              </p>
              <a
                href={job.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 block rounded-md border border-[var(--line)] px-4 py-2 text-center text-sm font-black hover:border-[var(--blue)]"
              >
                Abrir fonte
              </a>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-[var(--line)] p-3">
      <p className="text-xs font-bold uppercase tracking-normal text-[var(--muted)]">
        {label}
      </p>
      <p className="mt-1 font-black">{value}</p>
    </div>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-lg border border-[var(--line)] bg-white p-5">
      <h2 className="text-2xl font-black">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
