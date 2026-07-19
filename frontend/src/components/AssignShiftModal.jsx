import React, { useState, useEffect } from 'react';

export default function AssignShiftModal({ isOpen, onClose, shift, staffList, onSubmit }) {
  const [selectedStaff, setSelectedStaff] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !shift) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedStaff) return;
    setLoading(true);
    await onSubmit(shift.id, selectedStaff);
    setLoading(false);
    setSelectedStaff('');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Assign Staff to Shift</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close modal">&times;</button>
        </div>
        <div style={{ marginBottom: '1.5rem' }}>
            <p className="text-muted">Assigning shift on {shift.day} from {shift.start_time} to {shift.end_time} ({shift.assigned_role})</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Staff</label>
            <select className="form-control" required
              value={selectedStaff} onChange={e => setSelectedStaff(e.target.value)}>
              <option value="">Select a staff member</option>
              {staffList.filter(s => s.role === shift.assigned_role).map(staff => (
                <option key={staff.id} value={staff.id}>{staff.name} ({staff.role})</option>
              ))}
            </select>
            {staffList.filter(s => s.role === shift.assigned_role).length === 0 && (
                <p style={{ color: 'var(--error-color)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                    No staff members found with the required role ({shift.assigned_role}).
                </p>
            )}
          </div>
          <button type="submit" className="btn" disabled={loading || !selectedStaff} style={{ width: '100%', marginTop: '1rem' }}>
            {loading ? 'Assigning...' : 'Assign Staff'}
          </button>
        </form>
      </div>
    </div>
  );
}
