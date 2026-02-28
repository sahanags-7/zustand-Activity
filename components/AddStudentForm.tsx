"use client";
import { useState, ChangeEvent, FormEvent } from "react";
import { useClassroomStore } from "../store/classroomStore";

export default function AddStudentForm() {
  const [name, setName] = useState<string>("");
  const addStudent = useClassroomStore(
    (s) => s.addStudent
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addStudent(name);
    setName("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Student name"
      />

      <button type="submit">
        Add Student
      </button>
    </form>
  );
}