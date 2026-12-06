// import { StudentI } from "../interfaces/student";


// export function find_student_by_id(students:StudentI[], id:number): StudentI | undefined {
//     return students.find(student => student.id === id);
// }





// // ----------------------------------------------------------
// import { Student } from "../interfaces/student";
// import { students } from "../data/moack_data";
// import { calculateAverageGrade, validateAge, validateGrades } from "../helper";

// /** Return the matching student, or undefined. */
// export function findStudent(id: number): Student | undefined {
//   return students.find((student) => student.id === id);
// }

// /** Add a student. Rejects duplicate IDs, negative ages and invalid grades. */
// export function addStudent(student: Student): void {
//   validateAge(student.age);
//   validateGrades(student.grades);
//   if (findStudent(student.id) !== undefined) {
//     throw new Error(`Student with ID ${student.id} already exists!`);
//   }
//   students.push(student);
// }

// /** Remove a student. Checks that the student exists first. */
// export function removeStudent(id: number): void {
//   const index = students.findIndex((student) => student.id === id);
//   if (index === -1) {
//     throw new Error(`Student with ID ${id} not found!`);
//   }
//   students.splice(index, 1);
// }

// /** Student with the highest average, or undefined if the list is empty. */
// export function getTopStudent(list: Student[] = students): Student | undefined {
//   if (list.length === 0) return undefined;
//   return list.reduce((best, current) =>
//     calculateAverageGrade(current.grades) > calculateAverageGrade(best.grades) ? current : best
//   );
// }

// /** Replace a student's grades. Checks existence and grade range first. */
// export function updateStudentGrades(id: number, newGrades: number[]): void {
//   const student = findStudent(id);
//   if (student === undefined) {
//     throw new Error(`Student with ID ${id} not found!`);
//   }
//   validateGrades(newGrades);
//   student.grades = [...newGrades];
// }
