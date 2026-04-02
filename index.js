const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

// 🟢 Base de datos simulada
let usuarios = [];
let clientes = [];
let productos = [];
let proveedores = [];

// ================== RUTA PRINCIPAL ==================
app.get("/", (req, res) => {
  res.send("API Soldry ERP funcionando 🚀");
});

// ================== USUARIOS ==================

// REGISTRO
app.post("/registro", (req, res) => {
  const { usuario, password } = req.body;

  if (!usuario || !password) {
    return res.status(400).json({ mensaje: "Campos obligatorios" });
  }

  const existe = usuarios.find(u => u.usuario === usuario);
  if (existe) {
    return res.status(400).json({ mensaje: "Usuario ya existe" });
  }

  usuarios.push({ usuario, password });

  res.json({ mensaje: "Usuario registrado correctamente ✅" });
});

// LOGIN
app.post("/login", (req, res) => {
  const { usuario, password } = req.body;

  const user = usuarios.find(
    u => u.usuario === usuario && u.password === password
  );

  if (user) {
    res.json({ mensaje: "Login exitoso ✅" });
  } else {
    res.status(401).json({ mensaje: "Error en login ❌" });
  }
});

// ================== CLIENTES ==================

// LISTAR
app.get("/clientes", (req, res) => {
  res.json(clientes);
});

// CREAR
app.post("/clientes", (req, res) => {
  const { nombre, telefono } = req.body;

  if (!nombre) {
    return res.status(400).json({ mensaje: "Nombre obligatorio" });
  }

  clientes.push({ nombre, telefono });

  res.json({ mensaje: "Cliente agregado ✅" });
});

// ELIMINAR
app.delete("/clientes/:id", (req, res) => {
  const id = req.params.id;

  clientes.splice(id, 1);

  res.json({ mensaje: "Cliente eliminado ✅" });
});

// ================== PRODUCTOS ==================

// LISTAR
app.get("/productos", (req, res) => {
  res.json(productos);
});

// CREAR
app.post("/productos", (req, res) => {
  const { nombre, precio } = req.body;

  if (!nombre || !precio) {
    return res.status(400).json({ mensaje: "Datos obligatorios" });
  }

  productos.push({ nombre, precio });

  res.json({ mensaje: "Producto agregado ✅" });
});

// ELIMINAR
app.delete("/productos/:id", (req, res) => {
  const id = req.params.id;

  productos.splice(id, 1);

  res.json({ mensaje: "Producto eliminado ✅" });
});

// ================== PROVEEDORES ==================

// LISTAR
app.get("/proveedores", (req, res) => {
  res.json(proveedores);
});

// CREAR
app.post("/proveedores", (req, res) => {
  const { nombre, empresa } = req.body;

  if (!nombre) {
    return res.status(400).json({ mensaje: "Nombre obligatorio" });
  }

  proveedores.push({ nombre, empresa });

  res.json({ mensaje: "Proveedor agregado ✅" });
});

// ELIMINAR
app.delete("/proveedores/:id", (req, res) => {
  const id = req.params.id;

  proveedores.splice(id, 1);

  res.json({ mensaje: "Proveedor eliminado ✅" });
});

// ================== SERVIDOR ==================

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});