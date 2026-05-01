import api from './api';

export const livekitService = {
  getToken: async (roomName, participantName) => {
    const res = await api.post('/livekit/token', { roomName, participantName });
    return res.data;
  },
};
