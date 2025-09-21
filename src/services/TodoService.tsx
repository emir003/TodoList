const API_URL = "https://localhost:7107/api/todos";

export const fetchTodos = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const addTodo = async (title: string) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, isCompleted: false })
  });
  return res.json();
};

export const updateTodo = async (todo: any) => {
  await fetch(`${API_URL}/${todo.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo)
  });
};

export const deleteTodo = async (id: number) => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
};
