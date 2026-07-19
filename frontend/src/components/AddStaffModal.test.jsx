import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AddStaffModal from './AddStaffModal';

describe('AddStaffModal', () => {
  it('does not render when isOpen is false', () => {
    const { container } = render(<AddStaffModal isOpen={false} onSubmit={vi.fn()} onClose={vi.fn()} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders correctly when isOpen is true', () => {
    render(<AddStaffModal isOpen={true} onSubmit={vi.fn()} onClose={vi.fn()} />);
    expect(screen.getByText('Add New Staff')).toBeInTheDocument();
  });

  it('calls onSubmit with form data and closes', async () => {
    const mockSubmit = vi.fn().mockResolvedValue();
    render(<AddStaffModal isOpen={true} onSubmit={mockSubmit} onClose={vi.fn()} />);
    
    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: 'Jane Doe' } });
    fireEvent.change(screen.getByLabelText(/Role/i), { target: { value: 'Cook' } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '12345' } });
    
    fireEvent.click(screen.getByRole('button', { name: /Add Staff/i }));
    
    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledWith({
        name: 'Jane Doe',
        role: 'Cook',
        phone_number: '12345'
      });
    });
  });
});
