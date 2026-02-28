"use client";
import { useClassroomStore } from "../store/classroomStore";

export default function ClassroomList() {
  const classrooms = useClassroomStore((s) => s.classrooms);
  const select = useClassroomStore((s) => s.selectClassroom);
  const selected = useClassroomStore(
    (s) => s.selectedClassroomId
  );

  return (
    <div>
      <h3>Classrooms</h3>

      {classrooms.map((c) => (
        <button
          key={c.id}
          onClick={() => select(c.id)}
          style={{
            margin: 5,
            background:
              selected === c.id ? "green" : "gray",
            color: "white",
          }}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}