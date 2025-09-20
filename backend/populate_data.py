import os
import django
from datetime import date, datetime

# Configurar Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'student_management.settings')
django.setup()

from students.models import Student, Course, Grade

def create_sample_data():
    # Crear estudiantes
    students_data = [
        {
            'student_id': 'STU001',
            'first_name': 'Juan',
            'last_name': 'Pérez',
            'email': 'juan.perez@email.com',
            'phone': '555-0001',
            'date_of_birth': date(2000, 5, 15),
        },
        {
            'student_id': 'STU002',
            'first_name': 'María',
            'last_name': 'García',
            'email': 'maria.garcia@email.com',
            'phone': '555-0002',
            'date_of_birth': date(1999, 8, 22),
        },
        {
            'student_id': 'STU003',
            'first_name': 'Carlos',
            'last_name': 'López',
            'email': 'carlos.lopez@email.com',
            'phone': '555-0003',
            'date_of_birth': date(2001, 3, 10),
        },
        {
            'student_id': 'STU004',
            'first_name': 'Ana',
            'last_name': 'Martínez',
            'email': 'ana.martinez@email.com',
            'phone': '555-0004',
            'date_of_birth': date(2000, 11, 5),
        },
        {
            'student_id': 'STU005',
            'first_name': 'Luis',
            'last_name': 'Rodríguez',
            'email': 'luis.rodriguez@email.com',
            'phone': '555-0005',
            'date_of_birth': date(1999, 7, 18),
        }
    ]
    
    # Crear cursos
    courses_data = [
        {
            'course_code': 'MAT101',
            'course_name': 'Matemáticas Básicas',
            'description': 'Curso introductorio de matemáticas',
            'credits': 4,
            'instructor': 'Dr. Roberto Silva',
            'semester': 'Primavera 2024',
            'academic_year': '2024',
        },
        {
            'course_code': 'FIS101',
            'course_name': 'Física General',
            'description': 'Fundamentos de física',
            'credits': 3,
            'instructor': 'Dra. Elena Vargas',
            'semester': 'Primavera 2024',
            'academic_year': '2024',
        },
        {
            'course_code': 'QUI101',
            'course_name': 'Química General',
            'description': 'Principios básicos de química',
            'credits': 3,
            'instructor': 'Dr. Miguel Torres',
            'semester': 'Primavera 2024',
            'academic_year': '2024',
        },
        {
            'course_code': 'PRO101',
            'course_name': 'Programación I',
            'description': 'Introducción a la programación',
            'credits': 4,
            'instructor': 'Ing. Patricia Morales',
            'semester': 'Primavera 2024',
            'academic_year': '2024',
        },
        {
            'course_code': 'ING101',
            'course_name': 'Inglés Técnico',
            'description': 'Inglés para propósitos académicos',
            'credits': 2,
            'instructor': 'Prof. Sarah Johnson',
            'semester': 'Primavera 2024',
            'academic_year': '2024',
        }
    ]
    
    # Crear estudiantes
    students = []
    for student_data in students_data:
        student, created = Student.objects.get_or_create(
            student_id=student_data['student_id'],
            defaults=student_data
        )
        students.append(student)
        if created:
            print(f"Estudiante creado: {student}")
    
    # Crear cursos
    courses = []
    for course_data in courses_data:
        course, created = Course.objects.get_or_create(
            course_code=course_data['course_code'],
            defaults=course_data
        )
        courses.append(course)
        if created:
            print(f"Curso creado: {course}")
    
    # Crear calificaciones
    grades_data = [
        # Juan Pérez
        {'student': students[0], 'course': courses[0], 'numeric_grade': 85.5, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        {'student': students[0], 'course': courses[1], 'numeric_grade': 92.0, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        {'student': students[0], 'course': courses[3], 'numeric_grade': 78.5, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        
        # María García
        {'student': students[1], 'course': courses[0], 'numeric_grade': 95.0, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        {'student': students[1], 'course': courses[1], 'numeric_grade': 88.5, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        {'student': students[1], 'course': courses[2], 'numeric_grade': 91.0, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        {'student': students[1], 'course': courses[4], 'numeric_grade': 87.5, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        
        # Carlos López
        {'student': students[2], 'course': courses[0], 'numeric_grade': 72.0, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        {'student': students[2], 'course': courses[3], 'numeric_grade': 89.0, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        {'student': students[2], 'course': courses[4], 'numeric_grade': 76.5, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        
        # Ana Martínez
        {'student': students[3], 'course': courses[1], 'numeric_grade': 94.5, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        {'student': students[3], 'course': courses[2], 'numeric_grade': 86.0, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        {'student': students[3], 'course': courses[3], 'numeric_grade': 93.5, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        
        # Luis Rodríguez
        {'student': students[4], 'course': courses[0], 'numeric_grade': 81.0, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        {'student': students[4], 'course': courses[1], 'numeric_grade': 77.5, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        {'student': students[4], 'course': courses[2], 'numeric_grade': 83.0, 'semester': 'Primavera 2024', 'academic_year': '2024'},
        {'student': students[4], 'course': courses[4], 'numeric_grade': 90.0, 'semester': 'Primavera 2024', 'academic_year': '2024'},
    ]
    
    for grade_data in grades_data:
        grade, created = Grade.objects.get_or_create(
            student=grade_data['student'],
            course=grade_data['course'],
            semester=grade_data['semester'],
            academic_year=grade_data['academic_year'],
            defaults=grade_data
        )
        if created:
            print(f"Calificación creada: {grade}")
    
    print("\n¡Datos de ejemplo creados exitosamente!")
    print(f"Estudiantes: {Student.objects.count()}")
    print(f"Cursos: {Course.objects.count()}")
    print(f"Calificaciones: {Grade.objects.count()}")

if __name__ == '__main__':
    create_sample_data()

