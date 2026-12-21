import { connection } from "next/server";
import { obtenerCartasRecientesFirestore } from "@/lib/firestore";

export async function GET() {
  await connection();

  try {
    const cartas = await obtenerCartasRecientesFirestore(20);
    return Response.json(
      { cartas },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("[firestore] Error al obtener cartas recientes:", error);
    return Response.json(
      {
        cartas: [],
        error: "No se pudieron cargar las cartas recientes.",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
