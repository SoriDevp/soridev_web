# Portfolio SoriDev

Sitio estático del portfolio (Next.js `output: "export"`). **Independiente** del runtime EMA (web cloud / worker).

Instrucciones para agentes y convenciones: **[AGENTS.md](AGENTS.md)**.

## Desarrollo

```bash
cd portfolio
npm install
npm run dev
```

## Build estático

```bash
npm run build   # genera out/
npm run start   # preview de out/
```

Publicar el contenido de `out/` en hosting estático (Cloudflare Pages, Nginx, etc.).

## Contenido

| Ruta | Contenido |
|------|-----------|
| `/` | Proyectos + sobre mí |
| `/proyectos` | Listado |
| `/proyectos/[id]` | Detalle |
| `/sobre-mi` | Presentación y stack |

Catálogo: `src/lib/projects/`. Componentes organizados por función en `src/components/`: `layout/` (estructura y navegación global), `profile/` (portada, sobre mí, experiencia y formación), `projects/` (catálogo y detalle) y `ui/` (primitivas compartidas). Iconos: carpeta canónica `O:\Soriyama.dev\Icons` → copiar a `public/tech/` (ver AGENTS.md).

Al documentar el proyecto EMA en el portfolio, la ficha canónica es `src/lib/projects/ema.ts` (límites 10 campos / 4 relés, instalador Nodo|Central, cuaderno, MQTT+PB). Alinear con el monorepo `proyecto_ema` (`release/V2.2.20`, firmware central `2.2.6`).
