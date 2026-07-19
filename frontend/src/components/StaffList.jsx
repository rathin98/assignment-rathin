import React from 'react';

export default function StaffList({ staffList, loading, meta, onNextPage, onPrevPage, onAddClick }) {
  return (
    <div className="glass-panel" style={{ height: '100%' }}>
      <div className="header-row">
        <h2>Staff Directory</h2>
        <button className="btn btn-small" onClick={onAddClick}>+ Add Staff</button>
      </div>
      
      {loading ? (
        <div className="empty-state">Loading staff...</div>
      ) : staffList.length === 0 ? (
        <div className="empty-state">No staff members found. Add some to get started.</div>
      ) : (
        <>
          <div className="data-table-container">
              <table className="data-table">
              <thead>
                  <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Contact</th>
                  </tr>
              </thead>
              <tbody>
                  {staffList.map(staff => (
                  <tr key={staff.id}>
                      <td data-label="Name">{staff.name}</td>
                      <td data-label="Role"><span className="badge">{staff.role}</span></td>
                      <td data-label="Contact">{staff.phone_number || '-'}</td>
                  </tr>
                  ))}
              </tbody>
              </table>
          </div>
          {meta && meta.total > meta.limit && (
            <div className="pagination-controls" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
              <button className="btn btn-secondary btn-small" disabled={meta.page <= 1} onClick={onPrevPage}>Previous</button>
              <span className="text-muted" style={{ fontSize: '0.9rem' }}>Page {meta.page} of {Math.ceil(meta.total / meta.limit)}</span>
              <button className="btn btn-secondary btn-small" disabled={meta.page >= Math.ceil(meta.total / meta.limit)} onClick={onNextPage}>Next</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
