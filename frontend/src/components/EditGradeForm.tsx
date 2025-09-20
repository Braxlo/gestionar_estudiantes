'use client';

import { useState, useEffect } from 'react';
import { Grade, Student, Course } from '@/types';
import { gradeApi } from '@/services/api';
import { Save, X, ArrowLeft } from 'lucide-react';

interface EditGradeFormProps {
  grade: Grade;
  students: Student[];
  courses: Course[];
  onSuccess: () => void;
  onCancel: () => void;
}

export default function EditGradeForm({ grade, students, courses, onSuccess, onCancel }: EditGradeFormProps) {
  const [formData, setFormData] = useState({
    student: grade.student.toString(),
    course: grade.course.toString(),
    numeric_grade: grade.numeric_grade.toString(),
    semester: grade.semester,
    academic_year: grade.academic_year,
    comments: grade.comments,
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
      await gradeApi.update(grade.id, {
        student: parseInt(formData.student),
        course: parseInt(formData.course),
        numeric_grade: parseFloat(formData.numeric_grade),
        semester: formData.semester,
        academic_year: formData.academic_year,
        comments: formData.comments,
      });
      onSuccess();
      alert('Calificación actualizada exitosamente');
    } catch (error: any) {
      console.error('Error updating grade:', error);
      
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
        alert('Error al actualizar la calificación');
      }
    } finally {
      setLoading(false);
    }
  };

  const getStudentName = (studentId: number) => {
    const student = students.find(s => s.id === studentId);
    return student ? `${student.first_name} ${student.last_name}` : 'N/A';
  };

  const getCourseName = (courseId: number) => {
    const course = courses.find(c => c.id === courseId);
    return course ? course.course_name : 'N/A';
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
            <h2 className="text-3xl font-bold text-gray-900">Editar Calificación</h2>
            <p className="mt-2 text-gray-600">
              Modifica la calificación de {getStudentName(grade.student)} en {getCourseName(grade.course)}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <label htmlFor="student" className="block text-sm font-semibold text-gray-700 mb-2">
                Estudiante *
              </label>
              <select
                id="student"
                name="student"
                value={formData.student}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.student ? 'border-red-300 bg-red-50' : 'border-gray-300'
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
                <p className="mt-2 text-sm text-red-600">{errors.student}</p>
              )}
            </div>

            <div>
              <label htmlFor="course" className="block text-sm font-semibold text-gray-700 mb-2">
                Curso *
              </label>
              <select
                id="course"
                name="course"
                value={formData.course}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.course ? 'border-red-300 bg-red-50' : 'border-gray-300'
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
                <p className="mt-2 text-sm text-red-600">{errors.course}</p>
              )}
            </div>

            <div>
              <label htmlFor="numeric_grade" className="block text-sm font-semibold text-gray-700 mb-2">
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
                className={`w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.numeric_grade ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="85.5"
              />
              {errors.numeric_grade && (
                <p className="mt-2 text-sm text-red-600">{errors.numeric_grade}</p>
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
          </div>
        </div>

        <div>
          <label htmlFor="comments" className="block text-sm font-semibold text-gray-700 mb-2">
            Comentarios
          </label>
          <textarea
            id="comments"
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Comentarios adicionales sobre la calificación..."
          />
        </div>

        {/* Vista previa de la calificación */}
        {formData.numeric_grade && !isNaN(parseFloat(formData.numeric_grade)) && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Vista previa de la calificación:</h3>
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <span className="text-sm text-gray-600">Calificación numérica</span>
                <p className="text-2xl font-bold text-gray-900">{formData.numeric_grade}</p>
              </div>
              <div className="text-center">
                <span className="text-sm text-gray-600">Calificación en letra</span>
                <span className={`inline-flex px-4 py-2 text-lg font-bold rounded-full ${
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
          </div>
        )}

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
