# SPEC.md — Cartas a Papá Noel

## 1. Objetivo

**Cartas a Papá Noel** es una aplicación web interactiva con temática navideña argentina y estética ilustrada/animada. Permite que cualquier persona escriba su carta para Papá Noel indicando su nombre y ciudad o localidad, la envíe al "Polo Norte" y reciba de inmediato una postal ilustrada de respuesta, además de consultar las últimas cartas enviadas en el buzón compartido.

El proyecto está preparado para ejecutarse en producción como contenedor en **Google Cloud Run**, responder mediante **Gemini en Vertex AI** usando el SDK oficial `@google/genai` con autenticación por ADC / cuenta de servicio (con respaldo automático en plantillas locales) y evolucionar hacia persistencia permanente.

---

## 2. Stack técnico

- **Framework:** Next.js `16.5.1` (App Router, Turbopack, `output: "standalone"`, `cacheComponents: true`).
- **Biblioteca de UI:** React `19.3.1` y React DOM `19.3.1`.
- **Lenguaje:** TypeScript (`^5`).
- **Estilos:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) y animaciones CSS personalizadas en `src/app/globals.css` (con soporte `prefers-reduced-motion`).
- **Tipografías:** Google Fonts vía `next/font/google` (`Fredoka` para títulos/postal y `Nunito` para lectura general).
- **IA generativa (Vertex AI / Gemini platform):** SDK oficial `@google/genai` (`^3.9.0`) con el modelo `gemini-4-hydrogen` configurado sin API keys mediante Application Default Credentials (ADC) / cuenta de servicio de Google Cloud.
- **Calidad de código:** ESLint (`^10`) con `eslint-config-next` (`16.5.1`).
- **Contenedorización y despliegue:** Docker multi-etapa sobre `node:22-alpine`, escuchando en `0.0.0.0:8080` para Google Cloud Run.

---

## 3. Funcionalidades

### Interfaz, tamaños consistentes y transición centrada
- **Alturas y tamaños consistentes:** Todos los paneles principales, pestañas del buzón, estados (vacío, carga, postal recibida y lista de cartas recientes), inputs y botones mantienen dimensiones y alturas uniformes (con `items-stretch` en la grilla y alturas mínimas/fijas consistentes en el buzón y tarjetas) para evitar saltos visuales al cambiar de pestaña o estado.
- **Papá Noel animado protagonista:** El encabezado cuenta con una ilustración SVG de Papá Noel más grande y detallada (con brazo saludando, gorro y pompón animados, barba con volumen, guiño/sonrisa cálida y detalle patrio argentino celeste y blanco).
- **Flujo con transición al enviar la carta:**
  - Antes de enviar (o al desplegar el formulario nuevamente), la vista muestra los dos paneles equilibrados en altura.
  - Al enviar la carta, el formulario se oculta con una transición animada y queda replegado como una barra compacta desplegable (*"¿Querés mandar otra carta a Papá Noel?"* con botón *"Escribir otra carta"*).
  - Mientras tanto, el buzón con la respuesta de Papá Noel pasa a ocupar el **centro de la pantalla** con animación de transición suave, tanto durante el estado de entrega (*"Los elfos están llevando tu carta..."*) como al desplegar la postal de respuesta.
  - Si la persona usuaria desea enviar otro mensaje, puede desplegar nuevamente el formulario desde la barra compacta.

### Formulario de envío (`src/components/FormularioCarta.tsx`)
- Tres campos obligatorios con etiquetas en español argentino:
  - **Tu nombre** (máximo 80 caracteres).
  - **Tu ciudad o localidad** (máximo 80 caracteres).
  - **Tu carta para Papá Noel** (máximo 500 caracteres, con contador en vivo `X / 500 caracteres`).
- **Chips de sugerencias rápidas** con opciones adaptadas a Argentina (*"La camiseta de la Selección"*, *"Una bici para salir a pedalear"*, *"Un libro de aventuras"*, *"Salud, paz y un brindis en familia"*, *"Juegos de mesa para la sobremesa"*) que suman texto al mensaje respetando el límite de 500 caracteres.
- Validación en cliente y servidor (ningún campo vacío ni cartas que superen los 500 caracteres).
- Botón **"Mandar carta al Polo Norte"** con estado de carga visible: **"Los elfos están llevando tu carta..."**.

### Postal de Papá Noel (`src/components/BuzonNavideno.tsx`)
- Pestaña **"Postal de Papá Noel"** dentro del buzón navideño (panel derecho).
- Muestra estado inicial amigable cuando todavía no se envió ninguna carta, animación de trineo/sobre viajando durante el envío y la respuesta en formato postal al completarse.
- Incluye borde festivo de correo aéreo, estampilla ilustrada del Polo Norte con destino Argentina, sello animado de entrega, fecha y hora en formato `es-AR` (`America/Argentina/Buenos_Aires`), respuesta cálida personalizada y cita de la carta enviada.

### Cartas recientes (`src/components/BuzonNavideno.tsx` y `src/app/api/carta/route.ts`)
- Pestaña **"Cartas recientes"** con contador de mensajes y botón **"↻ Actualizar"**.
- Consulta `GET /api/carta` al cargar la aplicación y se actualiza automáticamente al enviar una nueva carta vía `POST /api/carta`.
- Lista hasta las últimas 20 cartas recibidas (de un almacén en memoria con tope de 50 registros), mostrando nombre, ciudad, texto de la carta y horario argentino.

---

## 4. Estructura de archivos

```text
cartas-papa-noel/
├── .dockerignore                          # Exclusiones para build de Docker
├── .gcloudignore                          # Exclusiones para Cloud Build / Cloud Run
├── .gitignore                             # Exclusiones estándar de Next.js y .env*
├── Dockerfile                             # Build multi-etapa (deps, builder, runner en puerto 8080)
├── SPEC.md                                # Documentación técnica del proyecto
├── eslint.config.mjs                      # Configuración de ESLint
├── next.config.ts                         # Configuración de Next.js (output: "standalone")
├── package.json                           # Dependencias y scripts
├── tsconfig.json                          # Configuración de TypeScript
├── public/                                # Activos estáticos públicos
└── src/
    ├── app/
    │   ├── api/
    │   │   └── carta/
    │   │       └── route.ts               # Handlers GET y POST de /api/carta
    │   ├── favicon.ico
    │   ├── globals.css                    # Estilos Tailwind y keyframes navideños
    │   ├── layout.tsx                     # Layout raíz, fuentes y metadata (es-AR)
    │   └── page.tsx                       # Página principal en dos paneles
    ├── components/
    │   ├── BuzonNavideno.tsx              # Panel derecho: pestañas "Postal de Papá Noel" y "Cartas recientes"
    │   ├── CartasWorkspace.tsx            # Coordinación de estado y llamadas a /api/carta
    │   ├── FormularioCarta.tsx            # Panel izquierdo: formulario, chips y validaciones
    │   └── IlustracionesNavidad.tsx       # SVGs animados (guirnalda, destellos, Papá Noel, estampilla, trineo)
    └── lib/
        ├── santa.ts                       # Tipos, integración Gemini/Vertex AI, plantillas de respaldo y generarRespuesta()
        └── store.ts                       # Almacenamiento en memoria del servidor (globalThis)
```

---

## 5. Cómo correr en local

1. **Instalar dependencias** (Node.js `22+` recomendado por `@google/genai@3.9.0`):
   ```bash
   npm install
   ```

2. **Configurar credenciales ADC y variables de entorno (opcional para usar Vertex AI en local):**
   ```bash
   gcloud auth application-default login
   export GOOGLE_CLOUD_PROJECT="tu-proyecto-gcp"
   export GOOGLE_CLOUD_LOCATION="global"
   export GEMINI_MODEL="gemini-4-hydrogen"
   ```
   *(Si no configurás `GOOGLE_CLOUD_PROJECT` o falla la llamada a Vertex AI, la app usa automáticamente las plantillas locales de respaldo.)*

3. **Levantar servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Abrir `http://localhost:3000` en el navegador.

3. **Verificar tipos, linter y build de producción:**
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

4. **Probar el build standalone en local (simulando Cloud Run):**
   ```bash
   cp -r public .next/standalone/
   mkdir -p .next/standalone/.next
   cp -r .next/static .next/standalone/.next/
   PORT=8080 HOSTNAME=0.0.0.0 node .next/standalone/server.js
   ```
   Abrir `http://localhost:8080`.

---

## 6. Cómo desplegar en Google Cloud Run

La aplicación incluye `output: "standalone"` en `next.config.ts`, un `Dockerfile` multi-etapa configurado para escuchar en `0.0.0.0:8080` y archivos `.dockerignore` / `.gcloudignore` listos para omitir `node_modules`, `.next`, `.git` y `.env*`.

### Despliegue directo desde el código fuente

Asegurate de que la cuenta de servicio de Cloud Run tenga el rol **Vertex AI User** (`roles/aiplatform.user`) en el proyecto y pasá las variables de entorno del proyecto, ubicación y modelo (sin usar API keys):

```bash
gcloud run deploy cartas-papa-noel \
  --source . \
  --region us-central1 \
  --set-env-vars GOOGLE_CLOUD_PROJECT="tu-proyecto-gcp",GOOGLE_CLOUD_LOCATION="global",GEMINI_MODEL="gemini-4-hydrogen" \
  --allow-unauthenticated
```

*(Podés cambiar `--region` por la región que prefieras, por ejemplo `southamerica-east1`.)*

### Alternativa: construir imagen manualmente con Docker / Artifact Registry

```bash
docker build -t cartas-papa-noel .
docker run --rm -p 8080:8080 cartas-papa-noel
```

---

## 7. Decisiones tomadas

- **Respuestas con Gemini en Vertex AI y respaldo local (`src/lib/santa.ts`):** La función `generarRespuesta({ nombre, ciudad, carta })` es asíncrona y utiliza el SDK oficial `@google/genai` inicializado para la plataforma Vertex AI (`enterprise: true`) sin API keys, autenticándose mediante ADC / cuenta de servicio y leyendo `GOOGLE_CLOUD_PROJECT`, `GOOGLE_CLOUD_LOCATION` (por defecto `global`) y `GEMINI_MODEL` (por defecto `gemini-4-hydrogen`). Utiliza `systemInstruction` para que Papá Noel responda con tono cálido, ingenioso y festivo, en el mismo idioma de la carta y en un máximo de 3 párrafos. Si falta configuración o falla la llamada al modelo, cae automáticamente en las 5 plantillas locales de respaldo.
- **Almacenamiento en memoria del servidor (`src/lib/store.ts`):** Las cartas enviadas se guardan en un arreglo en memoria asociado a `globalThis` (con un máximo de 50 entradas recientes) para mantener la aplicación sin dependencias externas ni base de datos en esta primera etapa. Esto implica que las cartas se reinician al redesplegar, reiniciar el contenedor o escalar a múltiples instancias en Cloud Run.
- **Manejo dinámico explícito en Next.js 16 (`src/app/api/carta/route.ts`):** Al estar activado `cacheComponents: true` en `next.config.ts`, el handler `GET` invoca `await connection()` de `next/server` y devuelve `Cache-Control: no-store` para garantizar que `/api/carta` se ejecute bajo demanda en cada request y no quede prerenderizado estáticamente durante el build.
- **Idioma, estética y accesibilidad:** Toda la interfaz visible está adaptada al español rioplatense/argentino, con alto contraste sobre tarjetas claras, alturas consistentes entre paneles/pestañas y animaciones SVG/CSS que respetan `prefers-reduced-motion`.
- **Modo enfocado tras el envío (`src/components/CartasWorkspace.tsx`):** Se priorizó ocultar el formulario en una barra compacta reabrible y centrar el buzón postal después de enviar una carta para darle protagonismo a la respuesta de Papá Noel con una transición fluida y sin sobrecargar la pantalla.

---

## 8. Pendientes

- **Persistencia permanente de las cartas:** Reemplazar `src/lib/store.ts` por una base de datos persistente (como Cloud Firestore, Cloud SQL/PostgreSQL o Supabase) para que las cartas recientes sobrevivan reinicios y se compartan entre todas las réplicas de Cloud Run.
- **Rate limiting y observabilidad:** Agregar limitación de solicitudes por IP en `POST /api/carta` y métricas/trazas estructuradas sobre latencia y tasa de fallback de Vertex AI.
- **Pruebas automatizadas:** Agregar tests unitarios para la validación, el parser de párrafos y el fallback (`santa.ts` y `route.ts`), junto con pruebas end-to-end para el flujo completo de envío y visualización de la postal.
