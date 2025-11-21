import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useNavigate, Link } from 'react-router-dom';
import { db } from '../firebase';
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { GraduationCap, Mail, Lock, AlertCircle } from 'lucide-react';

function TeacherLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [fullName, setFullName] = useState('');
  const [schoolName, setSchoolName] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Find teacher by email and code in Firestore
      const q = query(
        collection(db, 'teachers'),
        where('email', '==', email),
        where('login_code', '==', code)
      );
      const snapshot = await getDocs(q);
      if (snapshot.empty) throw new Error('Email atau kode salah.');
      const data = snapshot.docs[0].data();
      if (data.status !== 'approved') {
        throw new Error('Akun Anda belum disetujui oleh admin. Silakan tunggu persetujuan.');
      }
      // Save teacher session to localStorage
      localStorage.setItem('teacherSession', JSON.stringify(data));
      navigate('/teacher/dashboard');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Insert teacher request (no code) in Firestore
      await addDoc(collection(db, 'teachers'), {
        email: email,
        full_name: fullName,
        school_name: schoolName,
        login_code: null,
        status: 'pending',
        created_at: new Date(),
      });
      window.alert('Permintaan akun berhasil dikirim! Admin akan menghubungi Anda dengan kode login.');
      setIsSignUp(false);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Back to Home */}
        <Link to="/" className="text-primary-600 hover:text-primary-700 mb-6 inline-flex items-center">
          ← Kembali ke Beranda
        </Link>

        {/* Card */}
        <div className="card">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <GraduationCap className="w-12 h-12 text-primary-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              {isSignUp ? 'Daftar Guru' : 'Login Guru'}
            </h2>
            <p className="text-gray-600 mt-2">
              {isSignUp ? 'Buat akun baru untuk mulai mengajar' : 'Masuk ke dashboard guru'}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start">
              <AlertCircle className="w-5 h-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={isSignUp ? handleSignUp : handleLogin}>
            {isSignUp && (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Bu Sarah"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Sekolah
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="SD Harapan Bangsa"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                  />
                </div>
              </>
            )}

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  className="input pl-10"
                  placeholder="guru@sekolah.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {!isSignUp && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kode Login
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    className="input pl-10"
                    placeholder="Masukkan kode login Anda"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading ? 'Memproses...' : isSignUp ? 'Daftar' : 'Masuk'}
            </button>
          </form>

          {/* Toggle Sign Up / Login */}
          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError('');
              }}
              className="text-primary-600 hover:text-primary-700 text-sm"
            >
              {isSignUp ? 'Sudah punya akun? Login di sini' : 'Belum punya akun? Daftar di sini'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeacherLogin;
