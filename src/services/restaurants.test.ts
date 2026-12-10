import { afterEach, describe, expect, it, vi } from 'vitest';

import { getWorkingHours, updateWorkingHours, updateRestaurantStatus } from './restaurants';
import { apiGet, apiPatch, apiPut } from '@/services/api';

vi.mock('@/services/api', () => ({
  apiGet: vi.fn().mockResolvedValue(undefined),
  apiPost: vi.fn().mockResolvedValue(undefined),
  apiPatch: vi.fn().mockResolvedValue(undefined),
  apiPut: vi.fn().mockResolvedValue(undefined),
}));

/** Faz 5.2: the working-hours client — owner GET and wholesale-PUT on /api/restaurants/:id. */
describe('working hours client', () => {
  afterEach(() => vi.clearAllMocks());

  it('reads the weekly hours through the authenticated gateway', async () => {
    await getWorkingHours('r-1');
    expect(apiGet).toHaveBeenCalledWith('/api/restaurants/r-1/working-hours', true);
  });

  it('replaces the whole week with 7 rows in the body', async () => {
    const week = [0, 1, 2, 3, 4, 5, 6].map((day) => ({ day, opens: '09:00', closes: '23:00', isOpen: day < 5 }));
    await updateWorkingHours('r-1', week);
    expect(apiPut).toHaveBeenCalledWith('/api/restaurants/r-1/working-hours', { week }, true);
  });

  it('still patches the operating status on its own route', async () => {
    await updateRestaurantStatus('r-1', 'OPEN');
    expect(apiPatch).toHaveBeenCalledWith('/api/restaurants/r-1/status', { status: 'OPEN' }, true);
  });
});
