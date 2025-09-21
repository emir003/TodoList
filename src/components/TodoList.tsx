import React, { useEffect, useState } from "react";
import {
  fetchTodos,
  addTodo,
  updateTodo,
  deleteTodo,
} from "../services/TodoService";
import { TodoForm } from "./TodoForm";
import { List, Typography, Paper } from "@mui/material";
import { TodoItem } from "./TodoItem";

export const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<any[]>([]);

  const loadTodos = async () => {
    const data = await fetchTodos();
    setTodos(data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleAdd = async (title: string) => {
    await addTodo(title);
    loadTodos();
  };

  const handleToggle = async (todo: any) => {
    await updateTodo({ ...todo, isCompleted: !todo.isCompleted });
    loadTodos();
  };

  const handleDelete = async (id: number) => {
    await deleteTodo(id);
    loadTodos();
  };

  return (
    <Paper
      elevation={3}
      sx={{
        maxWidth: 500,
        margin: "40px auto",
        padding: 3,
        backgroundColor: "#f9f9f9",
      }}
    >
      <Typography variant="h4" align="center" gutterBottom>
        Todo List
      </Typography>

      <TodoForm onAdd={handleAdd} />

      <List>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </List>
    </Paper>
  );
};
