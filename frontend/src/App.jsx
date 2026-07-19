import React, { useState, useEffect } from 'react';
import { staffApi, shiftApi } from './services/api';
import StaffList from './components/StaffList';
import AddStaffModal from './components/AddStaffModal';
import ShiftSchedule from './components/ShiftSchedule';
import CreateShiftModal from './components/CreateShiftModal';
import AssignShiftModal from './components/AssignShiftModal';
import Toast from './components/Toast';

function App() {
  const [staffList, setStaffList] = useState([]);
  const [shiftList, setShiftList] = useState([]);
  
  const [staffMeta, setStaffMeta] = useState(null);
  const [shiftMeta, setShiftMeta] = useState(null);

  const [staffPage, setStaffPage] = useState(1);
  const [shiftPage, setShiftPage] = useState(1);
  
  const [loadingStaff, setLoadingStaff] = useState(true);
  const [loadingShifts, setLoadingShifts] = useState(true);
  
  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);
  const [isCreateShiftOpen, setIsCreateShiftOpen] = useState(false);
  const [assignShiftModalData, setAssignShiftModalData] = useState(null); // shift object
  
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const fetchStaff = async (page = staffPage) => {
    setLoadingStaff(true);
    try {
      const response = await staffApi.getAll(page);
      if (response && Array.isArray(response.data)) {
          setStaffList(response.data);
          setStaffMeta(response.meta);
      }
    } catch (error) {
      showToast('Failed to load staff', 'error');
    } finally {
      setLoadingStaff(false);
    }
  };

  const fetchShifts = async (page = shiftPage) => {
    setLoadingShifts(true);
    try {
      const response = await shiftApi.getAll(page);
      if (response && Array.isArray(response.data)) {
          setShiftList(response.data);
          setShiftMeta(response.meta);
      }
    } catch (error) {
      showToast('Failed to load shifts', 'error');
    } finally {
      setLoadingShifts(false);
    }
  };

  useEffect(() => {
    fetchStaff(staffPage);
  }, [staffPage]);

  useEffect(() => {
    fetchShifts(shiftPage);
  }, [shiftPage]);

  // Load staff without pagination state for CreateShiftModal dropdowns if necessary, 
  // but for simplicity we can just pass the currently loaded staffList to the modal.

  const handleAddStaff = async (staffData) => {
    try {
      await staffApi.create(staffData);
      showToast('Staff added successfully');
      setIsAddStaffOpen(false);
      fetchStaff(staffPage);
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  const handleCreateShift = async (shiftData) => {
    try {
      await shiftApi.create(shiftData);
      showToast('Shift created successfully');
      setIsCreateShiftOpen(false);
      fetchShifts(shiftPage);
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  const handleAssignShift = async (shiftId, staffId) => {
    try {
      await shiftApi.assign(shiftId, staffId);
      showToast('Shift assigned successfully');
      setAssignShiftModalData(null);
      fetchShifts(shiftPage);
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Restaurant Scheduler</h1>
        <p className="text-muted">Manage your staff and shifts elegantly.</p>
      </div>

      <div className="dashboard-grid">
        <StaffList 
          staffList={staffList} 
          loading={loadingStaff} 
          meta={staffMeta}
          onNextPage={() => setStaffPage(p => p + 1)}
          onPrevPage={() => setStaffPage(p => Math.max(1, p - 1))}
          onAddClick={() => setIsAddStaffOpen(true)} 
        />
        <ShiftSchedule 
          shiftList={shiftList} 
          loading={loadingShifts} 
          meta={shiftMeta}
          onNextPage={() => setShiftPage(p => p + 1)}
          onPrevPage={() => setShiftPage(p => Math.max(1, p - 1))}
          onCreateClick={() => setIsCreateShiftOpen(true)}
          onAssignClick={(shift) => setAssignShiftModalData(shift)}
        />
      </div>

      <AddStaffModal 
        isOpen={isAddStaffOpen} 
        onClose={() => setIsAddStaffOpen(false)} 
        onSubmit={handleAddStaff} 
      />
      
      <CreateShiftModal 
        isOpen={isCreateShiftOpen} 
        onClose={() => setIsCreateShiftOpen(false)} 
        onSubmit={handleCreateShift} 
        staffList={staffList}
      />
      
      <AssignShiftModal 
        isOpen={!!assignShiftModalData} 
        onClose={() => setAssignShiftModalData(null)} 
        shift={assignShiftModalData}
        staffList={staffList}
        onSubmit={handleAssignShift} 
      />

      <div className="toast-container">
        {toast && (
          <Toast 
            message={toast.message} 
            type={toast.type} 
            onClose={() => setToast(null)} 
          />
        )}
      </div>
    </div>
  );
}

export default App;
