import './ConferenciaPage.css'
import SearchInput from "../../components/SearchInput";

import { useState } from "react";
//Hook do react usado para gerenciar estado dentro de um componente funcional
import Lista from '../../components/lista/Lista';
// Usado para listar os itens

//Importar useState

//Explicar implementação de componentes com slug

function ConferenciaPage() {
  const [searchText, setSearchText] = useState("");
  //Estado para armazenar o texto de busca
  //useState("") inicializa o estado searchText com uma string vazia.
  //searchText é o valor atual do input de busca
  // o setSearchText é a função para atualizar o estado
  //Fazendo que toda vez que o texto é mudado, o react renderiza o componente automaticamente
  //precisa usar o state para trabalhar com a mudança e atualização 

  return (
    <>
      <div className='conference-container'>
        {/* //container principal da pg */}
        <div className='barra-de-pesquisa'>
          <h2 className='page-title'>WishList - Viagens</h2>
        </div>

        <SearchInput
          value={searchText}
          onChange={(newText) => setSearchText(newText)}
           //Atualiza o estado com o novo texto
        />

        <div className='lista-container'>
          <Lista
            slug={searchText} //Passa o texto de busca como slug para filtrar os itens
          />
        </div>
      </div>
    </>
  );
}

export default ConferenciaPage;
//Página de conferência que inclui uma barra de pesquisa para filtrar locais de viagem
//useState é usado para gerenciar o estado do texto de busca
//o componente SearchInput é usado para entrada do usuário, e o componente Lista exibe os locais filtrados com base no slig fornecido
//slug é uma string usada para identificar e filtrar itens na lista de locais