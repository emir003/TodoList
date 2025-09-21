import React from "react";
import { ListItem, ListItemText, Checkbox, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

interface TodoItemProps {
  todo: { id: number; title: string; isCompleted: boolean };
  onToggle: (todo: any) => void;
  onDelete: (id: number) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggle,
  onDelete,
}) => {
  return (
    <ListItem
      divider
      sx={{
        "&:hover": { backgroundColor: "#f5f5f5" },
      }}
      secondaryAction={
        <IconButton edge="end" onClick={() => onDelete(todo.id)} color="error">
          <DeleteIcon />
        </IconButton>
      }
    >
      <Checkbox checked={todo.isCompleted} onChange={() => onToggle(todo)} />
      <ListItemText
        primary={todo.title}
        onClick={() => onToggle(todo)}
        sx={{
          textDecoration: todo.isCompleted ? "line-through" : "none",
          color: todo.isCompleted ? "gray" : "inherit",
          cursor: "pointer",
        }}
      />
    </ListItem>
  );
};
