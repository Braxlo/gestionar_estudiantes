'use client';

import { useState, useEffect } from 'react';
import { Student, Course, Grade } from '@/types';
import { studentApi, courseApi, gradeApi } from '@/services/api';
import StudentForm from '@/components/StudentForm';
import CourseForm from '@/components/CourseForm';
import GradesForm from '@/components/GradesForm';
import StudentsList from '@/components/StudentsList';
import CoursesList from '@/components/CoursesList';
import GradesList from '@/components/GradesList';
import { Users, BookOpen, GraduationCap, BarChart3, Plus } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'students' | 'courses' | 'grades' | 'student-form' | 'course-form' | 'grades-form'>('students');
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [grades, setGrades] = useState<Grade[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [studentsData, coursesData, gradesData] = await Promise.all([
        studentApi.getAll(),
        courseApi.getAll(),
        gradeApi.getAll(),
      ]);
      setStudents(studentsData);
      setCourses(coursesData);
      setGrades(gradesData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'students', label: 'Estudiantes', icon: Users },
    { id: 'courses', label: 'Cursos', icon: BookOpen },
    { id: 'grades', label: 'Calificaciones', icon: GraduationCap },
    { id: 'student-form', label: 'Registrar Estudiante', icon: Plus },
    { id: 'course-form', label: 'Registrar Curso', icon: Plus },
    { id: 'grades-form', label: 'Registrar Calificaciones', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header mejorado */}
      <div className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Sistema de Gestión Académica
                </h1>
                <p className="mt-2 text-lg text-gray-600">
                  Administra estudiantes, cursos y calificaciones de manera eficiente
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs mejorada */}
        <div className="mb-8">
          <nav className="flex space-x-1 bg-white p-2 rounded-xl shadow-lg border border-gray-200" aria-label="Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-3 py-3 px-6 rounded-lg font-medium text-sm transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg transform scale-105'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content mejorado */}
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-200">
          <div className="p-8">
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="relative">
                  <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200"></div>
                  <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent absolute top-0 left-0"></div>
                </div>
                <p className="ml-4 text-lg text-gray-600">Cargando datos...</p>
              </div>
            ) : (
              <>
                {activeTab === 'students' && (
                  <StudentsList 
                    students={students} 
                    courses={courses}
                    onRefresh={loadData}
                    onAddNew={() => setActiveTab('student-form')}
                  />
                )}
                {activeTab === 'courses' && (
                  <CoursesList 
                    courses={courses} 
                    onRefresh={loadData}
                    onAddNew={() => setActiveTab('course-form')}
                  />
                )}
                {activeTab === 'grades' && (
                  <GradesList 
                    grades={grades} 
                    students={students}
                    courses={courses}
                    onRefresh={loadData}
                  />
                )}
                {activeTab === 'student-form' && (
                  <StudentForm 
                    onSuccess={loadData}
                  />
                )}
                {activeTab === 'course-form' && (
                  <CourseForm 
                    onSuccess={loadData}
                  />
                )}
                {activeTab === 'grades-form' && (
                  <GradesForm 
                    students={students}
                    courses={courses}
                    onSuccess={loadData}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}