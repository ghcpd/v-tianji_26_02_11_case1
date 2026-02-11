import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
// TODO: add global error boundary for production
// FIXME: ensure root element exists before render (SSR / hydration path)
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
