import Navbar from "../components/Navbar";
import ClassroomList from "../components/ClassroomList";
import StudentList from "../components/StudentList";
import AddStudentForm from "../components/AddStudentForm";

export default function App() {
  return (
    <div>
      <Navbar />

      <ClassroomList />

      <AddStudentForm />

      <StudentList />
    </div>
  );
}