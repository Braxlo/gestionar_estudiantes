'use client';

import { useState } from 'react';
import { courseApi } from '@/services/api';
import { Save, X, BookOpen } from 'lucide-react';

interface CourseFormProps {
  onSuccess: () => void;
}

export default function CourseForm({ onSuccess }: CourseFormProps) {
  const [formData, setFormData] = useState({
    course_code: '',
    course_name: '',
    description: '',
    credits: '',
    instructor: '',
    semester: '',
    academic_year: '',
    is_active: true,
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.course_code.trim()) {
      newErrors.course_code = 'El código del curso es requerido';
    }

    if (!formData.course_name.trim()) {
      newErrors.course_name = 'El nombre del curso es requerido';
    }

    if (!formData.instructor.trim()) {
      newErrors.instructor = 'El instructor es requerido';
    }

    if (!formData.credits) {
      newErrors.credits = 'Los créditos son requeridos';
    } else {
      const credits = parseInt(formData.credits);
      if (isNaN(credits) || credits <= 0) {
        newErrors.credits = 'Los créditos deben ser un número positivo';
      }
    }

    if (!formData.semester.trim()) {
      newErrors.semester = 'El semestre es requerido';
    }

    if (!formData.academic_year.trim()) {
      newErrors.academic_year = 'El año académico es requerido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      await courseApi.create({
        ...formData,
        credits: parseInt(formData.credits),
      });
      
      onSuccess();
      
      // Limpiar formulario
      setFormData({
        course_code: '',
        course_name: '',
        description: '',
        credits: '',
        instructor: '',
        semester: '',
        academic_year: '',
        is_active: true,
      });
      
      alert('Curso registrado exitosamente');
    } catch (error: any) {
      console.error('Error creating course:', error);
      
      if (error.response?.data) {
        const serverErrors = error.response.data;
        const newErrors: Record<string, string> = {};
        
        Object.keys(serverErrors).forEach(key => {
          if (Array.isArray(serverErrors[key])) {
            newErrors[key] = serverErrors[key][0];
          } else {
            newErrors[key] = serverErrors[key];
          }
        });
        
        setErrors(newErrors);
      } else {
        alert('Error al registrar el curso');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <div className="p-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl shadow-lg">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Registrar Nuevo Curso</h2>
            <p className="mt-2 text-gray-600">
              Completa la información del curso para registrarlo en el sistema
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="course_code" className="block text-sm font-medium text-gray-700">
              Código del Curso *
            </label>
            <input
              type="text"
              id="course_code"
              name="course_code"
              value={formData.course_code}
              onChange={handleChange}
              className={`mt-1 text-black block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.course_code ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Ej: MAT101"
            />
            {errors.course_code && (
              <p className="mt-1 text-sm text-red-600">{errors.course_code}</p>
            )}
          </div>

          <div>
            <label htmlFor="credits" className="block text-sm font-medium text-gray-700">
              Créditos *
            </label>
            <input
              type="number"
              id="credits"
              name="credits"
              value={formData.credits}
              onChange={handleChange}
              min="1"
              max="10"
              className={`mt-1 text-black block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.credits ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="4"
            />
            {errors.credits && (
              <p className="mt-1 text-sm text-red-600">{errors.credits}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="course_name" className="block text-sm font-medium text-gray-700">
              Nombre del Curso *
            </label>
            <input
              type="text"
              id="course_name"
              name="course_name"
              value={formData.course_name}
              onChange={handleChange}
              className={`mt-1 text-black block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.course_name ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Matemáticas Básicas"
            />
            {errors.course_name && (
              <p className="mt-1 text-sm text-red-600">{errors.course_name}</p>
            )}
          </div>

          <div>
            <label htmlFor="instructor" className="block text-sm font-medium text-gray-700">
              Instructor *
            </label>
            <input
              type="text"
              id="instructor"
              name="instructor"
              value={formData.instructor}
              onChange={handleChange}
              className={`mt-1 text-black block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.instructor ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Dr. Juan Pérez"
            />
            {errors.instructor && (
              <p className="mt-1 text-sm text-red-600">{errors.instructor}</p>
            )}
          </div>

          <div>
            <label htmlFor="semester" className="block text-sm font-medium text-gray-700">
              Semestre *
            </label>
            <input
              type="text"
              id="semester"
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              className={`mt-1 text-black block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.semester ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Primavera 2024"
            />
            {errors.semester && (
              <p className="mt-1 text-sm text-red-600">{errors.semester}</p>
            )}
          </div>

          <div>
            <label htmlFor="academic_year" className="block text-sm font-medium text-gray-700">
              Año Académico *
            </label>
            <input
              type="text"
              id="academic_year"
              name="academic_year"
              value={formData.academic_year}
              onChange={handleChange}
              className={`mt-1 text-black block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.academic_year ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="2024"
            />
            {errors.academic_year && (
              <p className="mt-1 text-sm text-red-600">{errors.academic_year}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Descripción del Curso
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="mt-1 text-black block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Descripción detallada del curso, objetivos, contenido, etc."
          />
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="is_active"
            name="is_active"
            checked={formData.is_active}
            onChange={handleChange}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="is_active" className="ml-2 block text-sm text-gray-900">
            Curso activo
          </label>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => {
              setFormData({
                course_code: '',
                course_name: '',
                description: '',
                credits: '',
                instructor: '',
                semester: '',
                academic_year: '',
                is_active: true,
              });
              setErrors({});
            }}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 focus:ring-2 focus:ring-gray-500 focus:border-transparent"
          >
            <X className="h-4 w-4 mr-2" />
            Limpiar
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="h-4 w-4 mr-2" />
            {loading ? 'Registrando...' : 'Registrar Curso'}
          </button>
        </div>
      </form>
    </div>
  );
}
