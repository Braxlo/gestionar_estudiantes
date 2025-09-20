from rest_framework import serializers
from .models import Student, Course, Grade

class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = '__all__'
        read_only_fields = ('enrollment_date',)

class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = '__all__'

class GradeSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.__str__', read_only=True)
    course_name = serializers.CharField(source='course.__str__', read_only=True)
    
    class Meta:
        model = Grade
        fields = '__all__'
        read_only_fields = ('letter_grade', 'date_recorded')

class StudentDetailSerializer(serializers.ModelSerializer):
    grades = GradeSerializer(many=True, read_only=True)
    
    class Meta:
        model = Student
        fields = '__all__'
        read_only_fields = ('enrollment_date',)

class CourseDetailSerializer(serializers.ModelSerializer):
    grades = GradeSerializer(many=True, read_only=True)
    
    class Meta:
        model = Course
        fields = '__all__'

