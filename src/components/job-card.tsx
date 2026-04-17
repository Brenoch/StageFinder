import Link from "next/link";
import type { Job } from "@/lib/types";
import { SaveButton } from "./save-button";

type JobCardProps = {
  job: Job;
};

export function JobCard({ job }: JobCardProps) {
  return (
    <article className="job-card rounded-lg border border-[var(--line)] bg-white p-5">
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-[#e8f1ff] text-sm font-black text-[var(--blue)]">
          {job.companyInitials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-normal text-[var(--muted)]">
            <span>{job.source}</span>
            <span className="size-1 rounded-full bg-[var(--line)]" />
            <span>Publicado {job.publishedAt}</span>
          </div>
          <Link
            href={`/jobs/${job.id}`}
            className="mt-1 block text-xl font-black leading-tight text-[var(--foreground)] hover:text-[var(--blue)]"
          >
            {job.title}
          </Link>
          <p className="mt-1 text-sm font-bold text-[var(--muted)]">
            {job.company} - {job.city}, {job.state} - {job.modality}
          </p>
        </div>
        <SaveButton jobId={job.id} />
      </div>

      <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
        {job.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {[job.area, job.salary, job.workload, ...job.stack.slice(0, 3)].map(
          (tag) => (
            <span
              key={tag}
              className="rounded-md border border-[#d9e9df] bg-[#f4fbf6] px-2.5 py-1 text-xs font-bold text-[#176a3a]"
            >
              {tag}
            </span>
          ),
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm text-[var(--muted)]">
          Expira em {job.expiresAt}
        </span>
        <Link
          href={`/jobs/${job.id}`}
          className="rounded-md bg-[var(--foreground)] px-4 py-2 text-sm font-black text-white transition hover:bg-[var(--blue)]"
        >
          Ver vaga
        </Link>
      </div>
    </article>
  );
}
