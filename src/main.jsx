import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Produto from './pages/Home/Index.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Produto nome="Produto 1" preco={19.99} />
  </StrictMode>,
)
