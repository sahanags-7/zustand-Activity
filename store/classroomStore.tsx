import { create } from "zustand";

// domain models
interface Classroom {
  id: number;
  name: string;
  capacity: number;
}

interface Student {
  id: number;
  name: string;
  classroomId: number;
  present: boolean;
}

interface ClassroomState {
  classrooms: Classroom[];
  students: Student[];
  selectedClassroomId: number;

  selectClassroom: (id: number) => void;
  addStudent: (name: string) => void;
  removeStudent: (id: number) => void;
  moveStudent: (studentId: number, newClassroomId: number) => void;
  toggleAttendance: (id: number) => void;

  getTotalStudents: () => number;
  getStudentsByClassroom: (classroomId: number) => Student[];
}

export const useClassroomStore = create<ClassroomState>((set, get) => ({
  // classrooms
  classrooms: [
    { id: 1, name: "Class A", capacity: 5 },
    { id: 2, name: "Class B", capacity: 5 },
  ],

  // students
  students: [
    { id: 1, name: "Sahana", classroomId: 1, present: true },
    { id: 2, name: "Rahul", classroomId: 2, present: false },
  ],

  selectedClassroomId: 1,

  // select classroom
  selectClassroom: (id: number) => set({ selectedClassroomId: id }),

  // add student
  addStudent: (name: string) =>
    set((state) => {
      const classroomId = state.selectedClassroomId;

      // capacity check
      const count = state.students.filter(
        (s) => s.classroomId === classroomId
      ).length;

      const classroom = state.classrooms.find(
        (c) => c.id === classroomId
      )!;

      if (count >= classroom.capacity) {
        alert("Classroom full");
        return state;
      }

      return {
        students: [
          ...state.students,
          {
            id: Date.now(),
            name,
            classroomId,
            present: true,
          },
        ],
      };
    }),

  // remove student
  removeStudent: (id: number) =>
    set((state) => ({
      students: state.students.filter((s) => s.id !== id),
    })),

  // move student
  moveStudent: (studentId: number, newClassroomId: number) =>
    set((state) => ({
      students: state.students.map((s) =>
        s.id === studentId
          ? { ...s, classroomId: newClassroomId }
          : s
      ),
    })),

  // attendance toggle
  toggleAttendance: (id: number) =>
    set((state) => ({
      students: state.students.map((s) =>
        s.id === id
          ? { ...s, present: !s.present }
          : s
      ),
    })),

  // derived state
  getTotalStudents: () => get().students.length,

  getStudentsByClassroom: (classroomId: number) =>
    get().students.filter(
      (s) => s.classroomId === classroomId
    ),
}));