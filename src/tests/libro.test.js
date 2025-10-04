const request = require('supertest');
const mongoose = require('mongoose');
const Libro = require('../models/Libro');

// Necesitamos importar la app SIN que se ejecute automáticamente
let app;

describe('📚 API Biblioteca - Pruebas Unitarias ID: 68df6f3a31fc086d91e6183', () => {
  beforeAll(async () => {
    // Importar la app DESPUÉS de configurar el entorno de prueba
    process.env.NODE_ENV = 'test';
    process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/biblioteca_test';
    
    // Ahora importamos la app
    app = require('../app');
    
    // Esperar a que MongoDB se conecte
    await new Promise(resolve => setTimeout(resolve, 1000));
  });

  afterAll(async () => {
    // Limpiar y desconectar
    await Libro.deleteMany({});
    await mongoose.connection.close();
    
    // Cerrar el servidor
    if (app && app.close) {
      await app.close();
    }
  });

  beforeEach(async () => {
    // Limpiar la base de datos antes de cada test
    await Libro.deleteMany({});
  });

  describe('GET /api/libros', () => {
    test('debería obtener lista vacía inicialmente', async () => {
      const response = await request(app).get('/api/libros');
      
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.count).toBe(0);
      expect(response.body.data).toEqual([]);
    });

    test('debería obtener todos los libros con datos', async () => {
      // Crear un libro de prueba directamente en la BD
      await Libro.create({
        titulo: 'Libro de Prueba GET',
        autor: 'Autor GET Test',
        isbn: '1111111111111',
        genero: 'ficcion',
        anioPublicacion: 2024,
        editorial: 'Editorial GET',
        paginas: 150
      });

      const response = await request(app).get('/api/libros');
      
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.count).toBe(1);
      expect(response.body.data[0].titulo).toBe('Libro de Prueba GET');
    });
  });

  describe('POST /api/libros', () => {
    test('debería crear un nuevo libro exitosamente', async () => {
      const nuevoLibro = {
        titulo: 'Nuevo Libro POST Test',
        autor: 'Autor POST',
        isbn: '2222222222222',
        genero: 'fantasia',
        anioPublicacion: 2024,
        editorial: 'Editorial POST',
        paginas: 200
      };

      const response = await request(app)
        .post('/api/libros')
        .send(nuevoLibro);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.titulo).toBe('Nuevo Libro POST Test');
      expect(response.body.data.isbn).toBe('2222222222222');
    });

    test('debería fallar con datos inválidos', async () => {
      const libroInvalido = {
        titulo: 'A', // Muy corto
        autor: 'B',  // Muy corto
        isbn: '123',
        genero: 'invalido',
        anioPublicacion: 500,
        editorial: 'C',
        paginas: 0
      };

      const response = await request(app)
        .post('/api/libros')
        .send(libroInvalido);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/libros/:id', () => {
    test('debería obtener un libro específico por ID', async () => {
      // Crear libro directamente
      const libro = await Libro.create({
        titulo: 'Libro para Buscar por ID',
        autor: 'Autor ID Test',
        isbn: '3333333333333',
        genero: 'ciencia-ficcion',
        anioPublicacion: 2024,
        editorial: 'Editorial ID',
        paginas: 300
      });

      const response = await request(app)
        .get(`/api/libros/${libro._id}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.titulo).toBe('Libro para Buscar por ID');
    });

    test('debería retornar error 404 para ID inexistente', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      
      const response = await request(app)
        .get(`/api/libros/${fakeId}`);

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });

  describe('PUT /api/libros/:id', () => {
    test('debería actualizar un libro existente', async () => {
      const libro = await Libro.create({
        titulo: 'Libro para Actualizar',
        autor: 'Autor PUT',
        isbn: '4444444444444',
        genero: 'ficcion',
        anioPublicacion: 2023,
        editorial: 'Editorial PUT',
        paginas: 250
      });

      const updates = {
        estado: 'prestado',
        paginas: 300
      };

      const response = await request(app)
        .put(`/api/libros/${libro._id}`)
        .send(updates);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.estado).toBe('prestado');
      expect(response.body.data.paginas).toBe(300);
    });
  });

  describe('DELETE /api/libros/:id', () => {
    test('debería eliminar un libro (soft delete)', async () => {
      const libro = await Libro.create({
        titulo: 'Libro para Eliminar',
        autor: 'Autor DELETE',
        isbn: '5555555555555',
        genero: 'ficcion',
        anioPublicacion: 2024,
        editorial: 'Editorial DELETE',
        paginas: 400
      });

      const response = await request(app)
        .delete(`/api/libros/${libro._id}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      
      // Verificar soft delete
      const libroEliminado = await Libro.findById(libro._id);
      expect(libroEliminado.activo).toBe(false);
    });
  });
});