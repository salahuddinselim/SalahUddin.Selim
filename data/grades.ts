export interface TermGrade {
  term: string
  short: string
  cgpa: number
  gpa: number
  /** Read off the line in the source chart, which prints no label here. */
  gpaEstimated?: boolean
}

// Source: the UIU student portal's CGPA/GPA chart.
export const termGrades: TermGrade[] = [
  { term: "Fall 2022", short: "Fall 22", cgpa: 3.3, gpa: 3.3 },
  { term: "Spring 2023", short: "Spr 23", cgpa: 3.42, gpa: 2.85 },
  { term: "Summer 2023", short: "Sum 23", cgpa: 3.58, gpa: 3.45 },
  { term: "Fall 2023", short: "Fall 23", cgpa: 3.53, gpa: 3.23 },
  { term: "Spring 2024", short: "Spr 24", cgpa: 3.57, gpa: 3.73 },
  { term: "Summer 2024", short: "Sum 24", cgpa: 3.62, gpa: 3.82 },
  { term: "Fall 2024", short: "Fall 24", cgpa: 3.67, gpa: 3.83 },
  { term: "Spring 2025", short: "Spr 25", cgpa: 3.69, gpa: 3.81 },
  { term: "Summer 2025", short: "Sum 25", cgpa: 3.71, gpa: 3.86 },
  { term: "Fall 2025", short: "Fall 25", cgpa: 3.75, gpa: 4.0, gpaEstimated: true },
  { term: "Spring 2026", short: "Spr 26", cgpa: 3.78, gpa: 3.97, gpaEstimated: true },
  { term: "Summer 2026", short: "Sum 26", cgpa: 3.79, gpa: 3.93, gpaEstimated: true },
]
