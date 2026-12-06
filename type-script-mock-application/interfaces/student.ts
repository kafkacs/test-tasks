import { PersonI } from "./person.interface";

export interface StudentI extends PersonI {
    grades: number[];
    courses_ids: number[];
}