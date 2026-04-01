// Importar librerías
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

// Inicializar app
const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Base de datos simulada
let usuarios = [];

/*
  🟩 RUTA PRINCIPAL (PRUEBA EN NAVEGADOR)
*/
app.get("/", (req, res) => {
  res.send("API Soldry funcionando correctamente 🚀");
});

/*
  🟦 REGISTRO DE USUARIO
  Recibe: usuario y contraseña
*/
app.post("/registro", (req, res) => {
  const { usuario, password } = req.body;

  // Validar campos vacíos
  if (!usuario || !password) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios",
    });
  }

  // Verificar si el usuario ya existe
  const existe = usuarios.find((u) => u.usuario === usuario);

  if (existe) {
    return res.status(400).json({
      mensaje: "El usuario ya existe",
    });
  }

  // Guardar usuario
  usuarios.push({ usuario, password });

  res.json({
    mensaje: "Usuario registrado correctamente ✅",
  });
});

/*
  🟦 LOGIN DE USUARIO
  Recibe: usuario y contraseña
*/
app.post("/login", (req, res) => {
  const { usuario, password } = req.body;

  // Buscar usuario
  const user = usuarios.find(
    (u) => u.usuario === usuario && u.password === password
  );

  if (user) {
    return res.json({
      mensaje: "Autenticación satisfactoria ✅",
    });
  } else {
    return res.status(401).json({
      mensaje: "Error en la autenticación ❌",
    });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});