# Finnova Web — Next.js + CMS

## Arquitectura de datos

```
Tu CMS (API REST)
       │
       ▼
lib/cms.ts          ← único punto de contacto con el CMS
       │
       ▼
app/page.tsx        ← Server Component, llama al CMS en build time
       │
       ├── ProjectsSection({ projects })
       └── NewsSection({ news })
```

Los componentes no saben de dónde vienen los datos. Sólo reciben props tipadas.
Si cambias el CMS, sólo tocas lib/cms.ts.

---

## Conectar tu CMS

### 1. Copia el archivo de entorno
cp .env.example .env.local

### 2. Rellena las variables
CMS_BASE_URL=https://tu-cms.com
CMS_API_KEY=tu_token_aqui

### 3. Ajusta los endpoints en lib/cms.ts
Los endpoints por defecto son /api/projects y /api/news?limit=N.
Cámbialos por las rutas reales de tu API.

### 4. Si tu API devuelve un wrapper { data: [...] }
En lib/cms.ts:
  const res = await cmsFetch<{ data: Project[] }>("/api/projects");
  return res.data;

---

## Contratos de datos

### GET /api/projects → Project[]
[
  {
    "id": "life-ecodigestion",
    "name": "LIFE-ECODIGESTION 2.0",
    "tag": "LIFE",          // "LIFE"|"INTERREG"|"HORIZON"|"COSME"|"ERASMUS+"
    "area": "Medio Ambiente",
    "description": "..."
  }
]

### GET /api/news?limit=4 → NewsItem[]
[
  {
    "id": "slug-unico",
    "date": "2026-02-27",   // formato ISO YYYY-MM-DD
    "title": "Título",
    "excerpt": "Resumen corto...",
    "image": "https://...",
    "link": "https://..."
  }
]

---

## Caché / ISR

Por defecto los datos se cachean 60 segundos.
Para cambiarlo edita el segundo parámetro de cmsFetch() en lib/cms.ts:
  cmsFetch("/api/projects", 300)  // 5 minutos
  cmsFetch("/api/projects", 0)    // sin caché

---

## Fallback local

Si el CMS no está disponible, la web muestra los datos de lib/fallback-data.ts.
No hay página en blanco en desarrollo ni en producción.

---

## Comandos

npm install
npm run dev      # http://localhost:3000
npm run build
npm start
