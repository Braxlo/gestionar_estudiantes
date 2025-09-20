'use client';

import { useState } from 'react';
import { Course } from '@/types';
import { courseApi } from '@/services/api';
import { Search, Edit, Trash2, Eye, Plus } from 'lucide-react';
import EditCourseForm from './EditCourseForm';

interface CoursesListProps {
  courses: Course[];
  onRefresh: () => void;
  onAddNew?: () => void;
}

export default function CoursesList({ courses, onRefresh, onAddNew }: CoursesListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(false);

  const filteredCourses = courses.filter(course =>
    course.course_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.course_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este curso?')) {
      try {
        setLoading(true);
        await courseApi.delete(id);
        onRefresh();
      } catch (error) {
        console.error('Error deleting course:', error);
        alert('Error al eliminar el curso');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleViewDetails = async (course: Course) => {
    try {
      setLoading(true);
      const courseDetail = await courseApi.getById(course.id);
      setSelectedCourse(courseDetail);
      setShowModal(true);
    } catch (error) {
      console.error('Error loading course details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (course: Course) => {
    setEditingCourse(course);
  };

  const handleEditSuccess = () => {
    setEditingCourse(null);
    onRefresh();
  };

  const handleEditCancel = () => {
    setEditingCourse(null);
  };

  if (editingCourse) {
    return (
      <EditCourseForm
        course={editingCourse}
        onSuccess={handleEditSuccess}
        onCancel={handleEditCancel}
      />
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Lista de Cursos</h2>
        <div className="flex items-center space-x-4">
          {onAddNew && (
            <button
              onClick={onAddNew}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Agregar Curso</span>
            </button>
          )}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Buscar cursos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Código
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Nombre del Curso
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Instructor
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Créditos
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Semestre
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Estado
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredCourses.map((course) => (
              <tr key={course.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {course.course_code}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {course.course_name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {course.instructor}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {course.credits}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {course.semester}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    course.is_active 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {course.is_active ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                     <button
                       onClick={() => handleViewDetails(course)}
                       className="text-blue-600 hover:text-blue-900 p-2 hover:bg-blue-100 rounded-lg transition-colors"
                       title="Ver detalles"
                     >
                       <Eye className="h-4 w-4" />
                     </button>
                     <button
                       onClick={() => handleEdit(course)}
                       className="text-green-600 hover:text-green-900 p-2 hover:bg-green-100 rounded-lg transition-colors"
                       title="Editar"
                     >
                       <Edit className="h-4 w-4" />
                     </button>
                     <button
                       onClick={() => handleDelete(course.id)}
                       className="text-red-600 hover:text-red-900 p-2 hover:bg-red-100 rounded-lg transition-colors"
                       title="Eliminar"
                       disabled={loading}
                     >
                       <Trash2 className="h-4 w-4" />
                     </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No se encontraron cursos</p>
        </div>
      )}

      {/* Modal de detalles del curso */}
      {showModal && selectedCourse && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Detalles del Curso
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="sr-only">Cerrar</span>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Código del Curso</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedCourse.course_code}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Nombre del Curso</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedCourse.course_name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Instructor</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedCourse.instructor}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Créditos</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedCourse.credits}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Semestre</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedCourse.semester}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Año Académico</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedCourse.academic_year}</p>
                </div>
              </div>

              {selectedCourse.description && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700">Descripción</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedCourse.description}</p>
                </div>
              )}

              {selectedCourse.grades && selectedCourse.grades.length > 0 && (
                <div>
                  <h4 className="text-md font-medium text-gray-900 mb-3">Calificaciones del Curso</h4>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Estudiante</th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Calificación</th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Semestre</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {selectedCourse.grades.map((grade) => (
                          <tr key={grade.id}>
                            <td className="px-4 py-2 text-sm text-gray-900">{grade.student_name}</td>
                            <td className="px-4 py-2 text-sm text-gray-900">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                grade.numeric_grade >= 90 ? 'bg-green-100 text-green-800' :
                                grade.numeric_grade >= 80 ? 'bg-blue-100 text-blue-800' :
                                grade.numeric_grade >= 70 ? 'bg-yellow-100 text-yellow-800' :
                                grade.numeric_grade >= 60 ? 'bg-orange-100 text-orange-800' :
                                'bg-red-100 text-red-800'
                              }`}>
                                {grade.numeric_grade} ({grade.letter_grade})
                              </span>
                            </td>
                            <td className="px-4 py-2 text-sm text-gray-900">{grade.semester}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

