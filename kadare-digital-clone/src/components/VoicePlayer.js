import { useEffect, useRef } from 'react';

const VoicePlayer = ({ text, onSpeakingChange, autoPlay = true }) => {
  const synthRef = useRef(window.speechSynthesis);
  const utteranceRef = useRef(null);

  useEffect(() => {
    if (!text || !autoPlay) return;

    // Cancel any ongoing speech
    synthRef.current.cancel();

    // Create new utterance
    const utterance = new SpeechSynthesisUtterance(text);
    utteranceRef.current = utterance;

    // Configure voice settings
    utterance.lang = 'sq-AL'; // Albanian language
    utterance.rate = 0.9; // Slightly slower for clarity
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    // Try to find an Albanian voice, fallback to default
    const voices = synthRef.current.getVoices();
    const albanianVoice = voices.find(voice => voice.lang.startsWith('sq'));
    if (albanianVoice) {
      utterance.voice = albanianVoice;
    }

    // Event handlers
    utterance.onstart = () => {
      onSpeakingChange(true);
    };

    utterance.onend = () => {
      onSpeakingChange(false);
    };

    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event);
      onSpeakingChange(false);
    };

    // Start speaking
    synthRef.current.speak(utterance);

    // Cleanup
    return () => {
      synthRef.current.cancel();
    };
  }, [text, autoPlay, onSpeakingChange]);

  // Load voices when component mounts
  useEffect(() => {
    const loadVoices = () => {
      synthRef.current.getVoices();
    };

    loadVoices();
    
    // Some browsers load voices asynchronously
    if (synthRef.current.onvoiceschanged !== undefined) {
      synthRef.current.onvoiceschanged = loadVoices;
    }
  }, []);

  return null; // This component doesn't render anything
};

export default VoicePlayer;
