import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function ApplyLeavePage() {
  const { token } = useContext(AuthContext);
  const [leaveTypes, setLeaveTypes] = useState([]);
  const [formData, setFormData] = useState({ leaveTypeId: '', startDate: '', endDate: '', reason: '' });
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/api/leave-types', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => {
        setLeaveTypes(data);
        if (data.length) setFormData(prev => ({ ...prev, leaveTypeId: data[0]._id }));
      });
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/leaves', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(formData)
    });
    if (res.ok) {
      alert('Leave requested successfully');
      navigate('/my-leaves');
    } else {
      alert('Failed to submit application');
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '2rem auto' }}>
      <h2>Apply for Leave</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <label>Leave Type:</label>
        <select value={formData.leaveTypeId} onChange={e => setFormData({ ...formData, leaveTypeId: e.target.value })}>
          {leaveTypes.map(t => <option key={t._id} value={t._id}>{t.name} ({t.daysAllowed} days)</option>)}
        </select>
        <label>Start Date:</label>
        <input type="date" value={formData.startDate} onChange={e => setFormData({ ...formData, startDate: e.target.value })} required />
        <label>End Date:</label>
        <input type="date" value={formData.endDate} onChange={e => setFormData({ ...formData, endDate: e.target.value })} required />
        <label>Reason:</label>
        <textarea value={formData.reason} onChange={e => setFormData({ ...formData, reason: e.target.value })} required />
        <button type="submit">Submit Request</button>
      </form>
    </div>
  );
}
