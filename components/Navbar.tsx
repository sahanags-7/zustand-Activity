"use client";
import { useClassroomStore } from "../store/classroomStore";

export default function Navbar() {
  const total = useClassroomStore(
    (state) => state.getTotalStudents()
  );

  return (
    <div style={{ background: "black", color: "white", padding: 10 }}>
      Total Students: {total}
    </div>
  );
}