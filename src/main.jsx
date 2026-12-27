import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/bodoni-moda/400.css'
import '@fontsource/bodoni-moda/600.css'
import '@fontsource/jost/300.css'
import '@fontsource/jost/500.css'
import './styles/index.css'
import App from './App'
// Shows the illustration until a photo with the same name (e.g. hero.jpg) is added.
document.addEventListener('error', ({ target: t }) => {
  if (t.tagName === 'IMG' && t.src.startsWith(window.location.origin) && t.src.endsWith('.jpg')) t.src = t.src.replace('.jpg', '.svg')
}, true)
createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>)
