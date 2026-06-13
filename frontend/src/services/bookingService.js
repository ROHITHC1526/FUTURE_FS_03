import api from './api';

export const bookingService = {
  getAvailability: (trainerId, date) =>
    api.get(`/bookings/availability/${trainerId}/${date}`),
  create: (data) => api.post('/bookings', data),
  getMyBookings: () => api.get('/bookings/mine'),
  cancel: (id, reason) => api.put(`/bookings/${id}/cancel`, { reason }),
  confirm: (id) => api.put(`/bookings/${id}/confirm`),
  getAll: () => api.get('/bookings'),
};

export default bookingService;
