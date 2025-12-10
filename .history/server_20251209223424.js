// ======================================================
//  Autor: Samir Alexander Trochez Secue
//  Evidencia: GA7-220501096-AA5-EV01
//  Descripción: Servicio web de registro e inicio de sesión
//               utilizando Node.js y Express.
//               - Endpoint POST /api/register
//               - Endpoint POST /api/login
//  Nota: Para fines académicos se usa un arreglo en memoria
//        como "base de datos" temporal.
// ======================================================

// Importamos las dependencias principales
const express = require("express"); // Framework para crear el servidor HTTP
const cors = require("cors");       // Middleware para permitir peticiones desde otros orígenes (ej: React)

// Creamos la aplicación de Express
const app = express();

// Definimos el puerto donde escuchará el servidor
const PORT = 3000;

// ===================== MIDDLEWARES =====================

// Habilitar CORS para que clientes externos (por ejemplo, una app React)
// puedan consumir este servicio web sin problemas de origen cruzado.
app.use(cors());

// Middleware para poder recibir y procesar JSON en el body de las peticiones.
app.use(express.json());

// ==================== "BASE DE DATOS" ==================
// En este caso usamos un arreglo en memoria solo para el ejercicio.
// En un proyecto real se utilizaría una BD como MySQL, PostgreSQL, MongoDB, etc.
const usuarios = []; 
// Cada usuario será un objeto de la forma:
// { username: "samir", password: "12345" }

// ================== ENDPOINT REGISTRO ==================
//
// Método: POST
// Ruta:   /api/register
// Descripción:
//   - Recibe un JSON con username y password.
//   - Verifica si el usuario ya existe.
//   - Si no existe, lo agrega al arreglo "usuarios".
//   - Devuelve un mensaje de éxito o de error.
//
app.post("/api/register", (req, res) => {
  // Extraemos username y password del cuerpo de la petición
  const { username, password } = req.body;

  // Validación básica: verificar que vengan ambos campos
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: "Debe enviar username y password.",
    });
  }

  // Buscamos si ya existe un usuario con ese nombre
  const usuarioExistente = usuarios.find(
    (user) => user.username === username
  );

  if (usuarioExistente) {
    // Si ya existe, devolvemos error de conflicto (409)
    return res.status(409).json({
      success: false,
      message: "El usuario ya está registrado.",
    });
  }

  // Si no existe, lo agregamos al arreglo
  usuarios.push({ username, password });

  // Respondemos con código 201 (creado)
  return res.status(201).json({
    success: true,
    message: "Usuario registrado correctamente.",
  });
});

// ================== ENDPOINT LOGIN ======================
//
// Método: POST
// Ruta:   /api/login
// Descripción:
//   - Recibe un JSON con username y password.
//   - Busca el usuario en el arreglo "usuarios".
//   - Si encuentra el usuario y la contraseña coincide,
//     devuelve autenticación satisfactoria.
//   - En caso contrario, devuelve error en la autenticación.
//
app.post("/api/login", (req, res) => {
  // Extraemos username y password del body
  const { username, password } = req.body;

  // Validación básica de campos
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: "Debe enviar username y password.",
    });
  }

  // Buscamos el usuario en el arreglo
  const usuario = usuarios.find((user) => user.username === username);

  // Verificamos si el usuario existe y si la contraseña coincide
  if (usuario && usuario.password === password) {
    // Autenticación exitosa
    return res.status(200).json({
      success: true,
      message: "Autenticación satisfactoria.",
    });
  } else {
    // Credenciales incorrectas
    return res.status(401).json({
      success: false,
      message: "Error en la autenticación.",
    });
  }
});

// ================== INICIO DEL SERVIDOR =================
//
// Ponemos el servidor a escuchar en el puerto definido.
// Cuando esté listo, se mostrará un mensaje en la consola.
//
app.listen(PORT, () => {
  console.log(`Servidor de autenticación escuchando en http://localhost:${PORT}`);
});
