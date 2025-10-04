 const Libro = require('../models/Libro');

// Obtener todos los libros
const obtenerLibros = async (req, res) => {
  try {
    const libros = await Libro.find({ activo: true });
    res.json({
      success: true,
      count: libros.length,
      data: libros
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener libros'
    });
  }
};

// Obtener libro por ID
const obtenerLibroPorId = async (req, res) => {
  try {
    const libro = await Libro.findById(req.params.id);
    
    if (!libro) {
      return res.status(404).json({
        success: false,
        error: 'Libro no encontrado'
      });
    }
    
    res.json({
      success: true,
      data: libro
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener el libro'
    });
  }
};

// Crear nuevo libro
const crearLibro = async (req, res) => {
  try {
    const libro = new Libro(req.body);
    const libroGuardado = await libro.save();
    
    res.status(201).json({
      success: true,
      message: 'Libro creado exitosamente',
      data: libroGuardado
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: 'Ya existe un libro con este ISBN'
      });
    }
    
    res.status(400).json({
      success: false,
      error: 'Error al crear libro',
      detalles: error.message
    });
  }
};

// Actualizar libro
const actualizarLibro = async (req, res) => {
  try {
    const libro = await Libro.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!libro) {
      return res.status(404).json({
        success: false,
        error: 'Libro no encontrado'
      });
    }
    
    res.json({
      success: true,
      message: 'Libro actualizado exitosamente',
      data: libro
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: 'Error al actualizar libro'
    });
  }
};

// Eliminar libro (soft delete)
const eliminarLibro = async (req, res) => {
  try {
    const libro = await Libro.findByIdAndUpdate(
      req.params.id,
      { activo: false },
      { new: true }
    );
    
    if (!libro) {
      return res.status(404).json({
        success: false,
        error: 'Libro no encontrado'
      });
    }
    
    res.json({
      success: true,
      message: 'Libro eliminado exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al eliminar libro'
    });
  }
};

module.exports = {
  obtenerLibros,
  obtenerLibroPorId,
  crearLibro,
  actualizarLibro,
  eliminarLibro
};