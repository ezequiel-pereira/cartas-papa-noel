# Cartas a Papá Noel

Aplicación web en español rioplatense para enviarle una carta a Papá Noel y recibir una respuesta generada con Gemini en Vertex AI. La app también muestra cartas recientes guardadas en Google Cloud Firestore.

## Requisitos

- Node.js 22 o superior y npm.
- Para usar Gemini y el historial completo en local: un proyecto de Google Cloud con Vertex AI y Firestore habilitados, y credenciales de Application Default Credentials (ADC).

## Desarrollo local

```bash
npm ci
gcloud auth application-default login
export GOOGLE_CLOUD_PROJECT="tu-proyecto-gcp"
export GOOGLE_CLOUD_LOCATION="global"
export GEMINI_MODEL="gemini-4-hydrogen"
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000). `GOOGLE_CLOUD_LOCATION` y `GEMINI_MODEL` son opcionales; sus valores por defecto son `global` y `gemini-4-hydrogen`. Si no se configura `GOOGLE_CLOUD_PROJECT` o falla Vertex AI, la app genera una respuesta con una plantilla local. Para cargar y guardar cartas recientes también se necesita acceso de ADC a Firestore.

No guardes claves de servicio ni credenciales en el repositorio. Usá ADC para desarrollo y la cuenta de servicio de Cloud Run en producción; los archivos `.env*` y los archivos comunes de claves/credenciales están excluidos por `.gitignore`.

## Comprobaciones

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Despliegue en Google Cloud Run

El proyecto incluye un `Dockerfile` multi-etapa y está preparado para escuchar en el puerto `8080`. La cuenta de servicio de Cloud Run necesita permisos para invocar Vertex AI (`roles/aiplatform.user`) y acceder a Firestore (por ejemplo, `roles/datastore.user`). Configurá el proyecto y desplegá con:

```bash
gcloud run deploy cartas-papa-noel \
  --source . \
  --region us-central1 \
  --set-env-vars "GOOGLE_CLOUD_PROJECT=tu-proyecto-gcp,GOOGLE_CLOUD_LOCATION=global,GEMINI_MODEL=gemini-4-hydrogen" \
  --allow-unauthenticated
```

## Privacidad y seguridad

- Las cartas completas se envían a Vertex AI cuando está configurado y se guardan en Firestore. No ingreses direcciones, teléfonos, escuelas ni otros datos personales sensibles.
- La pestaña de cartas recientes consulta un endpoint público que muestra nombre, ciudad y respuesta. Los endpoints no tienen autenticación ni limitación de frecuencia; con `--allow-unauthenticated`, cualquier persona puede enviar solicitudes y generar consumo de servicios de Google Cloud.
- Revisá el consentimiento, la política de privacidad, el acceso a los datos y la protección contra abuso antes de habilitar la aplicación públicamente, especialmente si la usarán menores.

Para conocer más decisiones y pendientes del proyecto, consultá [`SPEC.md`](./SPEC.md).
