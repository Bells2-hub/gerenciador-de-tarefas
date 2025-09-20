import React, { useContext } from 'react';
import { TarefaContext } from './TarefaContext';
import Tarefa from './Tarefa';

const ListaDeTarefas = () => {
  const { state } = useContext(TarefaContext);

 
  const tarefasFiltradas = state.tarefas.filter((tarefa) => {
    if (state.filtro === 'concluidas') {
      return tarefa.concluida;
    }
    if (state.filtro === 'pendentes') {
      return !tarefa.concluida;
    }
    return true; // Retorna todas as tarefas se o filtro for 'todas'
  });

  return (
    <div>
      {tarefasFiltradas.map((tarefa) => (
        <Tarefa key={tarefa.id} tarefa={tarefa} />
      ))}
    </div>
  );
};

export default ListaDeTarefas;