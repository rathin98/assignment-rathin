import React, { useState, useEffect } from 'react';

export default function AddStaffModal({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({ name: '', role: '', phone_number: '' });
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
    setFormData({ name: '', role: '', phone_number: '' });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add New Staff</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close modal">&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="staffName">Name</label>
            <input type="text" id="staffName" className="form-control" required autoComplete="name"
              value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="form-group">
            <label htmlFor="staffRole">Role</label>
            <select id="staffRole" className="form-control" required
              value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
              <option value="">Select a role</option>
              <option value="Server">Server</option>
              <option value="Cook">Cook</option>
              <option value="Manager">Manager</option>
              <option value="Host">Host</option>
              <option value="Bartender">Bartender</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="staffPhone">Phone Number</label>
            <input type="tel" id="staffPhone" className="form-control" autoComplete="tel"
              value={formData.phone_number} onChange={e => setFormData({...formData, phone_number: e.target.value})} />
          </div>
          <button type="submit" className="btn" disabled={loading} style={{ width: '100%', marginTop: '1rem' }}>
            {loading ? 'Adding...' : 'Add Staff'}
          </button>
        </form>
      </div>
    </div>
  );
}
