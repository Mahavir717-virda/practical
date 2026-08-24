export default function LeaveRequestCard({ leave, onStatusUpdate, isHR }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0', borderRadius: '5px' }}>
      {isHR && <p><b>Employee:</b> {leave.employeeId?.name} ({leave.employeeId?.email})</p>}
      <p><b>Type:</b> {leave.leaveTypeId?.name || 'Standard Leave'}</p>
      <p><b>Duration:</b> {new Date(leave.startDate).toLocaleDateString()} to {new Date(leave.endDate).toLocaleDateString()}</p>
      <p><b>Reason:</b> {leave.reason}</p>
      <p><b>Status:</b> <span style={{ color: leave.status === 'Approved' ? 'green' : leave.status === 'Rejected' ? 'red' : 'orange' }}>{leave.status}</span></p>
      
      {isHR && leave.status === 'Pending' && (
        <div style={{ marginTop: '0.5rem' }}>
          <button onClick={() => onStatusUpdate(leave._id, 'Approved')} style={{ marginRight: '0.5rem', background: 'green', color: '#fff' }}>Approve</button>
          <button onClick={() => onStatusUpdate(leave._id, 'Rejected')} style={{ background: 'red', color: '#fff' }}>Reject</button>
        </div>
      )}
    </div>
  );
}
