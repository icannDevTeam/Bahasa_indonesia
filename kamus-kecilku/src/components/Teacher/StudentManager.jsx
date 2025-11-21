import { useState, useEffect } from 'react';
import { db } from '../../firebase';
import { collection, query, where, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { Plus, Trash2, Users, Copy, Check } from 'lucide-react';

function StudentManager({ teacherId }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newStudent, setNewStudent] = useState({
    display_name: '',
    grade_level: '1',
  });
  const [copiedCode, setCopiedCode] = useState('');

  useEffect(() => {
    loadStudents();
  }, [teacherId]);

  const loadStudents = async () => {
    try {
      const q = query(
        collection(db, 'students'),
        where('teacher_id', '==', teacherId),
        where('is_active', '==', true)
      );
      const querySnapshot = await getDocs(q);
      const studentsArr = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setStudents(studentsArr);
    } catch (error) {
      console.error('Error loading students:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateStudentCode = () => {
    // Generate a simple 6-character code
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    
    if (!newStudent.display_name.trim()) {
      alert('Mohon isi nama siswa');
      return;
    }

    try {
      const studentCode = generateStudentCode();
      await addDoc(collection(db, 'students'), {
        teacher_id: teacherId,
        student_code: studentCode,
        display_name: newStudent.display_name,
        grade_level: newStudent.grade_level,
        is_active: true,
        created_at: new Date(),
      });
      setShowAddModal(false);
      setNewStudent({ display_name: '', grade_level: '1' });
      loadStudents();
    } catch (error) {
      alert('Error adding student: ' + error.message);
    }
  };

  const handleDeleteStudent = async (studentId) => {
    if (!confirm('Apakah Anda yakin ingin menghapus siswa ini?')) return;

    try {
      await deleteDoc(doc(db, 'students', studentId));
      loadStudents();
    } catch (error) {
      alert('Error deleting student: ' + error.message);
    }
  };

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Kelola Siswa</h2>
          <p className="text-gray-600 mt-1">Total: {students.length} siswa</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Tambah Siswa
        </button>
      </div>

      {/* Students Grid */}
      {students.length === 0 ? (
        <div className="card text-center py-12">
          <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Belum Ada Siswa
          </h3>
          <p className="text-gray-600 mb-6">
            Tambahkan siswa untuk mulai melacak progress belajar mereka
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn btn-primary inline-flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Tambah Siswa Pertama
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {students.map((student) => (
            <div key={student.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {student.display_name}
                  </h3>
                  <p className="text-sm text-gray-600">Kelas {student.grade_level}</p>
                </div>
                <button
                  onClick={() => handleDeleteStudent(student.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-600 mb-1">Kode Login Siswa:</p>
                <div className="flex items-center gap-2">
                  <code className="text-lg font-mono font-bold text-primary-600 flex-1">
                    {student.student_code}
                  </code>
                  <button
                    onClick={() => copyToClipboard(student.student_code)}
                    className="p-2 hover:bg-gray-200 rounded transition-colors"
                    title="Copy code"
                  >
                    {copiedCode === student.student_code ? (
                      <Check className="w-5 h-5 text-green-600" />
                    ) : (
                      <Copy className="w-5 h-5 text-gray-600" />
                    )}
                  </button>
                </div>
              </div>

              <p className="text-xs text-gray-500 mt-3">
                Dibuat: {new Date(student.created_at).toLocaleDateString('id-ID')}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-800">Tambah Siswa Baru</h3>
            </div>

            <form onSubmit={handleAddStudent} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Siswa *
                </label>
                <input
                  type="text"
                  className="input"
                  placeholder="Contoh: Budi"
                  value={newStudent.display_name}
                  onChange={(e) =>
                    setNewStudent({ ...newStudent, display_name: e.target.value })
                  }
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tingkat Kelas *
                </label>
                <select
                  className="input"
                  value={newStudent.grade_level}
                  onChange={(e) =>
                    setNewStudent({ ...newStudent, grade_level: e.target.value })
                  }
                >
                  <option value="1">Kelas 1</option>
                  <option value="2">Kelas 2</option>
                </select>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-800">
                  💡 Kode login unik akan dibuat otomatis untuk siswa ini
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="btn btn-secondary flex-1"
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary flex-1">
                  Tambah Siswa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentManager;
