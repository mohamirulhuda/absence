export type AttendanceStatus = 'h' | 's' | 'i' | 'a';

export interface Teachers {
    id: number;
    firstName: string;
    lastName: string;
}

export interface Students {
  id: number;
  firstName: string;
  lastName: string;
  attendance: string;
  email: string;
}

export interface StudentsRow {
    student_id: number;
    name: string;
    status: AttendanceStatus;
}

export interface TodaySchedule {
    class: string;
    subject: string;
    period: number;
    date: string;
    students: Students[];
}

export interface ApiError {
  message: string;
  status: number;
}