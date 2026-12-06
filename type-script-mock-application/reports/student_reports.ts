import { student_avg } from "../helper";
import { StudentI } from "../interfaces/student";

export function print_average_from_students(students:StudentI[]): void {
    
    if (students.length === 0) {
        console.error("No students available");
        return undefined;
    }
    
    console.log("--- Average grade of each student ---");

    students.forEach(student => {
        const average = student_avg(student.grades);
        console.log(`Student: ${student.name}, Average Grade: ${average}`);
    });
}

export function get_top_student(students:StudentI[]): StudentI | undefined {

    if (students.length === 0) {
        console.error("No students available");
        return undefined;
    }

    let topStudent = students[0];
    let highestAverage = topStudent.grades.reduce((sum: number, grade: number) => sum + grade, 0) / topStudent.grades.length;

    students.forEach(student => {
        const average = student_avg(student.grades);
        if (average > highestAverage) {
            highestAverage = average;
            topStudent = student;
        }
    });

    return topStudent;
}

export function print_passed_students(students:StudentI[]): void {
    
    if (students.length === 0) {
        console.error("No students available");
        return undefined;
    }

    console.log("--- Students who passed ---");

    students.forEach(student => {
        const average = student_avg(student.grades);
        if (average >= 60) {
            console.log(`Student: ${student.name}, Average Grade: ${average}`);
        }
    });
}

export function print_failed_students(students:StudentI[]): void {
    
    if (students.length === 0) {
        console.error("No students available");
        return undefined;
    }

    console.log("--- Students who failed ---");

    students.forEach(student => {
        const average = student_avg(student.grades);
        if (average < 60) {
            console.log(`Student: ${student.name}, Average Grade: ${average}`);
        }
    });
}
