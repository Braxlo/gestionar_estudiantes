from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
from .models import Student, Course, Grade
from .serializers import (
    StudentSerializer, StudentDetailSerializer,
    CourseSerializer, CourseDetailSerializer,
    GradeSerializer
)

class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer
    
    def get_serializer_class(self):
        if self.action == 'retrieve':
            return StudentDetailSerializer
        return StudentSerializer
    
    @action(detail=True, methods=['get'])
    def grades(self, request, pk=None):
        student = self.get_object()
        grades = Grade.objects.filter(student=student)
        serializer = GradeSerializer(grades, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def search(self, request):
        query = request.query_params.get('q', '')
        if query:
            students = Student.objects.filter(
                Q(first_name__icontains=query) |
                Q(last_name__icontains=query) |
                Q(student_id__icontains=query) |
                Q(email__icontains=query)
            )
        else:
            students = Student.objects.all()
        
        serializer = self.get_serializer(students, many=True)
        return Response(serializer.data)

class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    
    def get_serializer_class(self):
        if self.action == 'retrieve':
            return CourseDetailSerializer
        return CourseSerializer
    
    @action(detail=True, methods=['get'])
    def grades(self, request, pk=None):
        course = self.get_object()
        grades = Grade.objects.filter(course=course)
        serializer = GradeSerializer(grades, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def search(self, request):
        query = request.query_params.get('q', '')
        if query:
            courses = Course.objects.filter(
                Q(course_name__icontains=query) |
                Q(course_code__icontains=query) |
                Q(instructor__icontains=query)
            )
        else:
            courses = Course.objects.all()
        
        serializer = self.get_serializer(courses, many=True)
        return Response(serializer.data)

class GradeViewSet(viewsets.ModelViewSet):
    queryset = Grade.objects.all()
    serializer_class = GradeSerializer
    
    @action(detail=False, methods=['get'])
    def by_student(self, request):
        student_id = request.query_params.get('student_id')
        if student_id:
            grades = Grade.objects.filter(student__student_id=student_id)
            serializer = self.get_serializer(grades, many=True)
            return Response(serializer.data)
        return Response({'error': 'student_id parameter required'}, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=False, methods=['get'])
    def by_course(self, request):
        course_code = request.query_params.get('course_code')
        if course_code:
            grades = Grade.objects.filter(course__course_code=course_code)
            serializer = self.get_serializer(grades, many=True)
            return Response(serializer.data)
        return Response({'error': 'course_code parameter required'}, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=False, methods=['get'])
    def by_semester(self, request):
        semester = request.query_params.get('semester')
        academic_year = request.query_params.get('academic_year')
        
        filters = {}
        if semester:
            filters['semester'] = semester
        if academic_year:
            filters['academic_year'] = academic_year
            
        if filters:
            grades = Grade.objects.filter(**filters)
            serializer = self.get_serializer(grades, many=True)
            return Response(serializer.data)
        return Response({'error': 'semester or academic_year parameter required'}, status=status.HTTP_400_BAD_REQUEST)
