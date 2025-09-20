import axios from 'axios';
import { Student, Course, Grade, StudentDetail, CourseDetail } from '@/types';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Student API
export const studentApi = {
  getAll: async (): Promise<Student[]> => {
    const response = await api.get('/students/');
    return response.data.results || response.data;
  },

  getById: async (id: number): Promise<StudentDetail> => {
    const response = await api.get(`/students/${id}/`);
    return response.data;
  },

  create: async (student: Omit<Student, 'id' | 'enrollment_date'>): Promise<Student> => {
    const response = await api.post('/students/', student);
    return response.data;
  },

  update: async (id: number, student: Partial<Student>): Promise<Student> => {
    const response = await api.put(`/students/${id}/`, student);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/students/${id}/`);
  },

  search: async (query: string): Promise<Student[]> => {
    const response = await api.get(`/students/search/?q=${encodeURIComponent(query)}`);
    return response.data.results || response.data;
  },

  getGrades: async (id: number): Promise<Grade[]> => {
    const response = await api.get(`/students/${id}/grades/`);
    return response.data.results || response.data;
  },
};

// Course API
export const courseApi = {
  getAll: async (): Promise<Course[]> => {
    const response = await api.get('/courses/');
    return response.data.results || response.data;
  },

  getById: async (id: number): Promise<CourseDetail> => {
    const response = await api.get(`/courses/${id}/`);
    return response.data;
  },

  create: async (course: Omit<Course, 'id'>): Promise<Course> => {
    const response = await api.post('/courses/', course);
    return response.data;
  },

  update: async (id: number, course: Partial<Course>): Promise<Course> => {
    const response = await api.put(`/courses/${id}/`, course);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/courses/${id}/`);
  },

  search: async (query: string): Promise<Course[]> => {
    const response = await api.get(`/courses/search/?q=${encodeURIComponent(query)}`);
    return response.data.results || response.data;
  },

  getGrades: async (id: number): Promise<Grade[]> => {
    const response = await api.get(`/courses/${id}/grades/`);
    return response.data.results || response.data;
  },
};

// Grade API
export const gradeApi = {
  getAll: async (): Promise<Grade[]> => {
    const response = await api.get('/grades/');
    return response.data.results || response.data;
  },

  getById: async (id: number): Promise<Grade> => {
    const response = await api.get(`/grades/${id}/`);
    return response.data;
  },

  create: async (grade: Omit<Grade, 'id' | 'date_recorded'>): Promise<Grade> => {
    const response = await api.post('/grades/', grade);
    return response.data;
  },

  update: async (id: number, grade: Partial<Grade>): Promise<Grade> => {
    const response = await api.put(`/grades/${id}/`, grade);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/grades/${id}/`);
  },

  getByStudent: async (studentId: string): Promise<Grade[]> => {
    const response = await api.get(`/grades/by_student/?student_id=${studentId}`);
    return response.data.results || response.data;
  },

  getByCourse: async (courseCode: string): Promise<Grade[]> => {
    const response = await api.get(`/grades/by_course/?course_code=${courseCode}`);
    return response.data.results || response.data;
  },

  getBySemester: async (semester?: string, academicYear?: string): Promise<Grade[]> => {
    const params = new URLSearchParams();
    if (semester) params.append('semester', semester);
    if (academicYear) params.append('academic_year', academicYear);
    
    const response = await api.get(`/grades/by_semester/?${params.toString()}`);
    return response.data.results || response.data;
  },
};

