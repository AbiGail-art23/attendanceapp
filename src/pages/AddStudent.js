import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

const AddStudent = () => {
  const [name, setName] = useState('');
  const [studentClass, setStudentClass] = useState('10A');
  const [details, setDetails] = useState('');
  const [isPending, setIsPending] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const student = {
      name,
      class: studentClass,
      attendance: 100,
      presentDays: 1,
      totalDays: 1,
      details
    };

    setIsPending(true);

    fetch('http://localhost:8000/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student)
    }).then(() => {
      setIsPending(false);
      navigate('/');
    });
  };

  return (
    <div className="create">
      <h2>Add a New Student</h2>
      <form onSubmit={handleSubmit}>
        <label>Student Name:</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        
        <label>Class:</label>
        <select
          value={studentClass}
          onChange={(e) => setStudentClass(e.target.value)}
        >
          <option value="10A">10A</option>
          <option value="10B">10B</option>
          <option value="11A">11A</option>
          <option value="11B">11B</option>
          <option value="12A">12A</option>
          <option value="12B">12B</option>
        </select>
        
        <label>Details:</label>
        <textarea
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        ></textarea>
        
        {!isPending && <button>Add Student</button>}
        {isPending && <button disabled>Adding Student...</button>}
      </form>
    </div>
  );
}

export default AddStudent;