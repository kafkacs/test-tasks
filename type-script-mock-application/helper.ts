export function getItemById<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find(item => item.id === id);
}

export function student_avg(grades: number[]):number {
    return grades.reduce((sum, grade) => sum + grade, 0) / grades.length;
}