import React from 'react';
import CardDeUsuario from './components/CardDeUsuario';

function App() {
  return (
    <div className="container-cards">
      <CardDeUsuario
        nome="Ana Souza"
        email="ana.souza@example.com"
        avatarURL="https://i.pravatar.cc/100?img=1"
      />
      <CardDeUsuario
        nome="Carlos Lima"
        email="carlos.lima@example.com"
        avatarURL="https://i.pravatar.cc/100?img=2"
      />
    </div>
  );
}

export default App;
