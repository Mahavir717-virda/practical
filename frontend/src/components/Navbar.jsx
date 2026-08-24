import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#eee' }}>
      <Link to="/"><h3>Leave Portal</h3></Link>
      {user ? (
        <div>
          <span style={{ marginRight: '1rem' }}>Welcome, <b>{user.name} ({user.role})</b></span>
          {user.role === 'Employee' && (
            <>
              <Link to="/apply" style={{ marginRight: '1rem' }}>Apply Leave</Link>
              <Link to="/my-leaves" style={{ marginRight: '1rem' }}>My Leaves</Link>
            </>
          )}
          {user.role === 'HR' && <Link to="/hr-panel" style={{ marginRight: '1rem' }}>HR Panel</Link>}
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <Link to="/login">Login</Link>
      )}
    </nav>
  );
}
