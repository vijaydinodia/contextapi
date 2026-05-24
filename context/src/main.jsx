import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import  Ucontext  from './context/Ucontext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Ucontext>
      <App />
    </Ucontext>
  </StrictMode>
)