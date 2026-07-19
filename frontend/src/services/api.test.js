import { describe, it, expect, vi, afterEach } from 'vitest';
import { staffApi } from './api';

describe('API Services', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches staff successfully', async () => {
    const mockData = [{ id: 1, name: 'Alice', role: 'Server' }];
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => mockData
    });

    const data = await staffApi.getAll();
    expect(data).toEqual(mockData);
    expect(global.fetch).toHaveBeenCalledWith('http://localhost:8000/api/staff');
  });

  it('throws an error containing the backend message on failure', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      headers: { get: () => 'application/json' },
      json: async () => ({ error: 'Database connection failed' })
    });

    await expect(staffApi.getAll()).rejects.toThrow('Database connection failed');
  });
});
