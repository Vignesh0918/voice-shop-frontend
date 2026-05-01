import { useState, useCallback } from 'react';

export const useVecnaSearch = () => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [searchIntent, setSearchIntent] = useState(null);
  const [userQuery, setUserQuery] = useState('');
  const [status, setStatus] = useState('Idle');
  const [token, setToken] = useState(null);

  const connect = useCallback(async (roomName, participantName) => {
    setIsConnecting(true);
    setStatus('Preparing Vecna...');
    try {
      const response = await fetch('http://localhost:8001/api/livekit-token', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('voiceshop_token')}`
        },
        body: JSON.stringify({ roomName, participantName }),
      });

      const { data } = await response.json();
      setToken(data.token);
      setIsConnected(true);
      setStatus('Vecna is ready');
    } catch (error) {
      console.error('Failed to get Vecna token:', error);
      setStatus('Failed to start Vecna');
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setToken(null);
    setIsConnected(false);
    setSearchIntent(null);
    setStatus('Idle');
  }, []);

  return {
    connect,
    disconnect,
    isConnecting,
    isConnected,
    searchIntent,
    setSearchIntent,
    userQuery,
    setUserQuery,
    status,
    token,
    // Note: isSpeaking and isMicEnabled should ideally be derived from LiveKitRoom hooks
    // but we'll keep them as placeholders to avoid breaking existing UI props
    isSpeaking: false,
    isMicEnabled: true,
  };
};
