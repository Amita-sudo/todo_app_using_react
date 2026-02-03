import React from 'react'
import ReactDOM from 'react-dom/client'
import { Todo } from './components/todo' // Import your new component
// import './index.css' // Keep this for Tailwind!

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Todo /> 
  </React.StrictMode>
)