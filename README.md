# FinanceQuest

**Learn finance like you play Duolingo**

FinanceQuest is a progressive web app (PWA) that gamifies financial literacy education. Through short, engaging lessons and interactive challenges, users learn essential finance concepts at their own pace, building streaks, earning achievements, and joining a community of learners.

## Features

- **Gamified Learning**: Earn XP, build streaks, unlock achievements, and compete on leaderboards
- **Bite-sized Lessons**: 2-5 minute lessons covering essential finance topics
- **Interactive Quizzes**: Multiple choice and scenario-based questions with instant feedback
- **Personalized Algorithm**: Spaced repetition and adaptive difficulty based on user performance
- **Offline Mode**: Works seamlessly offline with service worker caching
- **Community Feed**: Share wins, tips, and encouragement with other learners
- **Glossary**: Searchable finance terminology reference
- **Mobile-First Design**: Optimized for smartphones with standalone PWA capabilities
- **Multi-language**: Built with French localization
- **Dark Mode**: Easy on the eyes with a dark blue and gold theme

## Tech Stack

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Backend**: Supabase (PostgreSQL + Auth + Real-time)
- **Offline**: Service Worker, Cache API, IndexedDB
- **Deployment**: GitHub Pages
- **Build**: Static files (no build step required)

## Getting Started

### Prerequisites

- Supabase account (free at [supabase.com](https://supabase.com))
- Git
- A modern web browser with PWA support
- GitHub account (for deployment)

### Setup Instructions

#### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new account or sign in
2. Create a new project
3. Note your **Project URL** and **Anon Key** from project settings
4. Enable authentication (Email/Password is sufficient)

#### 2. Set Up Database Schema

1. In Supabase, go to **SQL Editor**
2. Create a new query and run the following schema:

```sql
-- Users Profile (extends auth.users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  level INTEGER DEFAULT 1,
  total_xp INTEGER DEFAULT 0,
  streak_days INTEGER DEFAULT 0,
  last_activity DATE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Lessons
CREATE TABLE public.lessons (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  level INTEGER DEFAULT 1,
  content TEXT NOT NULL,
  estimated_duration_minutes INTEGER DEFAULT 3,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Lesson Progress
CREATE TABLE public.lesson_progress (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id INTEGER NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  completed BOOLEAN DEFAULT FALSE,
  xp_earned INTEGER DEFAULT 0,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, lesson_id)
);

-- Quizzes
CREATE TABLE public.quizzes (
  id SERIAL PRIMARY KEY,
  lesson_id INTEGER NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  question_type TEXT DEFAULT 'multiple-choice',
  options JSONB,
  correct_answer TEXT NOT NULL,
  explanation TEXT,
  difficulty INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Quiz Attempts
CREATE TABLE public.quiz_attempts (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  quiz_id INTEGER NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  answer TEXT,
  is_correct BOOLEAN,
  time_spent_seconds INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Achievements
CREATE TABLE public.achievements (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  icon_emoji TEXT,
  criteria JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

-- User Achievements
CREATE TABLE public.user_achievements (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  achievement_id INTEGER NOT NULL REFERENCES public.achievements(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, achievement_id)
);

-- Feed Posts
CREATE TABLE public.feed_posts (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  post_type TEXT DEFAULT 'tip',
  likes INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Feed Likes
CREATE TABLE public.feed_likes (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  post_id INTEGER NOT NULL REFERENCES public.feed_posts(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, post_id)
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feed_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feed_likes ENABLE ROW LEVEL SECURITY;

-- Policies (basic example - adjust as needed)
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can view all profiles"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);
```

#### 3. Configure the App

1. Clone or fork this repository
2. Open `js/config.js` and add your Supabase credentials:

```javascript
export const SUPABASE_URL = 'https://your-project.supabase.co';
export const SUPABASE_ANON_KEY = 'your-anon-key-here';
```

3. Save the file (it's in .gitignore, so it won't be committed)

#### 4. Test Locally

1. Start a local web server:
   ```bash
   python -m http.server 8000
   # or
   npx http-server
   ```

2. Open `http://localhost:8000` in your browser
3. Register an account and explore the app

#### 5. Deploy to GitHub Pages

1. Create a GitHub repository
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/FinanceQuest.git
   git branch -M main
   git push -u origin main
   ```

3. Go to repository Settings → Pages
4. Set source to `main` branch, root directory
5. Your app will be live at `https://your-username.github.io/FinanceQuest`

## Project Structure

```
FinanceQuest/
├── index.html                 # Main HTML file
├── manifest.json              # PWA manifest
├── sw.js                      # Service Worker
├── README.md                  # This file
├── .gitignore
├── css/
│   ├── main.css              # Main styles
│   ├── animations.css        # Animation definitions
│   └── components.css        # Component-specific styles
├── js/
│   ├── config.js             # Supabase configuration (git-ignored)
│   ├── data.js               # Lesson and quiz data
│   ├── supabase.js           # Supabase client initialization
│   ├── algorithm.js          # Spaced repetition & difficulty
│   ├── achievements.js       # Achievement logic
│   ├── ui.js                 # UI helpers and DOM utilities
│   ├── lessons.js            # Lesson display logic
│   ├── feed.js               # Community feed logic
│   ├── glossary.js           # Glossary search logic
│   ├── auth.js               # Authentication logic
│   └── app.js                # Main app initialization
└── assets/
    ├── icon-192.svg          # PWA icon 192x192
    └── icon-512.svg          # PWA icon 512x512
```

## Key Features Explained

### Spaced Repetition Algorithm
The algorithm tracks quiz attempt history and intelligently schedules lesson reviews based on user performance and retention patterns.

### Adaptive Difficulty
Questions become progressively harder as users demonstrate mastery, keeping them engaged without frustration.

### Offline-First Architecture
The service worker caches all static assets and syncs data with Supabase when online.

### Community Feed
Users can share tips, celebrate wins, and encourage others. Posts are moderated through Supabase Row Level Security policies.

## Screenshots

*[Add screenshots here after deployment]*

## Credits

- **Design Inspiration**: Duolingo's gamification approach
- **Icons**: Custom SVG designs
- **Database**: Supabase
- **Hosting**: GitHub Pages

## License

MIT License - feel free to use and modify for educational purposes.

## Support & Contributing

For issues, questions, or contributions:
1. Open an issue on GitHub
2. Submit a pull request with improvements
3. Share feedback and suggestions

Happy learning! 🚀
