import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// smartnotes-client/src/main.jsx
// ...
import App from './App.jsx' // ⬅️ Must point to the .js file
// ...
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
