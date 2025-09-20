import React, { createContext, useReducer } from 'react';


const initialState = {
  tarefas: [],
  filtro: 'todas',
};


const tarefaReducer = (state, action) => {
  switch (action.type) {
    case 'ADICIONAR_TAREFA':
      return {
        ...state,
        tarefas: [
          ...state.tarefas,
          {
            id: Date.now(),
            texto: action.payload,
            concluida: false,
          },
        ],
      };
    case 'TOGGLE_TAREFA':
      return {
        ...state,
        tarefas: state.tarefas.map((tarefa) =>
          tarefa.id === action.payload
            ? { ...tarefa, concluida: !tarefa.concluida }
            : tarefa
        ),
      };
    case 'DEFINIR_FILTRO':
      return {
        ...state,
        filtro: action.payload,
      };
    default:
      return state;
  }
};


export const TarefaContext = createContext();


export const TarefaProvider = ({ children }) => {
  const [state, dispatch] = useReducer(tarefaReducer, initialState);

  return (
    <TarefaContext.Provider value={{ state, dispatch }}>
      {children}
    </TarefaContext.Provider>
  );
};