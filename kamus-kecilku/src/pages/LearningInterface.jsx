import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { speak, startRecognition, compareWords, checkSpeechSupport } from '../lib/speechAPI';
import { Volume2, Mic, Star, ArrowRight, Home, Trophy } from 'lucide-react';

function LearningInterface() {
  const { listId } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [words, setWords] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [stars, setStars] = useState(0);
  const [speechSupport, setSpeechSupport] = useState(null);

  useEffect(() => {
    // Check speech support
    setSpeechSupport(checkSpeechSupport());
    
    // Load student data
    const studentData = sessionStorage.getItem('student');
    if (!studentData) {
      navigate('/student/login');
      return;
    }
    setStudent(JSON.parse(studentData));
    
    loadWords();
  }, [listId]);

  const loadWords = async () => {
    try {
      const q = query(
        collection(db, 'vocabulary_words'),
        where('list_id', '==', listId),
        orderBy('order_index', 'asc')
      );
      const querySnapshot = await getDocs(q);
      const wordsArr = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setWords(wordsArr);
    } catch (error) {
      console.error('Error loading words:', error);
      alert('Error loading vocabulary words');
    } finally {
      setLoading(false);
    }
  };

  const currentWord = words[currentIndex];

  const handlePlayAudio = async () => {
    if (!currentWord) return;
    
    try {
      await speak(currentWord.word);
    } catch (error) {
      console.error('Error playing audio:', error);
      alert('Tidak dapat memutar audio. Pastikan speaker Anda aktif.');
    }
  };

  const handleRecord = async () => {
    if (!currentWord) return;
    
    setIsRecording(true);
    setFeedback(null);

    try {
      const result = await startRecognition();
      const comparison = compareWords(currentWord.word, result.transcript);
      
      setFeedback(comparison);
      
      if (comparison.match) {
        // Award stars
        const earnedStars = comparison.score >= 95 ? 3 : comparison.score >= 85 ? 2 : 1;
        setStars(stars + earnedStars);
        
        // Save progress
        await saveProgress(earnedStars);
      }
    } catch (error) {
      console.error('Error recording:', error);
      alert('Tidak dapat merekam suara. Pastikan mikrofon Anda aktif dan izinkan akses mikrofon.');
    } finally {
      setIsRecording(false);
    }
  };

  const saveProgress = async (earnedStars) => {
    if (!student || !currentWord) return;

    // TODO: Implement Firestore logic for saving progress
    // You can use Firestore's addDoc/updateDoc for 'student_progress' collection
  };

  const handleNext = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setFeedback(null);
    } else {
      // Finished all words!
      alert(`Selamat! Anda telah menyelesaikan semua kata! 🎉\nTotal bintang: ${stars} ⭐`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat kosakata...</p>
        </div>
      </div>
    );
  }

  if (words.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="card text-center max-w-md">
          <p className="text-xl text-gray-700 mb-4">Belum ada kata dalam daftar ini</p>
          <button onClick={() => navigate('/student/login')} className="btn btn-primary">
            Kembali
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/student/login')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Home className="w-6 h-6 text-gray-600" />
              </button>
              <div>
                <p className="text-sm text-gray-600">Halo, {student?.display_name}!</p>
                <p className="font-semibold text-gray-800">
                  Kata {currentIndex + 1} dari {words.length}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full">
              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              <span className="font-bold text-yellow-700">{stars}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Vocabulary Card */}
          <div className="vocab-card bg-gradient-to-br from-white to-blue-50 mb-8">
            {/* Image */}
            {currentWord.image_url && (
              <div className="mb-6 rounded-xl overflow-hidden">
                <img
                  src={currentWord.image_url}
                  alt={currentWord.word}
                  className="w-full h-64 object-cover"
                  onError={(e) => (e.target.style.display = 'none')}
                />
              </div>
            )}

            {/* Word */}
            <div className="text-center mb-6">
              <h1 className="text-5xl font-bold text-gray-800 mb-3">
                {currentWord.word}
              </h1>
              <p className="text-2xl text-primary-600 font-medium">
                {currentWord.syllables}
              </p>
            </div>

            {/* Example Sentence */}
            {currentWord.example_sentence && (
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <p className="text-gray-700 text-center italic">
                  "{currentWord.example_sentence}"
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <button
                onClick={handlePlayAudio}
                disabled={!speechSupport?.synthesis}
                className="btn btn-primary btn-lg flex items-center justify-center gap-2"
              >
                <Volume2 className="w-6 h-6" />
                Dengar
              </button>
              <button
                onClick={handleRecord}
                disabled={isRecording || !speechSupport?.recognition}
                className={`btn btn-lg flex items-center justify-center gap-2 ${
                  isRecording
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'btn-success'
                }`}
              >
                <Mic className={`w-6 h-6 ${isRecording ? 'animate-pulse' : ''}`} />
                {isRecording ? 'Mendengarkan...' : 'Ucapkan'}
              </button>
            </div>

            {/* Feedback */}
            {feedback && (
              <div
                className={`p-4 rounded-lg text-center animate-bounce-in ${
                  feedback.match
                    ? 'bg-green-100 border-2 border-green-300'
                    : 'bg-yellow-100 border-2 border-yellow-300'
                }`}
              >
                <div className="text-4xl mb-2">
                  {feedback.match ? '🎉' : '🤔'}
                </div>
                <p className="font-bold text-lg text-gray-800 mb-1">
                  {feedback.message}
                </p>
                <p className="text-sm text-gray-600">Skor: {feedback.score}%</p>
                {feedback.match && (
                  <div className="flex justify-center gap-1 mt-3">
                    {[...Array(feedback.score >= 95 ? 3 : feedback.score >= 85 ? 2 : 1)].map(
                      (_, i) => (
                        <Star
                          key={i}
                          className="w-8 h-8 text-yellow-500 fill-yellow-500 animate-star-pop"
                          style={{ animationDelay: `${i * 0.1}s` }}
                        />
                      )
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Next Button */}
            {feedback?.match && (
              <button
                onClick={handleNext}
                className="btn btn-primary w-full mt-6 flex items-center justify-center gap-2 animate-bounce-in"
              >
                {currentIndex < words.length - 1 ? (
                  <>
                    Kata Berikutnya
                    <ArrowRight className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    Selesai!
                    <Trophy className="w-5 h-5" />
                  </>
                )}
              </button>
            )}
          </div>

          {/* Browser Support Warning */}
          {(!speechSupport?.synthesis || !speechSupport?.recognition) && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800 text-center">
                ⚠️ Browser Anda mungkin tidak mendukung fitur suara penuh. 
                Gunakan Chrome, Edge, atau Safari untuk pengalaman terbaik.
              </p>
            </div>
          )}

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-primary-500 to-purple-500 h-full transition-all duration-500"
                style={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}
              ></div>
            </div>
            <p className="text-center text-sm text-gray-600 mt-2">
              Progress: {currentIndex + 1} / {words.length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LearningInterface;
