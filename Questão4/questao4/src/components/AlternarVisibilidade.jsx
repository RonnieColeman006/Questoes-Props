import React, { useState } from 'react';

function AlternarVisibilidade() {
  const [visivel, setVisivel] = useState(true);

  const alternarVisibilidade = () => {
    setVisivel(!visivel);
  };

  return (
    <div>
      {visivel && <p>Este parágrafo pode ser alternado!</p>}
      <button onClick={alternarVisibilidade}>Alternar Visibilidade</button>
    </div>
  );
}

export default AlternarVisibilidade;
