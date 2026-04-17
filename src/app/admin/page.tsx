import { SiteHeader } from "@/components/site-header";
import { duplicateCandidates, getStats, scrapeLogs } from "@/lib/data";

export const metadata = {
  title: "Admin",
};

export default function AdminPage() {
  const stats = getStats();

  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-black uppercase tracking-normal text-[var(--blue)]">
              Painel admin
            </p>
            <h1 className="mt-2 text-4xl font-black">Coletas e qualidade</h1>
          </div>
          <form action="/api/admin/scrape/run" method="post">
            <button className="rounded-md bg-[var(--foreground)] px-5 py-3 text-sm font-black text-white">
              Rodar coleta
            </button>
          </form>
        </div>

        <section className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Total vagas", stats.activeJobs],
            ["Vagas ativas", stats.activeJobs],
            ["Fontes online", stats.sourcesOnline],
            ["Duplicadas", stats.duplicates],
            ["Usuarios ativos", stats.activeUsers],
            ["Cliques candidatura", stats.applications],
            ["Novas hoje", stats.newToday],
            ["Bolsa media", `R$ ${stats.averageSalary}`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-[var(--line)] bg-white p-4">
              <p className="text-sm text-[var(--muted)]">{label}</p>
              <p className="mt-1 text-3xl font-black">{value}</p>
            </div>
          ))}
        </section>

        <section className="mt-10 grid gap-8 lg:grid-cols-[1fr_420px]">
          <div className="rounded-lg border border-[var(--line)] bg-white p-5">
            <h2 className="text-2xl font-black">Fontes</h2>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead className="text-[var(--muted)]">
                  <tr>
                    <th className="border-b border-[var(--line)] py-3">Fonte</th>
                    <th className="border-b border-[var(--line)] py-3">Status</th>
                    <th className="border-b border-[var(--line)] py-3">Mensagem</th>
                    <th className="border-b border-[var(--line)] py-3">Vagas</th>
                    <th className="border-b border-[var(--line)] py-3">Execucao</th>
                  </tr>
                </thead>
                <tbody>
                  {scrapeLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="border-b border-[var(--line)] py-3 font-black">
                        {log.source}
                      </td>
                      <td className="border-b border-[var(--line)] py-3">
                        <span className="rounded-md bg-[#f4fbf6] px-2 py-1 text-xs font-black text-[#176a3a]">
                          {log.status}
                        </span>
                      </td>
                      <td className="border-b border-[var(--line)] py-3">
                        {log.message}
                      </td>
                      <td className="border-b border-[var(--line)] py-3">
                        {log.collected}
                      </td>
                      <td className="border-b border-[var(--line)] py-3">
                        {log.executedAt}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--line)] bg-white p-5">
            <h2 className="text-2xl font-black">Deduplicacao</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Score combina titulo, empresa, cidade, descricao e link original.
            </p>
            <div className="mt-5 grid gap-3">
              {duplicateCandidates.map((item) => (
                <div key={item.id} className="rounded-lg border border-[var(--line)] p-4">
                  <div className="flex justify-between gap-4">
                    <div>
                      <p className="font-black">{item.title}</p>
                      <p className="text-sm text-[var(--muted)]">{item.company}</p>
                    </div>
                    <span className="font-black text-[var(--coral)]">
                      {Math.round(item.score * 100)}%
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-[var(--muted)]">
                    {item.sources.join(" + ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
