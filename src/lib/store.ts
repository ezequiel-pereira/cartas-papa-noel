import type { CartaGuardada } from "./santa";

const MAX_CARTAS_EN_MEMORIA = 50;

const globalParaBuzon = globalThis as typeof globalThis & {
  __cartasPapaNoelStore?: CartaGuardada[];
};

function obtenerAlmacen(): CartaGuardada[] {
  if (!globalParaBuzon.__cartasPapaNoelStore) {
    globalParaBuzon.__cartasPapaNoelStore = [];
  }
  return globalParaBuzon.__cartasPapaNoelStore;
}

export function guardarCarta(registro: CartaGuardada): CartaGuardada {
  const almacen = obtenerAlmacen();
  almacen.unshift(registro);
  if (almacen.length > MAX_CARTAS_EN_MEMORIA) {
    almacen.length = MAX_CARTAS_EN_MEMORIA;
  }
  return registro;
}

export function obtenerCartasRecientes(limite = 20): CartaGuardada[] {
  const almacen = obtenerAlmacen();
  return almacen.slice(0, Math.max(1, limite));
}
