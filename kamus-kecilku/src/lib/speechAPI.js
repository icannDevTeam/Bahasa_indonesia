// Speech API utilities using Web Speech API (free, built into browsers)

/**
 * Text-to-Speech using Web Speech API
 * @param {string} text - The text to speak
 * @param {string} lang - Language code (default: 'id-ID' for Bahasa Indonesia)
 * @returns {Promise} - Resolves when speech is complete
 */
export const speak = (text, lang = 'id-ID') => {
  return new Promise((resolve, reject) => {
    // Check if browser supports speech synthesis
    if (!('speechSynthesis' in window)) {
      reject(new Error('Browser does not support speech synthesis'));
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9; // Slightly slower for children
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    utterance.onend = () => resolve();
    utterance.onerror = (event) => reject(event.error);

    window.speechSynthesis.speak(utterance);
  });
};

/**
 * Get available Indonesian voices
 * @returns {Array} - List of Indonesian voices
 */
export const getIndonesianVoices = () => {
  const voices = window.speechSynthesis.getVoices();
  return voices.filter(voice => voice.lang.startsWith('id'));
};

/**
 * Speech Recognition using Web Speech API
 * @param {Object} options - Configuration options
 * @returns {Promise<string>} - Recognized text
 */
export const startRecognition = (options = {}) => {
  return new Promise((resolve, reject) => {
    // Check if browser supports speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      reject(new Error('Browser does not support speech recognition'));
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = options.lang || 'id-ID';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const confidence = event.results[0][0].confidence;
      resolve({ transcript, confidence });
    };

    recognition.onerror = (event) => {
      reject(new Error(`Recognition error: ${event.error}`));
    };

    recognition.onend = () => {
      // Recognition ended without results
    };

    recognition.start();

    // Auto-stop after 5 seconds
    setTimeout(() => {
      recognition.stop();
    }, 5000);
  });
};

/**
 * Compare two strings with fuzzy matching for pronunciation checking
 * @param {string} expected - Expected word
 * @param {string} spoken - Spoken word (from recognition)
 * @returns {Object} - Match result with score
 */
export const compareWords = (expected, spoken) => {
  const normalizeText = (text) => {
    return text.toLowerCase().trim().replace(/[^\w\s]/g, '');
  };

  const expectedNorm = normalizeText(expected);
  const spokenNorm = normalizeText(spoken);

  // Exact match
  if (expectedNorm === spokenNorm) {
    return { match: true, score: 100, message: 'Sempurna! Perfect!' };
  }

  // Calculate similarity using Levenshtein distance
  const similarity = calculateSimilarity(expectedNorm, spokenNorm);

  if (similarity >= 0.8) {
    return { match: true, score: Math.round(similarity * 100), message: 'Bagus! Good job!' };
  } else if (similarity >= 0.6) {
    return { match: false, score: Math.round(similarity * 100), message: 'Hampir benar! Almost correct!' };
  } else {
    return { match: false, score: Math.round(similarity * 100), message: 'Coba lagi! Try again!' };
  }
};

/**
 * Calculate string similarity (simplified Levenshtein)
 */
const calculateSimilarity = (str1, str2) => {
  const longer = str1.length > str2.length ? str1 : str2;
  const shorter = str1.length > str2.length ? str2 : str1;
  
  if (longer.length === 0) return 1.0;
  
  const editDistance = levenshteinDistance(longer, shorter);
  return (longer.length - editDistance) / longer.length;
};

/**
 * Levenshtein distance calculation
 */
const levenshteinDistance = (str1, str2) => {
  const matrix = [];

  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }

  return matrix[str2.length][str1.length];
};

/**
 * Request microphone permission
 * @returns {Promise<boolean>} - True if permission granted
 */
export const requestMicrophonePermission = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    // Stop the stream immediately, we just needed permission
    stream.getTracks().forEach(track => track.stop());
    return true;
  } catch (error) {
    console.error('Microphone permission denied:', error);
    return false;
  }
};

/**
 * Check if speech features are available
 * @returns {Object} - Availability of speech features
 */
export const checkSpeechSupport = () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  return {
    synthesis: 'speechSynthesis' in window,
    recognition: !!SpeechRecognition,
    mediaDevices: 'mediaDevices' in navigator
  };
};
