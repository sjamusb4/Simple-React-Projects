import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = { todos: [{ id: 1, text: "go to gym" }] }; // instial state of store

// creating redusers(mean function works on data)
export const todoSlice = createSlice({
  name: "todo", // name of slicer
  initialState, // passing initial state object
  reducers: {
    // all functions

    // state => data stored on store
    // action => getting input data to function e.g id, toto text
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        text: action.payload,
      };
      state.todos.push(todo);
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
    },
  },
});

// exporting indivisual functions
export const { addTodo, deleteTodo } = todoSlice.actions;

export default todoSlice.reducer; // passing reducer of store
