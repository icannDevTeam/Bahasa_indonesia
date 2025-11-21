import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, Sparkles } from 'lucide-react';

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16 animate-bounce-in">
          <div className="flex items-center justify-center mb-6">
            <BookOpen className="w-16 h-16 text-primary-600" />
            <Sparkles className="w-8 h-8 text-yellow-400 -ml-2 -mt-8" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
            Kamus Kecilku
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Belajar Bahasa Indonesia dengan AI
          </p>
          <p className="text-lg text-gray-500">
            AI-Powered Indonesian Vocabulary Learning for Grades 1-2
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Teacher Card */}
          <Link to="/teacher/login">
            <div className="card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-2 border-transparent hover:border-primary-400">
              <div className="flex items-center mb-4">
                <GraduationCap className="w-12 h-12 text-primary-600 mr-4" />
                <h2 className="text-2xl font-bold text-gray-800">Untuk Guru</h2>
              </div>
              <p className="text-gray-600 mb-4">
                Buat daftar kosakata, kelola siswa, dan pantau kemajuan belajar mereka.
              </p>
              <div className="space-y-2 text-sm text-gray-500">
                <p>✓ Buat daftar kosakata custom</p>
                <p>✓ Kelola data siswa</p>
                <p>✓ Lihat progress belajar</p>
                <p>✓ Generate konten dengan AI</p>
              </div>
              <button className="btn btn-primary w-full mt-6">
                Masuk sebagai Guru
              </button>
            </div>
          </Link>

          {/* Student Card */}
          <Link to="/student/login">
            <div className="card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-2 border-transparent hover:border-success">
              <div className="flex items-center mb-4">
                <BookOpen className="w-12 h-12 text-success mr-4" />
                <h2 className="text-2xl font-bold text-gray-800">Untuk Siswa</h2>
              </div>
              <p className="text-gray-600 mb-4">
                Belajar kosakata baru dengan cara yang menyenangkan! Dengarkan, ucapkan, dan kumpulkan bintang.
              </p>
              <div className="space-y-2 text-sm text-gray-500">
                <p>✓ Belajar kata-kata baru</p>
                <p>✓ Latihan pengucapan</p>
                <p>✓ Kumpulkan bintang</p>
                <p>✓ Game interaktif</p>
              </div>
              <button className="btn btn-success w-full mt-6">
                Mulai Belajar
              </button>
            </div>
          </Link>
        </div>

        {/* Features */}
        <div className="mt-20 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Fitur Unggulan
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎤</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Latihan Pengucapan</h3>
              <p className="text-sm text-gray-600">
                Teknologi AI mendengarkan dan memberi feedback pengucapan
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-success-light rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔊</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Audio Native Speaker</h3>
              <p className="text-sm text-gray-600">
                Dengarkan pengucapan yang benar dari penutur asli
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-warning-light rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⭐</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Sistem Reward</h3>
              <p className="text-sm text-gray-600">
                Kumpulkan bintang dan badge untuk motivasi belajar
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-20 text-gray-500 text-sm">
          <p>Built with ❤️ for Bahasa Indonesia Education</p>
          <p className="mt-2">Powered by AI • Free & Open Source</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
