from django.contrib import admin
from .models import Student, Course, Grade

@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ('student_id', 'first_name', 'last_name', 'email', 'is_active', 'enrollment_date')
    list_filter = ('is_active', 'enrollment_date')
    search_fields = ('student_id', 'first_name', 'last_name', 'email')
    ordering = ('last_name', 'first_name')

@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ('course_code', 'course_name', 'instructor', 'credits', 'semester', 'academic_year', 'is_active')
    list_filter = ('is_active', 'semester', 'academic_year')
    search_fields = ('course_code', 'course_name', 'instructor')
    ordering = ('course_code',)

@admin.register(Grade)
class GradeAdmin(admin.ModelAdmin):
    list_display = ('student', 'course', 'numeric_grade', 'letter_grade', 'semester', 'academic_year', 'date_recorded')
    list_filter = ('letter_grade', 'semester', 'academic_year', 'date_recorded')
    search_fields = ('student__first_name', 'student__last_name', 'course__course_name')
    ordering = ('-date_recorded',)