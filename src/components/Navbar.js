import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="logo-link">
        <h1>Attendance System</h1>
      </Link>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/create">Add Student</Link>
      </div>
    </nav>
  );
}

export default Navbar;