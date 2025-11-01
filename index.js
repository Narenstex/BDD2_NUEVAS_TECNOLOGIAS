// index.js

// 1. Cargar las variables de entorno (MONGO_URI) de nuestro archivo .env
require('dotenv').config();

// 2. Importar las librerías
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// 3. Importar nuestras rutas
const articuloRoutes = require('./routes/articulos');

// 4. Inicializar la aplicación Express
const app = express();
const PORT = process.env.PORT || 3000; // Usar el puerto 3000

// 5. Configurar Middlewares (son "plugins" que procesan la solicitud)
app.use(cors()); // Permite conexiones de cualquier origen
app.use(express.json()); // Permite que Express entienda el JSON que enviamos en el "body"

// 6. Conectar a la Base de Datos
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ ¡Conectado a MongoDB Atlas!'))
  .catch((err) => console.error('❌ Error al conectar a MongoDB:', err));

// 7. Definir las rutas de la API
// Le decimos a Express que todas las rutas en 'articuloRoutes'
// deben empezar con el prefijo '/api/articulos'
app.use('/api/articulos', articuloRoutes);

// Ruta de bienvenida para probar que el servidor funciona
app.get('/', (req, res) => {
  res.send('¡Bienvenido a la API de Artículos Científicos!');
});

// 8. Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});