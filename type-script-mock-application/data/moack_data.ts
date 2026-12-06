import { CourseI } from "../interfaces/course.interface";
import { StudentI } from "../interfaces/student";
import { TeacherI } from "../interfaces/teacher";

export const students: StudentI[] = [
  { id: 1, name: "Ahmad",  age: 20, grades: [85, 90, 75],  courses_ids: [1, 2] },
  { id: 2, name: "Sara",   age: 21, grades: [100, 95, 90], courses_ids: [1, 3] },
  { id: 3, name: "Omar",   age: 19, grades: [40, 45, 35],  courses_ids: [2] },
  { id: 4, name: "Salam",  age: 22, grades: [70, 65, 80],  courses_ids: [1, 2, 3] },
  { id: 5, name: "Ghassan", age: 20, grades: [30, 50, 45],  courses_ids: [3] },
];

export const teachers: TeacherI[] = [
  { id: 101, name: "Dr. ahmad",   age: 40, subject: "Math" },
  { id: 102, name: "Dr. diab", age: 60, subject: "CS101" },
];

export const courses: CourseI[] = [
  { id: 1, course_name: "Algebra",     teacher_id: 101, students_ids: [1, 2, 4] },
  { id: 2, course_name: "Mechanics",   teacher_id: 102, students_ids: [1, 3, 4] },
  { id: 3, course_name: "Programming", teacher_id: 101, students_ids: [2, 4, 5] },
];