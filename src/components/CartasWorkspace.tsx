"use client";

import { useCallback, useEffect, useState } from "react";
import type { CartaRecientePublica } from "@/lib/firestore";
import type { CartaGuardada } from "@/lib/santa";
import { BuzonNavideno, type PestanaBuzon } from "./BuzonNavideno";
import { FormularioCarta } from "./FormularioCarta";

export function CartasWorkspace() {
  const [formularioAbierto, setFormularioAbierto] = useState(true);
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");
  const [pestanaActiva, setPestanaActiva] = useState<PestanaBuzon>("postal");
  const [enviando, setEnviando] = useState(false);
  const [cartaActual, setCartaActual] = useState<CartaGuardada | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaRecientePublica[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);
  const [errorServidor, setErrorServidor] = useState<string | null>(null);

  const cargarRecientes = useCallback(async () => {
    setCargandoRecientes(true);
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) {
        throw new Error("No se pudieron cargar las cartas recientes.");
      }
      const data = (await res.json()) as { cartas?: CartaRecientePublica[] };
      setCartasRecientes(Array.isArray(data.cartas) ? data.cartas : []);
    } catch {
      // Mantiene el estado previo si falla una recarga manual.
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    let cancelado = false;

    async function inicializarRecientes() {
      try {
        const res = await fetch("/api/cartas", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as { cartas?: CartaRecientePublica[] };
        if (!cancelado) {
          setCartasRecientes(Array.isArray(data.cartas) ? data.cartas : []);
        }
      } catch {
        // Sin errores bloqueantes en la carga inicial del buzón.
      } finally {
        if (!cancelado) {
          setCargandoRecientes(false);
        }
      }
    }

    void inicializarRecientes();

    return () => {
      cancelado = true;
    };
  }, []);

  async function manejarEnvio(datos: {
    nombre: string;
    ciudad: string;
    carta: string;
  }): Promise<boolean> {
    setEnviando(true);
    setErrorServidor(null);
    setPestanaActiva("postal");
    setFormularioAbierto(false);

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(datos),
      });

      const payload = (await res.json()) as {
        carta?: CartaGuardada;
        error?: string;
      };

      if (!res.ok || !payload.carta) {
        setErrorServidor(
          payload.error ?? "Hubo un problemita enviando tu carta. Probá de nuevo."
        );
        setFormularioAbierto(true);
        return false;
      }

      setCartaActual(payload.carta);
      setCarta("");
      const nuevaReciente: CartaRecientePublica = {
        id: payload.carta.id,
        nombre: payload.carta.nombre,
        ciudad: payload.carta.ciudad,
        respuesta: payload.carta.respuesta,
        createdAt: payload.carta.creadaEn,
      };
      setCartasRecientes((previas) => [
        nuevaReciente,
        ...previas.filter((item) => item.id !== nuevaReciente.id),
      ]);
      return true;
    } catch {
      setErrorServidor(
        "No pudimos comunicarnos con el Polo Norte. Revisá tu conexión e intentá de nuevo."
      );
      setFormularioAbierto(true);
      return false;
    } finally {
      setEnviando(false);
    }
  }

  if (!formularioAbierto) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
        {/* Barra compacta desplegable para volver a escribir */}
        <div className="animate-panel-enter flex min-h-[72px] flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-amber-300/80 bg-[#fffdf7]/95 px-5 py-3 shadow-lg">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-xl"
            >
              ✉️
            </span>
            <div>
              <p className="font-display text-base font-bold text-stone-900 sm:text-lg">
                {enviando
                  ? "Tu carta ya salió rumbo al Polo Norte"
                  : "¿Querés mandar otra carta a Papá Noel?"}
              </p>
              <p className="text-xs font-semibold text-stone-600">
                {enviando
                  ? "Esperá un segundo a que aterrice su postal..."
                  : "Podés desplegar el formulario cuando quieras para escribir de nuevo."}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={enviando}
            onClick={() => {
              setErrorServidor(null);
              setFormularioAbierto(true);
            }}
            className="font-display inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-xl border-b-2 border-red-900 bg-red-600 px-4 text-sm font-bold text-white shadow transition hover:-translate-y-0.5 hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span aria-hidden="true">✍️</span>
            <span>Escribir otra carta</span>
          </button>
        </div>

        {/* Respuesta centrada como elemento protagonista */}
        <BuzonNavideno
          pestanaActiva={pestanaActiva}
          onCambiarPestana={setPestanaActiva}
          enviando={enviando}
          cartaActual={cartaActual}
          cartasRecientes={cartasRecientes}
          cargandoRecientes={cargandoRecientes}
          errorServidor={errorServidor}
          centrado
          onRecargarRecientes={() => void cargarRecientes()}
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
      <FormularioCarta
        nombre={nombre}
        ciudad={ciudad}
        carta={carta}
        onChangeNombre={setNombre}
        onChangeCiudad={setCiudad}
        onChangeCarta={setCarta}
        enviando={enviando}
        errorExterno={errorServidor}
        puedeOcultar={cartaActual !== null}
        onOcultar={() => setFormularioAbierto(false)}
        onLimpiarErrorExterno={() => setErrorServidor(null)}
        onEnviar={manejarEnvio}
      />
      <BuzonNavideno
        pestanaActiva={pestanaActiva}
        onCambiarPestana={setPestanaActiva}
        enviando={enviando}
        cartaActual={cartaActual}
        cartasRecientes={cartasRecientes}
        cargandoRecientes={cargandoRecientes}
        errorServidor={errorServidor}
        onRecargarRecientes={() => void cargarRecientes()}
      />
    </div>
  );
}
