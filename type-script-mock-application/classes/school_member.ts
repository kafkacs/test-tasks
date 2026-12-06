export class SchoolMember {
    constructor(public id: number, public name: string, public age: number) {}

    displayInfo(): void {
        console.log(`ID: ${this.id}, Name: ${this.name}, Age: ${this.age}`);
    }
}