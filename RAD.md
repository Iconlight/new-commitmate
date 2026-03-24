CommitMate RAD Canvas
1. Executive Summary & App Philosophy
CommitMate is a high-stakes social accountability platform designed to bridge the "intent-action gap." Unlike traditional habit trackers that rely on private notifications, CommitMate uses External Validation and Social Consequences to drive consistency.
The "Antigravity" Mental Model:
When building this app, treat the Squad Chat as the "Operating System." Everything else—the calendar, the feed, and the halls—are outputs of what happens in that group of 5-7 people.
2. Comprehensive User Journey
Phase 1: High-Conversion Onboarding
The Hook: A cinematic welcome screen. No "Sign In" button at the top. Instead, a "Start My First Streak" button at the bottom.
Identity Claim: Instagram-style unique username selection. This handle is the user's reputation. It will be carved into the Hall of Shame if they fail.
The Squad Lock: Users are funneled into the Squad tab.
Rule: A user can only belong to ONE squad.
Constraint: Access to the "Proof Upload" and "Full Calendar" is locked until the user is in a squad. They can browse the global "Inspiration Feed" to see what they are missing out on.
Phase 2: The Planning Phase (Calendar)
Visibility: Teammates have 100% transparency into each other's calendars.
The Setup: Users pick from Goal Templates (e.g., "5 AM Club," "Code for 2 Hours," "Gym Daily") or create custom ones.
Notifications: The app notifies the squad: "@User has a goal starting in 30 minutes. Nudge them?"
Phase 3: The Execution Phase (24h Window)
The Proof Window: On the day a goal is scheduled, an "Upload Proof" window opens for 24 hours.
Media Only: Users cannot post text updates to the feed. They must upload a Photo or Reel (Short Video) with a caption.
Automated Feed: Once the squad "Verifies" the proof in the chat, that media is automatically pushed to the Inspiration Feed for the world to see.
Phase 4: The Accountability Phase (Courtroom)
The Failure Trigger: If the 24h window closes and no media is uploaded, the goal is marked "FAILED."
The Trial: An automated message appears in the Squad Chat: "@User failed their goal. Should we grant Mercy or Shame?"
The Vote: Teammates have 2 hours to vote.
Mercy: Streak stays alive. The user gets a "Warning" badge.
Shame: The squad streak resets to zero. An automated post is made to the Global Hall of Shame featuring the user's handle and their failed goal.
3. Technical Stack & Data Architecture
Frontend: Expo (React Native) + NativeWind (Tailwind).
Backend: Supabase (Postgres, Auth, Storage, Realtime).
Schema Highlights:
profiles: Tracks username (unique), streak_record, and shame_count.
goals: Stores deadline and status (pending/verified/failed).
squads: Stores the invite_code and the collective_streak.
4. Visual Language & UI Guidelines
Aesthetic: "High-Performance Dark Mode." Deep blacks (#000000), Slate greys, and high-contrast accents.
Colors:
Success: Neon Green (#22c55e) for verified goals and the Hall of Fame.
Warning/Pending: Amber (#f59e0b) for active windows.
Failure: Crimson (#ef4444) for missed goals and the Hall of Shame.
Interactions: Use haptic feedback on every "Proof Upload" and "Vote Cast."
5. Global Elements
Inspiration Feed: A vertical scroll of verified proof media. No comments allowed, only "Respect" (likes).
Hall of Fame: A leaderboard of squads with the longest active streaks.
Hall of Shame: A scrollable list of recent failures, creating a social cost for quitting.
CommitMate Wrapped: An end-of-year recap video automatically generated from the user's stored "Proof" media.
