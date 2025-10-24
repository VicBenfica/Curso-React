import { Routes, Route } from "react-router-dom";
//vem da bibiloteca reat-router-dom, que é responsavel por gerenciar as rotas, navegar entre os componentes, paginas nos reacts

import Home from "./pages/home/Home.tsx";
import ConferenciaPage from "./pages/conferencia/ConferenciaPage.tsx";

// Home e ConfeenciaPage sõ os componentes das páginas 
//que serão renderizadas de acordo com o caminho(rota) acessado no navegador
function App() {
  //Componete principal, página, dentro do App definimos as rotas com o componente <Routes>

  return (
    <>
      <Routes> 
        {/* O router é o elemento que agrupa as rotas individuais */}
        <Route path="/" element={<Home />} />
        {/* Já o route é onde destinamos as rotas, com o path sendo a URLS e o element para onde ele vai ser renderizado, como por exemplo a pagina Home */}
        <Route path="/conferencia" element={<ConferenciaPage />} />
      </Routes>
    </>
  );
}

export default App;
//É imporante nomear componentes com letra maiúscula no React para diferenciá-los de elementos HTML padrão
//path = '/' é a rota raiz da aplicação, que carrega o componente Home, ou seja, a página inicial ao rodar o projeto
// {<Home />} - Sintaze JSX para renderizar o componente Home quando a rota é acessada
// JSX x TSX - JSX é uma extensão de sintaxe para JavaScript que permite escrever código semelhante a HTML dentro do JavaScript. TSX é a versão do JSX usada em TypeScript, que adiciona tipagem estática em JSX

