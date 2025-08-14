import React from 'react';
import DetalhesProduto from './components/DetalhesProduto';

const App = () => {
  const produtoA = {
    nome: 'Notebook Gamer',
    preco: 4500,
    descricao: 'Notebook com placa de vídeo dedicada e 16GB de RAM.'
  };

  return (
    <div>
      <h1>Detalhes do Produto</h1>
      <DetalhesProduto produto={produtoA} />
    </div>
  );
};

export default App;
