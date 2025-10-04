 # 📚 API de Biblioteca - Documentación

Una API RESTful completa para gestión de biblioteca construida con Node.js, Express y MongoDB.

## 🚀 Características

- ✅ CRUD completo para libros
- ✅ Base de datos MongoDB con Mongoose
- ✅ Validaciones de datos
- ✅ Manejo de errores centralizado
- ✅ Soft delete
- ✅ Paginación y filtros
- ✅ Seguridad con Helmet y rate limiting
- ✅ Pruebas unitarias con Jest

## 📋 Requisitos

- Node.js 16 o superior
- MongoDB 4.4 o superior
- npm o yarn

## 🛠️ Instalación

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/biblioteca-api.git
cd biblioteca-api

Instalar dependencias
npm install

Configurar variables de entorno
# Copiar archivo de ejemplo
cp .env.example .env

Configurar MongoDB ejecutándose en mongodb://127.0.0.1:27017 

Ejecutar la aplicación npm run dev
npm start
📖 Endpoints de la API

Base URL
http://localhost:3000/api

## 📋 Endpoints Implementados

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/libros` | Obtener todos los libros |
| GET | `/api/libros/:id` | Obtener libro por ID |
| POST | `/api/libros` | Crear nuevo libro |
| PUT | `/api/libros/:id` | Actualizar libro |
| DELETE | `/api/libros/:id` | Eliminar libro (soft delete) |

🔗 URLs de la API
Servidor: http://localhost:3000

Documentación: http://localhost:3000/

Health Check: http://localhost:3000/health

API Libros: http://localhost:3000/api/libros

🔧 Uso de la API
Crear un Libro
http: http://localhost:3000/api
POST /api/libros
Content-Type: application/json

{
  "titulo": "Cien años de soledad",
  "autor": "Gabriel García Márquez",
  "isbn": "9788437604947",
  "genero": "ficcion",
  "anioPublicacion": 1967,
  "editorial": "Sudamericana",
  "paginas": 471
}
Respuesta:

json
{
  "success": true,
  "message": "📖 Libro creado exitosamente",
  "data": {
    "_id": "652a1b2c3d4e5f6a7b8c9d0e",
    "titulo": "Cien años de soledad",
    "autor": "Gabriel García Márquez",
    "isbn": "9788437604947",
    "genero": "ficcion",
    "anioPublicacion": 1967,
    "editorial": "Sudamericana",
    "paginas": 471,
    "estado": "disponible",
    "activo": true,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}


---

## 3. 🧪 **PRUEBAS UNITARIAS** (10% de la calificación)

Crea `src/tests/libro.test.js`:

```javascript
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const Libro = require('../models/Libro');

describe('📚 API Biblioteca - Tests ID: 68df583cf847fc7dd480fa99', () => {
  beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_URI_TEST || 'mongodb://127.0.0.1:27017/biblioteca_test');
  });

  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    await Libro.deleteMany({});
  });

  describe('GET /api/libros', () => {
    test('debería obtener todos los libros vacíos inicialmente', async () => {
      const response = await request(app).get('/api/libros');
      
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.count).toBe(0);
      expect(response.body.data).toEqual([]);
    });

    test('debería obtener libros con datos', async () => {
      await Libro.create({
        titulo: 'Libro de Prueba',
        autor: 'Autor Prueba',
        isbn: '1234567890',
        genero: 'ficcion',
        anioPublicacion: 2020,
        editorial: 'Editorial Prueba',
        paginas: 100
      });

      const response = await request(app).get('/api/libros');
      
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.count).toBe(1);
      expect(response.body.data[0].titulo).toBe('Libro de Prueba');
    });
  });

  describe('POST /api/libros', () => {
    test('debería crear un nuevo libro exitosamente', async () => {
      const nuevoLibro = {
        titulo: 'Nuevo Libro Test',
        autor: 'Autor Test',
        isbn: '0987654321',
        genero: 'fantasia',
        anioPublicacion: 2023,
        editorial: 'Editorial Test',
        paginas: 200
      };

      const response = await request(app)
        .post('/api/libros')
        .send(nuevoLibro);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.titulo).toBe(nuevoLibro.titulo);
      expect(response.body.data.isbn).toBe(nuevoLibro.isbn);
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
    test('debería obtener un libro por ID', async () => {
      const libro = await Libro.create({
        titulo: 'Libro para Buscar',
        autor: 'Autor Test',
        isbn: '1122334455',
        genero: 'ficcion',
        anioPublicacion: 2021,
        editorial: 'Editorial Test',
        paginas: 150
      });

      const response = await request(app)
        .get(`/api/libros/${libro._id}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.titulo).toBe('Libro para Buscar');
    });

    test('debería retornar 404 para ID inexistente', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      
      const response = await request(app)
        .get(`/api/libros/${fakeId}`);

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });
});