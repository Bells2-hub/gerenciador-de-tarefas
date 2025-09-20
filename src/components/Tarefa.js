import React, { useContext } from 'react';
import { TarefaContext } from './TarefaContext';

const Tarefa = ({ tarefa }) => {
  const { dispatch } = useContext(TarefaContext);

  
  const handleToggle = () => {
    dispatch({ type: 'TOGGLE_TAREFA', payload: tarefa.id });
  };

  return (
    <div style={{ textDecoration: tarefa.concluida ? 'line-through' : 'none' }}>
    <input
  type="checkbox"
  checked={tarefa.concluida}
  onChange={handleToggle}
/>
      <span>{tarefa.texto}</span>
    </div>
  );
};

export default Tarefa;