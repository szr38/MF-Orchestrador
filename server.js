import express from 'express'
import { createProxyMiddleware } from 'http-proxy-middleware'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PORT = 3000

const ANGULAR = 'http://localhost:4200'
const REACT = 'http://localhost:5173'
const VUE = 'http://localhost:5174'
const API = 'http://localhost:4000'

/** Atajos de rutas → rutas canónicas del orquestador */
const REDIRECTS = {
  '/movies': '/catalog/movies',
  '/movies/search': '/catalog/movies/search',
  '/watchlist': '/vue/watchlist',
  '/watchlist/dashboard': '/vue/watchlist/dashboard',
  '/login': '/vue/login',
  '/register': '/vue/register',
}

const app = express()

app.use(express.static(join(__dirname, 'public')))

app.get('/', (_req, res) => {
  res.sendFile(join(__dirname, 'public', 'index.html'))
})

// Instancias singleton — crear una por request provoca MaxListenersExceededWarning
const catalogProxy = createProxyMiddleware({
  target: ANGULAR,
  changeOrigin: true,
  ws: true,
})

const exploreProxy = createProxyMiddleware({
  target: REACT,
  changeOrigin: true,
  ws: true,
})

const vueProxy = createProxyMiddleware({
  target: VUE,
  changeOrigin: true,
  ws: true,
})

const apiProxy = createProxyMiddleware({
  target: API,
  changeOrigin: true,
  pathRewrite: { '^/api': '' },
})

app.use((req, res, next) => {
  const { pathname } = new URL(req.url, 'http://localhost')

  const redirect = REDIRECTS[pathname]
  if (redirect) {
    return res.redirect(301, redirect)
  }

  if (pathname.startsWith('/catalog')) {
    return catalogProxy(req, res, next)
  }
  if (pathname.startsWith('/explore')) {
    return exploreProxy(req, res, next)
  }
  if (pathname.startsWith('/vue')) {
    return vueProxy(req, res, next)
  }
  if (pathname.startsWith('/api')) {
    return apiProxy(req, res, next)
  }

  next()
})

app.listen(PORT, () => {
  console.log(`MF-Orchestrator en http://localhost:${PORT}`)
  console.log('  /catalog  → Angular (4200)')
  console.log('  /explore  → React  (5173)')
  console.log('  /vue      → Vue    (5174)')
  console.log('  /api      → API    (4000)')
})
