import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export const metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <div>
      <SiteHeader />
      <main className="mx-auto grid min-h-[calc(100vh-66px)] max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        <section className="self-center">
          <p className="text-sm font-black uppercase tracking-normal text-[var(--blue)]">
            Conta do candidato
          </p>
          <h1 className="mt-3 text-4xl font-black leading-tight sm:text-5xl">
            Salve vagas, crie alertas e acompanhe seu historico.
          </h1>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {["Favoritos", "Alertas", "Curriculo"].map((item) => (
              <div key={item} className="rounded-lg border border-[var(--line)] bg-white p-4">
                <p className="font-black">{item}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Pronto para MVP.
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid content-center gap-4">
          <form
            action="/api/auth/login"
            method="post"
            className="grid gap-4 rounded-lg border border-[var(--line)] bg-white p-5"
          >
            <h2 className="text-2xl font-black">Entrar</h2>
            <input
              name="email"
              type="email"
              placeholder="email@faculdade.edu"
              className="h-12 rounded-md border border-[var(--line)] px-4"
              required
            />
            <input
              name="password"
              type="password"
              placeholder="Senha"
              className="h-12 rounded-md border border-[var(--line)] px-4"
              required
            />
            <button className="h-12 rounded-md bg-[var(--blue)] font-black text-white">
              Entrar com email
            </button>
            <button
              type="button"
              className="h-12 rounded-md border border-[var(--line)] font-black"
            >
              Entrar com Google
            </button>
          </form>

          <form
            action="/api/auth/register"
            method="post"
            className="grid gap-4 rounded-lg border border-[var(--line)] bg-white p-5"
          >
            <h2 className="text-2xl font-black">Criar conta</h2>
            <input
              name="name"
              placeholder="Nome"
              className="h-12 rounded-md border border-[var(--line)] px-4"
              required
            />
            <input
              name="email"
              type="email"
              placeholder="email@faculdade.edu"
              className="h-12 rounded-md border border-[var(--line)] px-4"
              required
            />
            <input
              name="password"
              type="password"
              placeholder="Senha"
              className="h-12 rounded-md border border-[var(--line)] px-4"
              required
            />
            <label className="grid gap-2 text-sm font-bold text-[var(--muted)]">
              Curriculo
              <input
                name="resume"
                type="file"
                className="rounded-md border border-[var(--line)] bg-white p-3"
              />
            </label>
            <button className="h-12 rounded-md bg-[var(--green)] font-black text-white">
              Cadastrar
            </button>
          </form>
          <Link
            href="/favorites"
            className="rounded-md border border-[var(--line)] bg-white px-4 py-3 text-center text-sm font-black"
          >
            Ver favoritos de exemplo
          </Link>
        </section>
      </main>
    </div>
  );
}
