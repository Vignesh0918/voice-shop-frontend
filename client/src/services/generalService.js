import api from './api';

export const generalService = {
  subscribeNewsletter: (email) => api.post('/general/subscribe', { email })
};
