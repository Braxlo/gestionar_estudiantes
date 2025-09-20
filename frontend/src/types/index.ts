export interface Student {
  id: number;
  student_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  enrollment_date: string;
  is_active: boolean;
}

export interface Course {
  id: number;
  course_code: string;
  course_name: string;
  description: string;
  credits: number;
  instructor: string;
  semester: string;
  academic_year: string;
  is_active: boolean;
}

export interface Grade {
  id: number;
  student: number;
  course: number;
  numeric_grade: number;
  letter_grade: string;
  semester: string;
  academic_year: string;
  date_recorded: string;
  comments: string;
  student_name?: string;
  course_name?: string;
}

export interface StudentDetail extends Student {
  grades: Grade[];
}

export interface CourseDetail extends Course {
  grades: Grade[];
}

