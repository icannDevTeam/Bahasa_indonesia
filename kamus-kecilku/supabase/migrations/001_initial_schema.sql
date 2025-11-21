-- Kamus Kecilku Database Schema
-- Initial Migration: Create all tables for the vocabulary learning system

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. TEACHERS TABLE
-- ============================================
CREATE TABLE teachers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    school_name TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 2. VOCABULARY LISTS TABLE
-- ============================================
CREATE TABLE vocabulary_lists (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    teacher_id UUID NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    grade_level TEXT NOT NULL CHECK (grade_level IN ('1', '2')),
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 3. VOCABULARY WORDS TABLE
-- ============================================
CREATE TABLE vocabulary_words (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    list_id UUID NOT NULL REFERENCES vocabulary_lists(id) ON DELETE CASCADE,
    word TEXT NOT NULL,
    syllables TEXT NOT NULL,
    image_url TEXT,
    example_sentence TEXT,
    order_index INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 4. STUDENTS TABLE
-- ============================================
CREATE TABLE students (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_code TEXT UNIQUE NOT NULL,
    display_name TEXT NOT NULL,
    grade_level TEXT NOT NULL CHECK (grade_level IN ('1', '2')),
    teacher_id UUID NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 5. STUDENT PROGRESS TABLE
-- ============================================
CREATE TABLE student_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    word_id UUID NOT NULL REFERENCES vocabulary_words(id) ON DELETE CASCADE,
    attempts INTEGER DEFAULT 0,
    successful_attempts INTEGER DEFAULT 0,
    last_practiced TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    stars_earned INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(student_id, word_id)
);

-- ============================================
-- INDEXES for better query performance
-- ============================================
CREATE INDEX idx_vocabulary_lists_teacher ON vocabulary_lists(teacher_id);
CREATE INDEX idx_vocabulary_words_list ON vocabulary_words(list_id);
CREATE INDEX idx_students_teacher ON students(teacher_id);
CREATE INDEX idx_student_progress_student ON student_progress(student_id);
CREATE INDEX idx_student_progress_word ON student_progress(word_id);
CREATE INDEX idx_students_code ON students(student_code);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE vocabulary_lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE vocabulary_words ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_progress ENABLE ROW LEVEL SECURITY;

-- Teachers can read and modify their own data
CREATE POLICY "Teachers can view own data" ON teachers
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Teachers can update own data" ON teachers
    FOR UPDATE USING (auth.uid() = id);

-- Teachers can manage their own vocabulary lists
CREATE POLICY "Teachers can view own lists" ON vocabulary_lists
    FOR SELECT USING (teacher_id = auth.uid());

CREATE POLICY "Teachers can create lists" ON vocabulary_lists
    FOR INSERT WITH CHECK (teacher_id = auth.uid());

CREATE POLICY "Teachers can update own lists" ON vocabulary_lists
    FOR UPDATE USING (teacher_id = auth.uid());

CREATE POLICY "Teachers can delete own lists" ON vocabulary_lists
    FOR DELETE USING (teacher_id = auth.uid());

-- Teachers can manage vocabulary words in their lists
CREATE POLICY "Teachers can view words in own lists" ON vocabulary_words
    FOR SELECT USING (
        list_id IN (SELECT id FROM vocabulary_lists WHERE teacher_id = auth.uid())
    );

CREATE POLICY "Teachers can create words in own lists" ON vocabulary_words
    FOR INSERT WITH CHECK (
        list_id IN (SELECT id FROM vocabulary_lists WHERE teacher_id = auth.uid())
    );

CREATE POLICY "Teachers can update words in own lists" ON vocabulary_words
    FOR UPDATE USING (
        list_id IN (SELECT id FROM vocabulary_lists WHERE teacher_id = auth.uid())
    );

CREATE POLICY "Teachers can delete words in own lists" ON vocabulary_words
    FOR DELETE USING (
        list_id IN (SELECT id FROM vocabulary_lists WHERE teacher_id = auth.uid())
    );

-- Teachers can manage their own students
CREATE POLICY "Teachers can view own students" ON students
    FOR SELECT USING (teacher_id = auth.uid());

CREATE POLICY "Teachers can create students" ON students
    FOR INSERT WITH CHECK (teacher_id = auth.uid());

CREATE POLICY "Teachers can update own students" ON students
    FOR UPDATE USING (teacher_id = auth.uid());

CREATE POLICY "Teachers can delete own students" ON students
    FOR DELETE USING (teacher_id = auth.uid());

-- Teachers can view progress of their students
CREATE POLICY "Teachers can view student progress" ON student_progress
    FOR SELECT USING (
        student_id IN (SELECT id FROM students WHERE teacher_id = auth.uid())
    );

-- Students can view and update their own progress (anonymous access via student_code)
CREATE POLICY "Students can view own progress" ON student_progress
    FOR SELECT USING (true); -- Will be controlled by application logic

CREATE POLICY "Students can update own progress" ON student_progress
    FOR INSERT WITH CHECK (true); -- Will be controlled by application logic

CREATE POLICY "Students can modify own progress" ON student_progress
    FOR UPDATE USING (true); -- Will be controlled by application logic

-- ============================================
-- FUNCTIONS AND TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for vocabulary_lists
CREATE TRIGGER update_vocabulary_lists_updated_at
    BEFORE UPDATE ON vocabulary_lists
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- SAMPLE DATA (Optional - for testing)
-- ============================================

-- Insert a sample teacher (password will be set via Supabase Auth)
-- INSERT INTO teachers (id, email, full_name, school_name) VALUES
-- ('a0000000-0000-0000-0000-000000000001', 'teacher@example.com', 'Bu Sarah', 'SD Harapan Bangsa');

-- Note: Actual teacher signup will be handled through Supabase Auth UI
