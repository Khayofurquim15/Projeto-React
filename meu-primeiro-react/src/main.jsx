import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './pages/home'
import './index.css'
// App é um componente //

createRoot(document.getElementById('root')).render( // cria oq vai ser mostrado na tela //
  <StrictMode>
    <App />
  </StrictMode>,
)
