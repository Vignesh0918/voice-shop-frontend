import { useState, useEffect } from 'react';
import { 
  LiveKitRoom, 
  RoomAudioRenderer, 
  useTracks,
} from '@livekit/components-react';
import { Track } from 'livekit-client';
import { MessageSquare, X, Sparkles, Mic, MicOff } from 'lucide-react';
import { livekitService } from '../../services/livekitService';
import { useAuth } from '../../hooks/useAuth';
import styles from './VoiceAssistant.module.css';

export default function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [token, setToken] = useState(null);
  const { user } = useAuth();

  const handleToggle = async () => {
    if (!isOpen) {
      setIsOpen(true);
      try {
        const roomName = `room-${user?._id || 'guest-' + Math.random().toString(36).substring(7)}`;
        const participantName = user?.name || 'Guest';
        const res = await livekitService.getToken(roomName, participantName);
        setToken(res.data.token);
      } catch (err) {
        console.error('Failed to get LiveKit token:', err);
      }
    } else {
      setIsOpen(false);
      setToken(null);
    }
  };

  return (
    <div className={styles.assistant}>
      {isOpen && token && (
        <LiveKitRoom
          video={false}
          audio={true}
          token={token}
          serverUrl={import.meta.env.VITE_LIVEKIT_URL}
          onDisconnected={() => setIsOpen(false)}
          className={styles.panel}
        >
          <div className={styles.header}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Sparkles size={18} />
              <span className={styles.headerTitle}>Gemini Voice Concierge</span>
            </div>
            <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>
              <X size={20} />
            </button>
          </div>

          <div className={styles.body}>
            <AssistantContent />
          </div>
          
          <RoomAudioRenderer />
        </LiveKitRoom>
      )}

      {!isOpen && (
        <button className={styles.toggleBtn} onClick={handleToggle} style={{
          background: 'var(--color-primary)',
          color: '#1C1C1E',
          width: '60px',
          height: '60px',
          borderRadius: 'var(--radius-full)',
          border: 'none',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer'
        }}>
          <MessageSquare size={28} />
        </button>
      )}
    </div>
  );
}

function AssistantContent() {
  const tracks = useTracks([Track.Source.Microphone]);
  const isMicrophoneEnabled = tracks.some(t => t.publication?.isTrackEnabled);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-6)', width: '100%' }}>
      <div className={`${styles.waveform} ${isMicrophoneEnabled ? styles.active : ''}`}>
        <div className={styles.bar}></div>
        <div className={styles.bar}></div>
        <div className={styles.bar}></div>
        <div className={styles.bar}></div>
        <div className={styles.bar}></div>
      </div>

      <div className={styles.transcript}>
        {isMicrophoneEnabled ? "Gemini is listening..." : "Microphone is muted"}
      </div>

      <div className={styles.response}>
        Live conversation active. Just start speaking to interact with our AI Concierge.
      </div>

      <div className={styles.controls}>
        {/* We can add a custom mic toggle here if needed */}
      </div>
      
      <p style={{ fontSize: '11px', color: 'var(--color-text-faint)', textAlign: 'center' }}>
        Powered by Gemini 2.0 Multimodal Live
      </p>
    </div>
  );
}
