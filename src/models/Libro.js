 const mongoose = require('mongoose');

const libroSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: [true, 'El título del libro es requerido'],
    trim: true,
    minlength: [2, 'El título debe tener al menos 2 caracteres'],
    maxlength: [200, 'El título no puede exceder 200 caracteres']
  },
  autor: {
    type: String,
    required: [true, 'El autor del libro es requerido'],
    trim: true,
    minlength: [2, 'El autor debe tener al menos 2 caracteres'],
    maxlength: [100, 'El autor no puede exceder 100 caracteres']
  },
  isbn: {
    type: String,
    required: [true, 'El ISBN es requerido'],
    unique: true,
    trim: true
  },
  genero: {
    type: String,
    required: [true, 'El género es requerido'],
    enum: ['ficcion', 'no-ficcion', 'ciencia-ficcion', 'fantasia','misterio', 'romance', 'biografia', 'historia', 'otros' ,'otros']
  },
  anioPublicacion: {
    type: Number,
    required: [true, 'El año de publicación es requerido'],
    min: [1000, 'El año debe ser mayor a 1000'],
    max: [new Date().getFullYear(), 'El año no puede ser futuro']
  },
  editorial: {
    type: String,
    required: [true, 'La editorial es requerida'],
    trim: true
  },
  paginas: {
    type: Number,
    required: [true, 'El número de páginas es requerido'],
    min: [1, 'Debe tener al menos 1 página']
  },
  estado: {
    type: String,
    enum: ['disponible', 'prestado', 'reservado'],
    default: 'disponible'
  },
  activo: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Libro', libroSchema);