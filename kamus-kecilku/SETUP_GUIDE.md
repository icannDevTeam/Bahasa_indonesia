# 🚀 Quick Setup Guide - Kamus Kecilku

Follow these steps to get your Kamus Kecilku app running in under 15 minutes!

## Step 1: Install Dependencies (2 minutes)

Open your terminal in the project folder and run:

```bash
npm install
```

Wait for all packages to download and install.

## Step 2: Create Supabase Project (3 minutes)

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up with GitHub (recommended) or email
4. Click "New Project"
5. Fill in:
   - **Name**: kamus-kecilku (or any name you like)
   - **Database Password**: Choose a strong password (save it!)
   - **Region**: Choose closest to Indonesia (Singapore recommended)
6. Click "Create new project"
7. Wait 1-2 minutes for project to be ready

## Step 3: Get Supabase Credentials (1 minute)

1. In your Supabase project dashboard
2. Click on the ⚙️ **Settings** icon (bottom left)
3. Click **API** in the settings menu
4. You'll see:
   - **Project URL** (something like `https://xxxxx.supabase.co`)
   - **anon public** key (starts with `eyJ...`)
5. Keep this page open, you'll need these values!

## Step 4: Configure Environment Variables (1 minute)

1. In your project folder, create a new file called `.env`
2. Copy the contents from `.env.example`
3. Replace the values with your Supabase credentials:

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-key-here
```

**Important**: Make sure to use your actual values from Supabase!

## Step 5: Set Up Database Tables (3 minutes)

1. Go back to your Supabase project
2. Click **SQL Editor** (looks like </> icon on left sidebar)
3. Click **+ New query**
4. Open the file `supabase/migrations/001_initial_schema.sql` in your project
5. Copy ALL the SQL code from that file
6. Paste it into the Supabase SQL Editor
7. Click **Run** (or press Ctrl/Cmd + Enter)
8. You should see "Success. No rows returned" - that's good!

## Step 6: Start the Development Server (1 minute)

Back in your terminal, run:

```bash
npm run dev
```

You should see:

```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

## Step 7: Open in Browser (1 minute)

1. Open your browser
2. Go to `http://localhost:3000`
3. You should see the Kamus Kecilku homepage! 🎉

---

## 🎯 First Time Testing

### Test as a Teacher:

1. Click **"Masuk sebagai Guru"** (Login as Teacher)
2. Click **"Belum punya akun? Daftar di sini"** (Don't have account? Register)
3. Fill in:
   - Name: Your name
   - School: Your school name
   - Email: your-email@example.com
   - Password: Choose a password (min 6 characters)
4. Click **"Daftar"** (Register)
5. Now login with your email and password
6. You're in! Create your first vocabulary list

### Create Your First Vocabulary List:

1. Click **"Buat Daftar Baru"** (Create New List)
2. Fill in:
   - Title: "Hewan" (Animals)
   - Grade: Kelas 1
   - Description: "Belajar nama-nama hewan"
3. Click **"Lanjut ke Tambah Kata"** (Continue to Add Words)
4. Add some words:
   - Word: "kucing" → Syllables: "ku-cing"
   - Word: "anjing" → Syllables: "an-jing"
   - Word: "burung" → Syllables: "bu-rung"
5. Click **"Simpan Daftar"** (Save List)

### Add a Test Student:

1. Click the **"Kelola Siswa"** (Manage Students) tab
2. Click **"Tambah Siswa"** (Add Student)
3. Fill in:
   - Name: "Budi" (or any name)
   - Grade: Kelas 1
4. Click **"Tambah Siswa"**
5. Copy the 6-character student code (e.g., "ABC123")

### Test as a Student:

1. Open a new incognito/private window (or different browser)
2. Go to `http://localhost:3000`
3. Click **"Mulai Belajar"** (Start Learning)
4. Enter the student code you copied
5. Click **"Mulai Belajar!"**
6. Select the "Hewan" vocabulary list
7. Try the pronunciation practice:
   - Click **"Dengar"** (Listen) to hear the word
   - Click **"Ucapkan"** (Speak) and say the word
   - See your score and earn stars!

---

## ✅ Success Checklist

- [ ] npm install completed without errors
- [ ] Supabase project created
- [ ] .env file configured with correct credentials
- [ ] Database migration ran successfully
- [ ] Dev server is running on localhost:3000
- [ ] Homepage loads correctly
- [ ] Can register/login as teacher
- [ ] Can create vocabulary list
- [ ] Can add students
- [ ] Can login as student with code
- [ ] Can practice pronunciation and hear audio

---

## 🐛 Common Issues

### Issue: "Missing Supabase environment variables"
**Solution**: Check your `.env` file. Make sure:
- File is named exactly `.env` (not `.env.txt`)
- No spaces around the `=` sign
- Values are correct from your Supabase dashboard

### Issue: Database errors when trying to save data
**Solution**: Make sure you ran the SQL migration script in Supabase SQL Editor

### Issue: Microphone not working
**Solution**: 
- Grant microphone permission when browser asks
- Use Chrome, Edge, or Safari (best browser support)
- Make sure you're using HTTPS or localhost (required for mic access)

### Issue: Audio not playing
**Solution**:
- Check your speaker volume
- Try a different browser (Chrome recommended)
- Some browsers need user interaction before playing audio

---

## 📚 Next Steps

Once everything is working:

1. **Customize the app** - Change colors, add your school logo
2. **Add more vocabulary** - Create lists for different themes
3. **Share with teachers** - Get feedback from colleagues
4. **Deploy to production** - See README.md for deployment guide

---

## 🆘 Need Help?

If you're stuck:
1. Check the main README.md for detailed docs
2. Review the error messages carefully
3. Try searching the error on Google
4. Check Supabase dashboard for any issues

---

**Happy Teaching! 🎉**

Built with ❤️ for Indonesian Education
