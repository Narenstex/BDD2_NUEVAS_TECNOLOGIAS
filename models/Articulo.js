// models/Articulo.js
const mongoose = require('mongoose');

// Definimos la estructura (el "Schema") de nuestros artículos

const articuloSchema = new mongoose.Schema({
  Titulo: {
    type: String,
    required: true // El campo es obligatorio
  },
  Autores: {
    type: [String], // Esto significa que es un Arreglo de Strings
    required: true
  },
  AnoPublicacion: {
    type: Number,
    required: true
  },
  Resumen: {
    type: String,
    required: true
  },
  CantidadReferencias: {
    type: Number,
    required: true
  },
  NombreBaseDatos: {
    type: String,
    required: true
  },
  NombreRevistaLibro: {
    type: String,
    required: true
  },
  EnlaceArticulo: {
    type: String,
    required: true
  },
  PDF: {
    type: String,
    required: false // Asumimos que el PDF es un enlace y puede ser opcional
  }
});

// Exportamos el modelo para que el resto de nuestra API pueda usarlo.
// Mongoose creará automáticamente una colección llamada "articulos" (pluraliza "Articulo")
module.exports = mongoose.model('Articulo', articuloSchema);