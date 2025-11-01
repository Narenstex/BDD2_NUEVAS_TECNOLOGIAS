// routes/articulos.js
const express = require('express');
const router = express.Router();
const Articulo = require('../models/Articulo'); // Importamos nuestro modelo

// --- INICIO DE RUTAS CRUD ---

// CREATE: Crear un nuevo artículo (POST /api/articulos)
router.post('/', async (req, res) => {
  try {
    // req.body contiene el JSON que enviamos desde Postman
    const nuevoArticulo = new Articulo(req.body);
    
    // Guardamos el artículo en la base de datos
    const articuloGuardado = await nuevoArticulo.save();
    
    // Respondemos al cliente con el artículo creado y un estado 201 (Created)
    res.status(201).json(articuloGuardado);

  } catch (error) {
    // Si hay un error (ej. un campo 'required' falta), respondemos con un error 400
    res.status(400).json({ message: error.message });
  }
});

// READ (All): Obtener todos los artículos (GET /api/articulos)

router.get('/', async (req, res) => {
  try {
    // Buscamos todos los documentos en la colección "Articulo"
    const articulos = await Articulo.find();
    res.status(200).json(articulos);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// READ (One): Obtener un artículo por su ID (GET /api/articulos/:id)
router.get('/:id', async (req, res) => {
  try {
    const articulo = await Articulo.findById(req.params.id);
    
    if (articulo == null) {
      return res.status(404).json({ message: 'No se encontró el artículo' });
    }
    
    res.status(200).json(articulo);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE: Actualizar un artículo por ID (PUT /api/articulos/:id)
router.put('/:id', async (req, res) => {
  try {
    const articuloActualizado = await Articulo.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true } // Esta opción hace que nos devuelva el documento actualizado
    );

    if (articuloActualizado == null) {
      return res.status(404).json({ message: 'No se encontró el artículo' });
    }
    
    res.status(200).json(articuloActualizado);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE: Borrar un artículo por ID (DELETE /api/articulos/:id)
router.delete('/:id', async (req, res) => {
  try {
    const articuloBorrado = await Articulo.findByIdAndDelete(req.params.id);
    
    if (articuloBorrado == null) {
      return res.status(404).json({ message: 'No se encontró el artículo' });
    }

    res.status(200).json({ message: 'Artículo eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Exportamos el router para que index.js pueda usarlo
module.exports = router;