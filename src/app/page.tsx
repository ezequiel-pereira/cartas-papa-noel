import { CartasWorkspace } from "@/components/CartasWorkspace";
import {
  EstrellasAustrales,
  GuirnaldaLuces,
  PapaNoelAnimado,
} from "@/components/IlustracionesNavidad";

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex-1 overflow-x-hidden bg-gradient-to-b from-[#09152b] via-[#102547] to-[#173056] pb-12">
      <EstrellasAustrales />
      <GuirnaldaLuces />

      <main className="relative z-10 mx-auto max-w-6xl px-4 pt-4 sm:px-6 lg:px-8">
        {/* Encabezado festivo argentino */}
        <header className="mb-8 flex flex-col items-center gap-4 rounded-3xl border-2 border-amber-300/35 bg-white/10 p-5 text-center backdrop-blur-md sm:flex-row sm:justify-between sm:p-7 sm:text-left">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <PapaNoelAnimado />
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/40 bg-sky-400/20 px-3 py-1 text-xs font-extrabold tracking-wide text-sky-100 uppercase">
                🇦🇷 Edición Navidad Argentina
              </span>
              <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Cartas a Papá Noel
              </h1>
              <p className="mt-1.5 max-w-xl text-sm font-semibold text-amber-100/95 sm:text-base">
                Escribile desde cualquier rincón de la Argentina y recibí al instante
                tu postal ilustrada desde el Polo Norte.
              </p>
            </div>
          </div>

          <div className="hidden shrink-0 rounded-2xl border border-amber-300/40 bg-amber-400/15 px-4 py-3 text-right text-xs font-bold text-amber-100 md:block">
            <p className="text-amber-300 uppercase">Ruta Austral</p>
            <p className="mt-0.5 text-sm font-extrabold text-white">
              Polo Norte ➔ Argentina
            </p>
          </div>
        </header>

        {/* Dos paneles principales */}
        <CartasWorkspace />

        <footer className="mt-8 text-center text-xs font-bold text-sky-100/75">
          Hecho con magia navideña para celebrar la Nochebuena bajo el cielo argentino ✨
        </footer>
      </main>
    </div>
  );
}
