import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// PWA: redirect to dashboard if already logged in and opened from home screen
if (
  window.matchMedia('(display-mode: standalone)').matches ||
  (window.navigator as any).standalone === true
) {
  const user = localStorage.getItem('trainx7_user')
  if (user && window.location.pathname === '/') {
    window.location.replace('/dashboard')
  }
}

createRoot(document.getElementById('root')!).render(<App />)
