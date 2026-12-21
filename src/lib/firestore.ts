import { FieldValue, Firestore, Timestamp } from "@google-cloud/firestore";
import type { RespuestaSanta } from "./santa";

const COLECCION_CARTAS = "cartas";

export interface CartaRecientePublica {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: RespuestaSanta;
  createdAt: string;
}

const globalParaFirestore = globalThis as typeof globalThis & {
  __firestoreSantaClient?: Firestore;
};

function obtenerFirestore(): Firestore {
  if (!globalParaFirestore.__firestoreSantaClient) {
    const projectId = process.env.GOOGLE_CLOUD_PROJECT?.trim();
    globalParaFirestore.__firestoreSantaClient = new Firestore(
      projectId ? { projectId } : undefined
    );
  }
  return globalParaFirestore.__firestoreSantaClient;
}

function normalizarCreatedAt(valor: unknown): string {
  if (valor instanceof Timestamp) {
    return valor.toDate().toISOString();
  }
  if (valor instanceof Date) {
    return valor.toISOString();
  }
  if (typeof valor === "string") {
    return valor;
  }
  return new Date().toISOString();
}

export async function guardarCartaEnFirestore(datos: {
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: RespuestaSanta;
}): Promise<string> {
  const db = obtenerFirestore();
  const docRef = await db.collection(COLECCION_CARTAS).add({
    nombre: datos.nombre,
    ciudad: datos.ciudad,
    carta: datos.carta,
    respuesta: datos.respuesta,
    createdAt: FieldValue.serverTimestamp(),
  });
  return docRef.id;
}

export async function obtenerCartasRecientesFirestore(
  limite = 20
): Promise<CartaRecientePublica[]> {
  const db = obtenerFirestore();
  const snapshot = await db
    .collection(COLECCION_CARTAS)
    .orderBy("createdAt", "desc")
    .limit(Math.max(1, limite))
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      nombre: typeof data.nombre === "string" ? data.nombre : "Anónimo",
      ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
      respuesta: data.respuesta as RespuestaSanta,
      createdAt: normalizarCreatedAt(data.createdAt),
    };
  });
}
