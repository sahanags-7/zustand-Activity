"use client";

import { useClassroomStore } from "../store/classroomStore";

export default function StudentList() {
  const classroomId = useClassroomStore(
    (s) => s.selectedClassroomId
  );

  // get function first (NOT calling inside selector)
  const getStudentsByClassroom = useClassroomStore(
    (s) => s.getStudentsByClassroom
  );

  const remove = useClassroomStore(
    (s) => s.removeStudent
  );

  const toggle = useClassroomStore(
    (s) => s.toggleAttendance
  );

  // call function here
  const students = getStudentsByClassroom(classroomId);

  return (
    <div>
      <h3>Students</h3>

      {students.map((student) => (
        <div key={student.id}>
          {student.name}{" "}
          ({student.present ? "Present" : "Absent"})

          <button onClick={() => toggle(student.id)}>
            Toggle
          </button>

          <button onClick={() => remove(student.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}