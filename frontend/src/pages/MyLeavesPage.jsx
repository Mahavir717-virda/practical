import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import LeaveRequestCard from '../components/LeaveRequestCard';

export default function MyLeavesPage() {
  const { token } = useContext(AuthContext);
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/leaves/my', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => setLeaves(Array.isArray(data) ? data : []));
  }, [token]);

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <h2>My Leave Applications</h2>
      {leaves.length === 0 ? <p>No leaves requested yet.</p> : 
        leaves.map(leave => <LeaveRequestCard key={leave._id} leave={leave} isHR={false} />)
      }
    </div>
  );
}
