import { Link } from 'react-router-dom';

const StudentList = ({ students, title }) => {
  return (
    <div className="student-list">
      <h2>{title}</h2>
      {students.map(student => (
        <div className="student-preview" key={student.id}>
          <Link to={`/students/${student.id}`}>
            <h2>{student.name}</h2>
            <p>Class: {student.class}</p>
            <p>Attendance: {student.attendance}%</p>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default StudentList;