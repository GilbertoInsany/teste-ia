import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <Link className="text-lg font-semibold tracking-wide" href="/">
          Boost
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-neutral-300 sm:flex">
          <a className="transition hover:text-white" href="#inicio">
            Inicio
          </a>
          <a className="transition hover:text-white" href="#conteudo">
            Conteudo
          </a>
          <a className="transition hover:text-white" href="#contato">
            Contato
          </a>
        </nav>
      </header>

      <section
        id="inicio"
        className="mx-auto grid min-h-[calc(100vh-84px)] w-full max-w-6xl place-items-center px-6 py-20"
      >
        <div className="max-w-3xl text-center">
          <p className="mb-5 text-sm font-medium uppercase text-neutral-400">
            Next.js Base
          </p>
          <h1 className="text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">
            Boost
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-neutral-300">
            Uma base limpa para comecar o site, trocar conteudos e evoluir o design com calma.
          </p>
          <p className="mt-8 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-neutral-200">
            Deploy de teste ativo pela Vercel.
          </p>
        </div>
      </section>
    </main>
  );
}
