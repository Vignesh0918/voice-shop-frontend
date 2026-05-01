import React, { useState, useCallback } from 'react';
import { Mic, MicOff, X, Loader2 } from 'lucide-react';
import { 
  LiveKitRoom, 
  RoomAudioRenderer,
  useDataChannel,
} from '@livekit/components-react';
import { useVecnaSearch } from '../../hooks/useVecnaSearch';
import { useAuth } from '../../hooks/useAuth';
import ProductResultsOverlay from './ProductResultsOverlay';
import styles from './VecnaWidget.module.css';

// This component handles receiving data from the agent
function VecnaDataHandler({ onResults, onQuery }) {
  useDataChannel('vecna_search', (msg) => {
    try {
      const data = JSON.parse(new TextDecoder().decode(msg.payload));
      if (data.type === 'search_intent') {
        onResults(data);
      } else if (data.type === 'user_query') {
        onQuery(data.text);
      } else if (data.type === 'search_start') {
        onQuery(`Searching for ${data.query}...`);
      }
    } catch (err) {
      console.error("[Vecna] Data error:", err);
    }
  });
  return null;
}

export default function VecnaWidget() {
  const { user, isAuthenticated } = useAuth();
  const { 
    connect, 
    disconnect,
    isConnected, 
    isConnecting, 
    isSpeaking, 
    isMicEnabled,
    status,
    token,
    setSearchIntent,
    searchIntent,
    userQuery,
    setUserQuery
  } = useVecnaSearch();

  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = async () => {
    if (!isAuthenticated) {
      alert("Please login to use Vecna voice search");
      return;
    }

    if (!isConnected && !isConnecting) {
      setIsOpen(true);
      const roomName = `vecna-${user._id}`;
      await connect(roomName, user.name || 'User');
    } else {
      setIsOpen(!isOpen);
    }
  };

  const handleResults = useCallback((data) => {
    setSearchIntent(data);
    setUserQuery(''); // Clear transcription when results arrive
  }, [setSearchIntent, setUserQuery]);

  return (
    <>
      <div className={styles.widgetContainer}>
        {token && (
          <LiveKitRoom
            serverUrl={import.meta.env.VITE_LIVEKIT_URL}
            token={token}
            connect={true}
            audio={true}
            video={false}
            onDisconnected={() => disconnect()}
          >
            <RoomAudioRenderer />
            <VecnaDataHandler onResults={handleResults} onQuery={setUserQuery} />
          </LiveKitRoom>
        )}

        {isOpen && isConnected && (
          <div className={styles.transcriptBalloon}>
            {userQuery ? (
              <span className={styles.userText}>"{userQuery}"</span>
            ) : (
              <span>{status}</span>
            )}
          </div>
        )}

        <button 
          className={`${styles.micButton} ${isConnected ? styles.active : ''} ${isSpeaking ? styles.pulse : ''}`}
          onClick={handleToggle}
          aria-label="Toggle Vecna Voice Assistant"
        >
          {isConnecting ? (
            <Loader2 className={styles.spin} size={28} />
          ) : isConnected ? (
            isMicEnabled ? <Mic size={28} /> : <MicOff size={28} />
          ) : (
            <Mic size={28} />
          )}
        </button>

        {isOpen && isConnected && (
          <button className={styles.closeBtn} onClick={() => { disconnect(); setIsOpen(false); }}>
            <X size={16} />
          </button>
        )}
      </div>

      {searchIntent && (
        <ProductResultsOverlay 
          intent={searchIntent} 
          onClose={() => setSearchIntent(null)} 
        />
      )}
    </>
  );
}
