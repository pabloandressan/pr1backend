//---------------------------------pr1backend------------------------
// const express = require("express");
// const app = express();
// const port = 3002;

// // Ruta base
// app.get("/", (req, res) => {
//   res.send("Hello World!!");
// });

// // Ruta con parámetros query
// app.get("/saludo", (req, res) => {
//   const { name, lastName } = req.query;
//   if (name && lastName) {
//     res.send(`Hola ${name} ${lastName}`);
//   } else {
//     res.send("Faltan parámetros: name y lastName");
//   }
// });

// // Iniciar el servidor
// app.listen(port, () => {
//   console.log(`Servidor Express corriendo en http://localhost:${port}`);
// });

//----------------pruebas con GET solo en el navegador :
// http://localhost:3002/ → Hello World!!
// http://localhost:3002/saludo?name=Pablo&lastName=Lara → Hola Pablo Lara
//---------------------------------pr2backend------------------------
const express = require("express");
const app = express();
const port = 3002;

// Middleware para parsear JSON (opcional si luego quieres enviar datos)
app.use(express.json());

// Ruta base (GET con query params)
app.get("/", (req, res) => {
  const { name, lastName } = req.query;

  if (name && lastName) {
    res.send(`Hola ${name} ${lastName}`);
  } else {
    res.send("Hello World!!");
  }
});

// Ruta /users con los 4 métodos
app.get("/users", (req, res) => {
  res.send("GET: Lista de usuarios");
});

app.post("/users", (req, res) => {
  res.send("POST: Usuario creado");
});

app.put("/users", (req, res) => {
  res.send("PUT: Usuario actualizado");
});

app.delete("/users", (req, res) => {
  res.send("DELETE: Usuario eliminado");
});

// Middleware para manejar rutas no definidas
app.use((req, res) => {
  res.status(404).send("Error 404: Ruta no encontrada");
});

// Inicia el servidor
app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});

//----------------correr servidor : node index.js

//----------------pruebas con GET solo en el navegador :
// http://localhost:3002/ → Hello World!!
//con query params http://localhost:3002/saludo?name=Pablo&lastName=Lara → Hola Pablo Lara
// http://localhost:3002/users → GET: Lista de usuarios

//----------------pruebas con PUT, POST Y DELETE desde thunder o peticiones:
// http://localhost:3002/users en la url de thunder
// POST  http://localhost:3002/users → debería devolver: POST: Usuario creado
// PUT http://localhost:3002/users → debería devolver: PUT: Usuario actualizado
// DELETEv → debería devolver: DELETE: Usuario eliminado

//--------------------error para rutas o definidas
// http://localhost:3002/esta-ruta-no-existe → Error 404: Ruta no encontrada
