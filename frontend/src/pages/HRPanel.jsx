
import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import LeaveRequestCard from '../components/LeaveRequestCard';

export default function HRPanel() {
  const { token } = useContext(AuthContext);
  const [leaves, setLeaves] = useState([]);

  const fetchAllLeaves = () => {
    fetch('http://localhost:5000/api/leaves/all', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => setLeaves(Array.isArray(data) ? data : []));
  };

  useEffect(() => { fetchAllLeaves(); }, [token]);

  const handleStatusUpdate = async (id, status) => {
    const res = await fetch(`http://localhost:5000/api/leaves/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status })
    });
    if (res.ok) fetchAllLeaves();
  };

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto' }}>
      <h2>HR Administration Management Panel</h2>
      {leaves.length === 0 ? <p>No tracking requests found.</p> :
        leaves.map(leave => (
          <LeaveRequestCard key={leave._id} leave={leave} onStatusUpdate={handleStatusUpdate} isHR={true} />
        ))
      }
    </div>
  );
}
