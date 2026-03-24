-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- squads table (Must be created first because profiles references it)
CREATE TABLE squads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  invite_code TEXT UNIQUE NOT NULL,
  collective_streak INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  username TEXT UNIQUE NOT NULL,
  streak_record INTEGER DEFAULT 0,
  shame_count INTEGER DEFAULT 0,
  squad_id UUID REFERENCES squads(id),
  created_at TIMESTAMP DEFAULT NOW()
);