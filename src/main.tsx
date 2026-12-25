import '@fontsource/gloock/latin-400.css'
import '@fontsource-variable/instrument-sans/index.css'
import './styles/global.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The build writes the page into #root; the dev server leaves it empty.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
