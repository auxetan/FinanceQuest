-- FinanceQuest: Duolingo-style Finance Learning App
-- Complete Supabase Database Schema with RLS Policies and Triggers

-- ============================================================================
-- PROFILES TABLE
-- ============================================================================
-- Stores user profile data, learning progress, and preferences
CREATE TABLE profiles (
  id UUID NOT NULL PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE,
  avatar TEXT DEFAULT '💼',
  level INT DEFAULT 1 CHECK (level >= 1),
  xp INT DEFAULT 0 CHECK (xp >= 0),
  gems INT DEFAULT 50 CHECK (gems >= 0),
  streak_current INT DEFAULT 0 CHECK (streak_current >= 0),
  streak_best INT DEFAULT 0 CHECK (streak_best >= 0),
  streak_last_date DATE,
  streak_freeze_available BOOLEAN DEFAULT FALSE,
  daily_goal_minutes INT DEFAULT 10 CHECK (daily_goal_minutes > 0),
  language TEXT DEFAULT 'fr',
  dark_mode BOOLEAN DEFAULT TRUE,
  total_questions INT DEFAULT 0 CHECK (total_questions >= 0),
  total_correct INT DEFAULT 0 CHECK (total_correct >= 0),
  total_time_seconds INT DEFAULT 0 CHECK (total_time_seconds >= 0),
  placement_completed BOOLEAN DEFAULT FALSE,
  placement_level INT DEFAULT 0 CHECK (placement_level >= 0),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

COMMENT ON TABLE profiles IS 'User profiles with learning progress, settings, and gamification data (xp, gems, streaks)';

CREATE INDEX idx_profiles_username ON profiles(username);
CREATE INDEX idx_profiles_created_at ON profiles(created_at);

-- ============================================================================
-- KNOWLEDGE_STATE TABLE
-- ============================================================================
-- Implements SM-2 spaced repetition algorithm for tracking notion mastery
CREATE TABLE knowledge_state (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  notion_id TEXT NOT NULL,
  easiness_factor DECIMAL(4, 2) DEFAULT 2.5 CHECK (easiness_factor >= 1.3),
  interval_days INT DEFAULT 1 CHECK (interval_days >= 1),
  repetitions INT DEFAULT 0 CHECK (repetitions >= 0),
  next_review TIMESTAMPTZ DEFAULT NOW(),
  mastery_score INT DEFAULT 0 CHECK (mastery_score >= 0 AND mastery_score <= 100),
  last_quality INT DEFAULT 0 CHECK (last_quality >= 0 AND last_quality <= 5),
  times_correct INT DEFAULT 0 CHECK (times_correct >= 0),
  times_incorrect INT DEFAULT 0 CHECK (times_incorrect >= 0),
  UNIQUE(user_id, notion_id)
);

COMMENT ON TABLE knowledge_state IS 'SM-2 spaced repetition state for tracking mastery of finance notions/concepts';

CREATE INDEX idx_knowledge_state_user_id ON knowledge_state(user_id);
CREATE INDEX idx_knowledge_state_notion_id ON knowledge_state(notion_id);
CREATE INDEX idx_knowledge_state_next_review ON knowledge_state(next_review);
CREATE INDEX idx_knowledge_state_user_next_review ON knowledge_state(user_id, next_review);

-- ============================================================================
-- USER_BADGES TABLE
-- ============================================================================
-- Tracks badges earned by users
CREATE TABLE user_badges (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  badge_id TEXT NOT NULL,
  obtained_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, badge_id)
);

COMMENT ON TABLE user_badges IS 'Badges earned by users for achievements and milestones';

CREATE INDEX idx_user_badges_user_id ON user_badges(user_id);
CREATE INDEX idx_user_badges_obtained_at ON user_badges(obtained_at);

-- ============================================================================
-- DAILY_STATS TABLE
-- ============================================================================
-- Tracks daily learning statistics for each user
CREATE TABLE daily_stats (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  date DATE DEFAULT CURRENT_DATE,
  questions_answered INT DEFAULT 0 CHECK (questions_answered >= 0),
  questions_correct INT DEFAULT 0 CHECK (questions_correct >= 0 AND questions_correct <= questions_answered),
  xp_earned INT DEFAULT 0 CHECK (xp_earned >= 0),
  time_spent_seconds INT DEFAULT 0 CHECK (time_spent_seconds >= 0),
  lessons_completed INT DEFAULT 0 CHECK (lessons_completed >= 0),
  UNIQUE(user_id, date)
);

COMMENT ON TABLE daily_stats IS 'Daily learning statistics tracking questions, accuracy, XP earned, and time spent';

CREATE INDEX idx_daily_stats_user_id ON daily_stats(user_id);
CREATE INDEX idx_daily_stats_date ON daily_stats(date);
CREATE INDEX idx_daily_stats_user_date ON daily_stats(user_id, date);

-- ============================================================================
-- VIDEO_HISTORY TABLE
-- ============================================================================
-- Tracks video views and favorites
CREATE TABLE video_history (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  video_id TEXT NOT NULL,
  is_favorite BOOLEAN DEFAULT FALSE,
  learned_at TIMESTAMPTZ,
  viewed_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, video_id)
);

COMMENT ON TABLE video_history IS 'Tracks video views, favorites, and learning completion timestamps';

CREATE INDEX idx_video_history_user_id ON video_history(user_id);
CREATE INDEX idx_video_history_video_id ON video_history(video_id);
CREATE INDEX idx_video_history_is_favorite ON video_history(is_favorite) WHERE is_favorite = TRUE;

-- ============================================================================
-- DAILY_CHALLENGES TABLE
-- ============================================================================
-- Tracks completion of daily challenges
CREATE TABLE daily_challenges (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  challenge_date DATE DEFAULT CURRENT_DATE,
  completed BOOLEAN DEFAULT FALSE,
  score INT DEFAULT 0 CHECK (score >= 0),
  UNIQUE(user_id, challenge_date)
);

COMMENT ON TABLE daily_challenges IS 'Daily challenge tracking with completion status and score';

CREATE INDEX idx_daily_challenges_user_id ON daily_challenges(user_id);
CREATE INDEX idx_daily_challenges_date ON daily_challenges(challenge_date);
CREATE INDEX idx_daily_challenges_completed ON daily_challenges(completed) WHERE completed = TRUE;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_state ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_challenges ENABLE ROW LEVEL SECURITY;

-- PROFILES RLS Policies
CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- KNOWLEDGE_STATE RLS Policies
CREATE POLICY "Users can view their own knowledge state"
  ON knowledge_state FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own knowledge state"
  ON knowledge_state FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own knowledge state"
  ON knowledge_state FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- USER_BADGES RLS Policies
CREATE POLICY "Users can view their own badges"
  ON user_badges FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own badges"
  ON user_badges FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- DAILY_STATS RLS Policies
CREATE POLICY "Users can view their own daily stats"
  ON daily_stats FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own daily stats"
  ON daily_stats FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own daily stats"
  ON daily_stats FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- VIDEO_HISTORY RLS Policies
CREATE POLICY "Users can view their own video history"
  ON video_history FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own video history"
  ON video_history FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own video history"
  ON video_history FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- DAILY_CHALLENGES RLS Policies
CREATE POLICY "Users can view their own daily challenges"
  ON daily_challenges FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own daily challenges"
  ON daily_challenges FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own daily challenges"
  ON daily_challenges FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- TRIGGER FUNCTIONS
-- ============================================================================

-- Function to auto-create profile when new user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id)
  VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to call handle_new_user when new auth user is created
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp on profiles
CREATE OR REPLACE FUNCTION public.update_profiles_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update updated_at on any profile modification
CREATE OR REPLACE TRIGGER on_profiles_updated
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_profiles_updated_at();

-- ============================================================================
-- GRANTS
-- ============================================================================
-- Grant execute on functions to authenticated users
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO authenticated;
GRANT EXECUTE ON FUNCTION public.update_profiles_updated_at() TO authenticated;
