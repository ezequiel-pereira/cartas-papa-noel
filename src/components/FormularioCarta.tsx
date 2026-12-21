"use client";

import { useState, type FormEvent } from "react";
import {
  MAX_CARTA_CARACTERES,
  MAX_CIUDAD_CARACTERES,
  MAX_NOMBRE_CARACTERES,
} from "@/lib/santa";

interface FormularioCartaProps {
  nombre: string;
  ciudad: string;
  carta: string;
  onChangeNombre: (valor: string) => void;
  onChangeCiudad: (valor: string) => void;
  onChangeCarta: (valor: string) => void;
  enviando: boolean;
  errorExterno?: string | null;
  puedeOcultar?: boolean;
  onOcultar?: () => void;
  onLimpiarErrorExterno?: () => void;
  onEnviar: (datos: { nombre: string; ciudad: string; carta: string }) => Promise<boolean>;
}

const SUGERENCIAS_RAPIDAS = [
  {
    etiqueta: "La camiseta de la Selección",
    texto: "¡Quiero pedirte la camiseta de la Selección para alentar en familia!",
  },
  {
    etiqueta: "Una bici para salir a pedalear",
    texto: "Me encantaría una bici nueva para salir a pedalear por el barrio.",
  },
  {
    etiqueta: "Un libro de aventuras",
    texto: "Te pido un libro lleno de aventuras para leer en las tardes de verano.",
  },
  {
    etiqueta: "Salud, paz y un brindis en familia",
    texto: "Este año deseo mucha salud, paz y un hermoso brindis de Nochebuena en familia.",
  },
  {
    etiqueta: "Juegos de mesa para la sobremesa",
    texto: "Unos juegos de mesa divertidos para compartir en la sobremesa después del pan dulce.",
  },
];

export function FormularioCarta({
  nombre,
  ciudad,
  carta,
  onChangeNombre,
  onChangeCiudad,
  onChangeCarta,
  enviando,
  errorExterno,
  puedeOcultar = false,
  onOcultar,
  onLimpiarErrorExterno,
  onEnviar,
}: FormularioCartaProps) {
  const [errorLocal, setErrorLocal] = useState<string | null>(null);

  const errorVisible = errorLocal ?? errorExterno ?? null;
  const caracteresRestantes = MAX_CARTA_CARACTERES - carta.length;

  function limpiarErrores() {
    if (errorLocal) setErrorLocal(null);
    if (errorExterno) onLimpiarErrorExterno?.();
  }

  function agregarSugerencia(textoSugerido: string) {
    limpiarErrores();
    const limpio = carta.trim();
    if (!limpio) {
      onChangeCarta(textoSugerido.slice(0, MAX_CARTA_CARACTERES));
      return;
    }
    if (limpio.includes(textoSugerido)) {
      return;
    }
    const combinado = `${limpio} ${textoSugerido}`;
    if (combinado.length > MAX_CARTA_CARACTERES) {
      setErrorLocal(
        `La sugerencia supera el límite de ${MAX_CARTA_CARACTERES} caracteres. Podés acortar un poco el texto.`
      );
      return;
    }
    onChangeCarta(combinado);
  }

  async function manejarSubmit(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    limpiarErrores();

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio) {
      setErrorLocal("Contanos cómo te llamás antes de mandar la carta.");
      return;
    }
    if (!ciudadLimpia) {
      setErrorLocal("Poné tu ciudad o localidad así Papá Noel sabe adónde volar.");
      return;
    }
    if (!cartaLimpia) {
      setErrorLocal("Escribí tu carta para Papá Noel antes de enviarla.");
      return;
    }
    if (cartaLimpia.length > MAX_CARTA_CARACTERES) {
      setErrorLocal(
        `Tu carta no puede superar los ${MAX_CARTA_CARACTERES} caracteres.`
      );
      return;
    }

    await onEnviar({
      nombre: nombreLimpio,
      ciudad: ciudadLimpia,
      carta: cartaLimpia,
    });
  }

  return (
    <section
      aria-labelledby="titulo-formulario"
      className="animate-panel-enter relative flex h-full min-h-[600px] flex-col justify-between overflow-hidden rounded-3xl border-4 border-amber-300/90 bg-[#fffdf7] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:p-7"
    >
      <div className="postal-airmail-border absolute inset-x-0 top-0 h-2.5" />

      <div className="mt-1 mb-4 flex min-h-[68px] items-center justify-between gap-3">
        <div>
          <span className="inline-flex h-6 items-center gap-1.5 rounded-full bg-red-100 px-3 text-xs font-extrabold tracking-wide text-red-800 uppercase">
            <span>✉️</span> Correo al Polo Norte
          </span>
          <h2
            id="titulo-formulario"
            className="font-display mt-2 text-2xl font-bold text-stone-900 sm:text-3xl"
          >
            Escribí tu cartita
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {puedeOcultar && onOcultar && (
            <button
              type="button"
              onClick={onOcultar}
              className="inline-flex h-10 cursor-pointer items-center rounded-xl border-2 border-stone-200 bg-white px-3 text-xs font-extrabold text-stone-700 transition hover:bg-stone-100"
            >
              Ver postal centrada
            </button>
          )}
          <div
            aria-hidden="true"
            className="hidden h-12 w-12 items-center justify-center rounded-2xl border-2 border-emerald-200 bg-emerald-50 text-2xl shadow-sm sm:flex"
          >
            🎄
          </div>
        </div>
      </div>

      <form onSubmit={manejarSubmit} noValidate className="flex flex-1 flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="campo-nombre"
                className="mb-1.5 block text-sm font-extrabold text-stone-800"
              >
                Tu nombre
              </label>
              <input
                id="campo-nombre"
                name="nombre"
                type="text"
                required
                maxLength={MAX_NOMBRE_CARACTERES}
                value={nombre}
                onChange={(e) => {
                  onChangeNombre(e.target.value);
                  limpiarErrores();
                }}
                disabled={enviando}
                placeholder="Ej.: Sofía, Mateo, Vale"
                className="h-12 w-full rounded-2xl border-2 border-stone-300 bg-white px-4 text-base font-semibold text-stone-900 placeholder:font-normal placeholder:text-stone-400 transition focus:border-red-600 focus:ring-4 focus:ring-red-100 focus:outline-none disabled:bg-stone-100"
              />
            </div>

            <div>
              <label
                htmlFor="campo-ciudad"
                className="mb-1.5 block text-sm font-extrabold text-stone-800"
              >
                Tu ciudad o localidad
              </label>
              <input
                id="campo-ciudad"
                name="ciudad"
                type="text"
                required
                maxLength={MAX_CIUDAD_CARACTERES}
                value={ciudad}
                onChange={(e) => {
                  onChangeCiudad(e.target.value);
                  limpiarErrores();
                }}
                disabled={enviando}
                placeholder="Ej.: Buenos Aires, Córdoba, Rosario"
                className="h-12 w-full rounded-2xl border-2 border-stone-300 bg-white px-4 text-base font-semibold text-stone-900 placeholder:font-normal placeholder:text-stone-400 transition focus:border-sky-600 focus:ring-4 focus:ring-sky-100 focus:outline-none disabled:bg-stone-100"
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="campo-carta"
                className="block text-sm font-extrabold text-stone-800"
              >
                Tu carta para Papá Noel
              </label>
              <span
                className={`text-xs font-extrabold ${
                  caracteresRestantes <= 40 ? "text-red-700" : "text-stone-600"
                }`}
              >
                {carta.length} / {MAX_CARTA_CARACTERES} caracteres
              </span>
            </div>
            <textarea
              id="campo-carta"
              name="carta"
              required
              maxLength={MAX_CARTA_CARACTERES}
              value={carta}
              onChange={(e) => {
                onChangeCarta(e.target.value);
                limpiarErrores();
              }}
              disabled={enviando}
              placeholder="Querido Papá Noel, este año me porté bárbaro y te quiero pedir..."
              className="h-36 w-full resize-none rounded-2xl border-2 border-stone-300 bg-white px-4 py-3 text-base leading-relaxed font-medium text-stone-900 placeholder:text-stone-400 transition focus:border-red-600 focus:ring-4 focus:ring-red-100 focus:outline-none disabled:bg-stone-100"
            />
          </div>

          <div>
            <p className="mb-2 text-xs font-extrabold tracking-wide text-emerald-900 uppercase">
              Ideas rápidas para sumar a tu carta:
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
                <button
                  key={sugerencia.etiqueta}
                  type="button"
                  disabled={enviando}
                  onClick={() => agregarSugerencia(sugerencia.texto)}
                  className="inline-flex h-8 cursor-pointer items-center rounded-full border-2 border-emerald-700/20 bg-emerald-50 px-3 text-xs font-bold text-emerald-950 transition hover:-translate-y-0.5 hover:border-emerald-600 hover:bg-emerald-100 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  + {sugerencia.etiqueta}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          {errorVisible && (
            <div
              role="alert"
              className="rounded-2xl border-2 border-red-300 bg-red-50 px-4 py-3 text-sm font-bold text-red-900"
            >
              {errorVisible}
            </div>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="font-display flex h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl border-b-4 border-red-900 bg-gradient-to-r from-red-600 via-red-700 to-red-600 px-6 text-lg font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0.5 active:border-b-2 disabled:cursor-wait disabled:opacity-85"
          >
            {enviando ? (
              <>
                <span className="inline-block animate-spin text-xl" aria-hidden="true">
                  ✨
                </span>
                <span>Los elfos están llevando tu carta...</span>
              </>
            ) : (
              <>
                <span aria-hidden="true">🛷</span>
                <span>Mandar carta al Polo Norte</span>
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
