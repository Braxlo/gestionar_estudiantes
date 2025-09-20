from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator

class Student(models.Model):
    student_id = models.CharField(max_length=20, unique=True, verbose_name="ID del Estudiante")
    first_name = models.CharField(max_length=100, verbose_name="Nombre")
    last_name = models.CharField(max_length=100, verbose_name="Apellido")
    email = models.EmailField(unique=True, verbose_name="Email")
    phone = models.CharField(max_length=15, blank=True, verbose_name="Teléfono")
    date_of_birth = models.DateField(verbose_name="Fecha de Nacimiento")
    enrollment_date = models.DateField(auto_now_add=True, verbose_name="Fecha de Matrícula")
    is_active = models.BooleanField(default=True, verbose_name="Activo")
    
    class Meta:
        verbose_name = "Estudiante"
        verbose_name_plural = "Estudiantes"
        ordering = ['last_name', 'first_name']
    
    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.student_id})"

class Course(models.Model):
    course_code = models.CharField(max_length=10, unique=True, verbose_name="Código del Curso")
    course_name = models.CharField(max_length=200, verbose_name="Nombre del Curso")
    description = models.TextField(blank=True, verbose_name="Descripción")
    credits = models.PositiveIntegerField(verbose_name="Créditos")
    instructor = models.CharField(max_length=200, verbose_name="Instructor")
    semester = models.CharField(max_length=20, verbose_name="Semestre")
    academic_year = models.CharField(max_length=10, verbose_name="Año Académico")
    is_active = models.BooleanField(default=True, verbose_name="Activo")
    
    class Meta:
        verbose_name = "Curso"
        verbose_name_plural = "Cursos"
        ordering = ['course_code']
    
    def __str__(self):
        return f"{self.course_code} - {self.course_name}"

class Grade(models.Model):
    GRADE_CHOICES = [
        ('A', 'A (Excelente)'),
        ('B', 'B (Bueno)'),
        ('C', 'C (Regular)'),
        ('D', 'D (Deficiente)'),
        ('F', 'F (Reprobado)'),
    ]
    
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='grades', verbose_name="Estudiante")
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='grades', verbose_name="Curso")
    numeric_grade = models.DecimalField(
        max_digits=5, 
        decimal_places=2, 
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        verbose_name="Calificación Numérica"
    )
    letter_grade = models.CharField(max_length=1, choices=GRADE_CHOICES, verbose_name="Calificación Letra")
    semester = models.CharField(max_length=20, verbose_name="Semestre")
    academic_year = models.CharField(max_length=10, verbose_name="Año Académico")
    date_recorded = models.DateTimeField(auto_now_add=True, verbose_name="Fecha de Registro")
    comments = models.TextField(blank=True, verbose_name="Comentarios")
    
    class Meta:
        verbose_name = "Calificación"
        verbose_name_plural = "Calificaciones"
        unique_together = ['student', 'course', 'semester', 'academic_year']
        ordering = ['-date_recorded']
    
    def __str__(self):
        return f"{self.student.first_name} {self.student.last_name} - {self.course.course_name}: {self.numeric_grade}"
    
    def save(self, *args, **kwargs):
        # Auto-calcular la calificación en letra basada en la numérica
        if self.numeric_grade >= 90:
            self.letter_grade = 'A'
        elif self.numeric_grade >= 80:
            self.letter_grade = 'B'
        elif self.numeric_grade >= 70:
            self.letter_grade = 'C'
        elif self.numeric_grade >= 60:
            self.letter_grade = 'D'
        else:
            self.letter_grade = 'F'
        super().save(*args, **kwargs)
