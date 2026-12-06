// // =====================================================================
// // Entry point / demo runner
// // Run:  npx tsc && node dist/index.js
// // =====================================================================

// import { Student } from "./interfaces/student";
// import { students, teachers, courses } from "./data/moack_data";
// import { StudentClass } from "./classes/student";
// import { TeacherClass } from "./classes/teacher";
// import { getErrorMessage, getItemById } from "./helper";
// import { addStudent, removeStudent, updateStudentGrades } from "./services/student.service";
// import {
//   addStudentAsync,
//   fetchStudentById,
//   fetchStudents,
//   getStudentAverage,
// } from "./services/student_async.service";
// import {
//   displayAllAverages,
//   displayFailedStudents,
//   displayPassedStudents,
//   displayStudents,
//   displayTopStudent,
//   printStudent,
// } from "./reports/student_reports";

// async function main(): Promise<void> {
//   console.log("===== SCHOOL MANAGEMENT SYSTEM =====");

//   // ---- Async success: fetch all students (try/catch + await) ----
//   console.log("Fetching students from server...");
//   try {
//     const loaded = await fetchStudents();
//     console.log(`Students loaded successfully! (${loaded.length} students)`);
//   } catch (error: unknown) {
//     console.log(`Error: ${getErrorMessage(error)}`);
//   }

//   // ---- Menu ----
//   console.log("1. Add Student");
//   console.log("2. Remove Student");
//   console.log("3. Search Student");
//   console.log("4. Display All Students");
//   console.log("5. Update Student Grades");
//   console.log("6. Display Top Student");
//   console.log("7. Display Passed Students");
//   console.log("8. Display Failed Students");
//   console.log("9. Get Student Average");
//   console.log("");

//   displayStudents();

//   // ---- Search: async success using .then() / .catch() ----
//   console.log("Fetching student...");
//   await fetchStudentById(1)
//     .then((student) => {
//       console.log("Student found successfully!");
//       printStudent(student);
//     })
//     .catch((error: unknown) => {
//       console.log(`Error: ${getErrorMessage(error)}`);
//     });

//   // ---- Reports ----
//   displayAllAverages();
//   displayTopStudent();
//   displayPassedStudents();
//   displayFailedStudents();

//   // ---- Async average: success (try/catch) ----
//   try {
//     const average = await getStudentAverage(2);
//     console.log(`Average of student 2: ${average}`);
//   } catch (error: unknown) {
//     console.log(`Error: ${getErrorMessage(error)}`);
//   }

//   // ---- Async FAILURE: student ID 10 does not exist ----
//   try {
//     await getStudentAverage(10);
//   } catch (error: unknown) {
//     console.log(`Error: ${getErrorMessage(error)}`);
//   }

//   // ---- Add student asynchronously: success ----
//   const newStudent: Student = { id: 6, name: "Hana", age: 18, grades: [88, 92, 79], courseIds: [1] };
//   await addStudentAsync(newStudent)
//     .then((message) => console.log(message))
//     .catch((error: unknown) => console.log(`Error: ${getErrorMessage(error)}`));

//   // ---- Async FAILURE: duplicate ID ----
//   await addStudentAsync({ id: 1, name: "Duplicate", age: 20, grades: [60], courseIds: [] })
//     .then((message) => console.log(message))
//     .catch((error: unknown) => console.log(`Error: ${getErrorMessage(error)}`));

//   // ---- Validation tests (sync functions) ----
//   console.log("--- Validation tests ---");
//   const attempts: Array<{ label: string; action: () => void }> = [
//     { label: "Update grades of student 3", action: () => updateStudentGrades(3, [60, 65, 70]) },
//     { label: "Update grades of missing student 99", action: () => updateStudentGrades(99, [50]) },
//     { label: "Update with grade 150", action: () => updateStudentGrades(1, [150]) },
//     { label: "Add student with age -5", action: () => addStudent({ id: 7, name: "Neg", age: -5, grades: [50], courseIds: [] }) },
//     { label: "Add student with duplicate ID 1", action: () => addStudent({ id: 1, name: "Dup", age: 20, grades: [50], courseIds: [] }) },
//     { label: "Remove student 6", action: () => removeStudent(6) },
//     { label: "Remove missing student 99", action: () => removeStudent(99) },
//   ];
//   for (const { label, action } of attempts) {
//     try {
//       action();
//       console.log(`OK    - ${label}`);
//     } catch (error: unknown) {
//       console.log(`FAIL  - ${label}: ${getErrorMessage(error)}`);
//     }
//   }

//   // ---- Generics: one function, three different types ----
//   console.log("--- Generic getItemById ---");
//   console.log("Student 2:", getItemById(students, 2)?.name);
//   console.log("Teacher 101:", getItemById(teachers, 101)?.name);
//   console.log("Course 3:", getItemById(courses, 3)?.courseName);
//   console.log("Student 99:", getItemById(students, 99)); // undefined

//   // ---- Classes: inheritance and overridden displayInfo ----
//   console.log("--- Class demo ---");
//   const studentObj = new StudentClass(10, "Zaid", 20, [80, 90], [1, 2]);
//   const teacherObj = new TeacherClass(103, "Ms. Dina", 38, "Chemistry");
//   studentObj.displayInfo();
//   teacherObj.displayInfo();
//   try {
//     new StudentClass(11, "Bad", -3, [50], []); // invalid age
//   } catch (error: unknown) {
//     console.log(`Error: ${getErrorMessage(error)}`);
//   }
// }

// // Catch anything unexpected so no rejection goes unhandled
// main().catch((error: unknown) => {
//   console.error(`Unexpected error: ${getErrorMessage(error)}`);
// });
