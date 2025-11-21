import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { BookOpen, ArrowRight, LogOut } from 'lucide-react';

function StudentListSelection() {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [vocabularyLists, setVocabularyLists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const studentData = sessionStorage.getItem('student');
    if (!studentData) {
      navigate('/student/login');
      return;
    }

    const parsedStudent = JSON.parse(studentData);
    setStudent(parsedStudent);
    loadVocabularyLists(parsedStudent.teacher_id, parsedStudent.grade_level);
  }, []);

  const loadVocabularyLists = async (teacherId, gradeLevel) => {
    try {
      const q = query(
        collection(db, 'vocabulary_lists'),
        where('teacher_id', '==', teacherId),
        where('grade_level', '==', gradeLevel),
        where('is_active', '==', true)
      );
      const querySnapshot = await getDocs(q);
      const lists = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setVocabularyLists(lists);
    } catch (error) {
      console.error('Error loading lists:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('student');
    navigate('/student/login');
  };

  const handleSelectList = (listId) => {
    navigate(`/student/learn/${listId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat daftar kosakata...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Selamat Datang, {student?.display_name}! 👋
              </h1>
              <p className="text-gray-600">Pilih daftar kosakata untuk mulai belajar</p>
            </div>
            <button
              onClick={handleLogout}
              className="btn btn-secondary flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Keluar
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {vocabularyLists.length === 0 ? (
            <div className="card text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                Belum Ada Daftar Kosakata
              </h3>
              <p className="text-gray-600">
                Guru Anda belum membuat daftar kosakata untuk kelas Anda.
                <br />
                Silakan hubungi guru untuk informasi lebih lanjut.
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                📚 Daftar Kosakata Tersedia
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {vocabularyLists.map((list) => (
                  <button
                    key={list.id}
                    onClick={() => handleSelectList(list.id)}
                    className="card text-left hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-2 border-transparent hover:border-primary-400"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                          {list.title}
                        </h3>
                        {list.description && (
                          <p className="text-gray-600 text-sm mb-3">
                            {list.description}
                          </p>
                        )}
                      </div>
                      <ArrowRight className="w-6 h-6 text-primary-600 flex-shrink-0 ml-4" />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                          {list.vocabulary_words?.[0]?.count || 0} kata
                        </span>
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                          Kelas {list.grade_level}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-sm text-gray-500 flex items-center gap-2">
                        <span className="text-2xl">🎯</span>
                        Klik untuk mulai belajar!
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Fun footer */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex gap-4 text-4xl animate-bounce">
          <span>📖</span>
          <span>✨</span>
          <span>🌟</span>
        </div>
      </div>
    </div>
  );
}

export default StudentListSelection;
