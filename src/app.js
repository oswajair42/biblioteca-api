const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

// Importar rutas
const libroRoutes = require('./routes/libros');

const app = express();

// 🔒 Middleware de seguridad
app.use(helmet());

// 🚦 Limitador de peticiones
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    error: 'Demasiadas peticiones',
    message: 'Intenta de nuevo en 15 minutos'
  }
});
app.use(limiter);

// 🌐 Configurar CORS
app.use(cors());

// 📦 Middleware para JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🔌 Conexión MEJORADA a MongoDB
const connectMongoDB = async () => {
  try {
    // eslint-disable-next-line no-console
    console.log('🔗 Intentando conectar a MongoDB...');
    
    const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/biblioteca';
    
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    // eslint-disable-next-line no-console
    console.log('✅ Conectado a MongoDB exitosamente');
    
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('❌ Error crítico conectando a MongoDB:', error.message);
    process.exit(1);
  }
};

// 🛣️ Rutas
app.use('/api/libros', libroRoutes);

// ❤️ Ruta de salud MEJORADA
app.get('/health', (req, res) => {
  const dbStatus = mongoose.connection.readyState;
  let statusText = 'desconocido';
  
  switch(dbStatus) {
    case 0: statusText = 'desconectado'; break;
    case 1: statusText = 'conectado'; break;
    case 2: statusText = 'conectando'; break;
    case 3: statusText = 'desconectando'; break;
  }
  
  res.status(200).json({ 
    status: 'OK', 
    message: 'API de Biblioteca funcionando',
    database: statusText,
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV
  });
});

// ℹ️ Ruta de información MEJORADA
app.get('/', (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'conectado' : 'desconectado';
  
  res.json({
    message: '📚 Bienvenido a la API de Biblioteca',
    version: '1.0.0',
    status: 'operacional',
    database: dbStatus,
    endpoints: {
      libros: {
        getAll: 'GET /api/libros',
        getById: 'GET /api/libros/:id',
        create: 'POST /api/libros',
        update: 'PUT /api/libros/:id', 
        delete: 'DELETE /api/libros/:id'
      },
      health: 'GET /health'
    }
  });
});

// 🚨 Manejo MEJORADO de errores (parámetro next eliminado)
app.use((err, req, res) => {
  // eslint-disable-next-line no-console
  console.error('🔴 Error:', err);
  
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      error: 'Error de validación',
      message: 'Datos inválidos proporcionados'
    });
  }
  
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      error: 'ID inválido',
      message: 'El formato del ID no es correcto'
    });
  }
  
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      error: 'Conflicto de datos',
      message: 'El recurso ya existe'
    });
  }
  
  res.status(500).json({
    success: false,
    error: 'Error interno del servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Algo salió mal'
  });
});

// ❌ Ruta no encontrada
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada',
    message: `La ruta ${req.originalUrl} no existe`
  });
});

// ⚡ Iniciar servidor MEJORADO
const startServer = async () => {
  try {
    await connectMongoDB();
    
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log('🚀 =================================');
      // eslint-disable-next-line no-console
      console.log('📚 API BIBLIOTECA - CON MONGODB');
      // eslint-disable-next-line no-console
      console.log(`📍 Puerto: ${PORT}`);
      // eslint-disable-next-line no-console
      console.log('🔗 URL: http://localhost:' + PORT);
      // eslint-disable-next-line no-console
      console.log('🚀 =================================');
    });
    
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('❌ No se pudo iniciar el servidor:', error.message);
    process.exit(1);
  }
};

// Iniciar la aplicación
startServer();

module.exports = app;