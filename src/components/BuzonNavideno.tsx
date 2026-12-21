"use client";

import type { CartaRecientePublica } from "@/lib/firestore";
import type { CartaGuardada } from "@/lib/santa";
import { EstampillaArgentina, TrineoEnCamino } from "./IlustracionesNavidad";

export type PestanaBuzon = "postal" | "recientes";

interface BuzonNavidenoProps {
  pestanaActiva: PestanaBuzon;
  onCambiarPestana: (pestana: PestanaBuzon) => void;
  enviando: boolean;
  cartaActual: CartaGuardada | null;
  cartasRecientes: CartaRecientePublica[];
  cargandoRecientes: boolean;
  errorServidor: string | null;
  centrado?: boolean;
  onRecargarRecientes: () => void;
}

function formatearFechaArgentina(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-AR", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "America/Argentina/Buenos_Aires",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function BuzonNavideno({
  pestanaActiva,
  onCambiarPestana,
  enviando,
  cartaActual,
  cartasRecientes,
  cargandoRecientes,
  errorServidor,
  centrado = false,
  onRecargarRecientes,
}: BuzonNavidenoProps) {
  return (
    <section
      aria-labelledby="titulo-buzon"
      className={`relative flex h-full min-h-[600px] flex-col overflow-hidden rounded-3xl border-4 border-sky-300/90 bg-[#fffdf7] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.35)] transition-all duration-300 sm:p-7 ${
        centrado ? "animate-center-focus ring-4 ring-amber-300/45" : ""
      }`}
    >
      <div className="postal-airmail-border absolute inset-x-0 top-0 h-2.5" />

      <div className="mt-1 mb-4 flex min-h-[68px] flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex h-6 items-center gap-1.5 rounded-full bg-sky-100 px-3 text-xs font-extrabold tracking-wide text-sky-900 uppercase">
            <span>📮</span> Buzón navideño
          </span>
          <h2
            id="titulo-buzon"
            className="font-display mt-2 text-2xl font-bold text-stone-900 sm:text-3xl"
          >
            Respuesta del Polo Norte
          </h2>
        </div>

        {/* Selector de pestañas con altura uniforme */}
        <div
          role="tablist"
          aria-label="Opciones del buzón navideño"
          className="inline-flex items-center rounded-2xl border-2 border-stone-200 bg-stone-100 p-1"
        >
          <button
            role="tab"
            type="button"
            aria-selected={pestanaActiva === "postal"}
            onClick={() => onCambiarPestana("postal")}
            className={`inline-flex h-10 cursor-pointer items-center justify-center rounded-xl px-3.5 text-sm font-extrabold whitespace-nowrap transition ${
              pestanaActiva === "postal"
                ? "bg-red-700 text-white shadow-sm"
                : "text-stone-700 hover:text-stone-950"
            }`}
          >
            Postal de Papá Noel
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={pestanaActiva === "recientes"}
            onClick={() => onCambiarPestana("recientes")}
            className={`inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3.5 text-sm font-extrabold whitespace-nowrap transition ${
              pestanaActiva === "recientes"
                ? "bg-emerald-700 text-white shadow-sm"
                : "text-stone-700 hover:text-stone-950"
            }`}
          >
            <span>Cartas recientes</span>
            {cartasRecientes.length > 0 && (
              <span
                className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-xs ${
                  pestanaActiva === "recientes"
                    ? "bg-white/25 text-white"
                    : "bg-emerald-200 text-emerald-950"
                }`}
              >
                {cartasRecientes.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {errorServidor && (
        <div
          role="alert"
          className="mb-4 rounded-2xl border-2 border-red-300 bg-red-50 px-4 py-3 text-sm font-bold text-red-900"
        >
          {errorServidor}
        </div>
      )}

      {/* Pestaña 1: Postal de Papá Noel */}
      {pestanaActiva === "postal" && (
        <div role="tabpanel" className="flex flex-1 flex-col">
          {enviando ? (
            <div
              aria-live="polite"
              className="flex flex-1 min-h-[440px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50/70 p-6 text-center"
            >
              <TrineoEnCamino />
              <p className="font-display mt-3 text-2xl font-bold text-red-800">
                Los elfos están llevando tu carta...
              </p>
              <p className="mt-2 max-w-md text-sm font-semibold text-stone-700">
                Rodolfo ya encendió su nariz y Papá Noel está escribiendo tu postal
                directo desde el taller.
              </p>
            </div>
          ) : cartaActual ? (
            <article
              key={cartaActual.id}
              className="animate-postcard relative flex flex-1 min-h-[440px] flex-col justify-between overflow-hidden rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-[#fffaf0] via-[#fffdf7] to-amber-50/60 p-5 shadow-md sm:p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-4 border-b-2 border-dashed border-amber-300/80 pb-4">
                  <div>
                    <span className="animate-stamp inline-block rounded-lg border-2 border-emerald-700 px-2.5 py-0.5 text-[11px] font-black tracking-wider text-emerald-800 uppercase">
                      ✓ Entregada · Polo Norte → {cartaActual.ciudad}
                    </span>
                    <p className="mt-2 text-xs font-bold text-stone-600">
                      Para <span className="text-stone-900">{cartaActual.nombre}</span> ·{" "}
                      {formatearFechaArgentina(cartaActual.creadaEn)}
                    </p>
                  </div>
                  <EstampillaArgentina />
                </div>

                <div className="mt-4 space-y-3 text-stone-800">
                  {cartaActual.respuesta.parrafos &&
                  cartaActual.respuesta.parrafos.length > 0 ? (
                    cartaActual.respuesta.parrafos.map((parrafo, indice) => (
                      <p
                        key={indice}
                        className={
                          indice === 0
                            ? "font-display text-lg font-bold text-red-800 sm:text-xl"
                            : indice === cartaActual.respuesta.parrafos!.length - 1
                              ? "text-base leading-relaxed font-semibold text-emerald-950"
                              : "text-base leading-relaxed font-medium text-stone-800"
                        }
                      >
                        {parrafo}
                      </p>
                    ))
                  ) : (
                    <>
                      <p className="font-display text-xl font-bold text-red-800 sm:text-2xl">
                        {cartaActual.respuesta.saludo}
                      </p>
                      <p className="text-base leading-relaxed font-medium text-stone-800">
                        {cartaActual.respuesta.mensaje}
                      </p>
                      <p className="text-base leading-relaxed font-semibold text-emerald-950">
                        {cartaActual.respuesta.cierre}
                      </p>
                      <p className="font-display pt-1 text-lg font-bold text-red-700">
                        {cartaActual.respuesta.firma}
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-stone-200 bg-white/85 p-3.5">
                <p className="text-xs font-extrabold tracking-wide text-stone-500 uppercase">
                  Tu carta enviada:
                </p>
                <p className="mt-1 line-clamp-3 text-sm italic text-stone-700">
                  “{cartaActual.carta}”
                </p>
              </div>
            </article>
          ) : (
            <div className="flex flex-1 min-h-[440px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50/80 p-6 text-center">
              <div className="mb-3 text-5xl" aria-hidden="true">
                💌
              </div>
              <h3 className="font-display text-xl font-bold text-stone-900">
                Tu postal te está esperando
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed font-semibold text-stone-600">
                Todavía no mandaste ninguna carta. Completá el formulario de al lado y
                mirá cómo aterriza acá tu postal ilustrada de Papá Noel.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Pestaña 2: Cartas recientes con altura fija consistente */}
      {pestanaActiva === "recientes" && (
        <div role="tabpanel" className="flex flex-1 min-h-[440px] flex-col">
          <div className="mb-3 flex h-9 items-center justify-between gap-2">
            <p className="text-xs font-bold text-stone-600">
              Últimas cartas recibidas en el buzón del servidor
            </p>
            <button
              type="button"
              onClick={onRecargarRecientes}
              disabled={cargandoRecientes}
              className="inline-flex h-8 cursor-pointer items-center rounded-xl border border-stone-300 bg-white px-3 text-xs font-extrabold text-stone-700 transition hover:bg-stone-100 disabled:opacity-50"
            >
              {cargandoRecientes ? "Actualizando..." : "↻ Actualizar"}
            </button>
          </div>

          {cargandoRecientes && cartasRecientes.length === 0 ? (
            <div className="flex flex-1 items-center justify-center rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50 p-6 text-sm font-bold text-stone-600">
              Abriendo el buzón de cartas recientes...
            </div>
          ) : cartasRecientes.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50 p-6 text-center">
              <span className="mb-2 text-4xl" aria-hidden="true">
                📬
              </span>
              <p className="font-display text-lg font-bold text-stone-900">
                El buzón todavía está vacío
              </p>
              <p className="mt-1 max-w-xs text-sm font-semibold text-stone-600">
                ¡Animate y sé la primera persona en mandar su cartita a Papá Noel!
              </p>
            </div>
          ) : (
            <ul className="h-[392px] space-y-3 overflow-y-auto pr-1">
              {cartasRecientes.map((item) => (
                <li
                  key={item.id}
                  className="flex min-h-[108px] flex-col justify-between rounded-2xl border-2 border-stone-200 bg-white p-4 shadow-sm transition hover:border-amber-300"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-base font-bold text-red-800">
                        {item.nombre}
                      </span>
                      <span className="inline-flex h-6 items-center rounded-full bg-sky-100 px-2.5 text-xs font-extrabold text-sky-900">
                        📍 {item.ciudad}
                      </span>
                    </div>
                    <time
                      dateTime={item.createdAt}
                      className="text-xs font-bold text-stone-500"
                    >
                      {formatearFechaArgentina(item.createdAt)}
                    </time>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed font-medium text-stone-800">
                    “{item.respuesta?.saludo || item.respuesta?.parrafos?.[0] || "Postal enviada desde el Polo Norte"}”
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
