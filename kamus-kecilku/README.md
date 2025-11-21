# 📚 Kamus Kecilku

**AI-Powered Bahasa Indonesia Vocabulary Learning Tool for Grades 1-2**

An interactive web application that helps Indonesian elementary school students (Grades 1-2) learn vocabulary through AI-powered pronunciation practice, built with React, Supabase, and Web Speech API.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.2-blue.svg)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green.svg)

---

## ✨ Features

### For Students
- 🎤 **Pronunciation Practice** - Record voice and get instant AI feedback
- 🔊 **Native Audio** - Hear correct pronunciation using Web Speech API
- ⭐ **Star Rewards** - Earn stars for correct pronunciation
- 📱 **iPad & Laptop Compatible** - Responsive design for all devices
- 🎯 **Progress Tracking** - Track learning progress over time

### For Teachers
- 📝 **Custom Vocabulary Lists** - Create themed vocabulary lists
- 👥 **Student Management** - Add students and generate unique login codes
- 📊 **Progress Monitoring** - View student learning progress
- 🔤 **Syllable Breakdown** - Auto-syllabification for Indonesian words
- 🤖 **AI Generation** (Coming Soon) - Generate vocabulary lists with Claude AI

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Supabase account (free tier works!)
- Modern browser (Chrome, Safari, or Edge recommended)

### Installation

1. **Clone the repository**
   ```bash
   cd kamus-kecilku
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Copy your project URL and anon key
   - Create a `.env` file:
     ```bash
     cp .env.example .env
     ```
   - Fill in your Supabase credentials in `.env`:
     ```
     VITE_SUPABASE_URL=your_supabase_project_url
     VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

4. **Run database migrations**
   - Go to your Supabase dashboard → SQL Editor
   - Copy contents of `supabase/migrations/001_initial_schema.sql`
   - Run the SQL script

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   - Navigate to `http://localhost:3000`
   - You're ready to go! 🎉

---

## 📋 Usage Guide

### For Teachers

1. **Sign Up / Login**
   - Go to "Untuk Guru" (For Teachers)
   - Create account with email and password
   - Fill in your name and school

2. **Create Vocabulary List**
   - Click "Buat Daftar Baru" (Create New List)
   - Enter list title (e.g., "Animals", "Family", "Colors")
   - Select grade level (1 or 2)
   - Add words manually with syllable breakdown
   - Save the list

3. **Add Students**
   - Go to "Kelola Siswa" (Manage Students) tab
   - Click "Tambah Siswa" (Add Student)
   - Enter student name and grade
   - System generates unique 6-character login code
   - Share code with student

4. **Monitor Progress**
   - View student practice statistics
   - See which words students struggle with
   - Track star earnings

### For Students

1. **Login**
   - Go to "Untuk Siswa" (For Students)
   - Enter 6-character code from teacher
   - Click "Mulai Belajar" (Start Learning)

2. **Practice Vocabulary**
   - Click **Dengar** (Listen) to hear pronunciation
   - Click **Ucapkan** (Speak) and say the word
   - Get instant feedback and stars
   - Move to next word

3. **Earn Stars**
   - 3 stars ⭐⭐⭐ for perfect pronunciation (95%+)
   - 2 stars ⭐⭐ for great pronunciation (85-94%)
   - 1 star ⭐ for good pronunciation (80-84%)

---

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Lucide React** - Icons

### Backend
- **Supabase** - PostgreSQL database, authentication, storage
- **Row Level Security (RLS)** - Data protection

### AI & Speech
- **Web Speech API** - Text-to-speech and speech recognition (FREE!)
- **Claude API** - AI content generation (optional)
- **Custom Algorithm** - Pronunciation comparison using Levenshtein distance

---

## 📊 Database Schema

```
teachers
├── id (uuid)
├── email (text)
├── full_name (text)
├── school_name (text)
└── created_at (timestamp)

vocabulary_lists
├── id (uuid)
├── teacher_id (uuid) → teachers.id
├── title (text)
├── grade_level (text: '1' or '2')
├── description (text)
└── created_at (timestamp)

vocabulary_words
├── id (uuid)
├── list_id (uuid) → vocabulary_lists.id
├── word (text)
├── syllables (text)
├── image_url (text)
├── example_sentence (text)
└── order_index (integer)

students
├── id (uuid)
├── student_code (text, unique)
├── display_name (text)
├── grade_level (text)
├── teacher_id (uuid) → teachers.id
└── created_at (timestamp)

student_progress
├── id (uuid)
├── student_id (uuid) → students.id
├── word_id (uuid) → vocabulary_words.id
├── attempts (integer)
├── successful_attempts (integer)
├── stars_earned (integer)
└── last_practiced (timestamp)
```

---

## 💰 Cost Breakdown (Free Tier Optimized)

| Service | Free Tier | Monthly Cost |
|---------|-----------|--------------|
| Supabase | 500MB DB, 1GB storage | **$0** ✅ |
| Web Speech API | Unlimited | **$0** ✅ |
| Vercel Hosting | 100GB bandwidth | **$0** ✅ |
| **Total** | | **$0/month** for 100+ students |

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`
   - Click Deploy

3. **Done!** Your app is live 🎉

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy `dist` folder to Netlify

3. Add environment variables in Netlify settings

---

## 🎯 Roadmap

### Phase 1 (Current - MVP)
- ✅ Teacher authentication
- ✅ Vocabulary list creation
- ✅ Student login with codes
- ✅ Pronunciation practice
- ✅ Star rewards system

### Phase 2 (Next 2-4 weeks)
- [ ] AI vocabulary generation with Claude API
- [ ] Image upload to Supabase Storage
- [ ] Unsplash integration for automatic images
- [ ] Teacher dashboard with analytics
- [ ] Student list selection page

### Phase 3 (Future)
- [ ] Gamification (badges, levels, leaderboards)
- [ ] Offline mode (PWA)
- [ ] Parent dashboard
- [ ] Multi-language support (English, etc.)
- [ ] Mobile apps (React Native)

---

## 🤝 Contributing

Contributions are welcome! This is an educational project built for Indonesian schools.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- Built for Indonesian EdTech teachers
- Inspired by the need for accessible language learning tools
- Powered by open-source technologies

---

## 📞 Support

For questions or support:
- Open an issue on GitHub
- Contact your school's EdTech coordinator

---

## 🌟 Features in Detail

### Web Speech API Integration
The app uses the browser's built-in Web Speech API for:
- **Text-to-Speech (TTS)**: Native Indonesian pronunciation
- **Speech Recognition (STR)**: Real-time voice recording and transcription
- **Zero Cost**: Completely free, no API credits needed

### Pronunciation Scoring Algorithm
- Uses Levenshtein distance for fuzzy matching
- Accounts for common pronunciation variations
- Provides encouraging feedback for children
- Awards stars based on accuracy

### Security
- Row Level Security (RLS) in Supabase
- Teacher data isolated per account
- Student codes for simple, secure access
- No passwords needed for students

---

**Made with ❤️ for Bahasa Indonesia Education**
