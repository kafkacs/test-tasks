import { SchoolMember } from "./school_member";

export class StudentClass extends SchoolMember {
    constructor(id: number, name: string, age: number, private grades: string[], private courses_ids: string[]) {
        super(id, name, age);
    }

    displayInfo(): void {
        super.displayInfo();
        console.log(`Grades: ${this.grades.join(", ")}`);
        console.log(`Average: ${this.student_average()}`);
        console.log(`Courses IDs: ${this.courses_ids.join(", ")}`);
    }

    student_average(): number {

        if (this.grades.length === 0) {
            return 0;
        }

        const sum = this.grades.map(Number).reduce((total, current) => total + current, 0);
        return sum / this.grades.length;
    }

    public set_grades(grades: string[]): void {
        
        if (grades.length === 0) {
            console.error("Grades array cannot be empty.");
            return;
        }

        this.grades = grades;
    }
}