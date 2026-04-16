const express = require('express');
const app = express();

// Esto permite que el servidor entienda los datos que le enviemos
app.use(express.json());

// Esta es la lista donde se guardarán tus tareas (en la memoria)
let tareas = [];

// 1. Ver todas las tareas
app.get('/api/tasks', (req, res) => {
  res.json(tareas);
});

// 2. Crear una tarea nueva
app.post('/api/tasks', (req, res) => {
  const nuevaTarea = {
    id: Date.now().toString(),
    title: req.body.title,
    description: req.body.description,
    completed: false,
    createdAt: new Date()
  };
  tareas.push(nuevaTarea);
  res.status(201).json(nuevaTarea);
});

// 3. Borrar una tarea
app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  tareas = tareas.filter(t => t.id !== id);
  res.status(204).send();
});

// El servidor escuchará en el puerto 5000
app.listen(5000, () => {
  console.log("Servidor funcionando en http://localhost:5000");
});
