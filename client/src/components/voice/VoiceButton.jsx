import { Mic, MicOff } from 'lucide-react';
import styles from './VoiceButton.module.css';

export default function VoiceButton({ isListening, onClick }) {
  return (
    <button 
      className={`${styles.button} ${isListening ? styles.listening : ''}`} 
      onClick={onClick}
      aria-label={isListening ? "Stop listening" : "Start listening"}
    >
      {isListening ? <MicOff size={28} /> : <Mic size={28} />}
      {isListening && <div className={styles.ripple}></div>}
    </button>
  );
}
