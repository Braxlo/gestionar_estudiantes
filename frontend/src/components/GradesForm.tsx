'use client';

import { useState } from 'react';
import { Student, Course } from '@/types';
import { gradeApi } from '@/services/api';
import { Save, X, BarChart3 } from 'lucide-react';

interface GradesFormProps {
  students: Student[];
  courses: Course[];
  onSuccess: () => void;
}

export default function GradesForm({ students, courses, onSuccess }: GradesFormProps) {
  const [formData, setFormData] = useState({
    student: '',
    course: '',
    numeric_grade: '',
    semester: '',
    academic_year: '',
    comments: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.student) {
      newErrors.student = 'Debe seleccionar un estudiante';
    }

    if (!formData.course) {
      newErrors.course = 'Debe seleccionar un curso';
    }

    if (!formData.numeric_grade) {
      newErrors.numeric_grade = 'La calificación es requerida';
    } else {
      const grade = parseFloat(formData.numeric_grade);
      if (isNaN(grade) || grade < 0 || grade > 100) {
        newErrors.numeric_grade = 'La calificación debe ser un número entre 0 y 100';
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
      await gradeApi.create({
        student: parseInt(formData.student),
        course: parseInt(formData.course),
        numeric_grade: parseFloat(formData.numeric_grade),
        semester: formData.semester,
        academic_year: formData.academic_year,
        comments: formData.comments,
        letter_grade: ''
      });
      
      onSuccess();
      
      // Limpiar formulario
      setFormData({
        student: '',
        course: '',
        numeric_grade: '',
        semester: '',
        academic_year: '',
        comments: '',
      });
      
      alert('Calificación registrada exitosamente');
    } catch (error: any) {
      console.error('Error creating grade:', error);
      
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
        alert('Error al registrar la calificación');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <div className="p-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg">
            <BarChart3 className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Registrar Nueva Calificación</h2>
            <p className="mt-2 text-gray-600">
              Asigna una calificación a un estudiante en un curso específico
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="student" className="block text-sm font-medium text-gray-700">
              Estudiante *
            </label>
            <select
              id="student"
              name="student"
              value={formData.student}
              onChange={handleChange}
              className={`mt-1 text-black block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.student ? 'border-red-300' : 'border-gray-300'
              }`}
            >
              <option value="">Seleccionar estudiante</option>
              {students.map(student => (
                <option key={student.id} value={student.id}>
                  {student.first_name} {student.last_name} ({student.student_id})
                </option>
              ))}
            </select>
            {errors.student && (
              <p className="mt-1 text-sm text-red-600">{errors.student}</p>
            )}
          </div>

          <div>
            <label htmlFor="course" className="block text-sm font-medium text-gray-700">
              Curso *
            </label>
            <select
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
              className={`mt-1 text-black block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.course ? 'border-red-300' : 'border-gray-300'
              }`}
            >
              <option value="">Seleccionar curso</option>
              {courses.map(course => (
                <option key={course.id} value={course.id}>
                  {course.course_code} - {course.course_name}
                </option>
              ))}
            </select>
            {errors.course && (
              <p className="mt-1 text-sm text-red-600">{errors.course}</p>
            )}
          </div>

          <div>
            <label htmlFor="numeric_grade" className="block text-sm font-medium text-gray-700">
              Calificación Numérica *
            </label>
            <input
              type="number"
              id="numeric_grade"
              name="numeric_grade"
              value={formData.numeric_grade}
              onChange={handleChange}
              min="0"
              max="100"
              step="0.1"
              className={`mt-1 text-black block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.numeric_grade ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="85.5"
            />
            {errors.numeric_grade && (
              <p className="mt-1 text-sm text-red-600">{errors.numeric_grade}</p>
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
          <label htmlFor="comments" className="block text-sm font-medium text-gray-700">
            Comentarios
          </label>
          <textarea
            id="comments"
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            rows={3}
            className="mt-1 text-black block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Comentarios adicionales sobre la calificación..."
          />
        </div>

        {/* Vista previa de la calificación */}
        {formData.numeric_grade && !isNaN(parseFloat(formData.numeric_grade)) && (
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Vista previa de la calificación:</h3>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Calificación numérica:</span>
              <span className="font-medium">{formData.numeric_grade}</span>
              <span className="text-sm text-gray-600">Calificación en letra:</span>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                parseFloat(formData.numeric_grade) >= 90 ? 'bg-green-100 text-green-800' :
                parseFloat(formData.numeric_grade) >= 80 ? 'bg-blue-100 text-blue-800' :
                parseFloat(formData.numeric_grade) >= 70 ? 'bg-yellow-100 text-yellow-800' :
                parseFloat(formData.numeric_grade) >= 60 ? 'bg-orange-100 text-orange-800' :
                'bg-red-100 text-red-800'
              }`}>
                {parseFloat(formData.numeric_grade) >= 90 ? 'A' :
                 parseFloat(formData.numeric_grade) >= 80 ? 'B' :
                 parseFloat(formData.numeric_grade) >= 70 ? 'C' :
                 parseFloat(formData.numeric_grade) >= 60 ? 'D' : 'F'}
              </span>
            </div>
          </div>
        )}

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => {
              setFormData({
                student: '',
                course: '',
                numeric_grade: '',
                semester: '',
                academic_year: '',
                comments: '',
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
            {loading ? 'Registrando...' : 'Registrar Calificación'}
          </button>
        </div>
      </form>
    </div>
  );
}

