const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// "Base de datos" en memoria
let tareas = [
  { id: 1, titulo: 'Aprender Node.js', completada: false },
  { id: 2, titulo: 'Desplegar en Render', completada: false },
];

// GET - Obtener todas las tareas
app.get('/api/tareas', (req, res) => {
  res.json(tareas);
});

// GET - Obtener una tarea por ID
app.get('/api/tareas/:id', (req, res) => {
  const tarea = tareas.find(t => t.id === parseInt(req.params.id));
  if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.json(tarea);
});

// POST - Crear una tarea
app.post('/api/tareas', (req, res) => {
  const { titulo } = req.body;
  if (!titulo) return res.status(400).json({ error: 'El titulo es requerido' });

  const nueva = {
    id: tareas.length > 0 ? Math.max(...tareas.map(t => t.id)) + 1 : 1,
    titulo,
    completada: false,
  };
  tareas.push(nueva);
  res.status(201).json(nueva);
});

// PUT - Actualizar una tarea
app.put('/api/tareas/:id', (req, res) => {
  const tarea = tareas.find(t => t.id === parseInt(req.params.id));
  if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });

  const { titulo, completada } = req.body;
  if (titulo !== undefined) tarea.titulo = titulo;
  if (completada !== undefined) tarea.completada = completada;
  res.json(tarea);
});

// DELETE - Eliminar una tarea
app.delete('/api/tareas/:id', (req, res) => {
  const index = tareas.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Tarea no encontrada' });

  const eliminada = tareas.splice(index, 1)[0];
  res.json(eliminada);
});

// ==================== CRUD USUARIOS ====================

let usuarios = [
  { id: 1, nombre: 'David Carhuaz', email: 'david@tecsup.edu.pe', edad: 21 },
  { id: 2, nombre: 'Maria Lopez', email: 'maria@tecsup.edu.pe', edad: 20 },
];

// GET - Obtener todos los usuarios
app.get('/api/usuarios', (req, res) => {
  res.json(usuarios);
});

// GET - Obtener un usuario por ID
app.get('/api/usuarios/:id', (req, res) => {
  const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
  if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
  res.json(usuario);
});

// POST - Crear un usuario
app.post('/api/usuarios', (req, res) => {
  const { nombre, email, edad } = req.body;
  if (!nombre || !email) return res.status(400).json({ error: 'Nombre y email son requeridos' });

  const nuevo = {
    id: usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1,
    nombre,
    email,
    edad: edad || null,
  };
  usuarios.push(nuevo);
  res.status(201).json(nuevo);
});

// PUT - Actualizar un usuario
app.put('/api/usuarios/:id', (req, res) => {
  const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
  if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });

  const { nombre, email, edad } = req.body;
  if (nombre !== undefined) usuario.nombre = nombre;
  if (email !== undefined) usuario.email = email;
  if (edad !== undefined) usuario.edad = edad;
  res.json(usuario);
});

// DELETE - Eliminar un usuario
app.delete('/api/usuarios/:id', (req, res) => {
  const index = usuarios.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Usuario no encontrado' });

  const eliminado = usuarios.splice(index, 1)[0];
  res.json(eliminado);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
