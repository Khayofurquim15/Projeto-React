import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './pages/form/index.jsx'
import './pages/form/style.css'
// App é um componente //

createRoot(document.getElementById('root')).render( // cria oq vai ser mostrado na tela //
  <StrictMode>
    <App />
  </StrictMode>,
)
