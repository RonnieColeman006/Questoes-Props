import React from 'react';

function ListaDeTarefas() {
  const tarefas = [
    { id: 1, descricao: 'Estudar React', concluida: true },
    { id: 2, descricao: 'Fazer exercícios de JavaScript', concluida: false },
    { id: 3, descricao: 'Ler sobre componentes', concluida: true },
    { id: 4, descricao: 'Criar um projeto simples', concluida: false }
  ];

  return (
    <div>
      <h2>Lista de Tarefas</h2>
      <ul>
        {tarefas.map(tarefa => (
          <li key={tarefa.id}>
            {tarefa.descricao} {tarefa.concluida ? '(Concluída)' : ''}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListaDeTarefas;
