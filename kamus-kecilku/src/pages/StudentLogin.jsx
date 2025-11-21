import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { db } from '../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { BookOpen, Key, AlertCircle } from 'lucide-react';

function StudentLogin() {
  const navigate = useNavigate();
  const [studentCode, setStudentCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Verify student code using Firestore
      const q = query(
        collection(db, 'students'),
        where('student_code', '==', studentCode.toUpperCase().trim()),
        where('is_active', '==', true)
      );
      const querySnapshot = await getDocs(q);
      if (querySnapshot.empty) {
        throw new Error('Kode tidak valid. Silakan cek kembali kode Anda.');
      }
      const student = querySnapshot.docs[0].data();
      student.id = querySnapshot.docs[0].id;

      // Store student info in sessionStorage
      sessionStorage.setItem('student', JSON.stringify(student));

      // Navigate to list selection
      navigate('/student/select-list');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Back to Home */}
        <Link to="/" className="text-success hover:text-success-dark mb-6 inline-flex items-center">
          ← Kembali ke Beranda
        </Link>

        {/* Card */}
        <div className="card animate-bounce-in">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <BookOpen className="w-16 h-16 text-success" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Selamat Datang! 👋
            </h2>
            <p className="text-gray-600">
              Masukkan kode login yang diberikan oleh guru Anda
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
              <AlertCircle className="w-5 h-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin}>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3 text-center">
                Kode Login Siswa
              </label>
              <div className="relative">
                <Key className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
                <input
                  type="text"
                  className="input pl-12 text-center text-2xl font-mono font-bold uppercase tracking-wider"
                  placeholder="ABC123"
                  value={studentCode}
                  onChange={(e) => setStudentCode(e.target.value)}
                  maxLength={6}
                  required
                  style={{ letterSpacing: '0.2em' }}
                />
              </div>
              <p className="text-xs text-gray-500 text-center mt-2">
                Masukkan 6 karakter kode yang diberikan guru
              </p>
            </div>

            <button
              type="submit"
              className="btn btn-success btn-lg w-full"
              disabled={loading || studentCode.length < 6}
            >
              {loading ? 'Memeriksa...' : 'Mulai Belajar! 🚀'}
            </button>
          </form>

          {/* Help Text */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800 text-center">
              💡 <strong>Tidak punya kode?</strong>
              <br />
              Minta kode login kepada guru Anda
            </p>
          </div>
        </div>

        {/* Fun Icons */}
        <div className="mt-8 flex justify-center gap-4 text-4xl">
          <span className="animate-bounce" style={{ animationDelay: '0s' }}>📚</span>
          <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>✏️</span>
          <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>⭐</span>
          <span className="animate-bounce" style={{ animationDelay: '0.3s' }}>🎯</span>
        </div>
      </div>
    </div>
  );
}

export default StudentLogin;
