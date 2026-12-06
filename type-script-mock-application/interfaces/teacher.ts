import { PersonI } from "./person.interface";

export interface TeacherI extends PersonI {
    subject: string;
}