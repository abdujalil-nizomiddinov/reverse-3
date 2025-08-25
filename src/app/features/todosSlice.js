import { createSlice } from "@reduxjs/toolkit";

const initialState = localStorage.getItem("todos")
  ? JSON.parse(localStorage.getItem("todos"))
  : {
      todos: [],
      counter: 1,
    };

const saveLCS = (state) => {
  localStorage.setItem("todos", JSON.stringify(state));
};

export const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push({
        id: state.counter,
        title: action.payload,
        completed: false,
      });
      state.counter += 1;
      saveLCS(state);
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
      saveLCS(state);
    },
    updateTodo: (state, action) => {
      const { id, title } = action.payload;
      const todo = state.todos.find((t) => t.id === id);
      if (todo) {
        todo.title = title;
      }
      saveLCS(state);
    },
    toggleTodo: (state, action) => {
      const todo = state.todos.find((t) => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
      saveLCS(state);
    },
    clearTodos: (state) => {
      state.todos = [];
      state.counter = 1;
      saveLCS(state);
    },
  },
});

export const { addTodo, deleteTodo, updateTodo, toggleTodo, clearTodos } =
  todosSlice.actions;
export default todosSlice.reducer;
