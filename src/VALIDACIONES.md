 # 📋 Informe de Validaciones - API Biblioteca
## ID Estudiante: 68e018d7bab8466c14756cc6
## 🎯 Objetivo Cumplido
Se implementó un API RESTful completa para la entidad "Libro" que expone operaciones CRUD usando Node.js, Express y MongoDB con Mongoose.

## ✅ Criterios de Evaluación Cumplidos

### 1. Principios REST Implementados (Stateless, Recursos, URIs)
- **Stateless**: Cada request contiene toda la información necesaria
- **Recursos**: URIs representan recursos (`/api/libros`)
- **HTTP Methods**: GET, POST, PUT, DELETE correctamente implementados
- **Códigos HTTP**: 200, 201, 400, 404, 409, 500

### 2. Middleware de Express Implementado
- **body-parser**: Para parsing de JSON en requests
- **cors**: Configuración de Cross-Origin Resource Sharing
- **helmet**: Headers de seguridad HTTP
- **rate-limiting**: Limitación de 100 peticiones por 15 minutos

### 3. Persistencia con MongoDB (Mongoose)
- **Conexión robusta**: Manejo de errores de conexión
- **Esquemas validados**: Validaciones a nivel de base de datos
- **Soft Delete**: Eliminación lógica con `activo: false`
- **Índices**: Optimización de consultas

## 🔒 Validaciones Implementadas

### 1. Validaciones de Modelo (Mongoose)

#### Libro Schema Validations:
- **título**: 
  - Requerido (required: true)
  - Longitud: 2-200 caracteres
  - Trim automático de espacios

- **autor**:
  - Requerido
  - Longitud: 2-100 caracteres
  - Trim automático

- **isbn**:
  - Requerido
  - Único en la base de datos
  - Trim automático

- **género**:
  - Requerido
  - Enum: ['ficcion', 'no-ficcion', 'ciencia-ficcion', 'fantasia', 'misterio', 'romance', 'biografia', 'historia', 'otros']
  - Validación de valores predefinidos

- **añoPublicacion**:
  - Requerido
  - Rango: 1000 - año actual
  - No puede ser futuro

- **editorial**:
  - Requerido
  - Trim automático

- **páginas**:
  - Requerido
  - Mínimo: 1 página
  - Número entero

### 2. Validaciones de Negocio

#### Soft Delete:
- Los libros no se eliminan físicamente
- Se marcan con `activo: false`
- Permite recuperación de datos

#### Control de Estados:
- **estado**: ['disponible', 'prestado', 'reservado']
- Valor por defecto: 'disponible'

#### Prevención de Duplicados:
- ISBN único en el sistema
- Error 409 en caso de duplicado

### 3. Validaciones de Entrada (Joi - Preparado para implementar)

#### Esquemas de Validación:
- **Libro Create**: Todos los campos requeridos con reglas específicas
- **Libro Update**: Campos opcionales, al menos uno requerido

### 4. Manejo de Errores

#### Códigos de Estado:
- `400` - Datos inválidos/validación fallida
- `404` - Recurso no encontrado
- `409` - Conflicto (ISBN duplicado)
- `500` - Error interno del servidor

#### Respuestas de Error Estructuradas:
```json
{
  "success": false,
  "error": "Tipo de error",
  "message": "Descripción amigable",
  "detalles": [] // En desarrollo
}