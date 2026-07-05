# MF-Orchestrator

Shell de orquestación que integra los tres microfrontends del portfolio en una única experiencia de navegación.

## Arquitectura

| Ruta | Microfrontend | Framework | Puerto dev |
|------|---------------|-----------|------------|
| `/` | Landing del shell | Express | 3000 |
| `/catalog/**` | MF-movie-angular | Angular 21 | 4200 |
| `/explore/**` | MF-Movies-React | React 19 | 5173 |
| `/vue/**` | MF-Watchlist-Vue | Vue 3 | 5174 |
| `/api/**` | API json-server | Node | 4000 |

## Flujo de navegación

1. **Catálogo** (`/catalog/movies`) — Explora películas en Angular
2. **Detalle** (`/explore/movie/:id`) — Haz clic en una película del catálogo para ver la ficha en React
3. **Watchlist** (`/vue/watchlist`) — Gestiona tu lista personal en Vue (requiere login)

Cada microfrontend incluye una barra de navegación superior compartida para moverse entre apps.

## Requisitos previos

- **Node.js 22+** (los MFs usan Vite 8 y Angular 21; el script `dev.sh` usa Node 22 de Volta si está instalado)
- pnpm instalado en cada proyecto
- [Volta](https://volta.sh) recomendado (`volta install node@22.22.3`)

## Instalación

```bash
# Instalar dependencias del orquestador
cd MF-Orchestrator && pnpm install

# Asegúrate de tener dependencias en cada MF (si no las tienes)
cd ../MF-movie-angular && pnpm install
cd ../MF-Movies-React && pnpm install
cd ../MF-Watchlist-Vue && pnpm install
```

## Ejecutar todo el ecosistema

Desde la carpeta `MF-Orchestrator`:

```bash
pnpm dev
```

Esto levanta concurrentemente:
- Shell orquestador en **http://localhost:3000**
- Angular en puerto 4200 (servido bajo `/catalog/`)
- React en puerto 5173 (servido bajo `/explore/`)
- Vue en puerto 5174 (servido bajo `/vue/`)
- API json-server en puerto 4000 (proxy en `/api/`)

Abre **http://localhost:3000** en el navegador.

## Rutas canónicas (usar siempre el puerto 3000)

| Acción | URL correcta | URL incorrecta |
|--------|--------------|----------------|
| Inicio | `http://localhost:3000/` | — |
| Catálogo | `http://localhost:3000/catalog/movies` | ~~`:4200/movies`~~ |
| Búsqueda | `http://localhost:3000/catalog/movies/search` | — |
| Detalle película | `http://localhost:3000/explore/movie/:id` | ~~`:4200/explore/movie/:id`~~ |
| Detalle actor | `http://localhost:3000/explore/actor/:id` | — |
| Watchlist | `http://localhost:3000/vue/watchlist` | ~~`:5174/watchlist`~~ (solo dev directo) |
| Login | `http://localhost:3000/vue/login` | — |

Los puertos 4200, 5173 y 5174 son servidores de desarrollo internos. La navegación entre microfrontends **debe hacerse vía el orquestador (3000)**. Los enlaces cruzados entre MFs apuntan automáticamente a `http://localhost:3000`.

Atajos en el orquestador: `/movies` → `/catalog/movies`, `/watchlist` → `/vue/watchlist`, `/login` → `/vue/login`.

## Ejecutar microfrontends por separado

Cada MF sigue funcionando de forma independiente:

```bash
# Angular (sin orquestador — base /catalog/)
cd MF-movie-angular && pnpm start:orchestrator

# React
cd MF-Movies-React && pnpm dev:orchestrator

# Vue + API
cd MF-Watchlist-Vue && pnpm dev:orchestrator
cd MF-Watchlist-Vue && pnpm api
```

> Para la experiencia integrada completa, usa siempre `pnpm dev` desde `MF-Orchestrator`.

## Credenciales demo (Watchlist)

- Email: `demo@watchlist.com`
- Contraseña: `demo123`

## Estructura

```
MF-Orchestrator/
├── server.js           # Express + proxy hacia cada MF
├── public/
│   ├── index.html      # Landing page
│   ├── styles.css
│   └── orchestrator-nav.css  # Nav compartida
└── package.json
```
