// Text-to-Speech utility using Web Speech API
export class TextToSpeechService {
  constructor() {
    this.synth = window.speechSynthesis;
    this.voice = null;
    this.isSpeaking = false;
    this.initVoice();
  }

  initVoice() {
    // Wait for voices to be loaded
    const setVoice = () => {
      const voices = this.synth.getVoices();
      
      // Try to find Albanian voice first
      this.voice = voices.find(voice => voice.lang.startsWith('sq')) ||
                   voices.find(voice => voice.lang.startsWith('al')) ||
                   // Fallback to similar languages
                   voices.find(voice => voice.lang.startsWith('it')) ||
                   voices.find(voice => voice.lang.startsWith('el')) ||
                   // Last resort: any voice
                   voices[0];
      
      console.log('Selected voice:', this.voice?.name, this.voice?.lang);
    };

    // Voices might not be loaded immediately
    if (this.synth.getVoices().length > 0) {
      setVoice();
    }
    
    // Listen for voices changed event
    this.synth.addEventListener('voiceschanged', setVoice);
  }

  speak(text, onStart, onEnd) {
    // Cancel any ongoing speech
    this.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set voice if available
    if (this.voice) {
      utterance.voice = this.voice;
    }
    
    // Set language to Albanian
    utterance.lang = 'sq-AL';
    
    // Adjust speech parameters for more natural sound
    utterance.rate = 0.9; // Slightly slower for clarity
    utterance.pitch = 1.0; // Normal pitch
    utterance.volume = 1.0; // Full volume

    // Event handlers
    utterance.onstart = () => {
      this.isSpeaking = true;
      if (onStart) onStart();
      console.log('Speech started');
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      if (onEnd) onEnd();
      console.log('Speech ended');
    };

    utterance.onerror = (event) => {
      console.error('Speech error:', event);
      this.isSpeaking = false;
      if (onEnd) onEnd();
    };

    // Start speaking
    this.synth.speak(utterance);
  }

  cancel() {
    if (this.synth.speaking) {
      this.synth.cancel();
      this.isSpeaking = false;
    }
  }

  pause() {
    if (this.synth.speaking && !this.synth.paused) {
      this.synth.pause();
    }
  }

  resume() {
    if (this.synth.paused) {
      this.synth.resume();
    }
  }

  getIsSpeaking() {
    return this.isSpeaking;
  }
}

// Create a singleton instance
export const ttsService = new TextToSpeechService();
