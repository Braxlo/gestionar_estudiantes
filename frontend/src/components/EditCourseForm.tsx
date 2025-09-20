'use client';

import { useState, useEffect } from 'react';
import { Course } from '@/types';
import { courseApi } from '@/services/api';
import { Save, X, ArrowLeft } from 'lucide-react';

interface EditCourseFormProps {
  course: Course;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function EditCourseForm({ course, onSuccess, onCancel }: EditCourseFormProps) {
  const [formData, setFormData] = useState({
    course_code: course.course_code,
    course_name: course.course_name,
    description: course.description,
    credits: course.credits.toString(),
    instructor: course.instructor,
    semester: course.semester,
    academic_year: course.academic_year,
    is_active: course.is_active,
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
      await courseApi.update(course.id, {
        ...formData,
        credits: parseInt(formData.credits),
      });
      onSuccess();
      alert('Curso actualizado exitosamente');
    } catch (error: any) {
      console.error('Error updating course:', error);
      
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
        alert('Error al actualizar el curso');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Editar Curso</h2>
            <p className="mt-2 text-gray-600">
              Modifica la información del curso {course.course_name}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <label htmlFor="course_code" className="block text-sm font-semibold text-gray-700 mb-2">
                Código del Curso *
              </label>
              <input
                type="text"
                id="course_code"
                name="course_code"
                value={formData.course_code}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.course_code ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Ej: MAT101"
              />
              {errors.course_code && (
                <p className="mt-2 text-sm text-red-600">{errors.course_code}</p>
              )}
            </div>

            <div>
              <label htmlFor="credits" className="block text-sm font-semibold text-gray-700 mb-2">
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
                className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.credits ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="4"
              />
              {errors.credits && (
                <p className="mt-2 text-sm text-red-600">{errors.credits}</p>
              )}
            </div>

            <div>
              <label htmlFor="instructor" className="block text-sm font-semibold text-gray-700 mb-2">
                Instructor *
              </label>
              <input
                type="text"
                id="instructor"
                name="instructor"
                value={formData.instructor}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.instructor ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Dr. Juan Pérez"
              />
              {errors.instructor && (
                <p className="mt-2 text-sm text-red-600">{errors.instructor}</p>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label htmlFor="semester" className="block text-sm font-semibold text-gray-700 mb-2">
                Semestre *
              </label>
              <input
                type="text"
                id="semester"
                name="semester"
                value={formData.semester}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.semester ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Primavera 2024"
              />
              {errors.semester && (
                <p className="mt-2 text-sm text-red-600">{errors.semester}</p>
              )}
            </div>

            <div>
              <label htmlFor="academic_year" className="block text-sm font-semibold text-gray-700 mb-2">
                Año Académico *
              </label>
              <input
                type="text"
                id="academic_year"
                name="academic_year"
                value={formData.academic_year}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.academic_year ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="2024"
              />
              {errors.academic_year && (
                <p className="mt-2 text-sm text-red-600">{errors.academic_year}</p>
              )}
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="is_active"
                name="is_active"
                checked={formData.is_active}
                onChange={handleChange}
                className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="is_active" className="text-sm font-medium text-gray-900">
                Curso activo
              </label>
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="course_name" className="block text-sm font-semibold text-gray-700 mb-2">
            Nombre del Curso *
          </label>
          <input
            type="text"
            id="course_name"
            name="course_name"
            value={formData.course_name}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
              errors.course_name ? 'border-red-300 bg-red-50' : 'border-gray-300'
            }`}
            placeholder="Matemáticas Básicas"
          />
          {errors.course_name && (
            <p className="mt-2 text-sm text-red-600">{errors.course_name}</p>
          )}
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
            Descripción del Curso
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Descripción detallada del curso, objetivos, contenido, etc."
          />
        </div>

        <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all font-medium"
          >
            <X className="h-4 w-4 mr-2" />
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium shadow-lg"
          >
            <Save className="h-4 w-4 mr-2" />
            {loading ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </div>
      </form>
    </div>
  );
}
