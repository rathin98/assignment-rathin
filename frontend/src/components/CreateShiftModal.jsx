import React, { useState, useEffect } from 'react';

export default function CreateShiftModal({ isOpen, onClose, onSubmit, staffList = [] }) {
  const [formData, setFormData] = useState({ day: '', start_time: '', end_time: '', assigned_role: '', staff_id: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit(formData);
    setLoading(false);
    setFormData({ day: '', start_time: '', end_time: '', assigned_role: '', staff_id: '' });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create Shift</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close modal">&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="shiftDay">Day</label>
            <input type="date" id="shiftDay" className="form-control" required autoComplete="off"
              value={formData.day} onChange={e => setFormData({...formData, day: e.target.value})} />
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className="form-group" style={{ flex: 1 }}>
                <label htmlFor="shiftStart">Start Time</label>
                <input type="time" id="shiftStart" className="form-control" required autoComplete="off"
                value={formData.start_time} onChange={e => setFormData({...formData, start_time: e.target.value})} />
            </div>
            <div className="form-group" style={{ flex: 1 }}>
                <label htmlFor="shiftEnd">End Time</label>
                <input type="time" id="shiftEnd" className="form-control" required autoComplete="off"
                value={formData.end_time} onChange={e => setFormData({...formData, end_time: e.target.value})} />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="shiftStaffId">Assign To Staff Member</label>
            <select id="shiftStaffId" className="form-control" required
              value={formData.staff_id} onChange={e => {
                const val = e.target.value;
                if (!val) {
                  setFormData({...formData, assigned_role: '', staff_id: ''});
                  return;
                }
                const staff = staffList.find(s => s.id.toString() === val);
                setFormData({...formData, assigned_role: staff.role, staff_id: staff.id});
              }}>
              <option value="">Select a staff member</option>
              {staffList.map(staff => (
                <option key={staff.id} value={staff.id}>
                  {staff.name} ({staff.role})
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn" disabled={loading} style={{ width: '100%', marginTop: '1rem' }}>
            {loading ? 'Creating...' : 'Create Shift'}
          </button>
        </form>
      </div>
    </div>
  );
}
