import { connection } from "next/server";
import { guardarCartaEnFirestore } from "@/lib/firestore";
import {
  MAX_CARTA_CARACTERES,
  MAX_CIUDAD_CARACTERES,
  MAX_NOMBRE_CARACTERES,
  generarRespuesta,
  type CartaGuardada,
} from "@/lib/santa";
import { guardarCarta, obtenerCartasRecientes } from "@/lib/store";

export async function GET() {
  // Evita que Cache Components prerenderice esta ruta con datos en memoria estáticos.
  await connection();

  const cartas = obtenerCartasRecientes(20);
  return Response.json(
    { cartas },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function POST(request: Request) {
  let cuerpo: unknown;

  try {
    cuerpo = await request.json();
  } catch {
    return Response.json(
      { error: "El formato del pedido no es válido. Probá mandando tu carta de nuevo." },
      { status: 400 }
    );
  }

  if (!cuerpo || typeof cuerpo !== "object") {
    return Response.json(
      { error: "Faltan los datos de la carta para Papá Noel." },
      { status: 400 }
    );
  }

  const { nombre: nombreRaw, ciudad: ciudadRaw, carta: cartaRaw } = cuerpo as Record<
    string,
    unknown
  >;

  if (
    typeof nombreRaw !== "string" ||
    typeof ciudadRaw !== "string" ||
    typeof cartaRaw !== "string"
  ) {
    return Response.json(
      { error: "Nombre, ciudad y carta deben ser textos válidos." },
      { status: 400 }
    );
  }

  const nombre = nombreRaw.trim();
  const ciudad = ciudadRaw.trim();
  const carta = cartaRaw.trim();

  if (!nombre) {
    return Response.json(
      { error: "Contanos cómo te llamás antes de mandar la carta." },
      { status: 400 }
    );
  }

  if (!ciudad) {
    return Response.json(
      { error: "Poné tu ciudad o localidad así Papá Noel sabe adónde volar." },
      { status: 400 }
    );
  }

  if (!carta) {
    return Response.json(
      { error: "Escribí tu carta para Papá Noel antes de enviarla." },
      { status: 400 }
    );
  }

  if (nombre.length > MAX_NOMBRE_CARACTERES) {
    return Response.json(
      { error: `El nombre no puede superar los ${MAX_NOMBRE_CARACTERES} caracteres.` },
      { status: 400 }
    );
  }

  if (ciudad.length > MAX_CIUDAD_CARACTERES) {
    return Response.json(
      { error: `La ciudad no puede superar los ${MAX_CIUDAD_CARACTERES} caracteres.` },
      { status: 400 }
    );
  }

  if (carta.length > MAX_CARTA_CARACTERES) {
    return Response.json(
      {
        error: `Tu carta tiene ${carta.length} caracteres y el máximo permitido es de ${MAX_CARTA_CARACTERES}.`,
      },
      { status: 400 }
    );
  }

  const respuesta = await generarRespuesta({ nombre, ciudad, carta });

  let id = crypto.randomUUID();
  try {
    id = await guardarCartaEnFirestore({
      nombre,
      ciudad,
      carta,
      respuesta,
    });
  } catch (error) {
    console.error(
      "[firestore] Error guardando la carta en Firestore (la respuesta de Santa se devuelve igual):",
      error
    );
  }

  const registro: CartaGuardada = {
    id,
    nombre,
    ciudad,
    carta,
    respuesta,
    creadaEn: respuesta.generadoEn,
  };

  guardarCarta(registro);

  return Response.json(
    {
      carta: registro,
      respuesta,
    },
    { status: 201 }
  );
}
