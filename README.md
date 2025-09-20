# Sistema de Gestión Académica

Una aplicación completa para registrar y gestionar estudiantes, cursos y calificaciones, desarrollada con Django (backend) y Next.js (frontend).

## Características

- **Gestión Completa de Estudiantes**: Registro, visualización, edición y eliminación de estudiantes
- **Gestión Completa de Cursos**: Registro, visualización, edición y eliminación de cursos
- **Sistema Avanzado de Calificaciones**: Registro, visualización, edición y eliminación de calificaciones con cálculo automático de notas en letra
- **Formularios Interactivos**: Formularios modernos para mostrar datos de estudiantes y calificaciones
- **Formularios de Registro y Edición**: Formularios completos para registrar y editar estudiantes, cursos y calificaciones
- **Interfaz Moderna y Responsiva**: UI moderna con gradientes, sombras y animaciones usando Tailwind CSS
- **Relaciones entre Entidades**: Estudiantes y cursos relacionados a través de calificaciones
- **Funcionalidades de Búsqueda y Filtrado**: Búsqueda avanzada y filtros en todas las listas

## Tecnologías Utilizadas

### Backend (Django)
- Django 5.2.6
- Django REST Framework 3.16.1
- Django CORS Headers 4.9.0
- SQLite (base de datos)

### Frontend (Next.js)
- Next.js 15.5.3
- React 18
- TypeScript
- Tailwind CSS
- Axios (para llamadas API)
- Lucide React (iconos)

## Estructura del Proyecto

```
student-management-app/
├── backend/                 # Aplicación Django
│   ├── student_management/  # Configuración del proyecto
│   ├── students/            # App principal con modelos, vistas y APIs
│   ├── requirements.txt     # Dependencias Python
│   └── populate_data.py     # Script para datos de ejemplo
└── frontend/                # Aplicación Next.js
    ├── src/
    │   ├── app/             # Páginas de Next.js
    │   ├── components/      # Componentes React
    │   ├── services/        # Servicios de API
    │   └── types/           # Tipos TypeScript
    └── package.json         # Dependencias Node.js
```

## 🚀 Instalación y Configuración

### 📋 Prerrequisitos

Antes de comenzar, asegúrate de tener instalado:

- **Python 3.8+** (recomendado: Python 3.11+)
- **Node.js 18+** (recomendado: Node.js 20+)
- **npm** (viene con Node.js) o **yarn**
- **Git** (para clonar el repositorio)

### 🔧 Configuración del Backend (Django)

#### Paso 1: Preparar el Entorno

1. **Navegar al directorio del backend**:
   ```bash
   cd student-management-app/backend
   ```

2. **Crear entorno virtual**:
   ```bash
   python -m venv venv
   ```

3. **Activar entorno virtual**:
   ```bash
   # En Windows (PowerShell/CMD)
   venv\Scripts\activate
   
   # En Windows (Git Bash)
   source venv/Scripts/activate
   
   # En macOS/Linux
   source venv/bin/activate
   ```

4. **Verificar que el entorno esté activo**:
   ```bash
   # Deberías ver (venv) al inicio de tu prompt
   (venv) C:\path\to\project>
   ```

#### Paso 2: Instalar Dependencias

```bash
pip install -r requirements.txt
```

**Dependencias incluidas:**
- `django` - Framework web
- `djangorestframework` - API REST
- `django-cors-headers` - Manejo de CORS

#### Paso 3: Configurar la Base de Datos

1. **Crear migraciones**:
   ```bash
   python manage.py makemigrations
   ```

2. **Aplicar migraciones**:
   ```bash
   python manage.py migrate
   ```

3. **Crear superusuario (opcional pero recomendado)**:
   ```bash
   python manage.py createsuperuser
   ```
   - Usuario: `admin`
   - Email: `admin@example.com`
   - Contraseña: `admin123`

#### Paso 4: Poblar con Datos de Ejemplo

```bash
python manage.py shell < populate_data.py
```

Esto creará:
- 10 estudiantes de ejemplo
- 5 cursos de ejemplo
- 15 calificaciones de ejemplo

#### Paso 5: Iniciar el Servidor

```bash
python manage.py runserver
```

**✅ El servidor Django estará disponible en:**
- **API**: `http://localhost:8000`
- **Admin Panel**: `http://localhost:8000/admin`

### 🎨 Configuración del Frontend (Next.js)

#### Paso 1: Preparar el Entorno

1. **Navegar al directorio del frontend**:
   ```bash
   cd student-management-app/frontend
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

**Dependencias incluidas:**
- `next` - Framework React
- `react` - Biblioteca de UI
- `typescript` - Tipado estático
- `tailwindcss` - Framework CSS
- `axios` - Cliente HTTP
- `lucide-react` - Iconos

#### Paso 2: Iniciar el Servidor de Desarrollo

```bash
npm run dev
```

**✅ El servidor Next.js estará disponible en:**
- **Aplicación**: `http://localhost:3000`

### 🔄 Comandos Útiles

#### Backend (Django)
```bash
# Activar entorno virtual
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate     # Windows

# Crear nuevas migraciones
python manage.py makemigrations

# Aplicar migraciones
python manage.py migrate

# Iniciar servidor
python manage.py runserver

# Acceder al shell de Django
python manage.py shell

# Crear superusuario
python manage.py createsuperuser

# Poblar base de datos
python manage.py shell < populate_data.py
```

#### Frontend (Next.js)
```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar servidor de producción
npm start

# Linting
npm run lint
```

### 🌐 URLs Importantes

Una vez que ambos servidores estén ejecutándose:

| Servicio | URL | Descripción |
|----------|-----|-------------|
| **Frontend** | `http://localhost:3000` | Aplicación principal |
| **Backend API** | `http://localhost:8000/api/` | API REST |
| **Admin Panel** | `http://localhost:8000/admin/` | Panel de administración |
| **API Estudiantes** | `http://localhost:8000/api/students/` | Endpoint estudiantes |
| **API Cursos** | `http://localhost:8000/api/courses/` | Endpoint cursos |
| **API Calificaciones** | `http://localhost:8000/api/grades/` | Endpoint calificaciones |

### 🐛 Solución de Problemas

#### Error: "Module not found"
```bash
# Reinstalar dependencias
npm install
# o
pip install -r requirements.txt
```

#### Error: "Port already in use"
```bash
# Cambiar puerto del backend
python manage.py runserver 8001

# Cambiar puerto del frontend
npm run dev -- -p 3001
```

#### Error: "Database locked"
```bash
# Eliminar archivos de migración temporal
rm backend/db.sqlite3
python manage.py migrate
```

#### Error: "CORS issues"
- Verificar que `django-cors-headers` esté instalado
- Verificar configuración en `settings.py`

### 📱 Verificación de la Instalación

1. **Backend funcionando**:
   - Visita `http://localhost:8000/api/students/`
   - Deberías ver datos JSON de estudiantes

2. **Frontend funcionando**:
   - Visita `http://localhost:3000`
   - Deberías ver la interfaz de la aplicación

3. **Conexión entre frontend y backend**:
   - En la aplicación, ve a "Estudiantes"
   - Deberías ver la lista de estudiantes cargada desde la API

## Uso de la Aplicación

### Funcionalidades Principales

1. **Lista de Estudiantes**
   - Visualizar todos los estudiantes registrados
   - Buscar estudiantes por nombre, ID o email
   - Ver detalles completos de cada estudiante
   - **Editar estudiantes** con formulario completo
   - Eliminar estudiantes
   - Botón "Agregar Estudiante" para acceso rápido al formulario

2. **Lista de Cursos**
   - Visualizar todos los cursos disponibles
   - Buscar cursos por nombre, código o instructor
   - Ver detalles completos de cada curso
   - **Editar cursos** con formulario completo
   - Eliminar cursos
   - Botón "Agregar Curso" para acceso rápido al formulario

3. **Lista de Calificaciones**
   - Visualizar todas las calificaciones registradas
   - Filtrar por estudiante, curso o semestre
   - Ver estadísticas de calificaciones
   - **Editar calificaciones** con formulario completo
   - Eliminar calificaciones

4. **Registrar Estudiante**
   - Formulario completo para registrar nuevos estudiantes
   - Validación de campos requeridos
   - Validación de formato de email
   - Campos: ID, nombre, apellido, email, teléfono, fecha de nacimiento
   - **Diseño moderno** con iconos y gradientes

5. **Registrar Curso**
   - Formulario completo para registrar nuevos cursos
   - Validación de campos requeridos
   - Campos: código, nombre, descripción, créditos, instructor, semestre, año académico
   - Estado activo/inactivo
   - **Diseño moderno** con iconos y gradientes

6. **Registrar Calificaciones**
   - Formulario para asignar calificaciones
   - Selección de estudiante y curso
   - Cálculo automático de calificación en letra
   - Vista previa de la calificación
   - Campos: estudiante, curso, calificación numérica, semestre, año académico, comentarios
   - **Diseño moderno** con iconos y gradientes

7. **Editar Estudiantes**
   - Formulario completo para editar información de estudiantes existentes
   - Validación en tiempo real
   - Interfaz intuitiva con botón de regreso

8. **Editar Cursos**
   - Formulario completo para editar información de cursos existentes
   - Validación en tiempo real
   - Interfaz intuitiva con botón de regreso

9. **Editar Calificaciones**
   - Formulario completo para editar calificaciones existentes
   - Vista previa actualizada en tiempo real
   - Interfaz intuitiva con botón de regreso

### API Endpoints

El backend proporciona los siguientes endpoints:

#### Estudiantes
- `GET /api/students/` - Listar todos los estudiantes
- `GET /api/students/{id}/` - Obtener estudiante por ID
- `POST /api/students/` - Crear nuevo estudiante
- `PUT /api/students/{id}/` - Actualizar estudiante
- `DELETE /api/students/{id}/` - Eliminar estudiante
- `GET /api/students/search/?q={query}` - Buscar estudiantes
- `GET /api/students/{id}/grades/` - Obtener calificaciones del estudiante

#### Cursos
- `GET /api/courses/` - Listar todos los cursos
- `GET /api/courses/{id}/` - Obtener curso por ID
- `POST /api/courses/` - Crear nuevo curso
- `PUT /api/courses/{id}/` - Actualizar curso
- `DELETE /api/courses/{id}/` - Eliminar curso
- `GET /api/courses/search/?q={query}` - Buscar cursos
- `GET /api/courses/{id}/grades/` - Obtener calificaciones del curso

#### Calificaciones
- `GET /api/grades/` - Listar todas las calificaciones
- `GET /api/grades/{id}/` - Obtener calificación por ID
- `POST /api/grades/` - Crear nueva calificación
- `PUT /api/grades/{id}/` - Actualizar calificación
- `DELETE /api/grades/{id}/` - Eliminar calificación
- `GET /api/grades/by_student/?student_id={id}` - Calificaciones por estudiante
- `GET /api/grades/by_course/?course_code={code}` - Calificaciones por curso
- `GET /api/grades/by_semester/?semester={sem}&academic_year={year}` - Calificaciones por semestre

## Modelos de Datos

### Student (Estudiante)
- `student_id`: ID único del estudiante
- `first_name`: Nombre
- `last_name`: Apellido
- `email`: Email (único)
- `phone`: Teléfono
- `date_of_birth`: Fecha de nacimiento
- `enrollment_date`: Fecha de matrícula (automática)
- `is_active`: Estado activo/inactivo

### Course (Curso)
- `course_code`: Código único del curso
- `course_name`: Nombre del curso
- `description`: Descripción del curso
- `credits`: Número de créditos
- `instructor`: Instructor del curso
- `semester`: Semestre
- `academic_year`: Año académico
- `is_active`: Estado activo/inactivo

### Grade (Calificación)
- `student`: Relación con Student (ForeignKey)
- `course`: Relación con Course (ForeignKey)
- `numeric_grade`: Calificación numérica (0-100)
- `letter_grade`: Calificación en letra (A, B, C, D, F) - calculada automáticamente
- `semester`: Semestre
- `academic_year`: Año académico
- `date_recorded`: Fecha de registro (automática)
- `comments`: Comentarios adicionales

## Características Técnicas

- **Validación**: Validación tanto en frontend como backend
- **Responsive Design**: Interfaz adaptable a diferentes tamaños de pantalla
- **CORS**: Configurado para permitir comunicación entre frontend y backend
- **Paginación**: Implementada en las APIs para manejar grandes cantidades de datos
- **Búsqueda**: Funcionalidad de búsqueda en todas las listas
- **Filtros**: Filtros avanzados para calificaciones
- **Estadísticas**: Cálculo automático de estadísticas de calificaciones

## Datos de Ejemplo

El script `populate_data.py` crea datos de ejemplo incluyendo:
- 5 estudiantes
- 5 cursos
- 17 calificaciones distribuidas entre estudiantes y cursos

## 🛠️ Desarrollo

### Estructura de Archivos Importantes

#### Backend (Django)
```
backend/
├── student_management/
│   ├── settings.py          # Configuración principal
│   ├── urls.py             # URLs principales
│   └── wsgi.py             # Configuración WSGI
├── students/
│   ├── models.py           # Modelos de datos
│   ├── views.py            # Vistas y APIs
│   ├── serializers.py      # Serializadores para API
│   ├── urls.py             # URLs de la app
│   └── admin.py            # Configuración del admin
├── requirements.txt        # Dependencias Python
└── populate_data.py        # Script de datos de ejemplo
```

#### Frontend (Next.js)
```
frontend/
├── src/
│   ├── app/
│   │   └── page.tsx        # Página principal
│   ├── components/
│   │   ├── StudentForm.tsx     # Formulario estudiantes
│   │   ├── EditStudentForm.tsx # Editar estudiantes
│   │   ├── CourseForm.tsx      # Formulario cursos
│   │   ├── EditCourseForm.tsx  # Editar cursos
│   │   ├── GradesForm.tsx      # Formulario calificaciones
│   │   ├── EditGradeForm.tsx   # Editar calificaciones
│   │   ├── StudentsList.tsx   # Lista estudiantes
│   │   ├── CoursesList.tsx    # Lista cursos
│   │   └── GradesList.tsx      # Lista calificaciones
│   ├── services/
│   │   └── api.ts          # Servicios de API
│   └── types/
│       └── index.ts        # Tipos TypeScript
├── package.json           # Dependencias Node.js
└── tailwind.config.js     # Configuración Tailwind
```

### 🔧 Comandos de Desarrollo

#### Backend
```bash
# Crear nueva migración después de cambiar modelos
python manage.py makemigrations

# Aplicar migraciones
python manage.py migrate

# Ejecutar tests
python manage.py test

# Acceder al shell de Django
python manage.py shell

# Verificar configuración
python manage.py check
```

#### Frontend
```bash
# Desarrollo con hot reload
npm run dev

# Construir para producción
npm run build

# Ejecutar tests
npm test

# Linting y formato
npm run lint

# Verificar tipos TypeScript
npx tsc --noEmit
```

### 📝 Agregar Nuevas Funcionalidades

#### 1. Nuevo Modelo en Backend
```python
# En backend/students/models.py
class NewModel(models.Model):
    name = models.CharField(max_length=100)
    # ... otros campos
```

#### 2. Nuevo Serializer
```python
# En backend/students/serializers.py
class NewModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewModel
        fields = '__all__'
```

#### 3. Nueva Vista
```python
# En backend/students/views.py
class NewModelViewSet(viewsets.ModelViewSet):
    queryset = NewModel.objects.all()
    serializer_class = NewModelSerializer
```

#### 4. Nuevo Componente Frontend
```typescript
// En frontend/src/components/NewComponent.tsx
'use client';

import { useState } from 'react';

export default function NewComponent() {
  // ... lógica del componente
  return (
    <div>
      {/* JSX del componente */}
    </div>
  );
}
```

### 🚀 Despliegue en Producción

#### Backend (Django)
```bash
# Instalar dependencias de producción
pip install gunicorn psycopg2-binary

# Configurar variables de entorno
export DEBUG=False
export SECRET_KEY=your-secret-key
export DATABASE_URL=postgresql://user:pass@host:port/db

# Migrar base de datos
python manage.py migrate

# Recopilar archivos estáticos
python manage.py collectstatic

# Iniciar con Gunicorn
gunicorn student_management.wsgi:application
```

#### Frontend (Next.js)
```bash
# Construir aplicación
npm run build

# Iniciar servidor de producción
npm start

# O con PM2
pm2 start npm --name "student-app" -- start
```

### 🔒 Configuración de Seguridad

#### Backend
```python
# En settings.py para producción
DEBUG = False
ALLOWED_HOSTS = ['yourdomain.com']
SECRET_KEY = 'your-secret-key'
CORS_ALLOWED_ORIGINS = ['https://yourdomain.com']
```

#### Frontend
```javascript
// En next.config.js
module.exports = {
  env: {
    API_URL: process.env.API_URL || 'http://localhost:8000/api'
  }
}
```

### 📊 Monitoreo y Logs

#### Backend
```python
# Configurar logging en settings.py
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'file': {
            'level': 'INFO',
            'class': 'logging.FileHandler',
            'filename': 'django.log',
        },
    },
    'loggers': {
        'django': {
            'handlers': ['file'],
            'level': 'INFO',
            'propagate': True,
        },
    },
}
```

### 🧪 Testing

#### Backend Tests
```python
# En backend/students/tests.py
from django.test import TestCase
from .models import Student

class StudentModelTest(TestCase):
    def test_student_creation(self):
        student = Student.objects.create(
            student_id="TEST001",
            first_name="Test",
            last_name="Student"
        )
        self.assertEqual(student.student_id, "TEST001")
```

#### Frontend Tests
```typescript
// En frontend/src/components/__tests__/StudentForm.test.tsx
import { render, screen } from '@testing-library/react';
import StudentForm from '../StudentForm';

test('renders student form', () => {
  render(<StudentForm onSuccess={() => {}} />);
  expect(screen.getByText('Registrar Nuevo Estudiante')).toBeInTheDocument();
});
```

## ❓ Preguntas Frecuentes (FAQ)

### ¿Cómo puedo cambiar el puerto del servidor?

**Backend:**
```bash
python manage.py runserver 8001
```

**Frontend:**
```bash
npm run dev -- -p 3001
```

### ¿Cómo puedo cambiar la base de datos?

1. Instala el driver de la base de datos (ej: `pip install psycopg2-binary` para PostgreSQL)
2. Modifica `DATABASES` en `settings.py`
3. Ejecuta `python manage.py migrate`

### ¿Cómo puedo agregar nuevos campos a los modelos?

1. Modifica el modelo en `models.py`
2. Ejecuta `python manage.py makemigrations`
3. Ejecuta `python manage.py migrate`
4. Actualiza los serializers y componentes frontend

### ¿Cómo puedo personalizar la interfaz?

- **Colores**: Modifica `tailwind.config.js`
- **Componentes**: Edita archivos en `src/components/`
- **Estilos**: Usa clases de Tailwind CSS

### ¿Cómo puedo agregar autenticación?

1. Instala `djangorestframework-simplejwt`
2. Configura JWT en `settings.py`
3. Agrega middleware de autenticación
4. Implementa login/logout en el frontend

### ¿Cómo puedo desplegar en producción?

Ver la sección [🚀 Despliegue en Producción](#-despliegue-en-producción) para instrucciones detalladas.

### ¿Cómo puedo hacer backup de los datos?

```bash
# Exportar datos
python manage.py dumpdata > backup.json

# Importar datos
python manage.py loaddata backup.json
```

### ¿Cómo puedo agregar más validaciones?

**Backend:**
```python
# En models.py
def clean(self):
    if self.numeric_grade < 0 or self.numeric_grade > 100:
        raise ValidationError('La calificación debe estar entre 0 y 100')
```

**Frontend:**
```typescript
// En componentes
const validateForm = () => {
  if (!formData.email.includes('@')) {
    setErrors({...errors, email: 'Email inválido'});
  }
};
```

## 📞 Soporte

Si tienes problemas o preguntas:

1. **Revisa la sección de [Solución de Problemas](#-solución-de-problemas)**
2. **Verifica los logs** del servidor
3. **Consulta la documentación** de Django y Next.js
4. **Revisa los issues** en el repositorio

## 🤝 Contribuir

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## Notas Importantes

- El sistema calcula automáticamente las calificaciones en letra basándose en la calificación numérica
- Las relaciones entre estudiantes y cursos se mantienen a través de las calificaciones
- La aplicación incluye formularios específicos para mostrar datos de estudiantes y calificaciones como se solicitó
- El sistema es completamente funcional y listo para usar en producción con las configuraciones apropiadas
- **CRUD completo**: Create, Read, Update, Delete para todas las entidades
- **Interfaz moderna**: Diseño responsivo con Tailwind CSS y animaciones
- **API REST**: Endpoints completos con Django REST Framework
- **Validación**: Validación tanto en frontend como backend
- **Búsqueda y filtros**: Funcionalidades avanzadas de búsqueda

