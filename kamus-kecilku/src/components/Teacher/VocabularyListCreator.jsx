import { useState } from 'react';
import { db } from '../../firebase';
import { collection, addDoc, doc, writeBatch } from 'firebase/firestore';
import { X, Plus, Trash2, Image as ImageIcon, Sparkles } from 'lucide-react';

function VocabularyListCreator({ teacherId, onClose, onSuccess }) {
  const [step, setStep] = useState(1); // 1: List info, 2: Add words
  const [listData, setListData] = useState({
    title: '',
    grade_level: '1',
    description: '',
  });
  const [words, setWords] = useState([]);
  const [currentWord, setCurrentWord] = useState({
    word: '',
    syllables: '',
    image_url: '',
    example_sentence: '',
  });
  const [loading, setLoading] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);

  const handleNextStep = () => {
    if (!listData.title.trim()) {
      alert('Mohon isi judul daftar kosakata');
      return;
    }
    setStep(2);
  };

  const handleAddWord = () => {
    if (!currentWord.word.trim() || !currentWord.syllables.trim()) {
      alert('Mohon isi kata dan pemisahan suku kata');
      return;
    }

    setWords([...words, { ...currentWord, order_index: words.length }]);
    setCurrentWord({
      word: '',
      syllables: '',
      image_url: '',
      example_sentence: '',
    });
  };

  const handleRemoveWord = (index) => {
    setWords(words.filter((_, i) => i !== index));
  };

  const autoSyllabify = (word) => {
    // Simple Indonesian syllabification (can be improved with AI)
    // This is a basic implementation
    const vowels = 'aiueo';
    let syllables = [];
    let current = '';
    
    for (let i = 0; i < word.length; i++) {
      current += word[i];
      const nextChar = word[i + 1];
      
      if (vowels.includes(word[i].toLowerCase())) {
        if (!nextChar || vowels.includes(nextChar.toLowerCase())) {
          syllables.push(current);
          current = '';
        }
      }
    }
    
    if (current) syllables.push(current);
    
    setCurrentWord({
      ...currentWord,
      syllables: syllables.join('-'),
    });
  };

  const handleGenerateWithAI = async () => {
    setAiGenerating(true);
    try {
      // This is a placeholder for AI generation
      // In production, you would call Claude API here
      alert('Fitur AI generation akan segera hadir! Untuk saat ini, silakan tambahkan kata secara manual.');
    } catch (error) {
      alert('Error generating words: ' + error.message);
    } finally {
      setAiGenerating(false);
    }
  };

  const handleSaveList = async () => {
    if (words.length === 0) {
      alert('Mohon tambahkan minimal 1 kata');
      return;
    }

    setLoading(true);
    try {
      // Create vocabulary list in Firestore
      const listRef = await addDoc(collection(db, 'vocabulary_lists'), {
        teacher_id: teacherId,
        ...listData,
        is_active: true,
      });

      // Add words to the list using batch
      const batch = writeBatch(db);
      words.forEach(word => {
        const wordRef = doc(collection(db, 'vocabulary_words'));
        batch.set(wordRef, {
          ...word,
          list_id: listRef.id,
          is_active: true,
        });
      });
      await batch.commit();

      onSuccess();
    } catch (error) {
      alert('Error saving list: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">
            {step === 1 ? 'Buat Daftar Kosakata Baru' : 'Tambah Kata'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Step 1: List Information */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Judul Daftar *
                </label>
                <input
                  type="text"
                  className="input"
                  placeholder="Contoh: Hewan, Keluarga, Warna"
                  value={listData.title}
                  onChange={(e) =>
                    setListData({ ...listData, title: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tingkat Kelas *
                </label>
                <select
                  className="input"
                  value={listData.grade_level}
                  onChange={(e) =>
                    setListData({ ...listData, grade_level: e.target.value })
                  }
                >
                  <option value="1">Kelas 1</option>
                  <option value="2">Kelas 2</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Deskripsi (opsional)
                </label>
                <textarea
                  className="input"
                  rows="3"
                  placeholder="Deskripsi singkat tentang daftar ini"
                  value={listData.description}
                  onChange={(e) =>
                    setListData({ ...listData, description: e.target.value })
                  }
                />
              </div>

              <button onClick={handleNextStep} className="btn btn-primary w-full">
                Lanjut ke Tambah Kata
              </button>
            </div>
          )}

          {/* Step 2: Add Words */}
          {step === 2 && (
            <div className="space-y-6">
              {/* AI Generation Button */}
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg border border-purple-200">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1">
                      Generate dengan AI (Coming Soon)
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Biarkan AI membantu Anda membuat daftar kosakata berdasarkan tema
                    </p>
                    <button
                      onClick={handleGenerateWithAI}
                      disabled={aiGenerating}
                      className="btn btn-secondary text-sm"
                    >
                      {aiGenerating ? 'Generating...' : 'Generate 10 Kata'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Manual Word Entry */}
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-4">Tambah Kata Manual</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Kata *
                    </label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Contoh: kucing"
                      value={currentWord.word}
                      onChange={(e) =>
                        setCurrentWord({ ...currentWord, word: e.target.value })
                      }
                      onBlur={() => {
                        if (currentWord.word && !currentWord.syllables) {
                          autoSyllabify(currentWord.word);
                        }
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pemisahan Suku Kata *
                    </label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Contoh: ku-cing"
                      value={currentWord.syllables}
                      onChange={(e) =>
                        setCurrentWord({ ...currentWord, syllables: e.target.value })
                      }
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Gunakan tanda (-) untuk memisahkan suku kata
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      URL Gambar (opsional)
                    </label>
                    <input
                      type="url"
                      className="input"
                      placeholder="https://example.com/image.jpg"
                      value={currentWord.image_url}
                      onChange={(e) =>
                        setCurrentWord({ ...currentWord, image_url: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contoh Kalimat (opsional)
                    </label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Contoh: Kucing saya lucu sekali"
                      value={currentWord.example_sentence}
                      onChange={(e) =>
                        setCurrentWord({
                          ...currentWord,
                          example_sentence: e.target.value,
                        })
                      }
                    />
                  </div>

                  <button
                    onClick={handleAddWord}
                    className="btn btn-success w-full flex items-center justify-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    Tambah Kata
                  </button>
                </div>
              </div>

              {/* Words List */}
              {words.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3">
                    Kata yang Ditambahkan ({words.length})
                  </h3>
                  <div className="space-y-2">
                    {words.map((word, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div>
                          <p className="font-medium text-gray-800">{word.word}</p>
                          <p className="text-sm text-gray-600">{word.syllables}</p>
                        </div>
                        <button
                          onClick={() => handleRemoveWord(index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="btn btn-secondary flex-1"
                >
                  Kembali
                </button>
                <button
                  onClick={handleSaveList}
                  disabled={loading || words.length === 0}
                  className="btn btn-primary flex-1"
                >
                  {loading ? 'Menyimpan...' : 'Simpan Daftar'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default VocabularyListCreator;
