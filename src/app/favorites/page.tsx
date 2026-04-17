import { JobCard } from "@/components/job-card";
import { SiteHeader } from "@/components/site-header";
import { favoriteJobIds, jobs } from "@/lib/data";

export const metadata = {
  title: "Favoritos",
};

export default function FavoritesPage() {
  const favorites = jobs.filter((job) => favoriteJobIds.includes(job.id));

  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-sm font-black uppercase tracking-normal text-[var(--green)]">
          Vagas salvas
        </p>
        <h1 className="mt-2 text-4xl font-black">Favoritos</h1>
        <div className="mt-8 grid gap-4">
          {favorites.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </main>
    </div>
  );
}
