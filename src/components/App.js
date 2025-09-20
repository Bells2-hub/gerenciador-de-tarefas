import React, { useState, useContext } from 'react';
import { TarefaProvider, TarefaContext } from './components/TarefaContext';
import ListaDeTarefas from './components/ListaDeTarefas';
import './App.css'; // Opcional, para estilização


const GerenciadorDeTarefas = () => {
  const [novaTarefa, setNovaTarefa] = useState('');
  const { dispatch } = useContext(TarefaContext);

 
  const handleInputChange = (e) => {
    setNovaTarefa(e.target.value);
  };

  const handleAdicionarTarefa = () => {
    if (novaTarefa.trim() !== '') {
      dispatch({ type: 'ADICIONAR_TAREFA', payload: novaTarefa });
      setNovaTarefa(''); // Limpa o input após adicionar a tarefa
    }
  };


  const handleFiltro = (filtro) => {
    dispatch({ type: 'DEFINIR_FILTRO', payload: filtro });
  };

  return (
    <div className="container">
      <h1>Gerenciador de Tarefas</h1>

      {/* Adicionar Tarefas */}
      <div>
        <input
          type="text"
          value={novaTarefa}
          
          onChange={handleInputChange} 
          placeholder="Digite uma nova tarefa..."
        />
        <button
          
          onClick={handleAdicionarTarefa}
        >
          Adicionar
        </button>
      </div>

      {/* Botões de Filtro */}
      <div>
        <button onClick={() => handleFiltro('todas')}>Todas</button>
        <button onClick={() => handleFiltro('concluidas')}>Concluídas</button>
        <button onClick={() => handleFiltro('pendentes')}>Pendentes</button>
      </div>

      <hr />

      {/* Lista de Tarefas */}
      <ListaDeTarefas />
    </div>
  );
};

const App = () => {
  return (
    <TarefaProvider>
      <GerenciadorDeTarefas />
    </TarefaProvider>
  );
};

export default App;