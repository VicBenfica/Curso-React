import { BrowserRouter } from 'react-router-dom'
//navegação entre componentes react
import { StrictMode } from 'react'
//ajuda a identificar possiveis erros
import { createRoot } from 'react-dom/client'
// cria a raiz do Dom no index.html, onde todo o react é renderizado
import './index.css'
import App from './App.tsx'
//importa o app, onde se tem todas as rotas do nosso projeto

createRoot(document.getElementById('root')!).render(
  // esse root é onde o Reacr é montado, colocamos as tags  de acordo com seus imports

  <StrictMode>
    {/* //Ativa o StrictMode, para detectar problemas no codigo */}
    <BrowserRouter>
      {/* //Habilita as rotas via react-router-dom */}
      <App />
      {/* Renderiza o componente principal, que tem as rotas das páginas */}
    </BrowserRouter>
  </StrictMode>
)

//Alterar este arquico para usar rotas
//É importante envolver a aplicação com BrowserRouter para habilitar o roteamento com React Router
//StrictMode ajuda a identificar problemas pontencialmente perigosos no código durante o desenvolvimento
//createRoot é a nova API do React 18 para renderizar a aplicação na raiz do DOM
//importar globaç css para estilização geral da aplicação

