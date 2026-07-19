import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AssignShiftModal from './AssignShiftModal';

describe('AssignShiftModal', () => {
  const mockShift = { id: 1, day: '2023-10-10', start_time: '10:00', end_time: '14:00', assigned_role: 'Server' };
  const mockStaffList = [
    { id: 1, name: 'Alice', role: 'Server' },
    { id: 2, name: 'Bob', role: 'Cook' }
  ];

  it('filters staff list to only show matching roles', () => {
    render(<AssignShiftModal isOpen={true} shift={mockShift} staffList={mockStaffList} onClose={vi.fn()} onSubmit={vi.fn()} />);
    
    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(2); // "Select a staff member" + "Alice"
    expect(screen.getByText(/Alice/)).toBeInTheDocument();
    expect(screen.queryByText(/Bob/)).not.toBeInTheDocument();
  });

  it('shows error message if no staff matching role is found', () => {
    const cookShift = { ...mockShift, assigned_role: 'Manager' };
    render(<AssignShiftModal isOpen={true} shift={cookShift} staffList={mockStaffList} onClose={vi.fn()} onSubmit={vi.fn()} />);
    
    expect(screen.getByText(/No staff members found with the required role/)).toBeInTheDocument();
  });
});
