import React from 'react';

export default function ShiftSchedule({ shiftList, loading, meta, onNextPage, onPrevPage, onCreateClick, onAssignClick }) {
  return (
    <div className="glass-panel" style={{ height: '100%' }}>
      <div className="header-row">
        <h2>Shift Schedule</h2>
        <button className="btn btn-small" onClick={onCreateClick}>+ Create Shift</button>
      </div>
      
      {loading ? (
        <div className="empty-state">Loading shifts...</div>
      ) : shiftList.length === 0 ? (
        <div className="empty-state">No shifts scheduled. Create one to get started.</div>
      ) : (
        <>
          <div className="data-table-container">
              <table className="data-table">
              <thead>
                  <tr>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Role</th>
                  <th>Assigned To</th>
                  <th>Action</th>
                  </tr>
              </thead>
              <tbody>
                  {shiftList.map(shift => (
                  <tr key={shift.id}>
                      <td data-label="Date">{shift.day}</td>
                      <td data-label="Time">{shift.start_time} - {shift.end_time}</td>
                      <td data-label="Role"><span className="badge">{shift.assigned_role}</span></td>
                      <td data-label="Assigned To">
                          {shift.staff_name ? (
                              <span>{shift.staff_name}</span>
                          ) : (
                              <span className="text-muted" style={{ fontStyle: 'italic' }}>Unassigned</span>
                          )}
                      </td>
                      <td data-label="Action">
                          <button 
                              className="btn btn-secondary btn-small" 
                              onClick={() => onAssignClick(shift)}
                          >
                              {shift.staff_name ? 'Reassign' : 'Assign'}
                          </button>
                      </td>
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
