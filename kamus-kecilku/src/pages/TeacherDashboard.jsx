import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, where, getDocs, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  Plus, 
  Users, 
  LogOut, 
  Edit2, 
  Trash2, 
  Eye,
  Sparkles
} from 'lucide-react';
import VocabularyListCreator from '../components/Teacher/VocabularyListCreator';
import StudentManager from '../components/Teacher/StudentManager';

function TeacherDashboard({ user }) {
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState(null);
  const [vocabularyLists, setVocabularyLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [activeTab, setActiveTab] = useState('lists'); // 'lists' or 'students'

  useEffect(() => {
    loadTeacherData();
  }, [user]);

  const loadTeacherData = async () => {
    try {
      // Load teacher profile from Firestore
      const teacherQ = query(
        collection(db, 'teachers'),
        where('email', '==', user.email)
      );
      const teacherSnap = await getDocs(teacherQ);
      setTeacher(teacherSnap.empty ? null : teacherSnap.docs[0].data());

      // Load vocabulary lists from Firestore
      const listsQ = query(
        collection(db, 'vocabulary_lists'),
        where('teacher_id', '==', user.id),
        orderBy('created_at', 'desc')
      );
      const listsSnap = await getDocs(listsQ);
      setVocabularyLists(listsSnap.docs.map(doc => doc.data()));
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    localStorage.removeItem('teacherSession');
    navigate('/');
  };

  const handleDeleteList = async (listId) => {
    if (!confirm('Apakah Anda yakin ingin menghapus daftar ini?')) return;
    try {
      await deleteDoc(doc(db, 'vocabulary_lists', listId));
      setVocabularyLists(vocabularyLists.filter(list => list.id !== listId));
    } catch (error) {
      alert('Error deleting list: ' + error.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <BookOpen className="w-8 h-8 text-primary-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Kamus Kecilku</h1>
                <p className="text-sm text-gray-600">Dashboard Guru</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-medium text-gray-800">{teacher?.full_name}</p>
                <p className="text-sm text-gray-600">{teacher?.school_name}</p>
              </div>
              <button
                onClick={handleSignOut}
                className="btn btn-secondary flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Keluar
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab('lists')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'lists'
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <BookOpen className="w-5 h-5 inline mr-2" />
            Daftar Kosakata
          </button>
          <button
            onClick={() => setActiveTab('students')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'students'
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Users className="w-5 h-5 inline mr-2" />
            Kelola Siswa
          </button>
        </div>

        {/* Vocabulary Lists Tab */}
        {activeTab === 'lists' && (
          <>
            {/* Action Buttons */}
            <div className="mb-6 flex gap-4">
              <button
                onClick={() => setShowCreateModal(true)}
                className="btn btn-primary flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Buat Daftar Baru
              </button>
            </div>

            {/* Lists Grid */}
            {vocabularyLists.length === 0 ? (
              <div className="card text-center py-12">
                <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  Belum Ada Daftar Kosakata
                </h3>
                <p className="text-gray-600 mb-6">
                  Mulai dengan membuat daftar kosakata pertama Anda
                </p>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="btn btn-primary inline-flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Buat Daftar Baru
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vocabularyLists.map((list) => (
                  <div key={list.id} className="card hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-800 mb-1">
                          {list.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Kelas {list.grade_level}
                        </p>
                      </div>
                      <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                        {list.vocabulary_words?.[0]?.count || 0} kata
                      </span>
                    </div>

                    {list.description && (
                      <p className="text-gray-600 text-sm mb-4">
                        {list.description}
                      </p>
                    )}

                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => navigate(`/teacher/list/${list.id}`)}
                        className="btn btn-primary flex-1 flex items-center justify-center gap-2"
                      >
                        <Edit2 className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteList(list.id)}
                        className="btn btn-secondary flex items-center justify-center"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Students Tab */}
        {activeTab === 'students' && (
          <StudentManager teacherId={user.id} />
        )}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <VocabularyListCreator
          teacherId={user.id}
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false);
            loadTeacherData();
          }}
        />
      )}
    </div>
  );
}

export default TeacherDashboard;
