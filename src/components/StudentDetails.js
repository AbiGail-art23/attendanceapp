import { useParams, useNavigate} from 'react-router-dom';
import { useState, useEffect } from 'react';

const StudentDetails = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState(null);
  const history = useNavigate();

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const response = await fetch(`http://localhost:8000/students/${id}`);
        if (!response.ok) throw new Error('Could not fetch student data');
        const data = await response.json();
        setStudent(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsPending(false);
      }
    };

    fetchStudent();
  }, [id]);

  const handleDelete = async () => {
    try {
      await fetch(`http://localhost:8000/students/${id}`, {
        method: 'DELETE'
      });
      history.push('/');
    } catch (err) {
      console.error('Error deleting student:', err);
    }
  };

  const markAttendance = async (isPresent) => {
    if (!student) return;

    const updatedStudent = {
      ...student,
      totalDays: student.totalDays + 1,
      presentDays: isPresent ? student.presentDays + 1 : student.presentDays
    };
    updatedStudent.attendance = Math.round(
      (updatedStudent.presentDays / updatedStudent.totalDays) * 100
    );

    try {
      const response = await fetch(`http://localhost:8000/students/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedStudent)
      });
      const data = await response.json();
      setStudent(data);
    } catch (err) {
      console.error('Error updating attendance:', err);
    }
  };

  return (
    <div className="student-details">
      {isPending && <div>Loading...</div>}
      {error && <div className="error">{error}</div>}
      {student && (
        <article>
          <h2>{student.name}</h2>
          <p>Class: {student.class}</p>
          <p>Attendance: {student.attendance}%</p>
          <p>Present Days: {student.presentDays}</p>
          <p>Total Days: {student.totalDays}</p>
          <p>Details: {student.details}</p>
          
          <div className="attendance-buttons">
            <button onClick={() => markAttendance(true)}>Mark Present</button>
            <button onClick={() => markAttendance(false)}>Mark Absent</button>
          </div>
          
          <button onClick={handleDelete}>Delete Student</button>
        </article>
      )}
    </div>
  );
};

export default StudentDetails;