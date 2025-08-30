import { Link } from 'react-router-dom';
export default function Navbar() {
  const token = localStorage.getItem('token');
  return (
    <nav>
      <Link to="/">Home</Link>
      {token ? <Link to="/dashboard">Dashboard</Link> : <Link to="/login">Login</Link>}
    </nav>
  );
}
