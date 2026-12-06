import { SchoolMember } from "./school_member";

export class TeacherClass extends SchoolMember {
    constructor(id: number, name: string, age: number, private subject: string) {
        super(id, name, age);
    }

    displayInfo(): void {
        super.displayInfo();
        console.log(`Subject: ${this.subject}`);
    }

}