import express from "express";
import { TODOS } from "./todos.js";
const app = express();
const PORT = 4000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("hello");
});
app.get("/todos", (req, res) => {
  res.json(TODOS);
});
app.get("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const found = TODOS.find((todo) => {
    return todo.id === id;
  });
  if (!found) {
    res.status(404).send("Oldsongui");
  } else {
    res.json(found);
  }
});
app.post("/todos", (req, res) => {
  const newToDo = req.body;
  TODOS.push(newToDo);
  if (!newToDo.title) {
    return res.status(400);
  } else {
    return res.status(201).json(TODOS);
  }
});

app.put("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const done = req.body.done;
  const found = TODOS.find((todo) => {
    return todo.id === id;
  });
  const updatedTodo = TODOS.map((todo) => {
    if (todo.id === id) {
      todo.done = done;
    }
  });
  const updatedTodos = TODOS.push(updatedTodo);
  res.json(updatedTodos);
});
app.delete("/todos/:id", (req, res) => {
  const deleteId = Number(req.params.id);
  const deletedToDos = TODOS.filter((todo) => {
    return todo.id !== deleteId;
  });
  res.json(deletedToDos);
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`http://localhost:${PORT}`);
});
